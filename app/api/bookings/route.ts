import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import { rooms } from '@/lib/data';
import { mockBookings } from '@/lib/server/mock-db';
import { getSessionFromRequest } from '@/lib/server/auth';
import { getDb } from '@/lib/server/mongodb';
import { Booking } from '@/types';
import { isJsonRequest, isValidIsoDate } from '@/lib/server/validation';

type CreateBookingBody = {
  roomId?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  status?: Booking['status'];
};

const getNights = (checkIn: string, checkOut: string) => {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = end.getTime() - start.getTime();
  return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
};

export async function GET(request: NextRequest) {
  const sessionUser = await getSessionFromRequest(request);
  if (!sessionUser) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const userId = sessionUser.id;

  const db = await getDb();
  if (db) {
    const bookingsCollection = db.collection('bookings');
    const query: { status?: string; userId?: string } = {};
    if (status) query.status = status;
    if (userId) query.userId = userId;
    const bookingsFromDb = await bookingsCollection.find(query).toArray();
    const bookings: Booking[] = bookingsFromDb.map((booking) => ({
      id: booking._id.toHexString(),
      userId: String(booking.userId),
      roomId: String(booking.roomId),
      roomName: String(booking.roomName),
      checkIn: String(booking.checkIn),
      checkOut: String(booking.checkOut),
      guests: Number(booking.guests),
      totalPrice: Number(booking.totalPrice),
      status: booking.status as Booking['status'],
    }));

    return NextResponse.json({
      count: bookings.length,
      bookings,
    });
  }

  const bookings = mockBookings.filter((booking) => {
    const statusMatch = !status || booking.status === status;
    const userMatch = !userId || booking.userId === userId;
    return statusMatch && userMatch;
  });

  return NextResponse.json({
    count: bookings.length,
    bookings,
  });
}

export async function POST(request: NextRequest) {
  const sessionUser = await getSessionFromRequest(request);
  if (!sessionUser) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }
  if (!isJsonRequest(request.headers.get('content-type'))) {
    return NextResponse.json({ error: 'Content-Type must be application/json.' }, { status: 415 });
  }

  const body = (await request.json()) as CreateBookingBody;
  const userId = sessionUser.id;
  const roomId = body.roomId?.trim();
  const checkIn = body.checkIn?.trim();
  const checkOut = body.checkOut?.trim();
  const guests = Number(body.guests ?? 1);
  const status: Booking['status'] = body.status === 'confirmed' ? 'confirmed' : 'pending';

  if (!roomId || !checkIn || !checkOut || !Number.isFinite(guests) || guests < 1) {
    return NextResponse.json(
      { error: 'roomId, checkIn, checkOut and guests are required.' },
      { status: 400 }
    );
  }
  if (!isValidIsoDate(checkIn) || !isValidIsoDate(checkOut)) {
    return NextResponse.json({ error: 'Invalid date format. Use YYYY-MM-DD.' }, { status: 400 });
  }

  const room = rooms.find((value) => value.id === roomId);
  if (!room) {
    return NextResponse.json({ error: 'Room not found.' }, { status: 404 });
  }

  if (guests > room.maxGuests) {
    return NextResponse.json(
      { error: `Maximum guests for this room is ${room.maxGuests}.` },
      { status: 400 }
    );
  }

  const nights = getNights(checkIn, checkOut);
  const booking: Booking = {
    id: crypto.randomUUID(),
    userId,
    roomId: room.id,
    roomName: room.name,
    checkIn,
    checkOut,
    guests,
    totalPrice: room.price * nights,
    status,
  };

  const db = await getDb();
  if (db) {
    const bookingsCollection = db.collection('bookings');
    const result = await bookingsCollection.insertOne({
      roomId: booking.roomId,
      userId: booking.userId,
      roomName: booking.roomName,
      checkIn: booking.checkIn,
      checkOut: booking.checkOut,
      guests: booking.guests,
      totalPrice: booking.totalPrice,
      status: booking.status,
      createdAt: new Date(),
    });

    return NextResponse.json(
      {
        booking: {
          ...booking,
          id: result.insertedId.toHexString(),
        },
      },
      { status: 201 }
    );
  }

  mockBookings.push(booking);
  return NextResponse.json({ booking }, { status: 201 });
}
