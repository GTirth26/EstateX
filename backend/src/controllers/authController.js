import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { mockDb } from '../utils/mockDb.js';
import { dispatchRegistrationOtp, verifyOtpCode } from '../services/emailService.js';

import { getJwtSecret } from '../config/jwt.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const generateToken = (id) => {
  return jwt.sign({ id }, getJwtSecret(), {
    expiresIn: '30d',
  });
};

export const registerUser = async (req, res) => {
  const { name, email, password, role, agencyName } = req.body;
  if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Valid email and password are required' });
  }

  const cleanEmail = email.trim().toLowerCase();
  if (!EMAIL_REGEX.test(cleanEmail)) {
    return res.status(400).json({ message: 'Please provide a valid email address' });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters long' });
  }

  // Prevent client-side privilege escalation: only allow buyer or seller on signup
  const safeRole = role === 'seller' ? 'seller' : 'buyer';

  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    if (process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI) {
      const existing = mockDb.findOne('users', u => u.email && u.email.toLowerCase() === cleanEmail);
      if (existing) {
        if (!existing.registrationPending) {
          return res.status(400).json({ message: 'An account with this email already exists. Please log in.' });
        }
        existing.name = name ? name.trim() : (existing.name || cleanEmail.split('@')[0]);
        existing.password = hashedPassword;
        existing.role = safeRole;
        existing.agencyName = agencyName || existing.agencyName || '';
        existing.isVerified = true;
        existing.registrationPending = false;
        const token = generateToken(existing._id);
        return res.status(200).json({ token, user: { _id: existing._id, name: existing.name, email: existing.email, role: existing.role } });
      }
      
      const user = mockDb.insert('users', {
        name: name ? name.trim() : cleanEmail.split('@')[0],
        email: cleanEmail,
        password: hashedPassword,
        role: safeRole,
        isVerified: true,
        registrationPending: false,
        agencyName: agencyName || ''
      });
      
      const token = generateToken(user._id);
      return res.status(201).json({ token, user: { _id: user._id, name: user.name, email: user.email, role: user.role } });
    }

    let user = await User.findOne({ email: cleanEmail });
    if (user) {
      return res.status(400).json({ message: 'An account with this email already exists. Please log in.' });
    }

    user = await User.create({
      name: name ? name.trim() : cleanEmail.split('@')[0],
      email: cleanEmail,
      password,
      role: safeRole,
      agencyName: agencyName || '',
      isVerified: true
    });
    const token = generateToken(user._id);
    res.status(201).json({ token, user: { _id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ==========================================
// ACCOUNT LOCKOUT SECURITY TELEMETRY
// Rule: Max 3 failed attempts per specific user identifier.
// 5-minute lockout cooldown before next allowed attempt.
// ==========================================
const MAX_FAILED_ATTEMPTS = 3;
const LOCKOUT_DURATION_MS = 5 * 60 * 1000; // 5 minutes (300,000 ms)

// In-memory security tracker keyed strictly by user email / identifier
// Key: cleanEmail -> { failedAttempts: number, lockUntil: number | null, lastAttempt: number }
export const securityLockoutTracker = new Map();

export const getAccountLockoutInfo = (email) => {
  if (!email || typeof email !== 'string') {
    return { isLocked: false, remainingSeconds: 0, lockUntil: null, failedAttempts: 0 };
  }
  const key = email.trim().toLowerCase();
  const record = securityLockoutTracker.get(key);
  if (!record) {
    return { isLocked: false, remainingSeconds: 0, lockUntil: null, failedAttempts: 0 };
  }

  const now = Date.now();
  if (record.lockUntil && record.lockUntil > now) {
    const remainingSeconds = Math.ceil((record.lockUntil - now) / 1000);
    return {
      isLocked: true,
      remainingSeconds,
      lockUntil: record.lockUntil,
      failedAttempts: record.failedAttempts
    };
  }

  // Lockout duration expired -> reset lock
  if (record.lockUntil && record.lockUntil <= now) {
    record.failedAttempts = 0;
    record.lockUntil = null;
    securityLockoutTracker.set(key, record);
  }

  return {
    isLocked: false,
    remainingSeconds: 0,
    lockUntil: null,
    failedAttempts: record.failedAttempts || 0
  };
};

export const registerFailedLoginAttempt = (email) => {
  const key = email.trim().toLowerCase();
  const now = Date.now();
  let record = securityLockoutTracker.get(key) || { failedAttempts: 0, lockUntil: null, lastAttempt: now };

  // If previous lock expired, reset counter for new cycle
  if (record.lockUntil && record.lockUntil <= now) {
    record.failedAttempts = 0;
    record.lockUntil = null;
  }

  record.failedAttempts = (record.failedAttempts || 0) + 1;
  record.lastAttempt = now;

  if (record.failedAttempts >= MAX_FAILED_ATTEMPTS) {
    record.lockUntil = now + LOCKOUT_DURATION_MS;
    securityLockoutTracker.set(key, record);
    const remainingSeconds = Math.ceil(LOCKOUT_DURATION_MS / 1000);
    return {
      isLocked: true,
      remainingSeconds,
      lockUntil: record.lockUntil,
      attemptsRemaining: 0,
      failedAttempts: record.failedAttempts
    };
  }

  securityLockoutTracker.set(key, record);
  return {
    isLocked: false,
    remainingSeconds: 0,
    lockUntil: null,
    attemptsRemaining: MAX_FAILED_ATTEMPTS - record.failedAttempts,
    failedAttempts: record.failedAttempts
  };
};

export const clearFailedLoginAttempts = (email) => {
  if (!email || typeof email !== 'string') return;
  const key = email.trim().toLowerCase();
  securityLockoutTracker.delete(key);
};

export const getLockoutStatus = async (req, res) => {
  const { email } = req.query;
  if (!email) {
    return res.json({ isLocked: false, remainingSeconds: 0, attemptsRemaining: MAX_FAILED_ATTEMPTS });
  }

  const info = getAccountLockoutInfo(email);
  return res.json({
    isLocked: info.isLocked,
    remainingSeconds: info.remainingSeconds,
    lockUntil: info.lockUntil,
    attemptsRemaining: Math.max(0, MAX_FAILED_ATTEMPTS - (info.failedAttempts || 0))
  });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  // Strict check: User ID / Email must be provided before password can be verified
  if (!email || typeof email !== 'string' || !email.trim()) {
    return res.status(400).json({ 
      message: 'User ID / Email address is required before entering password.',
      field: 'email'
    });
  }

  if (!password) {
    return res.status(400).json({ 
      message: 'Password is required to authenticate.',
      field: 'password'
    });
  }

  const cleanEmail = email.trim().toLowerCase();

  // 1. Check if this specific user account is locked
  const lockout = getAccountLockoutInfo(cleanEmail);
  if (lockout.isLocked) {
    const minutes = Math.floor(lockout.remainingSeconds / 60);
    const seconds = lockout.remainingSeconds % 60;
    return res.status(423).json({
      message: `Account is temporarily locked due to 3 failed attempts. Please try again after 5 minutes (${minutes}m ${seconds}s remaining).`,
      isLocked: true,
      remainingSeconds: lockout.remainingSeconds,
      lockUntil: lockout.lockUntil,
      attemptsRemaining: 0
    });
  }

  try {
    if (process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI) {
      const user = mockDb.findOne('users', u => u.email && u.email.toLowerCase() === cleanEmail);
      if (!user) {
        const failResult = registerFailedLoginAttempt(cleanEmail);
        if (failResult.isLocked) {
          return res.status(423).json({
            message: 'Security Alert: Account temporarily locked for 5 minutes due to 3 consecutive failed password attempts.',
            isLocked: true,
            remainingSeconds: failResult.remainingSeconds,
            lockUntil: failResult.lockUntil,
            attemptsRemaining: 0
          });
        }
        return res.status(400).json({
          message: `Invalid credentials. ${failResult.attemptsRemaining} ${failResult.attemptsRemaining === 1 ? 'attempt' : 'attempts'} remaining before a 5-minute security lockout.`,
          isLocked: false,
          attemptsRemaining: failResult.attemptsRemaining,
          remainingSeconds: 0
        });
      }
      
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        const failResult = registerFailedLoginAttempt(cleanEmail);
        if (failResult.isLocked) {
          return res.status(423).json({
            message: 'Security Alert: Account temporarily locked for 5 minutes due to 3 consecutive failed password attempts.',
            isLocked: true,
            remainingSeconds: failResult.remainingSeconds,
            lockUntil: failResult.lockUntil,
            attemptsRemaining: 0
          });
        }
        return res.status(400).json({
          message: `Invalid credentials. ${failResult.attemptsRemaining} ${failResult.attemptsRemaining === 1 ? 'attempt' : 'attempts'} remaining before a 5-minute security lockout.`,
          isLocked: false,
          attemptsRemaining: failResult.attemptsRemaining,
          remainingSeconds: 0
        });
      }
      
      // Valid credentials -> Reset failed attempts for this specific account
      clearFailedLoginAttempts(cleanEmail);
      const token = generateToken(user._id);
      return res.json({ token, user: { _id: user._id, name: user.name, email: user.email, role: user.role } });
    }

    const user = await User.findOne({ email: cleanEmail });
    if (!user) {
      const failResult = registerFailedLoginAttempt(cleanEmail);
      if (failResult.isLocked) {
        return res.status(423).json({
          message: 'Security Alert: Account temporarily locked for 5 minutes due to 3 consecutive failed password attempts.',
          isLocked: true,
          remainingSeconds: failResult.remainingSeconds,
          lockUntil: failResult.lockUntil,
          attemptsRemaining: 0
        });
      }
      return res.status(400).json({
        message: `Invalid credentials. ${failResult.attemptsRemaining} ${failResult.attemptsRemaining === 1 ? 'attempt' : 'attempts'} remaining before a 5-minute security lockout.`,
        isLocked: false,
        attemptsRemaining: failResult.attemptsRemaining,
        remainingSeconds: 0
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      const failResult = registerFailedLoginAttempt(cleanEmail);
      if (failResult.isLocked) {
        return res.status(423).json({
          message: 'Security Alert: Account temporarily locked for 5 minutes due to 3 consecutive failed password attempts.',
          isLocked: true,
          remainingSeconds: failResult.remainingSeconds,
          lockUntil: failResult.lockUntil,
          attemptsRemaining: 0
        });
      }
      return res.status(400).json({
        message: `Invalid credentials. ${failResult.attemptsRemaining} ${failResult.attemptsRemaining === 1 ? 'attempt' : 'attempts'} remaining before a 5-minute security lockout.`,
        isLocked: false,
        attemptsRemaining: failResult.attemptsRemaining,
        remainingSeconds: 0
      });
    }

    // Valid credentials -> Reset failed attempts for this specific account
    clearFailedLoginAttempts(cleanEmail);
    const token = generateToken(user._id);
    res.json({ token, user: { _id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCurrentUser = async (req, res) => {
  res.json({ user: req.user });
};

export const updateProfile = async (req, res) => {
  const { name, email, agencyName } = req.body;

  try {
    if (process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI) {
      const updated = mockDb.findByIdAndUpdate('users', req.user._id, { name, email, agencyName });
      return res.json({ user: updated });
    }

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.name = name || user.name;
    user.email = email || user.email;
    if (agencyName) user.agencyName = agencyName;
    
    await user.save();
    res.json({ user: { _id: user._id, name: user.name, email: user.email, role: user.role, agencyName: user.agencyName } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Dispatch OTP strictly to entered email
export const sendOtp = async (req, res) => {
  const { email, name } = req.body;
  if (!email) {
    return res.status(400).json({ message: 'Email address is required' });
  }

  try {
    const result = await dispatchRegistrationOtp(email, name);
    const isDev = process.env.NODE_ENV === 'development';
    return res.json({
      success: true,
      message: result.smtpDelivered
        ? `Verification OTP sent to ${email}. Please check your inbox.`
        : `Verification code generated for ${email}.`,
      smtpDelivered: result.smtpDelivered,
      ...(isDev ? { previewOtp: result.otp } : {})
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to dispatch OTP: ' + error.message });
  }
};

export const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) {
    return res.status(400).json({ message: 'Email and OTP code are required' });
  }

  const check = verifyOtpCode(email, otp);
  if (!check.valid) {
    return res.status(400).json({ message: check.message });
  }

  try {
    let authUser = null;
    const cleanEmail = email.trim().toLowerCase();
    const tempRandomPassword = crypto.randomBytes(24).toString('hex');
    const defaultPasswordHash = await bcrypt.hash(tempRandomPassword, 10);

    if (process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI) {
      authUser = mockDb.findOne('users', u => u.email && u.email.toLowerCase() === cleanEmail);
      if (!authUser) {
        authUser = mockDb.insert('users', {
          name: cleanEmail.split('@')[0].toUpperCase(),
          email: cleanEmail,
          password: defaultPasswordHash,
          role: 'buyer',
          isVerified: true,
          registrationPending: true
        });
      }
    } else {
      authUser = await User.findOne({ email: cleanEmail });
      if (!authUser) {
        authUser = await User.create({
          name: cleanEmail.split('@')[0],
          email: cleanEmail,
          role: 'buyer',
          password: tempRandomPassword,
          isVerified: true
        });
      }
    }

    const token = generateToken(authUser ? authUser._id : 'temp-verified');
    return res.json({
      success: true,
      message: 'OTP verified successfully',
      token,
      user: authUser ? { _id: authUser._id, name: authUser.name, email: authUser.email, role: authUser.role } : null
    });
  } catch (err) {
    return res.json({ success: true, message: 'OTP verified successfully' });
  }
};
