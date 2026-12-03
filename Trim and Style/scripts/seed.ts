import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { Service, User } from '../lib/models';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const MONGODB_URI = process.env.MONGODB_URI;

const initialServices = [
  {
    title: 'Classic Gentleman Haircut',
    description: 'Precision haircut including shampoo, hot towel, and styling.',
    durationMins: 45,
    price: 35.0,
    category: 'Haircuts',
    imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=400',
  },
  {
    title: 'Beard Trim & Hot Towel Shave',
    description: 'Beard shaping, line-up, and relaxing facial hot towel shave.',
    durationMins: 30,
    price: 25.0,
    category: 'Beard Care',
    imageUrl: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=400',
  },
  {
    title: 'Executive Grooming Package',
    description: 'Haircut, beard trim, deep cleansing facial, and scalp massage.',
    durationMins: 75,
    price: 75.0,
    category: 'Packages',
    imageUrl: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=400',
  },
];

async function seed() {
  if (!MONGODB_URI) {
    console.error('Error: MONGODB_URI is not defined in .env.local');
    process.exit(1);
  }

  try {
    console.log('⏳ Connecting to MongoDB Atlas...');
    await mongoose.connect(MONGODB_URI, { dbName: 'trim_and_style' });
    console.log('✅ Connected successfully!');

    // Clear existing data to avoid duplicate collisions
    console.log('🗑️ Clearing existing services...');
    await Service.deleteMany({});

    // Seed new items
    console.log('🌱 Inserting seed data...');
    const createdServices = await Service.insertMany(initialServices);
    console.log(`🎉 Successfully seeded ${createdServices.length} services!`);

  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Connection closed.');
    process.exit(0);
  }
}

seed();