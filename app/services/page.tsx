'use client';

import React from 'react';
import Image from 'next/image';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      id: 'spa',
      title: 'World-Class Spa',
      description: 'Rejuvenate your body and mind at our award-winning spa, featuring signature treatments, thermal pools, and holistic wellness programs.',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
      features: ['Signature Massages', 'Thermal Suites', 'Beauty Treatments', 'Wellness Programs'],
      price: 'From $150',
    },
    {
      id: 'dining',
      title: 'Fine Dining',
      description: 'Experience culinary excellence at our restaurants, where world-renowned chefs craft exquisite dishes using the finest local and international ingredients.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
      features: ['Michelin-Star Restaurant', 'Rooftop Lounge', 'Private Dining', 'Chef\'s Table'],
      price: 'From $75',
    },
    {
      id: 'fitness',
      title: 'Fitness Center',
      description: 'Maintain your wellness routine at our state-of-the-art fitness center, equipped with the latest equipment and offering personalized training sessions.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
      features: ['24/7 Access', 'Personal Training', 'Yoga Studio', 'Olympic Pool'],
      price: 'Complimentary',
    },
    {
      id: 'concierge',
      title: 'Concierge Services',
      description: 'Our dedicated concierge team is at your service to curate personalized experiences, from private tours to exclusive reservations.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
      features: ['Airport Transfers', 'Private Tours', 'Restaurant Reservations', 'Event Tickets'],
      price: 'Varies',
    },
    {
      id: 'events',
      title: 'Event Spaces',
      description: 'Host unforgettable events in our elegant venues, perfect for weddings, corporate gatherings, and special celebrations.',
      image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80',
      features: ['Ballroom', 'Meeting Rooms', 'Wedding Chapel', 'Outdoor Terrace'],
      price: 'From $2,500',
    },
    {
      id: 'pool',
      title: 'Pool & Beach',
      description: 'Escape to paradise at our stunning pool and beach facilities, offering luxury cabanas, water sports, and impeccable service.',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
      features: ['Infinity Pool', 'Private Beach', 'Water Sports', 'Pool Bar'],
      price: 'Complimentary',
    },
  ];

  const amenities = [
    { icon: '📶', name: 'High-Speed WiFi', description: 'Complimentary throughout the property' },
    { icon: '🅿️', name: 'Valet Parking', description: '24/7 valet and self-parking available' },
    { icon: '🧺', name: 'Laundry Service', description: 'Same-day dry cleaning and laundry' },
    { icon: '✈️', name: 'Airport Transfer', description: 'Luxury vehicle transfers available' },
    { icon: '🐕', name: 'Pet Friendly', description: 'Select rooms accommodate pets' },
    { icon: '🛎️', name: '24/7 Room Service', description: 'In-room dining anytime' },
    { icon: '💼', name: 'Business Center', description: 'Full business services available' },
    { icon: '🚗', name: 'Limousine Service', description: 'Luxury car rentals and chauffeur' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80"
            alt="Luxe Haven Services"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-midnight-900/70 via-midnight-900/50 to-midnight-900/80" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in">
            Our Services
            <span className="block mt-2 bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500 bg-clip-text text-transparent">
              & Amenities
            </span>
          </h1>
          <p className="text-xl text-sand-100 max-w-2xl mx-auto animate-slide-up">
            Discover a world of luxury designed to exceed your every expectation
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-midnight-900 dark:text-sand-50 mb-4">
              Experience Excellence
            </h2>
            <p className="text-lg text-midnight-600 dark:text-sand-300 max-w-2xl mx-auto">
              From relaxation to adventure, we offer an array of services to make your stay extraordinary
            </p>
          </div>

          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`relative h-[400px] rounded-2xl overflow-hidden animate-slide-up ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/40 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="px-4 py-2 bg-gold-500 text-white font-semibold rounded-full text-sm">
                      {service.price}
                    </span>
                  </div>
                </div>
                
                <div className={`animate-slide-up ${index % 2 === 1 ? 'lg:order-1' : ''}`}
                     style={{ animationDelay: '200ms' }}>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-midnight-900 dark:text-sand-50 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-lg text-midnight-600 dark:text-sand-300 mb-6">
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-midnight-700 dark:text-sand-200">
                        <svg className="w-5 h-5 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline">
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-sand-50 dark:bg-midnight-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-midnight-900 dark:text-sand-50 mb-4">
              Premium Amenities
            </h2>
            <p className="text-lg text-midnight-600 dark:text-sand-300 max-w-2xl mx-auto">
              Thoughtful conveniences designed for your comfort
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {amenities.map((amenity, index) => (
              <Card
                key={amenity.name}
                className="p-6 text-center animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="text-4xl mb-4">{amenity.icon}</div>
                <h3 className="font-display text-lg font-semibold text-midnight-900 dark:text-sand-50 mb-2">
                  {amenity.name}
                </h3>
                <p className="text-midnight-600 dark:text-sand-300 text-sm">
                  {amenity.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="p-12 bg-gradient-to-br from-midnight-900 to-midnight-800 text-white border-0">
            <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
              Luxe Haven Membership
            </h2>
            <p className="text-xl text-sand-200 mb-8 max-w-2xl mx-auto">
              Unlock exclusive benefits, priority reservations, and personalized service with our membership program.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg">
                  Become a Member
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-midnight-900">
                  Contact Us
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
