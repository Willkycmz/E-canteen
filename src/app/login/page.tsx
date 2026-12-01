"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { BowlLogoMark } from "@/components/Icons";
import {
  DEMO_ACCOUNTS,
  getRoleHomePath,
  type DemoAccount,
} from "@/lib/auth";
import { useAuthStore } from "@/store/authStore";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect");

  const login = useAuthStore((s) => s.login);
  const isLoading = useAuthStore((s) => s.isLoading);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const result = await login(email, password);
    if (!result.ok || !result.user) {
      setError(result.error || "Login gagal. Periksa email dan kata sandi.");
      return;
    }

    const target =
      redirectParam && redirectParam.startsWith("/")
        ? redirectParam
        : getRoleHomePath(result.user.role);
    router.push(target);
    router.refresh();
  }

  async function handleQuickLogin(account: DemoAccount) {
    setError("");
    setEmail(account.email);
    setPassword(account.password);

    const result = await login(account.email, account.password);
    if (!result.ok || !result.user) {
      setError(result.error || "Login demo gagal.");
      return;
    }

    const target =
      redirectParam && redirectParam.startsWith("/")
        ? redirectParam
        : getRoleHomePath(result.user.role);
    router.push(target);
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F5F1EB] text-[#1C1C1C] flex flex-col justify-center py-10 px-4 sm:px-6">
      <div className="max-w-4xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Login */}
        <div className="lg:col-span-7 bg-[#FFFDF9] border border-[#DFD6CA] p-6 sm:p-8 shadow-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-3 mb-6 group"
          >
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
            Masuk ke Akun Anda
          </h1>
          <p className="mt-1.5 text-sm text-[#575049]">
            Satu pintu login untuk Pembeli (Mahasiswa/Dosen), Mitra Kantin
            (Owner &amp; Kasir), dan Admin Kantin.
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
                Kata Sandi
              </label>
              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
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
              {isLoading ? "Memproses..." : "Masuk Sekarang"}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#DFD6CA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
            <p className="text-[#575049]">
              Mahasiswa / Dosen baru?{" "}
              <Link
                href={
                  redirectParam
                    ? `/register?redirect=${encodeURIComponent(redirectParam)}`
                    : "/register"
                }
                className="font-semibold text-[#B85016] hover:underline"
              >
                Daftar Pembeli
              </Link>
            </p>
            <Link
              href="/"
              className="text-xs font-medium text-[#575049] hover:text-[#1C1C1C]"
            >
              &larr; Kembali ke Katalog
            </Link>
          </div>

          <p className="mt-4 text-xs text-[#746B62] leading-relaxed">
            Catatan: Akun <strong>Mitra Kantin (Owner/Kasir)</strong> dan{" "}
            <strong>Admin</strong> tidak tersedia untuk registrasi mandiri dan
            didaftarkan oleh pengelola kantin.
          </p>
        </div>

        {/* Panel Demo Multi-User */}
        <aside className="lg:col-span-5 bg-[#EBE3D7]/60 border border-[#DFD6CA] p-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="font-serif text-lg font-bold text-[#1C1C1C]">
              Uji Login Multi-User
            </h2>
            <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-[#1C1C1C] text-white">
              Demo
            </span>
          </div>
          <p className="text-xs text-[#575049] leading-relaxed mb-4">
            Klik salah satu akun di bawah untuk langsung menguji alur role yang
            berbeda (termasuk multi-user Owner &amp; Kasir pada Kios A-01).
          </p>

          <div className="space-y-2.5">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.id}
                type="button"
                disabled={isLoading}
                onClick={() => handleQuickLogin(acc)}
                className="w-full text-left p-3.5 bg-[#FFFDF9] border border-[#DFD6CA] hover:border-[#B85016] transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#1C1C1C] group-hover:text-[#B85016]">
                    {acc.label}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-[#F5F1EB] border border-[#DFD6CA] text-[#575049]">
                    {acc.role}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#575049]">
                  {acc.fullName} &bull; {acc.email}
                </p>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F1EB] flex items-center justify-center text-sm text-[#575049]">
          Memuat halaman login...
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
