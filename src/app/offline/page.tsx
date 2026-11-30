import Link from "next/link";

export default function OfflinePage() {
  return (
    <main className="flex-1 flex items-center justify-center px-6 py-16 bg-[#F5F1EB]">
      <div className="max-w-md w-full bg-[#FFFDF9] border border-[#DFD6CA] p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#A24310] mb-3">
          Koneksi Terputus
        </p>
        <h1 className="font-serif text-3xl font-bold text-[#1C1C1C] mb-3">
          Sinyal Gedung Sedang Padat
        </h1>
        <p className="text-sm text-[#575049] leading-relaxed mb-6">
          Koneksi internet terputus sementara. Katalog menu yang sudah tersimpan tetap bisa dilihat saat jaringan kembali normal.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center min-h-[44px] px-6 bg-[#1C1C1C] text-white text-sm font-medium hover:bg-[#333333] transition-colors"
        >
          Muat Ulang Beranda
        </Link>
      </div>
    </main>
  );
}
