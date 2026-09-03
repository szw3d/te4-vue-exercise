import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'
import { projectsRouter } from './routes/projects.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 3000
const clientUrls = (process.env.CLIENT_URL || 'http://194.237.207.142:5173,http://194.237.207.142:5173')
  .split(',')
  .map(url => url.trim())
const mongoUri = process.env.MONGODB_URI

if (!mongoUri) {
  console.error('Brakuje MONGODB_URI. Skopiuj .env.example do .env i wpisz connection string z MongoDB Atlas.')
  process.exit(1)
}

app.use(cors({ origin: clientUrls }))
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/projects', projectsRouter)

app.use((error, _req, res, _next) => {
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: error.message })
  }

  res.status(500).json({ message: 'Blad serwera API.' })
})

try {
  await mongoose.connect(mongoUri)

  const server = app.listen(port, () => {
    console.log(`API dziala na http://localhost:${port}`)
  })

  server.on('error', error => {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${port} jest juz zajety. Zamknij drugi backend albo ustaw inny PORT w backend/.env.`)
      process.exit(1)
    }

    console.error('Nie udalo sie uruchomic serwera API.')
    console.error(error.message)
    process.exit(1)
  })
} catch (error) {
  console.error('Nie udalo sie polaczyc z MongoDB Atlas.')
  console.error(error.message)
  process.exit(1)
}
