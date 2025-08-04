// /backend/routes/contact.js
import express from 'express';
import Contact from '../models/Contact.js';

const router = express.Router();

// POST /api/contact
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const newMessage = new Contact({ name, email, message });
    await newMessage.save();

    res.status(201).json({ msg: 'Message received! We will contact you soon.' });
  } catch (err) {
    console.error('❌ Contact submission error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;