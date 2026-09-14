import cors from 'cors'
import MongoStore from 'connect-mongo'
import dotenv from 'dotenv'
import express from 'express'
import session from 'express-session'
import mongoose from 'mongoose'
import { authRouter } from './routes/auth.js'
import { projectsRouter } from './routes/projects.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 3000
const clientUrls = (process.env.CLIENT_URL || 'http://194.237.207.142:5173,http://194.237.207.142:5173')
  .split(',')
  .map(url => url.trim())
const mongoUri = process.env.MONGODB_URI
const sessionSecret = process.env.SESSION_SECRET

if (!mongoUri) {
  console.error('MONGODB_URI saknas. Kopiera .env.example till .env och ange anslutningssträngen från MongoDB Atlas.')
  process.exit(1)
}

if (!sessionSecret) {
  console.error('SESSION_SECRET saknas. Lägg till en lång slumpmässig hemlighet i backend/.env.')
  process.exit(1)
}

app.use(cors({ origin: clientUrls, credentials: true }))
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use(session({
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: mongoUri }),
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 1000 * 60 * 60 * 8,
  },
}))

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRouter)
app.use('/api/projects', projectsRouter)

app.use((error, _req, res, _next) => {
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: error.message })
  }

  res.status(500).json({ message: 'Fel på API-servern.' })
})

try {
  await mongoose.connect(mongoUri)

  const server = app.listen(port, () => {
    console.log(`API:et körs på http://localhost:${port}`)
  })

  server.on('error', error => {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${port} används redan. Stäng den andra backend-processen eller ange en annan PORT i backend/.env.`)
      process.exit(1)
    }

    console.error('Det gick inte att starta API-servern.')
    console.error(error.message)
    process.exit(1)
  })

  const shutdown = () => {
    server.close(() => {
      mongoose.disconnect().finally(() => process.exit(0))
    })
  }

  process.once('SIGINT', shutdown)
  process.once('SIGTERM', shutdown)
} catch (error) {
  console.error('Det gick inte att ansluta till MongoDB Atlas.')
  console.error(error.message)
  process.exit(1)
}
