import { Booking, User } from '@/types';

export type StoredUser = User & {
  passwordHash: string;
};

export const mockUsers: StoredUser[] = [];
export const mockBookings: Booking[] = [];

export const findUserByEmail = (email: string) => {
  return mockUsers.find((user) => user.email.toLowerCase() === email.toLowerCase()) ?? null;
};

export const upsertUser = (payload: Omit<StoredUser, 'id'>) => {
  const existing = findUserByEmail(payload.email);
  if (existing) {
    Object.assign(existing, payload);
    return existing;
  }

  const nextUser: StoredUser = {
    id: crypto.randomUUID(),
    ...payload,
  };
  mockUsers.push(nextUser);
  return nextUser;
};
