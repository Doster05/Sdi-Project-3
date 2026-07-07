const express = require('express')
const cors = require('cors')
const authRoutes = require('./routes/authRoutes')
const userRoutes = require('./routes/userRoutes')
const vodRoutes = require('./routes/vodRoutes')
const homeworkRoutes = require('./routes/homeworkRoutes')
const messageRoutes = require('./routes/messageRoutes')

function createApp() {
  const app = express()

  app.use(cors())
  app.use(express.json())

  app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' })
  })

  app.use('/api/auth', authRoutes)
  app.use('/api/users', userRoutes)
  app.use('/api/vods', vodRoutes)
  app.use('/api/homework', homeworkRoutes)
  app.use('/api/messages', messageRoutes)

  app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' })
  })

  app.use((err, req, res, next) => {
    res.status(500).json({ error: 'Something went wrong on the server' })
  })

  return app
}

module.exports = createApp
