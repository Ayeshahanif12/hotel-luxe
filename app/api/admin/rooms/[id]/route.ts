import { NextRequest, NextResponse } from 'next/server';
import { getSessionFromRequest } from '@/lib/server/auth';
import { deleteRoom, updateRoom } from '@/lib/server/rooms-store';
import { isJsonRequest, sanitizeText } from '@/lib/server/validation';
import { Room } from '@/types';

type UpdateRoomBody = Partial<Omit<Room, 'id'>>;

const sanitizeUpdatePayload = (body: UpdateRoomBody): Partial<Omit<Room, 'id'>> | null => {
  const payload: Partial<Omit<Room, 'id'>> = {};

  if (body.name !== undefined) {
    const name = sanitizeText(String(body.name), 120);
    if (!name) return null;
    payload.name = name;
  }
  if (body.description !== undefined) {
    const description = sanitizeText(String(body.description), 600);
    if (!description) return null;
    payload.description = description;
  }
  if (body.image !== undefined) {
    const image = sanitizeText(String(body.image), 500);
    if (!image) return null;
    payload.image = image;
  }
  if (body.category !== undefined) {
    const category = body.category;
    if (category !== 'deluxe' && category !== 'suite' && category !== 'presidential') return null;
    payload.category = category;
  }
  if (body.price !== undefined) {
    const price = Number(body.price);
    if (!Number.isFinite(price) || price <= 0) return null;
    payload.price = price;
  }
  if (body.rating !== undefined) {
    const rating = Number(body.rating);
    if (!Number.isFinite(rating) || rating < 0 || rating > 5) return null;
    payload.rating = rating;
  }
  if (body.maxGuests !== undefined) {
    const maxGuests = Number(body.maxGuests);
    if (!Number.isFinite(maxGuests) || maxGuests < 1) return null;
    payload.maxGuests = maxGuests;
  }
  if (body.amenities !== undefined) {
    if (!Array.isArray(body.amenities)) return null;
    const amenities = body.amenities
      .map((item) => sanitizeText(String(item), 60))
      .filter(Boolean);
    if (amenities.length === 0) return null;
    payload.amenities = amenities;
  }

  return payload;
};

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getSessionFromRequest(request);
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }
  if (!isJsonRequest(request.headers.get('content-type'))) {
    return NextResponse.json({ error: 'Content-Type must be application/json.' }, { status: 415 });
  }

  const body = (await request.json()) as UpdateRoomBody;
  const payload = sanitizeUpdatePayload(body);
  if (!payload || Object.keys(payload).length === 0) {
    return NextResponse.json({ error: 'Invalid update payload.' }, { status: 400 });
  }

  const room = await updateRoom(params.id, payload);
  if (!room) {
    return NextResponse.json({ error: 'Room not found.' }, { status: 404 });
  }

  return NextResponse.json({ room });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getSessionFromRequest(request);
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }

  const removed = await deleteRoom(params.id);
  if (!removed) {
    return NextResponse.json({ error: 'Room not found.' }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
