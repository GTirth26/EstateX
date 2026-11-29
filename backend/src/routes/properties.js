import express from 'express';
import { 
  getProperties, 
  getPropertyStats,
  getPropertyById, 
  createProperty, 
  updateProperty, 
  deleteProperty,
  buyProperty
} from '../controllers/propertyController.js';
import { protect, admin, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(optionalAuth, getProperties)
  .post(protect, createProperty);

// Stats must precede /:id to prevent string matching conflict
router.get('/stats', getPropertyStats);

router.route('/:id/buy')
  .post(protect, buyProperty)
  .put(protect, buyProperty);

router.route('/:id')
  .get(optionalAuth, getPropertyById)
  .put(protect, updateProperty)
  .delete(protect, admin, deleteProperty);

export default router;
