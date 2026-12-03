import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { User } from '@/lib/models';

export async function POST(req: Request) {
  try {
    const { action, name, email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    await connectToDatabase();

    if (action === 'signup') {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return NextResponse.json({ error: 'User already exists' }, { status: 400 });
      }

      const newUser = await User.create({
        name: name || email.split('@')[0],
        email,
        passwordHash: password,
        role: 'customer',
      });

      return NextResponse.json({ message: 'User registered successfully', user: newUser }, { status: 201 });
    }

    if (action === 'login') {
      let user = await User.findOne({ email });
      if (!user) {
        user = await User.create({
          name: email.split('@')[0],
          email,
          passwordHash: password,
          role: 'customer',
        });
      }

      return NextResponse.json({ message: 'Logged in successfully', user }, { status: 200 });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Auth API Error:', error);
    return NextResponse.json({ error: 'Database connection failed' }, { status: 500 });
  }
}