require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const Contact = require('./Contact')

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
// CORS: allow local dev, the live GitHub Pages site, and any extra origins
// provided via the CORS_ORIGIN env var (comma-separated).
const corsOrigins = [
  'http://localhost:5173',
  'http://localhost:4173',
  'https://jaykishore1031.github.io',
  ...(process.env.CORS_ORIGIN || '').split(',').map((s) => s.trim()).filter(Boolean),
]
app.use(cors({ origin: corsOrigins }))
app.use(express.json())

// MongoDB connection - start the API only after the DB is reachable
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio'

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected')
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`))
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message)
    process.exit(1)
  })

// Routes
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' })
  }

  try {
    const entry = await Contact.create({ name, email, subject, message })
    res.status(201).json({ success: true, message: 'Message saved successfully.', id: entry._id })
  } catch (err) {
    console.error('Save error:', err)
    res.status(500).json({ success: false, message: 'Server error. Please try again.' })
  }
})

// Health check
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))
