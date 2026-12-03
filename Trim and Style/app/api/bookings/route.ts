import { NextResponse } from 'next/server';
import { connectToDatabase } from '../../../lib/mongodb';
import { Booking } from '../../../lib/models';

// READ: Fetch user appointments
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get('email');

    await connectToDatabase();

    const query = email ? { userEmail: email } : {};
    const bookings = await Booking.find(query).sort({ createdAt: -1 });

    return NextResponse.json(bookings);
  } catch (error) {
    console.error('Bookings GET Error:', error);
    return NextResponse.json([]);
  }
}

// CREATE: Place new appointment
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { userEmail, serviceId, serviceTitle, price, date, timeSlot, notes } = body;

    if (!userEmail || !serviceId || !date || !timeSlot) {
      return NextResponse.json({ error: 'Missing required booking details' }, { status: 400 });
    }

    await connectToDatabase();

    const newBooking = await Booking.create({
      userEmail,
      serviceId,
      serviceTitle,
      price,
      date,
      timeSlot,
      notes: notes || '',
      status: 'Confirmed',
    });

    return NextResponse.json({ message: 'Booking created successfully', booking: newBooking }, { status: 201 });
  } catch (error) {
    console.error('Bookings POST Error:', error);
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 });
  }
}

// DELETE: Cancel appointment
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Booking ID is required' }, { status: 400 });
    }

    await connectToDatabase();
    await Booking.findByIdAndDelete(id);

    return NextResponse.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error('Bookings DELETE Error:', error);
    return NextResponse.json({ error: 'Failed to delete booking' }, { status: 500 });
  }
}