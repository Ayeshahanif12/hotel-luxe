import { NextResponse } from 'next/server';
import { getAllRooms } from '@/lib/server/rooms-store';
import { sanitizeText } from '@/lib/server/validation';

export async function GET(request: Request) {
  const rooms = await getAllRooms();
  const { searchParams } = new URL(request.url);
  const q = sanitizeText(searchParams.get('q') ?? '', 80).toLowerCase();
  const category = sanitizeText(searchParams.get('category') ?? 'all', 30).toLowerCase();
  const minPrice = Math.max(0, Number(searchParams.get('minPrice') ?? 0));
  const maxPrice = Math.max(minPrice, Number(searchParams.get('maxPrice') ?? 1500));
  const guests = Math.max(1, Number(searchParams.get('guests') ?? 1));

  const filtered = rooms.filter((room) => {
    const categoryMatch = category === 'all' || room.category === category;
    const priceMatch = room.price >= minPrice && room.price <= maxPrice;
    const guestsMatch = room.maxGuests >= guests;
    const keywordMatch =
      q === '' ||
      room.name.toLowerCase().includes(q) ||
      room.description.toLowerCase().includes(q) ||
      room.category.toLowerCase().includes(q) ||
      room.amenities.some((amenity) => amenity.toLowerCase().includes(q));

    return categoryMatch && priceMatch && guestsMatch && keywordMatch;
  });

  return NextResponse.json({
    count: filtered.length,
    rooms: filtered,
  });
}
