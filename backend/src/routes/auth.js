import bcrypt from 'bcryptjs'
import express from 'express'
import QRCode from 'qrcode'
import { generateSecret, generateURI, verify } from 'otplib'
import { User } from '../models/User.js'
import { requireAuth } from '../middleware/requireAuth.js'

export const authRouter = express.Router()

const publicUser = user => ({
  id: user.id,
  email: user.email,
  twoFactorEnabled: user.totpEnabled,
})

function readCredentials(req, res) {
  const email = String(req.body?.email ?? '').trim().toLowerCase()
  const password = String(req.body?.password ?? '')

  if (!email || !password) {
    res.status(400).json({ message: 'E-postadress och lösenord krävs.' })
    return null
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ message: 'Ange en giltig e-postadress.' })
    return null
  }

  return { email, password }
}

function readTotpToken(req, res) {
  const token = String(req.body?.token ?? '').replace(/\s/g, '')
  if (!/^\d{6}$/.test(token)) {
    res.status(400).json({ message: 'Ange en sexsiffrig kod.' })
    return null
  }

  return token
}

authRouter.post('/register', async (req, res, next) => {
  try {
    const credentials = readCredentials(req, res)
    if (!credentials) return

    if (credentials.password.length < 8) {
      return res.status(400).json({ message: 'Lösenordet måste innehålla minst åtta tecken.' })
    }

    const existingUser = await User.findOne({ email: credentials.email })
    if (existingUser) {
      return res.status(409).json({ message: 'Det finns redan ett konto med den e-postadressen.' })
    }

    const passwordHash = await bcrypt.hash(credentials.password, 12)
    const user = await User.create({ email: credentials.email, passwordHash })
    req.session.userId = user.id

    res.status(201).json({ user: publicUser(user), requiresTwoFactor: false })
  } catch (error) {
    next(error)
  }
})

authRouter.post('/login', async (req, res, next) => {
  try {
    const credentials = readCredentials(req, res)
    if (!credentials) return

    const user = await User.findOne({ email: credentials.email })
    const passwordMatches = user && await bcrypt.compare(credentials.password, user.passwordHash)

    if (!passwordMatches) {
      return res.status(401).json({ message: 'Fel e-postadress eller lösenord.' })
    }

    if (user.totpEnabled) {
      req.session.pendingUserId = user.id
      req.session.userId = undefined
      return res.json({ requiresTwoFactor: true })
    }

    req.session.userId = user.id
    res.json({ user: publicUser(user), requiresTwoFactor: false })
  } catch (error) {
    next(error)
  }
})

authRouter.post('/verify-2fa', async (req, res, next) => {
  try {
    const token = readTotpToken(req, res)
    if (!token) return

    if (!req.session.pendingUserId) {
      return res.status(401).json({ message: 'Din inloggningssession har gått ut.' })
    }

    const user = await User.findById(req.session.pendingUserId)
    if (!user?.totpEnabled || !user.totpSecret) {
      return res.status(401).json({ message: 'Tvåstegsverifiering kunde inte slutföras.' })
    }

    const result = await verify({ token, secret: user.totpSecret })
    if (!result.valid) {
      return res.status(401).json({ message: 'Fel verifieringskod.' })
    }

    req.session.userId = user.id
    req.session.pendingUserId = undefined
    res.json({ user: publicUser(user), requiresTwoFactor: false })
  } catch (error) {
    next(error)
  }
})

authRouter.get('/me', requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.session.userId)
    if (!user) {
      req.session.destroy(() => {})
      return res.status(401).json({ message: 'Din användare kunde inte hittas.' })
    }

    res.json({ user: publicUser(user) })
  } catch (error) {
    next(error)
  }
})

authRouter.post('/setup-2fa', requireAuth, async (req, res, next) => {
  try {
    const user = await User.findById(req.session.userId)
    if (!user) return res.status(401).json({ message: 'Din användare kunde inte hittas.' })

    if (user.totpEnabled) {
      return res.status(409).json({ message: 'Tvåstegsverifiering är redan aktiverad.' })
    }

    if (!user.totpSecret) {
      user.totpSecret = generateSecret()
      await user.save()
    }

    const uri = generateURI({
      issuer: 'Projektpanel',
      label: user.email,
      secret: user.totpSecret,
    })
    const qrCode = await QRCode.toDataURL(uri)

    res.json({ qrCode, secret: user.totpSecret })
  } catch (error) {
    next(error)
  }
})

authRouter.post('/enable-2fa', requireAuth, async (req, res, next) => {
  try {
    const token = readTotpToken(req, res)
    if (!token) return

    const user = await User.findById(req.session.userId)
    if (!user?.totpSecret) {
      return res.status(400).json({ message: 'Skapa först en QR-kod för tvåstegsverifiering.' })
    }

    const result = await verify({ token, secret: user.totpSecret })
    if (!result.valid) {
      return res.status(400).json({ message: 'Koden är inte giltig. Försök igen.' })
    }

    user.totpEnabled = true
    await user.save()
    res.json({ user: publicUser(user) })
  } catch (error) {
    next(error)
  }
})

authRouter.post('/logout', (req, res, next) => {
  req.session.destroy(error => {
    if (error) return next(error)
    res.clearCookie('connect.sid')
    res.status(204).send()
  })
})
