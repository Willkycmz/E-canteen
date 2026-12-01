import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  decodeSessionCookie,
  encodeSessionCookie,
  type UserPreferences,
} from "@/lib/auth";
import { findAccountByEmail, updateAccountProfile } from "@/lib/authServer";

export async function PATCH(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
    const currentUser = decodeSessionCookie(token);

    if (!currentUser) {
      return NextResponse.json(
        { error: "Sesi berakhir. Silakan login kembali." },
        { status: 401 }
      );
    }

    const body = (await request.json()) as {
      fullName?: string;
      nimNip?: string;
      phoneNumber?: string;
      currentPassword?: string;
      newPassword?: string;
      preferences?: UserPreferences;
    };

    const fullName = body.fullName?.trim();
    if (fullName !== undefined && fullName.length < 2) {
      return NextResponse.json(
        { error: "Nama lengkap minimal 2 karakter." },
        { status: 400 }
      );
    }

    let passwordToSave: string | undefined;
    if (body.newPassword) {
      if (body.newPassword.length < 6) {
        return NextResponse.json(
          { error: "Kata sandi baru minimal 6 karakter." },
          { status: 400 }
        );
      }
      const existing = findAccountByEmail(currentUser.email);
      if (
        existing &&
        body.currentPassword !== undefined &&
        existing.password !== body.currentPassword
      ) {
        return NextResponse.json(
          { error: "Kata sandi saat ini tidak sesuai." },
          { status: 400 }
        );
      }
      passwordToSave = body.newPassword;
    }

    const updatedUser = updateAccountProfile(
      currentUser.id,
      {
        ...(fullName !== undefined ? { fullName } : {}),
        ...(body.nimNip !== undefined ? { nimNip: body.nimNip.trim() } : {}),
        ...(body.phoneNumber !== undefined
          ? { phoneNumber: body.phoneNumber.trim() }
          : {}),
        ...(passwordToSave ? { password: passwordToSave } : {}),
        ...(body.preferences ? { preferences: body.preferences } : {}),
      },
      currentUser
    );

    if (!updatedUser) {
      return NextResponse.json(
        { error: "Gagal memperbarui profil." },
        { status: 500 }
      );
    }

    const response = NextResponse.json({ user: updatedUser });
    response.cookies.set(AUTH_COOKIE_NAME, encodeSessionCookie(updatedUser), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Permintaan pembaruan profil tidak valid." },
      { status: 400 }
    );
  }
}
