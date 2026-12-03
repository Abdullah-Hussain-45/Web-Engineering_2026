'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Booking {
  _id?: string;
  id?: string;
  serviceTitle: string;
  price: number;
  date: string;
  timeSlot: string;
  notes?: string;
  status: string;
  createdAt?: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const router = useRouter();

  useEffect(() => {
    const savedUser = localStorage.getItem('trim_user');
    if (!savedUser) {
      router.push('/login');
      return;
    }

    const parsedUser = JSON.parse(savedUser);
    setUser(parsedUser);
    fetchUserBookings(parsedUser.email);
  }, [router]);

  const fetchUserBookings = async (email: string) => {
    try {
      const res = await fetch(`/api/bookings?email=${encodeURIComponent(email)}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setBookings(data);
      }
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (id: string) => {
    if (!confirm('Are you sure you want to cancel this appointment?')) return;
    try {
      const res = await fetch(`/api/bookings?id=${id}`, { method: 'DELETE' });
      if (res.ok && user) {
        fetchUserBookings(user.email);
      }
    } catch (error) {
      alert('Failed to cancel appointment.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('trim_user');
    router.push('/login');
  };

  // Analytics Metrics
  const totalBookings = bookings.length;
  const activeBookings = bookings.filter((b) => b.status === 'Confirmed').length;
  const totalSpent = bookings.reduce((sum, b) => sum + (b.price || 0), 0);

  const filteredBookings = bookings.filter((b) => {
    if (filterStatus === 'all') return true;
    return b.status.toLowerCase() === filterStatus.toLowerCase();
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center">
        <p className="text-amber-400 font-semibold animate-pulse">Loading dashboard environment...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 pb-16">
      {/* Top Navbar */}
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Link href="/" className="text-2xl font-black text-amber-500 tracking-wider uppercase">
              Trim & Style
            </Link>
            <span className="text-xs bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-full border border-amber-500/20 font-semibold">
              Client Portal
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/" className="text-sm font-semibold text-slate-400 hover:text-white transition">
              Book New Service
            </Link>
            <div className="h-4 w-px bg-slate-700" />
            <span className="text-xs font-semibold text-amber-300 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
              {user?.name || user?.email}
            </span>
            <button
              onClick={handleLogout}
              className="text-xs font-bold text-red-400 hover:text-red-300 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 mt-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Client Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">
              Overview of your scheduled salon appointments, history, and booking activity.
            </p>
          </div>
          <Link
            href="/"
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm transition text-center shadow-lg shadow-amber-500/10"
          >
            + Schedule New Appointment
          </Link>
        </div>

        {/* Analytics Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-slate-800/80 border border-slate-700 p-6 rounded-2xl shadow-xl">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Appointments</span>
            <div className="text-3xl font-black text-white mt-2">{totalBookings}</div>
            <p className="text-xs text-slate-400 mt-1">Lifetime bookings made</p>
          </div>

          <div className="bg-slate-800/80 border border-slate-700 p-6 rounded-2xl shadow-xl">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Active Bookings</span>
            <div className="text-3xl font-black text-emerald-400 mt-2">{activeBookings}</div>
            <p className="text-xs text-slate-400 mt-1">Upcoming confirmed visits</p>
          </div>

          <div className="bg-slate-800/80 border border-slate-700 p-6 rounded-2xl shadow-xl">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Total Expenditure</span>
            <div className="text-3xl font-black text-amber-400 mt-2">${totalSpent.toFixed(2)}</div>
            <p className="text-xs text-slate-400 mt-1">Total invested in grooming</p>
          </div>
        </div>

        {/* Appointments Section */}
        <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-xl font-bold text-white">Scheduled Appointments</h2>

            {/* Filter Tabs */}
            <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-700 text-xs font-semibold">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-4 py-1.5 rounded-lg transition ${
                  filterStatus === 'all' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                All ({bookings.length})
              </button>
              <button
                onClick={() => setFilterStatus('confirmed')}
                className={`px-4 py-1.5 rounded-lg transition ${
                  filterStatus === 'confirmed' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Confirmed ({activeBookings})
              </button>
            </div>
          </div>

          {filteredBookings.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-slate-700 rounded-xl">
              <p className="text-slate-400 text-sm mb-4">No appointments found matching this filter.</p>
              <Link href="/" className="text-amber-400 font-bold text-xs hover:underline">
                Explore services and reserve a spot
              </Link>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredBookings.map((b) => (
                <div
                  key={b._id || b.id}
                  className="bg-slate-800 border border-slate-700 hover:border-slate-600 rounded-xl p-5 flex flex-wrap justify-between items-center gap-4 transition shadow-md"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-mono font-semibold">
                        {b.status || 'Confirmed'}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">ID: {(b._id || b.id || '').substring(0, 8)}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{b.serviceTitle}</h3>
                    <div className="text-xs text-slate-300 flex flex-wrap gap-4 pt-1">
                      <span>📅 <strong>Date:</strong> {b.date}</span>
                      <span>⏰ <strong>Time:</strong> {b.timeSlot}</span>
                      <span>💰 <strong>Price:</strong> ${b.price}</span>
                    </div>
                    {b.notes && (
                      <p className="text-xs text-slate-400 italic bg-slate-900/60 p-2 rounded border border-slate-700/50 mt-2">
                        Special Notes: "{b.notes}"
                      </p>
                    )}
                  </div>

                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleCancelBooking(b._id || b.id || '')}
                      className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 font-semibold px-4 py-2 rounded-lg text-xs transition"
                    >
                      Cancel Appointment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}