import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BookingState, Booking } from '@/types';
import { useAuthStore } from '@/lib/store';

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      currentBooking: null,
      bookings: [],

      createBooking: (bookingData) => {
        const user = useAuthStore.getState().user;
        if (!user) {
          return;
        }

        const booking: Booking = {
          ...bookingData,
          id: crypto.randomUUID(),
          userId: user.id,
          status: 'pending',
        };

        set({ currentBooking: booking });
      },

      confirmBooking: async () => {
        const { currentBooking, bookings } = get();
        if (!currentBooking) {
          return false;
        }

        try {
          const response = await fetch('/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              roomId: currentBooking.roomId,
              checkIn: currentBooking.checkIn,
              checkOut: currentBooking.checkOut,
              guests: currentBooking.guests,
              status: 'confirmed',
            }),
          });

          if (!response.ok) {
            return false;
          }

          const data = await response.json();
          const confirmedBooking: Booking = {
            ...currentBooking,
            ...data.booking,
            status: 'confirmed',
          };

          set({
            bookings: [...bookings, confirmedBooking],
            currentBooking: null,
          });
          return true;
        } catch {
          return false;
        }
      },

      fetchBookings: async () => {
        const user = useAuthStore.getState().user;
        if (!user) {
          set({ bookings: [] });
          return;
        }

        try {
          const response = await fetch('/api/bookings?status=confirmed');
          if (!response.ok) {
            return;
          }

          const data = await response.json();
          set({ bookings: data.bookings ?? [] });
        } catch {
          // Keep current cached state on network/API failure.
        }
      },

      getBookings: async () => {
        await get().fetchBookings();
        return get().bookings;
      },
    }),
    {
      name: 'booking-storage',
    }
  )
);
