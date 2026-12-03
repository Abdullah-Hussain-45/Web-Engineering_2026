'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface Service {
  _id?: string;
  id?: string;
  title: string;
  description: string;
  durationMins: number;
  price: number;
  category: string;
  imageUrl: string;
}

export default function ProfessionalLandingPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('10:00 AM');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('trim_user');
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setServices(data);
      })
      .catch((err) => console.error('Failed to load services:', err));
  }, []);

  const handleCreateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return alert('Please log in or sign up first to confirm your booking.');
    if (!selectedService || !bookingDate) return alert('Please select a date.');

    setLoading(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userEmail: user.email,
          serviceId: selectedService._id || selectedService.id,
          serviceTitle: selectedService.title,
          price: selectedService.price,
          date: bookingDate,
          timeSlot: bookingTime,
          notes,
        }),
      });

      if (res.ok) {
        alert('Appointment successfully placed! Redirecting to your dashboard...');
        setSelectedService(null);
        window.location.href = '/dashboard';
      } else {
        const errData = await res.json();
        alert(errData.error || 'Failed to place booking.');
      }
    } catch (error) {
      alert('Error connecting to booking service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* Top Navbar */}
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <span className="text-2xl font-black tracking-wider text-amber-500 uppercase">Trim & Style</span>
            <span className="hidden sm:inline-block text-xs bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-full border border-amber-500/20 font-medium">
              Barber & Grooming Studio
            </span>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <Link
                  href="/dashboard"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-4 py-2 rounded-lg transition"
                >
                  Dashboard 📊
                </Link>
                <span className="text-xs text-slate-400 hidden md:inline">{user.email}</span>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  href="/login"
                  className="text-xs bg-slate-800 hover:bg-slate-700 text-white font-semibold px-4 py-2 rounded-lg border border-slate-700 transition"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  className="text-xs bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-lg transition"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Banner Section */}
      <section className="bg-gradient-to-b from-slate-950 to-slate-900 py-16 px-4 border-b border-slate-800 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
            Precision & Executive Styling
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">
            Book Your Next Barber Experience Online
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
            Choose master grooming packages, select your preferred time slot, and manage your appointments through our dedicated client dashboard.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <main className="max-w-7xl mx-auto px-4 py-12 flex-grow">
        <h2 className="text-2xl font-bold text-white mb-8 text-center">Our Featured Services</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service._id || service.id || service.title}
              className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden hover:border-amber-500/50 transition flex flex-col shadow-xl"
            >
              <img
                src={service.imageUrl}
                alt={service.title}
                className="h-44 w-full object-cover"
              />
              <div className="p-5 flex flex-col flex-grow">
                <span className="text-xs font-bold text-amber-400 tracking-wider uppercase mb-1">
                  {service.category}
                </span>
                <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                <p className="text-xs text-slate-400 mb-4 flex-grow leading-relaxed">{service.description}</p>
                <div className="flex justify-between items-center pt-4 border-t border-slate-700">
                  <div>
                    <span className="text-xl font-black text-white">${service.price}</span>
                    <span className="text-xs text-slate-400 block">{service.durationMins} mins</span>
                  </div>
                  <button
                    onClick={() => {
                      if (!user) {
                        alert('Please sign in or create an account to schedule an appointment!');
                        window.location.href = '/login';
                        return;
                      }
                      setSelectedService(service);
                    }}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs transition"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Booking Modal */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl max-w-lg w-full p-6 relative shadow-2xl">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white text-lg font-bold"
            >
              ✕
            </button>
            <h2 className="text-xl font-bold text-white mb-1">Schedule Appointment</h2>
            <p className="text-amber-400 font-semibold text-sm mb-4">
              {selectedService.title} — ${selectedService.price} ({selectedService.durationMins} mins)
            </p>

            <form onSubmit={handleCreateBooking} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Appointment Date</label>
                <input
                  type="date"
                  required
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Time Slot</label>
                <select
                  value={bookingTime}
                  onChange={(e) => setBookingTime(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                >
                  <option>09:00 AM</option>
                  <option>10:00 AM</option>
                  <option>11:30 AM</option>
                  <option>02:00 PM</option>
                  <option>03:30 PM</option>
                  <option>05:00 PM</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Special Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Hair cut style, fade details, etc."
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-lg text-sm transition"
              >
                {loading ? 'Processing...' : 'Confirm Appointment'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-6 text-center text-xs text-slate-400">
        <p>© 2026 Trim & Style Barber & Salon Booking Platform..</p>
      </footer>
    </div>
  );
}