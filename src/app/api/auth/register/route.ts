import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, encodeSessionCookie } from "@/lib/auth";
import { findAccountByEmail, registerBuyerAccount } from "@/lib/authServer";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      fullName?: string;
      email?: string;
      password?: string;
      nimNip?: string;
      phoneNumber?: string;
    };

    const fullName = body.fullName?.trim() ?? "";
    const email = body.email?.trim().toLowerCase() ?? "";
    const password = body.password ?? "";
    const nimNip = body.nimNip?.trim() ?? "";
    const phoneNumber = body.phoneNumber?.trim() ?? "";

    if (!fullName || !email || !password || !nimNip || !phoneNumber) {
      return NextResponse.json(
        { error: "Semua kolom pendaftaran wajib diisi." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Kata sandi minimal 6 karakter." },
        { status: 400 }
      );
    }

    if (findAccountByEmail(email)) {
      return NextResponse.json(
        { error: "Email sudah terdaftar. Silakan masuk." },
        { status: 409 }
      );
    }

    // Sesuai DESIGN.md: Self-register hanya untuk role 'buyer'
    const user = registerBuyerAccount({
      fullName,
      email,
      password,
      nimNip,
      phoneNumber,
    });

    const response = NextResponse.json({ user }, { status: 201 });
    response.cookies.set(AUTH_COOKIE_NAME, encodeSessionCookie(user), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Permintaan pendaftaran tidak valid." },
      { status: 400 }
    );
  }
}
