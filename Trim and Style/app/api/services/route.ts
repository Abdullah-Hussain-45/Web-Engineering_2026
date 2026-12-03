import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../lib/mongodb';
import { Service } from '../../../lib/models';

const defaultServices = [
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
  {
    title: 'Hair Coloring & Highlights',
    description: 'Full gray coverage or custom highlight styling.',
    durationMins: 60,
    price: 60.0,
    category: 'Coloring',
    imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=400',
  },
];

export async function GET() {
  try {
    await connectToDatabase();
    let services = await Service.find({});

    // Auto-seed collection if empty
    if (services.length === 0) {
      services = await Service.insertMany(defaultServices);
    }

    return NextResponse.json(services);
  } catch (error) {
    console.error('Services API Error:', error);
    return NextResponse.json(defaultServices);
  }
}