import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { mockDb } from '../utils/mockDb.js';
import { getJwtSecret } from '../config/jwt.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret());

    if (process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI) {
      const user = mockDb.findById('users', decoded.id);
      if (!user) {
        return res.status(401).json({ message: 'Not authorized, user session invalid' });
      }
      req.user = user;
    } else {
      const user = await User.findById(decoded.id).select('-password');
      if (!user) return res.status(401).json({ message: 'Not authorized, user not found' });
      req.user = user;
    }
    next();
  } catch (error) {
    res.status(401).json({ message: 'Not authorized, token validation failed' });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: `Role '${req.user?.role || 'guest'}' is not authorized to access this resource` });
    }
    next();
  };
};

export const admin = authorize('admin');

export const optionalAuth = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next();
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret());

    if (process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI) {
      const user = mockDb.findById('users', decoded.id);
      if (user) req.user = user;
    } else {
      const user = await User.findById(decoded.id).select('-password');
      if (user) req.user = user;
    }
    next();
  } catch (error) {
    next();
  }
};
