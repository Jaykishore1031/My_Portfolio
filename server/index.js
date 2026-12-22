
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Contact = require('./Contact');

const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration
const corsOrigins = [
  'http://localhost:5173',
  'http://localhost:4173',
  'https://jaykishore1031.github.io',
  ...(process.env.CORS_ORIGIN || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
];

app.use(cors({ origin: corsOrigins }));
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Contact form API
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required.',
    });
  }

  try {
    const entry = await Contact.create({
      name,
      email,
      subject,
      message,
    });

    return res.status(201).json({
      success: true,
      message: 'Message saved successfully.',
      id: entry._id,
    });
  } catch (error) {
    console.error('Contact save error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Server error. Please try again.',
    });
  }
});

// ── Admin: list all contact submissions ───────────────────────────────────────
// Protected by a static token set in ADMIN_TOKEN env var on Render.
// Usage: GET /api/admin/messages  with header  Authorization: Bearer <token>
app.get('/api/admin/messages', async (req, res) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '').trim()
  const adminToken = process.env.ADMIN_TOKEN

  if (!adminToken) {
    return res.status(500).json({ success: false, message: 'Admin token not configured on server.' })
  }
  if (!token || token !== adminToken) {
    return res.status(401).json({ success: false, message: 'Unauthorized.' })
  }

  try {
    const messages = await Contact.find({}).sort({ createdAt: -1 }).lean()
    return res.json({ success: true, count: messages.length, messages })
  } catch (err) {
    console.error('Admin fetch error:', err.message)
    return res.status(500).json({ success: false, message: 'Server error.' })
  }
})

// ── Admin: delete a single message ────────────────────────────────────────────
app.delete('/api/admin/messages/:id', async (req, res) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '').trim()
  const adminToken = process.env.ADMIN_TOKEN

  if (!adminToken || token !== adminToken) {
    return res.status(401).json({ success: false, message: 'Unauthorized.' })
  }

  try {
    await Contact.findByIdAndDelete(req.params.id)
    return res.json({ success: true })
  } catch (err) {
    console.error('Admin delete error:', err.message)
    return res.status(500).json({ success: false, message: 'Server error.' })
  }
})

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI;

async function startServer() {
  try {
    if (!MONGO_URI) {
      throw new Error(
        'MONGO_URI is missing. Please configure it in Render Environment.'
      );
    }

    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log('✅ MongoDB Atlas connected successfully');

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
}

startServer();
