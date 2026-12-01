"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { BowlLogoMark } from "@/components/Icons";
import { useAuthStore } from "@/store/authStore";

function RegisterFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect");

  const registerBuyer = useAuthStore((s) => s.registerBuyer);
  const isLoading = useAuthStore((s) => s.isLoading);

  const [fullName, setFullName] = useState("");
  const [nimNip, setNimNip] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const result = await registerBuyer({
      fullName,
      nimNip,
      phoneNumber,
      email,
      password,
    });

    if (!result.ok) {
      setError(result.error || "Pendaftaran gagal.");
      return;
    }

    const target =
      redirectParam && redirectParam.startsWith("/") ? redirectParam : "/";
    router.push(target);
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F5F1EB] text-[#1C1C1C] flex flex-col justify-center py-10 px-4 sm:px-6">
      <div className="max-w-lg w-full mx-auto bg-[#FFFDF9] border border-[#DFD6CA] p-6 sm:p-8 shadow-sm">
        <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
          <BowlLogoMark className="w-8 h-8 text-[#1C1C1C] transition-transform group-hover:-translate-y-0.5" />
          <div className="leading-tight">
            <span className="block font-serif text-lg font-bold text-[#1C1C1C]">
              E-Canteen
            </span>
            <span className="block text-xs text-[#575049]">
              Unpam Kampus Viktor
            </span>
          </div>
        </Link>

        <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1C1C]">
          Daftar Akun Pembeli
        </h1>
        <p className="mt-1.5 text-sm text-[#575049]">
          Khusus sivitas akademika Unpam (Mahasiswa, Dosen, Tendik) untuk
          memesan dan melacak antrean kantin.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 px-4 py-3 bg-[#FDF2EC] border border-[#B85016]/40 text-[#8F3A0B] text-sm font-medium"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="fullName"
              className="block text-xs font-semibold uppercase tracking-wider text-[#575049] mb-1.5"
            >
              Nama Lengkap
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Contoh: Siti Rahma"
              className="w-full min-h-[44px] px-3.5 bg-[#F5F1EB]/60 border border-[#DFD6CA] text-sm text-[#1C1C1C] placeholder:text-[#8E857B] focus:outline-none focus:border-[#1C1C1C]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="nimNip"
                className="block text-xs font-semibold uppercase tracking-wider text-[#575049] mb-1.5"
              >
                NIM / NIP
              </label>
              <input
                id="nimNip"
                type="text"
                required
                value={nimNip}
                onChange={(e) => setNimNip(e.target.value)}
                placeholder="221011400xxx"
                className="w-full min-h-[44px] px-3.5 bg-[#F5F1EB]/60 border border-[#DFD6CA] text-sm text-[#1C1C1C] placeholder:text-[#8E857B] focus:outline-none focus:border-[#1C1C1C]"
              />
            </div>
            <div>
              <label
                htmlFor="phoneNumber"
                className="block text-xs font-semibold uppercase tracking-wider text-[#575049] mb-1.5"
              >
                No. WhatsApp
              </label>
              <input
                id="phoneNumber"
                type="tel"
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="0812xxxxxxxx"
                className="w-full min-h-[44px] px-3.5 bg-[#F5F1EB]/60 border border-[#DFD6CA] text-sm text-[#1C1C1C] placeholder:text-[#8E857B] focus:outline-none focus:border-[#1C1C1C]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#575049] mb-1.5"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@unpam.ac.id"
              className="w-full min-h-[44px] px-3.5 bg-[#F5F1EB]/60 border border-[#DFD6CA] text-sm text-[#1C1C1C] placeholder:text-[#8E857B] focus:outline-none focus:border-[#1C1C1C]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold uppercase tracking-wider text-[#575049] mb-1.5"
            >
              Kata Sandi (min. 6 karakter)
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full min-h-[44px] px-3.5 bg-[#F5F1EB]/60 border border-[#DFD6CA] text-sm text-[#1C1C1C] placeholder:text-[#8E857B] focus:outline-none focus:border-[#1C1C1C]"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full min-h-[46px] bg-[#1C1C1C] text-white text-sm font-semibold hover:bg-[#312D2A] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {isLoading ? "Mendaftarkan..." : "Daftar & Masuk"}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#DFD6CA] flex items-center justify-between text-sm">
          <p className="text-[#575049]">
            Sudah punya akun?{" "}
            <Link
              href={
                redirectParam
                  ? `/login?redirect=${encodeURIComponent(redirectParam)}`
                  : "/login"
              }
              className="font-semibold text-[#B85016] hover:underline"
            >
              Masuk
            </Link>
          </p>
          <Link
            href="/"
            className="text-xs font-medium text-[#575049] hover:text-[#1C1C1C]"
          >
            &larr; Katalog
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F1EB] flex items-center justify-center text-sm text-[#575049]">
          Memuat halaman pendaftaran...
        </div>
      }
    >
      <RegisterFormContent />
    </Suspense>
  );
}
