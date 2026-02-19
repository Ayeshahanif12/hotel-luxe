import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/server/auth';
import { enforceRateLimit } from '@/lib/server/rate-limit';

const getClientIp = (request: NextRequest) => {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return request.ip || 'unknown';
};

const isProtectedPage = (path: string) => {
  return path === '/dashboard' || path === '/payment' || path.startsWith('/admin');
};

const isProtectedApi = (path: string) => {
  return path.startsWith('/api/bookings') || path === '/api/auth/mark-paid' || path.startsWith('/api/admin');
};

const isAuthApi = (path: string) => {
  return path === '/api/auth/login' || path === '/api/auth/register';
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const ip = getClientIp(request);

  if (pathname.startsWith('/api/')) {
    const key = `${ip}:${pathname}`;
    const type = isAuthApi(pathname) ? 'auth' : 'api';
    const decision = await enforceRateLimit(key, type);
    if (!decision.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again shortly.' },
        {
          status: 429,
          headers: {
            'Retry-After': String(decision.retryAfter ?? 60),
          },
        }
      );
    }
  }

  if (!isProtectedPage(pathname) && !isProtectedApi(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!token) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  const user = await verifySessionToken(token);
  if (!user) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname === '/dashboard' && !user.paid && user.role !== 'admin') {
    const paymentUrl = new URL('/payment', request.url);
    return NextResponse.redirect(paymentUrl);
  }
  if (pathname.startsWith('/admin') && user.role !== 'admin') {
    const dashboardUrl = new URL('/dashboard', request.url);
    return NextResponse.redirect(dashboardUrl);
  }
  if (pathname.startsWith('/api/admin') && user.role !== 'admin') {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }
  if (pathname === '/payment' && (user.paid || user.role === 'admin')) {
    const dashboardUrl = new URL('/dashboard', request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard', '/payment', '/admin/:path*', '/api/:path*'],
};
