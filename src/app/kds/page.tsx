import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LogoutButton } from "@/components/LogoutButton";
import {
  AUTH_COOKIE_NAME,
  decodeSessionCookie,
  getRoleLabel,
} from "@/lib/auth";

async function KdsContent() {
  const cookieStore = await cookies();
  const user = decodeSessionCookie(cookieStore.get(AUTH_COOKIE_NAME)?.value);

  if (!user || (user.role !== "tenant" && user.role !== "admin")) {
    redirect("/login?redirect=/kds");
  }

  const isOwner = user.staffRole === "owner" || user.role === "admin";

  return (
    <div className="min-h-screen bg-[#F5F1EB] text-[#1C1C1C]">
      <header className="bg-[#FFFDF9] border-b border-[#DFD6CA] px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#B85016]">
              Kitchen Display System (KDS)
            </p>
            <h1 className="font-serif text-2xl font-bold text-[#1C1C1C]">
              {user.tenantName || "Semua Kios Kantin"}
              {user.boothNumber ? ` · Stan ${user.boothNumber}` : ""}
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
              href="/"
              className="min-h-[40px] inline-flex items-center px-3.5 border border-[#DFD6CA] bg-[#F5F1EB] text-xs font-semibold hover:bg-[#EBE3D7] transition-colors"
            >
              Lihat Katalog
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
        {/* Info Multi-User Role */}
        <section className="bg-[#FFFDF9] border border-[#DFD6CA] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-lg font-bold text-[#1C1C1C]">
              Sesi Multi-User Kios Aktif
            </h2>
            <p className="text-sm text-[#575049] mt-0.5">
              Anda masuk sebagai <strong>{getRoleLabel(user)}</strong>.{" "}
              {isOwner
                ? "Anda memiliki akses penuh (operasional KDS, toggle stok, dan manajemen staff kasir)."
                : "Anda memiliki akses operasional harian kasir (proses pesanan & toggle stok menu)."}
            </p>
          </div>
          <span className="inline-flex items-center px-3 py-1.5 bg-[#1C1C1C] text-white text-xs font-semibold shrink-0">
            Status Kios: Buka
          </span>
        </section>

        {/* Kanban 3 Kolom */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: "Pesanan Masuk",
              badge: "Pending",
              desc: "Menunggu konfirmasi & verifikasi pembayaran QRIS/Tunai.",
            },
            {
              title: "Sedang Diproses",
              badge: "Processing",
              desc: "Pesanan sedang dimasak/diracik di dapur stan.",
            },
            {
              title: "Siap Diambil",
              badge: "Ready",
              desc: "Notifikasi Web Push terkirim ke HP pembeli.",
            },
          ].map((col) => (
            <div
              key={col.title}
              className="bg-[#FFFDF9] border border-[#DFD6CA] p-5 min-h-[260px] flex flex-col"
            >
              <div className="flex items-center justify-between border-b border-[#DFD6CA] pb-3 mb-4">
                <h3 className="font-serif text-lg font-bold text-[#1C1C1C]">
                  {col.title}
                </h3>
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-[#F5F1EB] border border-[#DFD6CA] text-[#575049]">
                  {col.badge}
                </span>
              </div>
              <p className="text-xs text-[#575049] leading-relaxed">
                {col.desc}
              </p>
              <div className="mt-auto pt-6 text-center text-xs text-[#8E857B] border-t border-dashed border-[#DFD6CA]">
                Belum ada pesanan realtime pada kolom ini.
              </div>
            </div>
          ))}
        </section>

        {/* Bagian Khusus Owner (RBAC) */}
        {isOwner && (
          <section className="bg-[#EBE3D7]/60 border border-[#DFD6CA] p-6">
            <h2 className="font-serif text-lg font-bold text-[#1C1C1C]">
              Manajemen Staff Kasir (Khusus Owner)
            </h2>
            <p className="text-sm text-[#575049] mt-1">
              Sesuai skema <code>tenant_staff</code>, Owner kios dapat
              memberikan akses kasir ke beberapa perangkat secara bersamaan.
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-[#FFFDF9] border border-[#DFD6CA] p-4">
                <p className="text-sm font-bold text-[#1C1C1C]">
                  Ibu Sari Dewi
                </p>
                <p className="text-xs text-[#575049]">
                  owner.a01@ecanteen.id &bull; Role: Owner
                </p>
              </div>
              <div className="bg-[#FFFDF9] border border-[#DFD6CA] p-4">
                <p className="text-sm font-bold text-[#1C1C1C]">Andi Kasir</p>
                <p className="text-xs text-[#575049]">
                  kasir.a01@ecanteen.id &bull; Role: Cashier
                </p>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default function KdsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F1EB] flex items-center justify-center text-sm text-[#575049]">
          Memuat Kitchen Display System...
        </div>
      }
    >
      <KdsContent />
    </Suspense>
  );
}
