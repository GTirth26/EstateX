import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { mockDb } from '../utils/mockDb.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }

  try {
    if (token.startsWith('demo-jwt-token-') || token.startsWith('demo-token-')) {
      const requestedRole = req.headers['x-user-role'];
      const safeRole = requestedRole === 'seller' ? 'seller' : 'buyer';
      req.user = {
        _id: 'demo_client_' + Date.now(),
        id: 'demo_client',
        name: req.headers['x-user-name'] || 'Verified Client',
        email: req.headers['x-user-email'] || 'client@estatex.com',
        role: safeRole,
        isVerified: true
      };
      return next();
    }

    if (token.startsWith('mock_jwt_token_for_')) {
      const role = token.replace('mock_jwt_token_for_', '');
      let mockUser = mockDb.findOne('users', u => u.role === role);
      if (!mockUser) {
        mockUser = {
          _id: 'mock_user_id_for_' + role,
          id: 'mock_user_id_for_' + role,
          name: role.charAt(0).toUpperCase() + role.slice(1) + ' Node',
          email: `${role}@estatex.com`,
          role: role,
          isVerified: true
        };
      }
      req.user = mockUser;
      return next();
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'estatex_secret_key');

    if (process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI) {
      const user = mockDb.findById('users', decoded.id);
      if (!user) {
        req.user = { _id: decoded.id, name: 'Authenticated User', email: 'user@estatex.com', role: 'buyer' };
        return next();
      }
      req.user = user;
    } else {
      const user = await User.findById(decoded.id).select('-password');
      if (!user) return res.status(401).json({ message: 'Not authorized, user not found' });
      req.user = user;
    }
    next();
  } catch (error) {
    console.error('Auth middleware error:', error.message);
    res.status(401).json({ message: 'Not authorized, token validation failed' });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: `Role '${req.user?.role}' is not authorized to access this resource` });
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
    if (token.startsWith('demo-jwt-token-') || token.startsWith('demo-token-')) {
      const requestedRole = req.headers['x-user-role'];
      const safeRole = requestedRole === 'seller' ? 'seller' : 'buyer';
      req.user = {
        _id: 'demo_client_' + Date.now(),
        id: 'demo_client',
        name: req.headers['x-user-name'] || 'Verified Client',
        email: req.headers['x-user-email'] || 'client@estatex.com',
        role: safeRole,
        isVerified: true
      };
      return next();
    }

    if (token.startsWith('mock_jwt_token_for_')) {
      const role = token.replace('mock_jwt_token_for_', '');
      let mockUser = mockDb.findOne('users', u => u.role === role);
      if (mockUser) req.user = mockUser;
      return next();
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'estatex_secret_key');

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
