'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { useAuthStore } from '@/lib/store';
import { useBookingStore } from '@/lib/booking-store';
import { rooms } from '@/lib/data';

export default function PaymentPage() {
  const router = useRouter();
  const { isAuthenticated, user, markAsPaid } = useAuthStore();
  const { currentBooking, confirmBooking } = useBookingStore();
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  });
  const [processing, setProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (user?.paid) {
      router.push('/dashboard');
      return;
    }

    if (!currentBooking) {
      router.push('/rooms');
    }
  }, [isAuthenticated, user, currentBooking, router]);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError('');
    setProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Persist payment and booking confirmation through API-backed stores.
    const paid = await markAsPaid();
    const confirmed = await confirmBooking();

    if (!paid || !confirmed) {
      setProcessing(false);
      setPaymentError('Payment completed but booking sync failed. Please try again.');
      return;
    }

    setProcessing(false);
    setShowSuccess(true);

    setTimeout(() => {
      router.push('/dashboard');
    }, 2000);
  };

  if (!currentBooking) {
    return null;
  }

  const room = rooms.find((r) => r.id === currentBooking.roomId);
  const nights = Math.ceil(
    (new Date(currentBooking.checkOut).getTime() - new Date(currentBooking.checkIn).getTime()) /
      (1000 * 60 * 60 * 24)
  );

  if (showSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-20">
        <Card className="max-w-md w-full p-8 text-center animate-scale-in">
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="font-display text-3xl font-bold text-midnight-900 dark:text-sand-50 mb-3">
            Payment Successful!
          </h2>
          <p className="text-midnight-600 dark:text-sand-300 mb-2">
            Your booking has been confirmed.
          </p>
          <p className="text-sm text-gold-600 dark:text-gold-400 font-medium">
            Redirecting to your dashboard...
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-midnight-900 dark:text-sand-50 mb-4">
            Complete Your Booking
          </h1>
          <p className="text-lg text-midnight-600 dark:text-sand-300">
            You're just one step away from your luxury experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Payment Form */}
          <div className="animate-slide-up">
            <Card className="p-8">
              <h2 className="font-display text-2xl font-bold text-midnight-900 dark:text-sand-50 mb-6">
                Payment Details
              </h2>

              <form onSubmit={handlePayment} className="space-y-6">
                <Input
                  label="Card Number"
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={paymentData.cardNumber}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\s/g, '');
                    if (value.length <= 16 && /^\d*$/.test(value)) {
                      const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
                      setPaymentData({ ...paymentData, cardNumber: formatted });
                    }
                  }}
                  required
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  }
                />

                <Input
                  label="Cardholder Name"
                  type="text"
                  placeholder="John Doe"
                  value={paymentData.cardName}
                  onChange={(e) => setPaymentData({ ...paymentData, cardName: e.target.value })}
                  required
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  }
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Expiry Date"
                    type="text"
                    placeholder="MM/YY"
                    value={paymentData.expiryDate}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, '');
                      if (value.length >= 2) {
                        value = value.slice(0, 2) + '/' + value.slice(2, 4);
                      }
                      setPaymentData({ ...paymentData, expiryDate: value });
                    }}
                    maxLength={5}
                    required
                  />

                  <Input
                    label="CVV"
                    type="text"
                    placeholder="123"
                    value={paymentData.cvv}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      if (value.length <= 3) {
                        setPaymentData({ ...paymentData, cvv: value });
                      }
                    }}
                    maxLength={3}
                    required
                  />
                </div>

                <div className="pt-6 space-y-4">
                  <div className="flex items-center gap-2 text-sm text-midnight-600 dark:text-sand-400">
                    <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span>Your payment information is secure and encrypted</span>
                  </div>

                  <Button type="submit" size="lg" className="w-full" loading={processing}>
                    {processing ? 'Processing Payment...' : `Pay $${currentBooking.totalPrice}`}
                  </Button>
                  {paymentError && (
                    <p className="text-sm text-red-600 dark:text-red-400">{paymentError}</p>
                  )}
                </div>
              </form>

              <div className="mt-6 flex items-center justify-center gap-4 pt-6 border-t border-sand-200 dark:border-midnight-700">
                <span className="text-sm text-midnight-500 dark:text-sand-400">Secured by</span>
                <div className="flex gap-3">
                  <div className="w-12 h-8 bg-sand-100 dark:bg-midnight-800 rounded flex items-center justify-center">
                    <span className="text-xs font-bold text-midnight-700 dark:text-sand-300">VISA</span>
                  </div>
                  <div className="w-12 h-8 bg-sand-100 dark:bg-midnight-800 rounded flex items-center justify-center">
                    <span className="text-xs font-bold text-midnight-700 dark:text-sand-300">MC</span>
                  </div>
                  <div className="w-12 h-8 bg-sand-100 dark:bg-midnight-800 rounded flex items-center justify-center">
                    <span className="text-xs font-bold text-midnight-700 dark:text-sand-300">AMEX</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="animate-slide-up animation-delay-200">
            <Card className="p-8 sticky top-24">
              <h2 className="font-display text-2xl font-bold text-midnight-900 dark:text-sand-50 mb-6">
                Booking Summary
              </h2>

              {room && (
                <div className="space-y-6">
                  <div className="relative h-48 rounded-xl overflow-hidden">
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-semibold text-midnight-900 dark:text-sand-50 mb-1">
                      {room.name}
                    </h3>
                    <div className="flex items-center gap-1 text-gold-500">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                      <span className="text-sm font-semibold text-midnight-900 dark:text-sand-50">
                        {room.rating} Rating
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 py-6 border-y border-sand-200 dark:border-midnight-700">
                    <div className="flex justify-between text-sm">
                      <span className="text-midnight-600 dark:text-sand-400">Check-in</span>
                      <span className="font-semibold text-midnight-900 dark:text-sand-50">
                        {new Date(currentBooking.checkIn).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-midnight-600 dark:text-sand-400">Check-out</span>
                      <span className="font-semibold text-midnight-900 dark:text-sand-50">
                        {new Date(currentBooking.checkOut).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-midnight-600 dark:text-sand-400">Guests</span>
                      <span className="font-semibold text-midnight-900 dark:text-sand-50">
                        {currentBooking.guests} {currentBooking.guests === 1 ? 'Guest' : 'Guests'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-midnight-600 dark:text-sand-400">Nights</span>
                      <span className="font-semibold text-midnight-900 dark:text-sand-50">
                        {nights}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-midnight-600 dark:text-sand-400">
                        ${room.price} × {nights} nights
                      </span>
                      <span className="text-midnight-900 dark:text-sand-50">
                        ${room.price * nights}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-midnight-600 dark:text-sand-400">Service fee</span>
                      <span className="text-midnight-900 dark:text-sand-50">$50</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-midnight-600 dark:text-sand-400">Taxes</span>
                      <span className="text-midnight-900 dark:text-sand-50">
                        ${Math.round(room.price * nights * 0.1)}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t-2 border-midnight-900 dark:border-gold-500">
                    <span className="font-display text-xl font-bold text-midnight-900 dark:text-sand-50">
                      Total
                    </span>
                    <span className="font-display text-2xl font-bold text-gold-600 dark:text-gold-400">
                      ${currentBooking.totalPrice}
                    </span>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
