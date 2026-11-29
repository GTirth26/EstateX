import express from 'express';
import Booking from '../models/Booking.js';
import { mockDb } from '../utils/mockDb.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Get bookings
router.get('/', protect, async (req, res) => {
  try {
    if (process.env.USE_MOCK_DB === 'true') {
      const result = mockDb.find('bookings');
      return res.json(result);
    }
    const bookings = await Booking.find().populate('property');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create booking
router.post('/', protect, async (req, res) => {
  try {
    if (process.env.USE_MOCK_DB === 'true') {
      const b = mockDb.insert('bookings', {
        ...req.body,
        buyerEmail: req.user.email
      });
      return res.status(201).json({ message: 'Booking created', booking: b });
    }
    const booking = await Booking.create({
      ...req.body,
      buyerEmail: req.user.email
    });
    res.status(201).json({ message: 'Booking created', booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update status
router.put('/:id', protect, async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  try {
    if (process.env.USE_MOCK_DB === 'true') {
      const updated = mockDb.findByIdAndUpdate('bookings', id, { status });
      if (!updated) return res.status(404).json({ message: 'Booking not found' });
      return res.json({ message: 'Booking updated', booking: updated });
    }

    const booking = await Booking.findById(id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    booking.status = status;
    await booking.save();
    res.json({ message: 'Booking updated', booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
