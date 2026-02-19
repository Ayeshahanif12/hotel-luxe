import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import { compare, hash } from 'bcryptjs';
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

type LoginBody = {
  email?: string;
  password?: string;
};

export async function POST(request: NextRequest) {
  if (!isJsonRequest(request.headers.get('content-type'))) {
    return NextResponse.json({ error: 'Content-Type must be application/json.' }, { status: 415 });
  }

  const body = (await request.json()) as LoginBody;
  const email = sanitizeText(body.email?.toLowerCase() ?? '', 254);
  const password = body.password ?? '';

  if (!isValidEmail(email) || !isStrongEnoughPassword(password)) {
    return NextResponse.json(
      { error: 'Valid email and password (6+ chars) are required.' },
      { status: 400 }
    );
  }

  const db = await getDb();
  let user: User;
  const adminEmail = sanitizeText(process.env.ADMIN_EMAIL?.toLowerCase() ?? '', 254);
  const adminPassword = process.env.ADMIN_PASSWORD ?? '';
  const isAdminLogin =
    Boolean(adminEmail && adminPassword) &&
    email === adminEmail &&
    password === adminPassword;

  if (isAdminLogin) {
    if (db) {
      const usersCollection = db.collection('users');
      const existing = await usersCollection.findOne<{
        _id: { toHexString(): string };
        email: string;
        name?: string;
      }>({ email: adminEmail });

      if (existing) {
        await usersCollection.updateOne(
          { email: adminEmail },
          {
            $set: {
              role: 'admin',
              paid: true,
              updatedAt: new Date(),
            },
          }
        );

        user = {
          id: existing._id.toHexString(),
          email: adminEmail,
          name: existing.name || 'Administrator',
          paid: true,
          role: 'admin',
        };
      } else {
        const passwordHash = await hash(adminPassword, 10);
        const result = await usersCollection.insertOne({
          email: adminEmail,
          name: 'Administrator',
          paid: true,
          role: 'admin',
          passwordHash,
          createdAt: new Date(),
        });

        user = {
          id: result.insertedId.toHexString(),
          email: adminEmail,
          name: 'Administrator',
          paid: true,
          role: 'admin',
        };
      }
    } else {
      const passwordHash = await hash(adminPassword, 10);
      user = upsertUser({
        email: adminEmail,
        name: 'Administrator',
        paid: true,
        role: 'admin',
        passwordHash,
      });
    }

    const token = await createSessionToken(user);
    const response = NextResponse.json({ user });
    response.cookies.set(getSessionCookieConfig(token));
    return response;
  }

  if (db) {
    const usersCollection = db.collection('users');
    const existing = await usersCollection.findOne<{
      _id: { toHexString(): string };
      email: string;
      name: string;
      paid: boolean;
      role?: 'user' | 'admin';
      passwordHash?: string;
    }>({ email });

    if (!existing?.passwordHash) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const valid = await compare(password, existing.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    user = {
      id: existing._id.toHexString(),
      email: existing.email,
      name: existing.name,
      paid: existing.paid,
      role: existing.role === 'admin' ? 'admin' : 'user',
    };
  } else {
    const existing = findUserByEmail(email);
    if (!existing?.passwordHash) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const valid = await compare(password, existing.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    user = existing;
  }

  const token = await createSessionToken(user);
  const response = NextResponse.json({ user });
  response.cookies.set(getSessionCookieConfig(token));
  return response;
}
