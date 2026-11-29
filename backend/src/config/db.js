import mongoose from 'mongoose';
import { seedDatabase } from './seeder.js';

export const connectDB = async () => {
  try {
    const connUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/estatex';
    if (!process.env.MONGODB_URI) {
      console.warn('⚠️ MONGODB_URI not found in env. Attempting connection to local MongoDB: mongodb://localhost:27017/estatex');
    }
    
    // Set a short timeout so that if no local Mongo is running, it fails fast
    const conn = await mongoose.connect(connUri, {
      serverSelectionTimeoutMS: 2000,
    });
    console.log(`📡 MongoDB Connected: ${conn.connection.host}`);
    process.env.USE_MOCK_DB = 'false';
    
    // Automatically seed database in non-production environments if empty
    if (process.env.NODE_ENV !== 'production') {
      await seedDatabase();
    }
  } catch (error) {
    console.warn(`❌ MongoDB Connection Failed: ${error.message}`);
    console.log('📡 [System] Falling back to a local JSON Database for EstateX. No external MongoDB required!');
    process.env.USE_MOCK_DB = 'true';
  }
};
