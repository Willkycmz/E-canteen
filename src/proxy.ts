import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  AUTH_COOKIE_NAME,
  decodeSessionCookie,
  getRoleHomePath,
} from "@/lib/auth";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  const user = decodeSessionCookie(sessionCookie);

  // Redirect user yang sudah login jika membuka /login atau /register
  if (pathname === "/login" || pathname === "/register") {
    if (user) {
      return NextResponse.redirect(
        new URL(getRoleHomePath(user.role), request.url)
      );
    }
    return NextResponse.next();
  }

  // Proteksi rute Profil & Pengaturan (/profile) — semua user yang login
  if (pathname.startsWith("/profile")) {
    if (!user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Proteksi rute Kitchen Display System (/kds) — khusus tenant (owner/cashier) & admin
  if (pathname.startsWith("/kds")) {
    if (!user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (user.role !== "tenant" && user.role !== "admin") {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  // Proteksi rute Admin Kantin (/admin) — khusus admin
  if (pathname.startsWith("/admin")) {
    if (!user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (user.role !== "admin") {
      return NextResponse.redirect(
        new URL(getRoleHomePath(user.role), request.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/register",
    "/profile/:path*",
    "/kds/:path*",
    "/admin/:path*",
  ],
};
