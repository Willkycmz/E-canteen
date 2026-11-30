"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CAMPUS_INFO } from "@/data/canteen";
import { getRoleLabel } from "@/lib/auth";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import { BagIcon, BowlLogoMark } from "./Icons";

const NAV_LINKS = [
  { href: "#beranda", label: "Beranda" },
  { href: "#menu", label: "Menu" },
  { href: "#tentang", label: "Tentang" },
  { href: "#lokasi", label: "Lokasi" },
  { href: "#kontak", label: "Kontak" },
];

export function Navbar() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#beranda");
  const entries = useCartStore((s) => s.entries);
  const activeOrder = useCartStore((s) => s.activeOrder);
  const openDrawer = useCartStore((s) => s.openDrawer);

  const user = useAuthStore((s) => s.user);
  const fetchSession = useAuthStore((s) => s.fetchSession);
  const logout = useAuthStore((s) => s.logout);

  const totalQty = entries.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    void fetchSession();
  }, [fetchSession]);

  async function handleLogout() {
    await logout();
    setMobileOpen(false);
    router.refresh();
  }

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#F5F1EB]/95 backdrop-blur-sm border-b border-[#DFD6CA]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4">
        <a
          href="#beranda"
          onClick={() => setActiveHash("#beranda")}
          className="flex items-center gap-3 min-h-[44px] py-1 group shrink-0"
        >
          <BowlLogoMark className="w-9 h-9 text-[#1C1C1C] transition-transform duration-300 ease-out group-hover:-translate-y-0.5" />
          <div className="leading-tight">
            <span className="block font-serif text-xl font-bold tracking-tight text-[#1C1C1C]">
              {CAMPUS_INFO.brandMain}
            </span>
            <span className="block text-xs font-medium text-[#575049]">
              {CAMPUS_INFO.brandSub}
            </span>
          </div>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-5 lg:gap-9"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHash(link.href)}
                className={`relative py-2.5 text-sm font-medium transition-colors duration-200 min-h-[44px] inline-flex items-center ${
                  isActive
                    ? "text-[#1C1C1C]"
                    : "text-[#575049] hover:text-[#1C1C1C]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1.5 left-0 right-0 h-[2px] bg-[#B85016]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          {user ? (
            <div className="hidden sm:flex items-center gap-2">
              {user.role === "tenant" && (
                <Link
                  href="/kds"
                  className="inline-flex items-center min-h-[44px] px-3.5 border border-[#B85016] text-[#B85016] text-xs font-semibold hover:bg-[#B85016] hover:text-white transition-colors"
                >
                  Kitchen KDS
                </Link>
              )}
              {user.role === "admin" && (
                <Link
                  href="/admin"
                  className="inline-flex items-center min-h-[44px] px-3.5 border border-[#B85016] text-[#B85016] text-xs font-semibold hover:bg-[#B85016] hover:text-white transition-colors"
                >
                  Admin Panel
                </Link>
              )}
              <Link
                href="/profile"
                className="inline-flex flex-col text-right leading-tight px-2.5 py-1 hover:bg-[#EBE3D7]/60 transition-colors"
                title="Buka Profil & Pengaturan"
              >
                <span className="text-xs font-semibold text-[#1C1C1C] truncate max-w-[140px]">
                  {user.fullName}
                </span>
                <span className="text-[11px] text-[#575049]">
                  {getRoleLabel(user)}
                  {user.boothNumber ? ` · ${user.boothNumber}` : ""}
                </span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center min-h-[44px] px-3 border border-[#DFD6CA] bg-[#FFFDF9] text-xs font-semibold text-[#575049] hover:text-[#1C1C1C] hover:bg-[#EBE3D7] transition-colors cursor-pointer"
              >
                Keluar
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center min-h-[44px] px-4 border border-[#DFD6CA] bg-[#FFFDF9] text-xs font-semibold text-[#1C1C1C] hover:bg-[#EBE3D7] transition-colors"
            >
              Masuk
            </Link>
          )}

          <button
            type="button"
            onClick={openDrawer}
            className="relative inline-flex items-center gap-2.5 min-h-[44px] px-4 sm:px-5 bg-[#1C1C1C] text-white text-sm font-medium hover:bg-[#312D2A] active:translate-y-px transition-all duration-200 cursor-pointer"
          >
            <BagIcon className="w-4 h-4 shrink-0" />
            <span>
              {activeOrder && totalQty === 0
                ? `Antrean ${activeOrder.orderCode}`
                : "Pesan Sekarang"}
            </span>
            {totalQty > 0 && (
              <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#B85016] text-white text-xs font-bold tabular-nums">
                {totalQty}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 border border-[#DFD6CA] bg-[#FFFDF9] text-[#1C1C1C] text-xs font-semibold cursor-pointer hover:bg-[#EBE3D7] transition-colors"
          >
            <span>{mobileOpen ? "Tutup" : "Menu"}</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-[#DFD6CA] bg-[#FFFDF9] px-4 py-3"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => {
                    setActiveHash(link.href);
                    setMobileOpen(false);
                  }}
                  className="flex items-center justify-between min-h-[44px] px-3 py-2 text-sm font-medium text-[#1C1C1C] hover:bg-[#F5F1EB] transition-colors"
                >
                  <span>{link.label}</span>
                  {activeHash === link.href && (
                    <span className="text-xs font-semibold text-[#A24310]">
                      Aktif
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 pt-3 border-t border-[#DFD6CA] flex flex-col gap-2">
            {user ? (
              <>
                <div className="px-3 py-1.5 text-xs text-[#575049]">
                  Masuk sebagai{" "}
                  <strong className="text-[#1C1C1C]">{user.fullName}</strong> (
                  {getRoleLabel(user)})
                </div>
                <Link
                  href="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center min-h-[44px] border border-[#DFD6CA] bg-[#FFFDF9] text-sm font-semibold text-[#1C1C1C]"
                >
                  Profil &amp; Pengaturan
                </Link>
                {user.role === "tenant" && (
                  <Link
                    href="/kds"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center min-h-[44px] border border-[#B85016] text-[#B85016] text-sm font-semibold"
                  >
                    Buka Kitchen KDS
                  </Link>
                )}
                {user.role === "admin" && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center min-h-[44px] border border-[#B85016] text-[#B85016] text-sm font-semibold"
                  >
                    Buka Admin Panel
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center justify-center min-h-[44px] border border-[#DFD6CA] bg-[#F5F1EB] text-sm font-semibold text-[#1C1C1C] cursor-pointer"
                >
                  Keluar
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center min-h-[44px] bg-[#1C1C1C] text-white text-sm font-semibold"
              >
                Masuk / Daftar Akun
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
