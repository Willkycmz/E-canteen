"use client";

import Image from "next/image";
import { useState } from "react";
import { CAMPUS_GALLERY } from "@/data/canteen";
import { Reveal } from "./Reveal";

const PICKUP_FLOW = [
  {
    code: "01",
    title: "Pesan Sebelum Jam Istirahat",
    desc: "Pilih stan dan cek ketersediaan menu secara langsung dari ruang kelas di Gedung A, B, atau C.",
  },
  {
    code: "02",
    title: "Bayar QRIS Stan atau Tunai",
    desc: "Pilih opsi Dine-in atau Takeaway, lalu unggah bukti QRIS statis stan atau bayar tunai saat ambil.",
  },
  {
    code: "03",
    title: "Ambil dengan Nomor Antrean",
    desc: "Pantau status pesanan dari Menunggu hingga Siap Diambil, lalu tunjukkan kode antrean seperti V-043.",
  },
];

export function CampusShowcaseSection() {
  const [selectedId, setSelectedId] = useState(CAMPUS_GALLERY[0].id);
  const current =
    CAMPUS_GALLERY.find((item) => item.id === selectedId) ?? CAMPUS_GALLERY[0];

  return (
    <section
      id="tentang"
      className="bg-[#1C1C1C] text-[#F5F1EB] py-16 lg:py-22 border-y border-[#332E2A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Interactive Campus Gallery */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative h-[270px] sm:h-[360px] lg:h-[410px] overflow-hidden border border-[#3B3530] bg-[#141414]">
                <Image
                  key={current.id}
                  src={current.image}
                  alt={current.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/90 via-[#1C1C1C]/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="inline-block px-3 py-1 bg-[#B85016] text-white text-xs font-semibold mb-2">
                    {current.location}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                    {current.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#E5DDD2] max-w-xl">
                    {current.caption}
                  </p>
                </div>
              </div>

              {/* Photo Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Galeri Kampus 2 UNPAM Viktor"
                className="grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                {CAMPUS_GALLERY.map((photo) => {
                  const active = photo.id === current.id;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedId(photo.id)}
                      className={`text-left p-3 min-h-[56px] border transition-colors cursor-pointer flex items-center gap-3 ${
                        active
                          ? "bg-[#2A2622] border-[#B85016] text-white"
                          : "bg-[#23201D] border-[#3B3530] text-[#D7CFC4] hover:border-[#6A6158]"
                      }`}
                    >
                      <div className="relative w-14 h-10 shrink-0 overflow-hidden bg-[#141414]">
                        <Image
                          src={photo.image}
                          alt={photo.title}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <span className="text-xs font-semibold leading-snug">
                        {photo.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Story & Order Flow */}
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F19A67] mb-3">
                Tentang E-Canteen Unpam Viktor
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
                Hadir untuk Jam Istirahat Kampus yang Lebih Tertata
              </h2>
              <p className="text-sm sm:text-base text-[#D7CFC4] leading-relaxed mb-8">
                Selaras dengan pengoperasian gedung kantin Kampus 2 UNPAM
                Viktor, sistem PWA ini dapat langsung dibuka atau dipasang ke
                layar utama ponsel tanpa mengunduh aplikasi besar.
              </p>

              <div className="space-y-5 border-t border-[#3B3530] pt-6">
                {PICKUP_FLOW.map((step) => (
                  <div key={step.code} className="flex items-start gap-4">
                    <span className="font-serif text-xl font-bold text-[#F19A67] tabular-nums shrink-0 mt-0.5">
                      {step.code}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#D7CFC4] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
