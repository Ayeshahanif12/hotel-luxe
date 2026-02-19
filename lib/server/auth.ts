import { JWTPayload, SignJWT, jwtVerify } from 'jose';
import { NextRequest } from 'next/server';
import { User } from '@/types';

export const SESSION_COOKIE_NAME = 'hotel_luxe_session';
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;

type SessionPayload = JWTPayload & {
  sub: string;
  email: string;
  name: string;
  paid: boolean;
  role: 'user' | 'admin';
};

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET || 'dev-only-secret-change-me';
  return new TextEncoder().encode(secret);
};

export const createSessionToken = async (user: User) => {
  return new SignJWT({
    email: user.email,
    name: user.name,
    paid: user.paid,
    role: user.role,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(getJwtSecret());
};

export const verifySessionToken = async (token: string): Promise<User | null> => {
  try {
    const { payload } = await jwtVerify<SessionPayload>(token, getJwtSecret());
    if (!payload.sub || !payload.email || !payload.name) {
      return null;
    }

    return {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      paid: Boolean(payload.paid),
      role: payload.role === 'admin' ? 'admin' : 'user',
    };
  } catch {
    return null;
  }
};

export const getSessionFromRequest = async (request: NextRequest) => {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!token) {
    return null;
  }

  return verifySessionToken(token);
};

export const getSessionCookieConfig = (token: string) => ({
  name: SESSION_COOKIE_NAME,
  value: token,
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
  maxAge: SESSION_DURATION_SECONDS,
});

export const getClearSessionCookieConfig = () => ({
  name: SESSION_COOKIE_NAME,
  value: '',
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
  maxAge: 0,
});
