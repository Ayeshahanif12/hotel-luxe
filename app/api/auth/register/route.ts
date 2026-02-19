import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import { hash } from 'bcryptjs';
import { findUserByEmail, upsertUser } from '@/lib/server/mock-db';
import { createSessionToken, getSessionCookieConfig } from '@/lib/server/auth';
import { getDb } from '@/lib/server/mongodb';
import { User } from '@/types';
import {
  isJsonRequest,
  isStrongEnoughPassword,
  isValidEmail,
  sanitizeText,
} from '@/lib/server/validation';

type RegisterBody = {
  email?: string;
  password?: string;
  name?: string;
};

export async function POST(request: NextRequest) {
  if (!isJsonRequest(request.headers.get('content-type'))) {
    return NextResponse.json({ error: 'Content-Type must be application/json.' }, { status: 415 });
  }

  const body = (await request.json()) as RegisterBody;
  const email = sanitizeText(body.email?.toLowerCase() ?? '', 254);
  const password = body.password ?? '';
  const name = sanitizeText(body.name ?? '', 100);

  if (!isValidEmail(email) || !isStrongEnoughPassword(password) || !name) {
    return NextResponse.json(
      { error: 'name, valid email, and password (6+ chars) are required.' },
      { status: 400 }
    );
  }

  const passwordHash = await hash(password, 10);
  const db = await getDb();
  let user: User;

  if (db) {
    const usersCollection = db.collection('users');
    const existing = await usersCollection.findOne<{ _id: { toHexString(): string }; email: string; name: string; paid: boolean }>({ email });

    if (existing) {
      return NextResponse.json({ error: 'Email already registered.' }, { status: 409 });
    }

    const result = await usersCollection.insertOne({
      email,
      name,
      paid: false,
      passwordHash,
      createdAt: new Date(),
    });

    user = {
      id: result.insertedId.toHexString(),
      email,
      name,
      paid: false,
      role: 'user',
    };
  } else {
    if (findUserByEmail(email)) {
      return NextResponse.json({ error: 'Email already registered.' }, { status: 409 });
    }

    user = upsertUser({
      email,
      name,
      paid: false,
      role: 'user',
      passwordHash,
    });
  }

  const token = await createSessionToken(user);
  const response = NextResponse.json({ user }, { status: 201 });
  response.cookies.set(getSessionCookieConfig(token));
  return response;
}
