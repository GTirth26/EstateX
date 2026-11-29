import express from 'express';
import Review from '../models/Review.js';
import { mockDb } from '../utils/mockDb.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Get Reviews for a Property
router.get('/:propertyId', async (req, res) => {
  const { propertyId } = req.params;
  try {
    if (process.env.USE_MOCK_DB === 'true') {
      const result = mockDb.find('reviews', r => r.property === propertyId);
      return res.json(result);
    }
    const reviews = await Review.find({ property: propertyId });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create Review
router.post('/', protect, async (req, res) => {
  const { propertyId, rating, text } = req.body;
  try {
    if (process.env.USE_MOCK_DB === 'true') {
      const rev = mockDb.insert('reviews', {
        property: propertyId,
        author: req.user.name,
        rating,
        text,
        date: new Date().toISOString().split('T')[0]
      });
      return res.status(201).json(rev);
    }
    const review = await Review.create({
      property: propertyId,
      author: req.user.name,
      rating,
      text,
      date: new Date().toISOString().split('T')[0]
    });
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
