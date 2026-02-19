import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState } from '@/types';

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        try {
          const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
          });

          if (!response.ok) {
            return false;
          }

          const data = await response.json();
          set({ user: data.user, isAuthenticated: true });
          return true;
        } catch {
          return false;
        }
      },

      register: async (email: string, password: string, name: string) => {
        try {
          const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, name }),
          });

          if (!response.ok) {
            return false;
          }

          const data = await response.json();
          set({ user: data.user, isAuthenticated: true });
          return true;
        } catch {
          return false;
        }
      },

      logout: () => {
        fetch('/api/auth/logout', { method: 'POST' }).catch(() => undefined);
        set({ user: null, isAuthenticated: false });
      },

      markAsPaid: async () => {
        const { user } = get();
        if (!user) {
          return false;
        }

        try {
          const response = await fetch('/api/auth/mark-paid', {
            method: 'POST',
          });

          if (!response.ok) {
            return false;
          }

          const data = await response.json();
          set({ user: data.user ?? { ...user, paid: true } });
          return true;
        } catch {
          return false;
        }
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
