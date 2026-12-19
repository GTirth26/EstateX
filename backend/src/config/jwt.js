import crypto from 'crypto';

// Generate an ephemeral runtime secret if JWT_SECRET is not provided in .env
// Never fall back to a predictable hardcoded string.
const RUNTIME_FALLBACK_SECRET = crypto.randomBytes(32).toString('hex');

export const getJwtSecret = () => {
  return process.env.JWT_SECRET || RUNTIME_FALLBACK_SECRET;
};
