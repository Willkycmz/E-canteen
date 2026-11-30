import Image from "next/image";
import { CAMPUS_INFO } from "@/data/canteen";
import {
  ClockOutlineIcon,
  PinIcon,
  SealCheckIcon,
  UtensilsSolidIcon,
  WalletSolidIcon,
} from "./Icons";

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#F5F1EB] border-b border-[#DFD6CA]"
    >
      {/* Top Editorial Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-12 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 relative z-10">
            <p className="hero-rise text-xs font-semibold uppercase tracking-[0.16em] text-[#575049] mb-4">
              Makan Enak, Harga Mahasiswa · Kampus 2 UNPAM Viktor
            </p>

            <h1 className="hero-rise-delay-1 font-serif text-4xl sm:text-5xl lg:text-[3.65rem] font-bold leading-[1.06] tracking-tight text-[#1C1C1C]">
              Kantin Kampus
              <br />
              yang Selalu
              <br />
              <span className="relative inline-block italic font-semibold text-[#C2561A] pr-2">
                Bikin Kangen
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 16"
                  fill="none"
                  className="w-full h-3.5 mt-0.5 text-[#C2561A]"
                >
                  <path
                    d="M4 11C58 4 148 3 236 8"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    className="brush-stroke-draw"
                  />
                </svg>
              </span>
            </h1>

            <p className="hero-rise-delay-2 mt-5 text-base sm:text-lg text-[#575049] leading-relaxed max-w-lg">
              Dari nasi uduk sampai mie ayam di Gedung Kantin UNPAM Viktor, pesan
              lebih dulu dari ruang kelas dan ambil langsung tanpa antre panjang.
            </p>

            <div className="hero-rise-delay-2 mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 bg-[#1C1C1C] text-white text-sm font-semibold hover:bg-[#312D2A] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Lihat Menu</span>
                <span aria-hidden="true">→</span>
              </a>

              <div
                aria-hidden="true"
                className="hidden sm:block h-10 w-px bg-[#DFD6CA]"
              />

              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DFD6CA] bg-[#FFFDF9] text-[#1C1C1C]">
                  <ClockOutlineIcon className="w-5 h-5" />
                </span>
                <div className="text-sm leading-snug">
                  <p className="font-semibold text-[#1C1C1C]">
                    {CAMPUS_INFO.hoursLabel}
                  </p>
                  <p className="text-[#575049] tabular-nums">
                    {CAMPUS_INFO.hoursRange}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Diagonal Architectural Collage */}
          <div className="lg:col-span-6 relative hero-collage-enter">
            <div className="relative mx-auto max-w-xl lg:max-w-none h-[390px] sm:h-[450px] lg:h-[490px]">
              {/* Background B&W Real UNPAM Viktor Canteen Atmosphere */}
              <div className="group absolute top-0 right-0 w-[82%] sm:w-[78%] h-[78%] overflow-hidden bg-[#1C1C1C] shadow-sm">
                <Image
                  src="/images/unpam-kantin-suasana.jpg"
                  alt="Suasana meja makan mahasiswa di area Kantin Universitas Pamulang Kampus Viktor"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-cover grayscale contrast-110 transition-all duration-500 ease-out group-hover:grayscale-0 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/75 via-transparent to-[#1C1C1C]/20" />
                <p className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#1C1C1C]/90 text-[#F5F1EB] text-xs font-medium tracking-wide">
                  Suasana Kantin UNPAM Viktor
                </p>
              </div>

              {/* Diagonal Dark Charcoal Geometric Backing */}
              <div
                aria-hidden="true"
                className="absolute top-[10%] left-[4%] sm:left-[7%] w-[64%] sm:w-[60%] h-[74%] bg-[#1C1C1C] -skew-x-3 transition-transform duration-500 ease-out"
              />

              {/* Diagonal Burnt Terracotta Accent Frame */}
              <div
                aria-hidden="true"
                className="absolute top-[6%] left-[8%] sm:left-[11%] w-[48%] h-[68%] bg-[#B85016] -skew-x-3"
              />

              {/* Main Foreground Dish Photo */}
              <div className="group absolute top-[11%] left-[10%] sm:left-[13%] w-[62%] sm:w-[58%] h-[66%] overflow-hidden border-4 border-[#FFFDF9] bg-[#1C1C1C] shadow-md transition-transform duration-300 ease-out hover:-translate-y-1">
                <Image
                  src="/images/menu-nasi-uduk.jpg"
                  alt="Sepiring nasi uduk lengkap dengan ayam goreng serundeng, bawang goreng, dan sambal"
                  fill
                  priority
                  sizes="(max-width: 1024px) 75vw, 35vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#1C1C1C]/85 via-[#1C1C1C]/45 to-transparent">
                  <span className="text-xs font-semibold text-white">
                    Menu Favorit Harian · Stan A-01
                  </span>
                </div>
              </div>

              {/* Tilted Editorial Sticker Tag */}
              <div className="absolute top-[11%] right-2 sm:right-4 bg-[#FFFDF9] border border-[#DFD6CA] px-4 py-3 shadow-sm -rotate-6 hover:rotate-0 transition-transform duration-300 ease-out max-w-[165px] text-center">
                <p className="font-serif italic text-base sm:text-lg font-semibold leading-tight text-[#1C1C1C]">
                  Rasa Spesial,
                  <br />
                  Setiap Hari!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Split Band: Real UNPAM Viktor Building + Value Pillars */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-10 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch bg-[#FFFDF9] border border-[#DFD6CA]">
          {/* Left Real Campus Building Photo */}
          <div className="lg:col-span-4 relative min-h-[230px] sm:min-h-[260px] overflow-hidden group">
            <Image
              src="/images/unpam-viktor-gedung.jpg"
              alt="Gedung utama Universitas Pamulang Kampus 2 Viktor dengan fasad kaca biru"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/85 via-[#1C1C1C]/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F5F1EB] mb-1">
                <PinIcon className="w-3.5 h-3.5 text-[#F5F1EB]" />
                <span>Kampus 2 Viktor</span>
              </div>
              <p className="font-serif text-lg font-bold leading-snug">
                Universitas Pamulang
              </p>
            </div>
          </div>

          {/* Right "Kenapa Pilih Kami?" + 3 Hairline Pillars */}
          <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col xl:flex-row xl:items-center justify-between gap-8">
            <div className="max-w-md">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A24310] mb-2">
                Kenapa Pilih E-Canteen?
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-[#1C1C1C] mb-3">
                Lebih dari Sekadar Tempat Makan
              </h2>
              <p className="text-sm text-[#575049] leading-relaxed">
                Dirancang khusus untuk jadwal kuliah mahasiswa dan dosen Kampus 2
                Viktor agar waktu istirahat singkat cukup untuk makan tenang.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 border-t sm:border-t-0 sm:border-l border-[#DFD6CA] pt-5 sm:pt-0 sm:pl-6 gap-5 sm:gap-0 flex-1">
              <div className="sm:px-4 flex flex-row sm:flex-col items-center sm:text-center gap-3 sm:gap-2.5 sm:border-r border-[#DFD6CA]">
                <UtensilsSolidIcon className="w-8 h-8 text-[#1C1C1C] shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-[#1C1C1C]">
                    Menu Lengkap
                  </p>
                  <p className="text-xs text-[#575049] mt-0.5">
                    Cek stok Ready &amp; Habis real-time
                  </p>
                </div>
              </div>

              <div className="sm:px-4 flex flex-row sm:flex-col items-center sm:text-center gap-3 sm:gap-2.5 sm:border-r border-[#DFD6CA]">
                <SealCheckIcon className="w-8 h-8 text-[#1C1C1C] shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-[#1C1C1C]">
                    Tanpa Antre
                  </p>
                  <p className="text-xs text-[#575049] mt-0.5">
                    Ambil sesuai nomor antrean digital
                  </p>
                </div>
              </div>

              <div className="sm:px-4 flex flex-row sm:flex-col items-center sm:text-center gap-3 sm:gap-2.5">
                <WalletSolidIcon className="w-8 h-8 text-[#1C1C1C] shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-[#1C1C1C]">
                    Harga Ramah
                  </p>
                  <p className="text-xs text-[#575049] mt-0.5">
                    Bayar pakai QRIS stan atau tunai
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
