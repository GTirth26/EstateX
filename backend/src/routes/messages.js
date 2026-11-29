import express from 'express';
import Message from '../models/Message.js';
import { mockDb } from '../utils/mockDb.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Get Messages
router.get('/', protect, async (req, res) => {
  try {
    if (process.env.USE_MOCK_DB === 'true') {
      const result = mockDb.find('messages');
      return res.json(result);
    }
    const messages = await Message.find();
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Send Message
router.post('/', protect, async (req, res) => {
  const { text, receiver } = req.body;
  try {
    if (process.env.USE_MOCK_DB === 'true') {
      const msg = mockDb.insert('messages', {
        sender: req.user.name,
        text,
        receiver
      });
      return res.status(201).json(msg);
    }
    const msg = await Message.create({
      sender: req.user.name,
      text,
      receiver
    });
    res.status(201).json(msg);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
