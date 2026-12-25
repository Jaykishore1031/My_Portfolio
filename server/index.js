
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
