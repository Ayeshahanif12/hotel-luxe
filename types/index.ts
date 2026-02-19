export interface User {
  id: string;
  email: string;
  name: string;
  paid: boolean;
  role: 'user' | 'admin';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  markAsPaid: () => Promise<boolean>;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'deluxe' | 'suite' | 'presidential';
  rating: number;
  amenities: string[];
  maxGuests: number;
}

export interface Booking {
  id: string;
  userId: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export interface BookingState {
  currentBooking: Booking | null;
  bookings: Booking[];
  createBooking: (booking: Omit<Booking, 'id' | 'status' | 'userId'>) => void;
  confirmBooking: () => Promise<boolean>;
  fetchBookings: () => Promise<void>;
  getBookings: () => Promise<Booking[]>;
}
