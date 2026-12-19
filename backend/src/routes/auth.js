import express from 'express';
import rateLimit from 'express-rate-limit';
import { 
  registerUser, 
  loginUser, 
  getCurrentUser, 
  updateProfile,
  sendOtp,
  verifyOtp,
  getLockoutStatus
} from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many authentication attempts from this IP. Please try again after 15 minutes.' }
});

router.post('/send-otp', authLimiter, sendOtp);
router.post('/verify-otp', authLimiter, verifyOtp);
router.post('/register', authLimiter, registerUser);
router.post('/login', authLimiter, loginUser);
router.get('/lockout-status', getLockoutStatus);
router.get('/me', protect, getCurrentUser);
router.put('/profile', protect, updateProfile);

export default router;
