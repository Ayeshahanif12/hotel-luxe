'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { useAuthStore } from '@/lib/store';
import { useBookingStore } from '@/lib/booking-store';
import { Room } from '@/types';

type CategoryFilter = 'all' | 'deluxe' | 'suite' | 'presidential';

export default function RoomsPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { createBooking } = useBookingStore();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1500]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredRooms, setFilteredRooms] = useState<Room[]>([]);
  const [allRoomsCount, setAllRoomsCount] = useState(0);
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [roomsError, setRoomsError] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q')?.trim() ?? '';
    setSearchTerm(q);
  }, []);

  useEffect(() => {
    let active = true;

    const fetchRooms = async () => {
      setLoadingRooms(true);
      setRoomsError('');

      try {
        const params = new URLSearchParams();
        if (searchTerm.trim()) {
          params.set('q', searchTerm.trim());
        }
        params.set('category', selectedCategory);
        params.set('minPrice', String(priceRange[0]));
        params.set('maxPrice', String(priceRange[1]));

        const response = await fetch(`/api/rooms?${params.toString()}`);
        if (!response.ok) {
          throw new Error('Failed to load rooms');
        }

        const data = await response.json();
        if (active) {
          setFilteredRooms(data.rooms ?? []);
        }
      } catch {
        if (active) {
          setRoomsError('Unable to load rooms right now.');
          setFilteredRooms([]);
        }
      } finally {
        if (active) {
          setLoadingRooms(false);
        }
      }
    };

    fetchRooms();
    return () => {
      active = false;
    };
  }, [selectedCategory, priceRange, searchTerm]);

  useEffect(() => {
    let active = true;

    const fetchRoomsCount = async () => {
      try {
        const response = await fetch('/api/rooms');
        if (!response.ok) {
          return;
        }

        const data = await response.json();
        if (active) {
          setAllRoomsCount(data.count ?? 0);
        }
      } catch {
        if (active) {
          setAllRoomsCount(0);
        }
      }
    };

    fetchRoomsCount();
    return () => {
      active = false;
    };
  }, []);

  const categories = [
    { value: 'all', label: 'All Rooms' },
    { value: 'deluxe', label: 'Deluxe' },
    { value: 'suite', label: 'Suite' },
    { value: 'presidential', label: 'Presidential' },
  ];

  const handleBookNow = (roomId: string) => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    const room = filteredRooms.find((r) => r.id === roomId);
    if (room) {
      // Create a booking with demo dates
      const checkIn = new Date();
      checkIn.setDate(checkIn.getDate() + 7);
      const checkOut = new Date(checkIn);
      checkOut.setDate(checkOut.getDate() + 3);

      createBooking({
        roomId: room.id,
        roomName: room.name,
        checkIn: checkIn.toISOString().split('T')[0],
        checkOut: checkOut.toISOString().split('T')[0],
        guests: 2,
        totalPrice: room.price * 3,
      });

      router.push('/payment');
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-midnight-900 dark:text-sand-50 mb-4">
            Our Exclusive Rooms
          </h1>
          <p className="text-lg sm:text-xl text-midnight-600 dark:text-sand-300 max-w-3xl mx-auto">
            Discover the perfect blend of luxury and comfort tailored to your preferences
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-80 animate-slide-up">
            <Card className="p-6 sticky top-24">
              <h3 className="font-display text-2xl font-bold text-midnight-900 dark:text-sand-50 mb-6">
                Filters
              </h3>

              {/* Category Filter */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-midnight-800 dark:text-sand-200 mb-3">
                  Search Rooms
                </label>
                <input
                  type="text"
                  placeholder="Type keyword (ocean, suite, balcony...)"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-sand-50 dark:bg-midnight-800 border-2 border-sand-200 dark:border-midnight-700 text-midnight-800 dark:text-sand-100 placeholder:text-midnight-500 dark:placeholder:text-sand-400 focus:border-gold-500 focus:outline-none transition-all"
                />
              </div>

              {/* Category Filter */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-midnight-800 dark:text-sand-200 mb-3">
                  Room Category
                </label>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.value}
                      onClick={() => setSelectedCategory(category.value as CategoryFilter)}
                      className={`
                        w-full px-4 py-3 rounded-lg text-left font-medium transition-all
                        ${
                          selectedCategory === category.value
                            ? 'bg-gold-500 text-white shadow-lg shadow-gold-500/30'
                            : 'bg-sand-50 dark:bg-midnight-800 text-midnight-700 dark:text-sand-300 hover:bg-sand-100 dark:hover:bg-midnight-700'
                        }
                      `}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-midnight-800 dark:text-sand-200 mb-3">
                  Price Range
                </label>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="1500"
                    step="50"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full h-2 bg-sand-200 dark:bg-midnight-700 rounded-lg appearance-none cursor-pointer accent-gold-500"
                  />
                  <div className="flex items-center justify-between text-sm text-midnight-600 dark:text-sand-400">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}+</span>
                  </div>
                </div>
              </div>

              {/* Results Count */}
              <div className="pt-6 border-t border-sand-200 dark:border-midnight-700">
                <p className="text-sm text-midnight-600 dark:text-sand-400">
                  Showing <span className="font-semibold text-gold-600 dark:text-gold-400">{filteredRooms.length}</span> of {allRoomsCount} rooms
                </p>
              </div>
            </Card>
          </aside>

          {/* Rooms Grid */}
          <div className="flex-1">
            {loadingRooms ? (
              <Card className="p-12 text-center">
                <p className="text-midnight-600 dark:text-sand-300">Loading rooms...</p>
              </Card>
            ) : roomsError ? (
              <Card className="p-12 text-center">
                <p className="text-red-600 dark:text-red-400">{roomsError}</p>
              </Card>
            ) : filteredRooms.length === 0 ? (
              <Card className="p-12 text-center">
                <div className="w-16 h-16 bg-sand-100 dark:bg-midnight-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-midnight-400 dark:text-sand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-bold text-midnight-900 dark:text-sand-50 mb-2">
                  No rooms found
                </h3>
                <p className="text-midnight-600 dark:text-sand-300">
                  Try adjusting your filters to see more options
                </p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredRooms.map((room, index) => (
                  <Card
                    key={room.id}
                    id={room.id}
                    hover
                    className="group animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="relative h-72 overflow-hidden">
                      <Image
                        src={room.image}
                        alt={room.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/60 to-transparent" />
                      <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                        <span className="px-3 py-1 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-semibold rounded-full uppercase">
                          {room.category}
                        </span>
                        <span className="px-4 py-2 bg-gold-500 text-white font-bold rounded-full shadow-lg">
                          ${room.price}/night
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="font-display text-2xl font-bold text-white mb-1">
                          {room.name}
                        </h3>
                        <div className="flex items-center gap-1 text-gold-400">
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                          <span className="text-sm font-semibold text-white">
                            {room.rating} / 5.0
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="text-midnight-600 dark:text-sand-300 mb-4 line-clamp-2">
                        {room.description}
                      </p>

                      <div className="mb-4">
                        <p className="text-sm font-semibold text-midnight-800 dark:text-sand-200 mb-2">
                          Amenities
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {room.amenities.map((amenity) => (
                            <span
                              key={amenity}
                              className="px-3 py-1 bg-sand-100 dark:bg-midnight-800 text-midnight-700 dark:text-sand-300 text-xs rounded-full"
                            >
                              {amenity}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-sand-200 dark:border-midnight-700">
                        <div className="text-sm">
                          <span className="text-midnight-600 dark:text-sand-400">Max Guests: </span>
                          <span className="font-semibold text-midnight-900 dark:text-sand-50">
                            {room.maxGuests}
                          </span>
                        </div>
                        <Button onClick={() => handleBookNow(room.id)}>
                          Book Now
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
