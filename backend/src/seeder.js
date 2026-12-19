import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Property from '../models/Property.js';
import { mockProperties } from '../utils/mockProperties.js';
import { connectDB } from '../config/db.js';

export const seedDatabase = async () => {
  if (process.env.NODE_ENV === 'production') {
    console.log('Production environment detected: Demo accounts auto-seeding is disabled.');
    return;
  }
  try {
    await connectDB();

    console.log("🌱 Seeding EstateX AI Canonical Database...");

    // 1. Clear existing seed data if resetting
    await User.deleteMany({});
    await Property.deleteMany({});

    // 2. Hash default admin and user passwords with bcrypt
    const standardPassword = await bcrypt.hash('password123', 10);

    const adminUser = await User.create({
      name: 'System Administrator',
      email: 'admin@estatex.com',
      password: standardPassword,
      role: 'admin',
      isVerified: true
    });

    const sellerUser = await User.create({
      name: 'Kabir Singhania',
      email: 'seller@estatex.com',
      password: standardPassword,
      role: 'seller',
      agencyName: 'Singhania Sovereign Estates',
      isVerified: true
    });

    const buyerUser = await User.create({
      name: 'Ayaan Sharma',
      email: 'buyer@estatex.com',
      password: standardPassword,
      role: 'buyer',
      isVerified: true
    });

    console.log("✅ Seeded Admin Node (admin@estatex.com), Seller Node, & Buyer Node");

    // 3. Seed Canonical Properties with Assigned Agent IDs
    const propertiesWithAgents = mockProperties.map(p => ({
      ...p,
      agent: sellerUser._id,
      status: 'Approved',
      createdAt: new Date()
    }));

    await Property.insertMany(propertiesWithAgents);
    console.log(`✅ Seeded ${propertiesWithAgents.length} Canonical Holdings into MongoDB`);

  } catch (error) {
    console.error("❌ Database Seeder Exception:", error.message);
  }
};

if (process.argv[2] === '-d') {
  seedDatabase();
}
