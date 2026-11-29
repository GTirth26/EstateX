import express from 'express';
import Notification from '../models/Notification.js';
import { mockDb } from '../utils/mockDb.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Get Notifications
router.get('/', protect, async (req, res) => {
  try {
    if (process.env.USE_MOCK_DB === 'true') {
      const result = mockDb.find('notifications', n => n.user === req.user._id);
      return res.json(result);
    }
    const notifications = await Notification.find({ user: req.user._id });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark Notification as read
router.put('/:id', protect, async (req, res) => {
  const { id } = req.params;
  try {
    if (process.env.USE_MOCK_DB === 'true') {
      const updated = mockDb.findByIdAndUpdate('notifications', id, { read: true });
      return res.json(updated);
    }
    const notif = await Notification.findById(id);
    if (!notif) return res.status(404).json({ message: 'Notification not found' });
    notif.read = true;
    await notif.save();
    res.json(notif);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
