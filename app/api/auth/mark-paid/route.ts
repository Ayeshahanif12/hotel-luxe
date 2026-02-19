import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import { ObjectId } from 'mongodb';
import { mockUsers } from '@/lib/server/mock-db';
import {
  createSessionToken,
  getSessionCookieConfig,
  getSessionFromRequest,
} from '@/lib/server/auth';
import { getDb } from '@/lib/server/mongodb';
import { User } from '@/types';

export async function POST(request: NextRequest) {
  const sessionUser = await getSessionFromRequest(request);
  if (!sessionUser) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const db = await getDb();
  let updatedUser: User = { ...sessionUser, paid: true };

  if (db) {
    const usersCollection = db.collection('users');
    const userId = sessionUser.id;

    if (!ObjectId.isValid(userId)) {
      return NextResponse.json({ error: 'Invalid session user id.' }, { status: 400 });
    }

    await usersCollection.updateOne({ _id: new ObjectId(userId) }, { $set: { paid: true } });
  } else {
    const localUser = mockUsers.find((u) => u.id === sessionUser.id);
    if (localUser) {
      localUser.paid = true;
      updatedUser = {
        id: localUser.id,
        email: localUser.email,
        name: localUser.name,
        paid: true,
        role: localUser.role,
      };
    }
  }

  const token = await createSessionToken(updatedUser);
  const response = NextResponse.json({ ok: true, user: updatedUser });
  response.cookies.set(getSessionCookieConfig(token));
  return response;
}
