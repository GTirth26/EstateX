import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
dotenv.config();

async function upsertAdmin() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/estatex');
  const collection = mongoose.connection.db.collection('users');
  
  const hashedPassword = await bcrypt.hash('Tirth@1980', 10);
  
  const filter = { email: 'tirthgandhi154@gmail.com' };
  const update = {
    $set: {
      name: 'gandhi tirth',
      email: 'tirthgandhi154@gmail.com',
      password: hashedPassword,
      role: 'admin',
      isVerified: true,
      updatedAt: new Date()
    },
    $setOnInsert: {
      createdAt: new Date(),
      avatar: '/images/Tirth 2.jpg',
      phone: '+1 234 567 801'
    }
  };
  
  const result = await collection.updateOne(filter, update, { upsert: true });
  console.log('Upsert result:', result);
  
  const user = await collection.findOne({ email: 'tirthgandhi154@gmail.com' });
  console.log('Saved Admin User in MongoDB:', {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role
  });
  
  await mongoose.disconnect();
}

upsertAdmin().catch(console.error);
