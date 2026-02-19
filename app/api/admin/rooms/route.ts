import { NextRequest, NextResponse } from 'next/server';
import { getSessionFromRequest } from '@/lib/server/auth';
import { createRoom, getAllRooms } from '@/lib/server/rooms-store';
import { isJsonRequest, sanitizeText } from '@/lib/server/validation';
import { Room } from '@/types';

type CreateRoomBody = {
  name?: string;
  description?: string;
  price?: number;
  image?: string;
  category?: Room['category'];
  rating?: number;
  amenities?: string[];
  maxGuests?: number;
};

const validateRoomPayload = (body: CreateRoomBody) => {
  const name = sanitizeText(body.name ?? '', 120);
  const description = sanitizeText(body.description ?? '', 600);
  const image = sanitizeText(body.image ?? '', 500);
  const category = body.category;
  const price = Number(body.price);
  const rating = Number(body.rating);
  const maxGuests = Number(body.maxGuests);
  const amenities = Array.isArray(body.amenities)
    ? body.amenities.map((item) => sanitizeText(String(item), 60)).filter(Boolean)
    : [];

  const validCategory = category === 'deluxe' || category === 'suite' || category === 'presidential';

  if (!name || !description || !image || !validCategory || !Number.isFinite(price) || price <= 0) {
    return null;
  }
  if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
    return null;
  }
  if (!Number.isFinite(maxGuests) || maxGuests < 1) {
    return null;
  }
  if (amenities.length === 0) {
    return null;
  }

  return {
    name,
    description,
    price,
    image,
    category,
    rating,
    amenities,
    maxGuests,
  } as Omit<Room, 'id'>;
};

export async function GET(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }

  const rooms = await getAllRooms();
  return NextResponse.json({ count: rooms.length, rooms });
}

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }
  if (!isJsonRequest(request.headers.get('content-type'))) {
    return NextResponse.json({ error: 'Content-Type must be application/json.' }, { status: 415 });
  }

  const body = (await request.json()) as CreateRoomBody;
  const payload = validateRoomPayload(body);
  if (!payload) {
    return NextResponse.json({ error: 'Invalid room payload.' }, { status: 400 });
  }

  const room = await createRoom(payload);
  return NextResponse.json({ room }, { status: 201 });
}
