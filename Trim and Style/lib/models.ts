import mongoose, { Schema, model, models } from 'mongoose';

// User Collection Schema
const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, default: 'customer' },
  },
  { timestamps: true }
);

// Service Collection Schema
const ServiceSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    durationMins: { type: Number, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    imageUrl: { type: String },
  },
  { timestamps: true }
);

// Booking Collection Schema
const BookingSchema = new Schema(
  {
    userId: { type: String },
    userEmail: { type: String, required: true },
    serviceId: { type: String, required: true },
    serviceTitle: { type: String, required: true },
    price: { type: Number, required: true },
    date: { type: String, required: true },
    timeSlot: { type: String, required: true },
    notes: { type: String, default: '' },
    status: { type: String, default: 'Confirmed' },
  },
  { timestamps: true }
);

export const User = models.User || model('User', UserSchema);
export const Service = models.Service || model('Service', ServiceSchema);
export const Booking = models.Booking || model('Booking', BookingSchema);