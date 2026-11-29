import Newsletter from '../models/Newsletter.js';
import { mockDb } from '../utils/mockDb.js';

export const subscribeNewsletter = async (req, res) => {
  const { email } = req.body;

  if (!email || typeof email !== 'string') {
    return res.status(400).json({ message: 'A valid email address is required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const normalizedEmail = email.trim().toLowerCase();

  if (!emailRegex.test(normalizedEmail)) {
    return res.status(400).json({ message: 'Please provide a valid email address.' });
  }

  try {
    if (process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI) {
      const existing = mockDb.findOne('newsletters', n => n.email === normalizedEmail);
      if (existing) {
        return res.status(200).json({
          success: true,
          message: 'Your subscription request has been recorded.'
        });
      }

      mockDb.insert('newsletters', {
        email: normalizedEmail,
        status: 'subscribed',
        source: 'homepage',
        createdAt: new Date()
      });

      return res.status(201).json({
        success: true,
        message: 'Your subscription request has been recorded.'
      });
    }

    const existing = await Newsletter.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(200).json({
        success: true,
        message: 'Your subscription request has been recorded.'
      });
    }

    await Newsletter.create({
      email: normalizedEmail,
      status: 'subscribed',
      source: 'homepage'
    });

    res.status(201).json({
      success: true,
      message: 'Your subscription request has been recorded.'
    });
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    res.status(500).json({ message: 'Failed to record subscription. Please try again.' });
  }
};
