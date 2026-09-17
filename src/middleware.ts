import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Logic to verify auth token and role from cookies or headers
  const sessionToken = request.cookies.get('session-token')?.value;
  const userRole = request.cookies.get('user-role')?.value;

  const adminPath = '/admin-internal-dashboard';

  if (request.nextUrl.pathname.startsWith(adminPath)) {
    if (!sessionToken || userRole !== 'admin') {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}