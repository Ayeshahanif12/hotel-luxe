'use client';

import React from 'react';
import Image from 'next/image';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import Link from 'next/link';

export default function AboutPage() {
  const stats = [
    { value: '25+', label: 'Years of Excellence' },
    { value: '150+', label: 'Luxury Rooms' },
    { value: '50+', label: 'Expert Staff' },
    { value: '98%', label: 'Guest Satisfaction' },
  ];

  const values = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Uncompromising Quality',
      description: 'Every detail of your stay is crafted to perfection, from the finest linens to world-class amenities.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: 'Genuine Hospitality',
      description: 'Our passion for service drives us to create memorable experiences that warm the heart.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Sustainable Luxury',
      description: 'We are committed to preserving the environment while delivering exceptional experiences.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Timeless Elegance',
      description: 'Where classic sophistication meets modern comfort in perfect harmony.',
    },
  ];

  const team = [
    {
      name: 'Victoria Sterling',
      role: 'General Manager',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    },
    {
      name: 'Alexander Chen',
      role: 'Head of Concierge',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    },
    {
      name: 'Isabella Martinez',
      role: 'Executive Chef',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    },
    {
      name: 'James Wellington',
      role: 'Director of Operations',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80"
            alt="Luxe Haven Hotel"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-midnight-900/70 via-midnight-900/50 to-midnight-900/80" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in">
            A Legacy of
            <span className="block mt-2 bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500 bg-clip-text text-transparent">
              Timeless Luxury
            </span>
          </h1>
          <p className="text-xl text-sand-100 max-w-2xl mx-auto animate-slide-up">
            For over 25 years, Luxe Haven has been the pinnacle of hospitality, 
            creating unforgettable moments for discerning travelers worldwide.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-midnight-900 dark:text-sand-50 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-midnight-600 dark:text-sand-300 leading-relaxed">
                <p>
                  Founded in 1999, Luxe Haven began as a modest boutique hotel with a grand vision: 
                  to redefine luxury hospitality by seamlessly blending timeless elegance with 
                  contemporary comfort.
                </p>
                <p>
                  Today, our collection of properties stands as sanctuaries where every detail 
                  tells a story of meticulous craftsmanship and unwavering dedication to excellence. 
                  From the sweeping lobbies adorned with curated art to the meticulously designed 
                  accommodations, every space reflects our commitment to creating extraordinary experiences.
                </p>
                <p>
                  But what truly sets us apart is our people. The warm smiles, the anticipatory service, 
                  the genuine care that transforms a stay into a cherished memory. This is the Luxe Haven 
                  promise—a promise we've honored for over two decades.
                </p>
              </div>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden animate-slide-up animation-delay-200">
              <Image
                src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80"
                alt="Luxury Interior"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-midnight-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="font-display text-4xl sm:text-5xl font-bold text-gold-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-sand-300 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-midnight-900 dark:text-sand-50 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-midnight-600 dark:text-sand-300 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={value.title}
                className="p-6 text-center animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-gold-100 dark:bg-gold-900/30 rounded-2xl flex items-center justify-center text-gold-600 dark:text-gold-400 mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="font-display text-xl font-semibold text-midnight-900 dark:text-sand-50 mb-3">
                  {value.title}
                </h3>
                <p className="text-midnight-600 dark:text-sand-300 text-sm">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-sand-50 dark:bg-midnight-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-midnight-900 dark:text-sand-50 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-midnight-600 dark:text-sand-300 max-w-2xl mx-auto">
              The dedicated professionals who make your experience extraordinary
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card
                key={member.name}
                className="overflow-hidden animate-slide-up group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-64">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-display text-xl font-semibold text-white mb-1">
                      {member.name}
                    </h3>
                    <p className="text-gold-400 text-sm">{member.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="p-12 bg-gradient-to-br from-gold-600 to-gold-500 border-0">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
              Experience Luxe Haven
            </h2>
            <p className="text-xl text-gold-50 mb-8">
              Book your stay today and discover what makes Luxe Haven a destination unlike any other.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/rooms">
                <Button variant="secondary" size="lg">
                  Browse Rooms
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-white text-gold-600 hover:bg-gold-50"
                >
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
