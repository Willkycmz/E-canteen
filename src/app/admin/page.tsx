import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LogoutButton } from "@/components/LogoutButton";
import {
  AUTH_COOKIE_NAME,
  decodeSessionCookie,
  DEMO_ACCOUNTS,
  getRoleLabel,
} from "@/lib/auth";

async function AdminContent() {
  const cookieStore = await cookies();
  const user = decodeSessionCookie(cookieStore.get(AUTH_COOKIE_NAME)?.value);

  if (!user || user.role !== "admin") {
    redirect("/login?redirect=/admin");
  }

  return (
    <div className="min-h-screen bg-[#F5F1EB] text-[#1C1C1C]">
      <header className="bg-[#FFFDF9] border-b border-[#DFD6CA] px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#B85016]">
              Super Admin Kantin Unpam Viktor
            </p>
            <h1 className="font-serif text-2xl font-bold text-[#1C1C1C]">
              Panel Pengelola &amp; Provisioning Tenant
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right leading-tight">
              <p className="text-sm font-semibold text-[#1C1C1C]">
                {user.fullName}
              </p>
              <p className="text-xs text-[#575049]">{getRoleLabel(user)}</p>
            </div>
            <Link
              href="/profile"
              className="min-h-[40px] inline-flex items-center px-3.5 border border-[#DFD6CA] bg-[#FFFDF9] text-xs font-semibold hover:bg-[#EBE3D7] transition-colors"
            >
              Profil
            </Link>
            <Link
              href="/kds"
              className="min-h-[40px] inline-flex items-center px-3.5 border border-[#B85016] text-[#B85016] text-xs font-semibold hover:bg-[#B85016] hover:text-white transition-colors"
            >
              Inspeksi KDS
            </Link>
            <Link
              href="/"
              className="min-h-[40px] inline-flex items-center px-3.5 border border-[#DFD6CA] bg-[#F5F1EB] text-xs font-semibold hover:bg-[#EBE3D7] transition-colors"
            >
              Lihat Katalog
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-6">
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#FFFDF9] border border-[#DFD6CA] p-5">
            <p className="text-xs uppercase tracking-wider text-[#575049] font-semibold">
              Total Akun Terdaftar (Demo)
            </p>
            <p className="font-serif text-3xl font-bold mt-1">
              {DEMO_ACCOUNTS.length}
            </p>
          </div>
          <div className="bg-[#FFFDF9] border border-[#DFD6CA] p-5">
            <p className="text-xs uppercase tracking-wider text-[#575049] font-semibold">
              Mitra Kios Aktif
            </p>
            <p className="font-serif text-3xl font-bold mt-1">A-01</p>
          </div>
          <div className="bg-[#FFFDF9] border border-[#DFD6CA] p-5">
            <p className="text-xs uppercase tracking-wider text-[#575049] font-semibold">
              Kebijakan Registrasi
            </p>
            <p className="text-sm font-semibold mt-2 text-[#B85016]">
              Tenant &amp; Admin Provisioned Only
            </p>
          </div>
        </section>

        <section className="bg-[#FFFDF9] border border-[#DFD6CA] p-6">
          <h2 className="font-serif text-lg font-bold text-[#1C1C1C] mb-4">
            Daftar Akun Multi-User Sistem
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DFD6CA] text-xs uppercase text-[#575049]">
                  <th className="py-2.5 pr-4">Nama</th>
                  <th className="py-2.5 pr-4">Email</th>
                  <th className="py-2.5 pr-4">Role</th>
                  <th className="py-2.5">Kios / Detail</th>
                </tr>
              </thead>
              <tbody>
                {DEMO_ACCOUNTS.map((acc) => (
                  <tr key={acc.id} className="border-b border-[#DFD6CA]/60">
                    <td className="py-3 pr-4 font-semibold">{acc.fullName}</td>
                    <td className="py-3 pr-4 text-[#575049]">{acc.email}</td>
                    <td className="py-3 pr-4">
                      <span className="px-2 py-0.5 text-xs font-semibold bg-[#F5F1EB] border border-[#DFD6CA]">
                        {getRoleLabel(acc)}
                      </span>
                    </td>
                    <td className="py-3 text-[#575049]">
                      {acc.boothNumber
                        ? `Stan ${acc.boothNumber} (${acc.tenantName})`
                        : acc.nimNip || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F1EB] flex items-center justify-center text-sm text-[#575049]">
          Memuat Panel Admin...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
