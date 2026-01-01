import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "@/lib/auth";

const PROTECTED_ROUTES = ["/analyze", "/roadmap", "/match", "/"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (PROTECTED_ROUTES.some((route) => pathname.startsWith(route))) {
    
    const token = req.cookies.get("auth_token")?.value;

    const payload = token ? await verifyToken(token) : null;

    if (!payload) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/analyze/:path*", "/roadmap/:path*", "/match/:path*", "/dashboard/:path*"],
};