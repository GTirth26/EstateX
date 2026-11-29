import express from 'express';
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

router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/lockout-status', getLockoutStatus);
router.get('/me', protect, getCurrentUser);
router.put('/profile', protect, updateProfile);

export default router;
