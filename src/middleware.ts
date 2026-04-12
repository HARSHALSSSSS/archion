import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Routes that require authentication
// In demo mode, we check for the archion_user_id cookie
// When Clerk is integrated, this will use Clerk's middleware
const PROTECTED_PREFIXES = ['/dashboard', '/client', '/admin', '/developer'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the route needs protection
  const isProtected = PROTECTED_PREFIXES.some(prefix => pathname.startsWith(prefix));

  if (!isProtected) {
    return NextResponse.next();
  }

  // In demo mode: check for user ID in cookie
  // The auth context uses localStorage, but middleware runs on server
  // So we also set a cookie when signing in. For now, let requests through
  // since the client-side useRequireAuth() hook handles the redirect.
  // When Clerk is integrated, this middleware will do proper JWT verification.

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/client/:path*',
    '/admin/:path*',
    '/developer/:path*',
  ],
};
