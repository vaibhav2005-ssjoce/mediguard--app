import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const AUTH_TOKEN_KEY = "auth_token";
const AUTH_ROLE_KEY = "auth_role";

const ROLE_PATHS = ["/patient", "/doctor", "/pharmacy", "/admin"] as const;
type RolePath = (typeof ROLE_PATHS)[number];

function getRoleFromPath(pathname: string): RolePath | null {
  for (const role of ROLE_PATHS) {
    if (pathname.startsWith(role)) return role;
  }
  return null;
}

export function middleware(request: NextRequest) {
  const token = request.cookies.get(AUTH_TOKEN_KEY)?.value;
  const role = request.cookies.get(AUTH_ROLE_KEY)?.value;
  const { pathname } = request.nextUrl;

  const isPublic = pathname === "/login" || pathname === "/register" || pathname === "/";
  const isRolePath = getRoleFromPath(pathname);

  // Authenticated user on public page -> redirect to their dashboard
  if (isPublic && token && role && ROLE_PATHS.includes(role as RolePath)) {
    const redirect = new URL(`/${role}`, request.url);
    return NextResponse.redirect(redirect);
  }

  // Not authenticated and trying to access protected route
  if (!token && isRolePath) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  // Authenticated but accessing another role's path (e.g. patient on /doctor)
  if (token && role && isRolePath && !pathname.startsWith(`/${role}`)) {
    const redirect = new URL(`/${role}`, request.url);
    return NextResponse.redirect(redirect);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/register", "/patient/:path*", "/doctor/:path*", "/pharmacy/:path*", "/admin/:path*"],
};
