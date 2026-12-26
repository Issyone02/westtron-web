import { NextResponse, type NextRequest } from "next/server";

// Edge-safe guard: only checks that a session COOKIE exists.
// Real session validation happens in requireAdmin() on each admin page (Node runtime).
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasSessionCookie = request.cookies
    .getAll()
    .some((c) => c.name.includes("session_token"));

  // Protect admin routes
  if (pathname.startsWith("/dashboard") && !hasSessionCookie) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Already logged in? Don't show the login page
  if (pathname === "/login" && hasSessionCookie) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
