import { CAMPUS_INFO } from "@/data/canteen";
import { BowlLogoMark } from "./Icons";

export function Footer() {
  return (
    <footer className="bg-[#1C1C1C] text-[#D7CFC4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-3.5">
          <BowlLogoMark className="w-9 h-9 text-[#F5F1EB] shrink-0" />
          <div>
            <p className="font-serif text-lg font-bold text-white">
              {CAMPUS_INFO.brandMain} · {CAMPUS_INFO.brandSub}
            </p>
            <p className="text-xs text-[#D7CFC4] mt-0.5 max-w-md">
              {CAMPUS_INFO.address}
            </p>
          </div>
        </div>

        <nav
          aria-label="Navigasi footer"
          className="flex flex-wrap items-center gap-5 text-xs font-medium"
        >
          <a
            href="#beranda"
            className="min-h-[44px] inline-flex items-center text-[#F5F1EB] hover:text-[#F19A67] transition-colors"
          >
            Beranda
          </a>
          <a
            href="#menu"
            className="min-h-[44px] inline-flex items-center text-[#F5F1EB] hover:text-[#F19A67] transition-colors"
          >
            Menu
          </a>
          <a
            href="#tentang"
            className="min-h-[44px] inline-flex items-center text-[#F5F1EB] hover:text-[#F19A67] transition-colors"
          >
            Tentang
          </a>
          <a
            href="#lokasi"
            className="min-h-[44px] inline-flex items-center text-[#F5F1EB] hover:text-[#F19A67] transition-colors"
          >
            Lokasi
          </a>
          <a
            href="#kontak"
            className="min-h-[44px] inline-flex items-center text-[#F5F1EB] hover:text-[#F19A67] transition-colors"
          >
            Kontak
          </a>
        </nav>
      </div>
    </footer>
  );
}
