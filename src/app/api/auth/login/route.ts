import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, encodeSessionCookie } from "@/lib/auth";
import { findAccountByEmail, sanitizeAccount } from "@/lib/authServer";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const email = body.email?.trim() ?? "";
    const password = body.password ?? "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email dan kata sandi wajib diisi." },
        { status: 400 }
      );
    }

    const account = findAccountByEmail(email);
    if (!account || account.password !== password) {
      return NextResponse.json(
        { error: "Email atau kata sandi tidak sesuai." },
        { status: 401 }
      );
    }

    const user = sanitizeAccount(account);
    const response = NextResponse.json({ user });

    response.cookies.set(AUTH_COOKIE_NAME, encodeSessionCookie(user), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 hari
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Permintaan login tidak valid." },
      { status: 400 }
    );
  }
}
