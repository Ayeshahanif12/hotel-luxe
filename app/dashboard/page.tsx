'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useAuthStore } from '@/lib/store';
import { useBookingStore } from '@/lib/booking-store';
import { rooms } from '@/lib/data';

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();
  const { bookings, fetchBookings } = useBookingStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (!user?.paid) {
      router.push('/payment');
      return;
    }

    fetchBookings();
  }, [isAuthenticated, user, router, fetchBookings]);

  if (!isAuthenticated || !user?.paid) {
    return null;
  }

  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed');

  const hotelNews = [
    {
      id: '1',
      title: 'New Spa Facilities Opening',
      date: 'Feb 10, 2026',
      description: 'Experience ultimate relaxation with our new state-of-the-art spa facilities.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&q=80',
    },
    {
      id: '2',
      title: 'Michelin-Star Chef Joining',
      date: 'Feb 8, 2026',
      description: 'Renowned chef Marcus Chen brings his culinary expertise to our restaurant.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80',
    },
    {
      id: '3',
      title: 'Exclusive Member Events',
      date: 'Feb 5, 2026',
      description: 'Join us for wine tasting evenings and cultural performances this month.',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&q=80',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-12 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-midnight-900 dark:text-sand-50 mb-2">
                Welcome back, {user.name}!
              </h1>
              <p className="text-lg text-midnight-600 dark:text-sand-300">
                Manage your bookings and explore exclusive benefits
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-6 py-3 bg-gradient-to-r from-gold-600 to-gold-500 rounded-xl shadow-lg shadow-gold-500/30">
                <div className="flex items-center gap-2 text-white">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-semibold">Premium Member</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 animate-slide-up">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-midnight-600 dark:text-sand-400 mb-1">Total Bookings</p>
                <p className="font-display text-3xl font-bold text-midnight-900 dark:text-sand-50">
                  {confirmedBookings.length}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="p-6 animate-slide-up animation-delay-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-midnight-600 dark:text-sand-400 mb-1">Loyalty Points</p>
                <p className="font-display text-3xl font-bold text-midnight-900 dark:text-sand-50">
                  {confirmedBookings.length * 150}
                </p>
              </div>
              <div className="w-12 h-12 bg-gold-100 dark:bg-gold-900/30 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-gold-600 dark:text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
            </div>
          </Card>

          <Card className="p-6 animate-slide-up animation-delay-400">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-midnight-600 dark:text-sand-400 mb-1">Member Since</p>
                <p className="font-display text-3xl font-bold text-midnight-900 dark:text-sand-50">
                  2026
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* My Bookings */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl font-bold text-midnight-900 dark:text-sand-50">
                My Bookings
              </h2>
              <Button onClick={() => router.push('/rooms')}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                New Booking
              </Button>
            </div>

            {confirmedBookings.length === 0 ? (
              <Card className="p-12 text-center">
                <div className="w-16 h-16 bg-sand-100 dark:bg-midnight-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-midnight-400 dark:text-sand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-bold text-midnight-900 dark:text-sand-50 mb-2">
                  No bookings yet
                </h3>
                <p className="text-midnight-600 dark:text-sand-300 mb-6">
                  Start your luxury journey by booking your first stay
                </p>
                <Button onClick={() => router.push('/rooms')}>
                  Browse Rooms
                </Button>
              </Card>
            ) : (
              <div className="space-y-4">
                {confirmedBookings.map((booking, index) => {
                  const room = rooms.find((r) => r.id === booking.roomId);
                  if (!room) return null;

                  return (
                    <Card
                      key={booking.id}
                      className="overflow-hidden animate-slide-up"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex flex-col sm:flex-row">
                        <div className="relative w-full sm:w-48 h-48 sm:h-auto">
                          <Image
                            src={room.image}
                            alt={room.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="font-display text-xl font-semibold text-midnight-900 dark:text-sand-50 mb-1">
                                {booking.roomName}
                              </h3>
                              <div className="flex items-center gap-1 text-gold-500">
                                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <span className="text-sm font-semibold text-midnight-900 dark:text-sand-50">
                                  {room.rating}
                                </span>
                              </div>
                            </div>
                            <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold rounded-full">
                              Confirmed
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                              <p className="text-xs text-midnight-600 dark:text-sand-400 mb-1">Check-in</p>
                              <p className="text-sm font-semibold text-midnight-900 dark:text-sand-50">
                                {new Date(booking.checkIn).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                })}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-midnight-600 dark:text-sand-400 mb-1">Check-out</p>
                              <p className="text-sm font-semibold text-midnight-900 dark:text-sand-50">
                                {new Date(booking.checkOut).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                })}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-midnight-600 dark:text-sand-400 mb-1">Guests</p>
                              <p className="text-sm font-semibold text-midnight-900 dark:text-sand-50">
                                {booking.guests}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-midnight-600 dark:text-sand-400 mb-1">Total</p>
                              <p className="text-sm font-semibold text-gold-600 dark:text-gold-400">
                                ${booking.totalPrice}
                              </p>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              View Details
                            </Button>
                            <Button size="sm" variant="ghost">
                              Manage Booking
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>

          {/* Hotel Updates */}
          <div className="space-y-6">
            <h2 className="font-display text-3xl font-bold text-midnight-900 dark:text-sand-50">
              Latest Updates
            </h2>

            <div className="space-y-4">
              {hotelNews.map((news, index) => (
                <Card
                  key={news.id}
                  className="overflow-hidden animate-slide-up"
                  style={{ animationDelay: `${(index + 2) * 100}ms` }}
                >
                  <div className="relative h-32">
                    <Image
                      src={news.image}
                      alt={news.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-gold-600 dark:text-gold-400 font-medium mb-1">
                      {news.date}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-midnight-900 dark:text-sand-50 mb-2">
                      {news.title}
                    </h3>
                    <p className="text-sm text-midnight-600 dark:text-sand-300 line-clamp-2">
                      {news.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
