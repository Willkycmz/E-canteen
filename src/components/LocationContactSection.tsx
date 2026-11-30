"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { CAMPUS_INFO, CAMPUS_ZONES } from "@/data/canteen";
import { ClockOutlineIcon, PinIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function LocationContactSection() {
  const [selectedZoneId, setSelectedZoneId] = useState(CAMPUS_ZONES[0].id);
  const activeZone =
    CAMPUS_ZONES.find((z) => z.id === selectedZoneId) ?? CAMPUS_ZONES[0];

  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<"mahasiswa" | "mitra" | "dosen">("mahasiswa");
  const [whatsapp, setWhatsapp] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sentSummary, setSentSummary] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError("");

    if (fullName.trim().length < 2) {
      setFormError("Mohon isi nama lengkap minimal 2 karakter.");
      return;
    }
    if (whatsapp.trim().length < 9) {
      setFormError("Mohon isi nomor WhatsApp aktif yang bisa dihubungi.");
      return;
    }
    if (message.trim().length < 8) {
      setFormError("Mohon tulis pesan atau detail kios minimal 8 karakter.");
      return;
    }

    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSentSummary(
        `Terima kasih, ${fullName.trim()}. Pesan sebagai ${
          role === "mitra"
            ? "Calon Mitra Kantin"
            : role === "dosen"
              ? "Dosen / Tendik"
              : "Mahasiswa"
        } telah dicatat pada simulasi form ini.`
      );
      setFullName("");
      setWhatsapp("");
      setMessage("");
    }, 350);
  }

  return (
    <section
      id="lokasi"
      className="py-16 lg:py-22 bg-[#F5F1EB] border-b border-[#DFD6CA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Lokasi Kampus 2 UNPAM Viktor */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A84712] mb-2">
                  Lokasi &amp; Akses Gedung
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1C1C] leading-tight">
                  {CAMPUS_INFO.campusName}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#575049] leading-relaxed">
                  {CAMPUS_INFO.address}
                </p>
              </div>

              <div className="relative h-56 sm:h-64 overflow-hidden border border-[#DFD6CA] bg-[#1C1C1C] group">
                <Image
                  src="/images/unpam-viktor-taman.jpg"
                  alt="Taman depan dan akses Gedung Kampus 2 UNPAM Viktor"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-white">
                    <p className="text-xs font-medium text-[#E5DDD2]">
                      Jam Operasional Kantin
                    </p>
                    <p className="text-sm font-semibold inline-flex items-center gap-1.5 mt-0.5 tabular-nums">
                      <ClockOutlineIcon className="w-4 h-4" />
                      <span>
                        {CAMPUS_INFO.hoursLabel}, {CAMPUS_INFO.hoursRange}
                      </span>
                    </p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Universitas+Pamulang+Kampus+2+Viktor"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 bg-[#FFFDF9] text-[#1C1C1C] text-xs font-semibold hover:bg-[#EBE3D7] transition-colors"
                  >
                    <PinIcon className="w-3.5 h-3.5 text-[#A24310]" />
                    <span>Buka Google Maps</span>
                  </a>
                </div>
              </div>

              {/* Interactive Campus Zone Guide */}
              <div className="bg-[#FFFDF9] border border-[#DFD6CA] p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#575049] mb-3">
                  Panduan Jarak dari Gedung Kuliah
                </p>
                <div
                  role="tablist"
                  aria-label="Pilih titik gedung Kampus Viktor"
                  className="flex flex-wrap gap-2 mb-5"
                >
                  {CAMPUS_ZONES.map((zone) => {
                    const active = zone.id === activeZone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedZoneId(zone.id)}
                        className={`min-h-[44px] px-4 text-xs font-semibold border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#1C1C1C] text-white border-[#1C1C1C]"
                            : "bg-[#F5F1EB] text-[#1C1C1C] border-[#DFD6CA] hover:bg-[#EBE3D7]"
                        }`}
                      >
                        {zone.label}
                      </button>
                    );
                  })}
                </div>

                <h3 className="font-serif text-xl font-bold text-[#1C1C1C]">
                  {activeZone.title}
                </h3>
                <p className="text-xs font-semibold text-[#A24310] mt-1 mb-3">
                  {activeZone.walkNote}
                </p>
                <ul className="space-y-2 text-sm text-[#575049]">
                  {activeZone.landmarks.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 bg-[#B85016] shrink-0"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Kontak & Pendaftaran Mitra Kantin */}
            <div
              id="kontak"
              className="lg:col-span-6 bg-[#FFFDF9] border border-[#DFD6CA] p-6 sm:p-8"
            >
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A24310] mb-2">
                Kontak &amp; Mitra Kantin
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1C1C] leading-tight">
                Daftar Stan Baru atau Kirim Masukan
              </h2>
              <p className="mt-2 text-sm text-[#575049] leading-relaxed mb-6">
                Untuk pemilik kios di gedung kantin baru Unpam Viktor yang ingin
                bergabung ke papan pesanan digital, atau masukan dari mahasiswa.
              </p>

              {sentSummary ? (
                <div
                  role="status"
                  className="bg-[#F5F1EB] border border-[#B85016] p-6 space-y-4"
                >
                  <p className="font-serif text-xl font-bold text-[#1C1C1C]">
                    Pesan Diterima
                  </p>
                  <p className="text-sm text-[#575049] leading-relaxed">
                    {sentSummary}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSentSummary(null)}
                    className="min-h-[44px] px-5 bg-[#1C1C1C] text-white text-sm font-semibold cursor-pointer hover:bg-[#312D2A] transition-colors"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1C] mb-1.5"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nama Lengkap"
                      className="w-full min-h-[44px] px-3.5 bg-[#F5F1EB] border border-[#DFD6CA] text-sm text-[#1C1C1C] placeholder:text-[#575049]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-role"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1C] mb-1.5"
                      >
                        Peran di Kampus
                      </label>
                      <select
                        id="contact-role"
                        value={role}
                        onChange={(e) =>
                          setRole(
                            e.target.value as "mahasiswa" | "mitra" | "dosen"
                          )
                        }
                        className="w-full min-h-[44px] px-3.5 bg-[#F5F1EB] border border-[#DFD6CA] text-sm text-[#1C1C1C]"
                      >
                        <option value="mahasiswa">Mahasiswa UNPAM</option>
                        <option value="dosen">Dosen / Tendik</option>
                        <option value="mitra">Mitra / Pemilik Stan</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-wa"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1C] mb-1.5"
                      >
                        Nomor WhatsApp
                      </label>
                      <input
                        id="contact-wa"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="08xx-xxxx-xxxx"
                        className="w-full min-h-[44px] px-3.5 bg-[#F5F1EB] border border-[#DFD6CA] text-sm text-[#1C1C1C] placeholder:text-[#575049]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1C] mb-1.5"
                    >
                      Pesan atau Nomor Kios
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tuliskan nomor stan (misal Kios A-05) atau saran fasilitas kantin..."
                      className="w-full p-3.5 bg-[#F5F1EB] border border-[#DFD6CA] text-sm text-[#1C1C1C] placeholder:text-[#575049]"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-xs font-semibold text-[#A24310] bg-[#F5F1EB] border border-[#B85016] px-3.5 py-2.5"
                    >
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full min-h-[48px] px-6 bg-[#1C1C1C] text-white text-sm font-semibold hover:bg-[#312D2A] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {isSending ? "Mengirim Pesan..." : "Kirim Pesan"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
