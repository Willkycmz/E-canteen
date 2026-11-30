"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  formatRupiah,
  MENU_ITEMS,
  TENANTS,
  type MenuCategory,
} from "@/data/canteen";
import { useCartStore } from "@/store/cartStore";
import { SearchIcon } from "./Icons";
import { Reveal } from "./Reveal";

type CategoryFilter = "all" | MenuCategory;

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "food", label: "Makanan Utama" },
  { id: "beverage", label: "Minuman" },
  { id: "snack", label: "Cemilan" },
];

export function MenuCatalogSection() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [tenantId, setTenantId] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [readyOnly, setReadyOnly] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasError, setHasError] = useState(false);

  const entries = useCartStore((s) => s.entries);
  const addItem = useCartStore((s) => s.addItem);
  const updateQty = useCartStore((s) => s.updateQty);
  const openDrawer = useCartStore((s) => s.openDrawer);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (tenantId !== "all" && item.tenantId !== tenantId) return false;
      if (readyOnly && !item.isAvailable) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.tenantName.toLowerCase().includes(q) &&
        !item.boothNumber.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, tenantId, search, readyOnly]);

  const totalInCart = entries.reduce((sum, e) => sum + e.quantity, 0);

  function resetFilters() {
    setCategory("all");
    setTenantId("all");
    setSearch("");
    setReadyOnly(false);
    setHasError(false);
  }

  function handleSyncCatalog() {
    setHasError(false);
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 320);
  }

  return (
    <section id="menu" className="py-14 lg:py-20 bg-[#F5F1EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD6CA]">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A84712] mb-2">
                Katalog Stan Kantin Viktor · Contoh Menu Harian
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1C1C] leading-tight">
                Pilih Menu Favorit dari Kelas
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#575049]">
                Status menu diperbarui oleh masing-masing stan. Menu berstatus{" "}
                <span className="font-semibold text-[#1C1C1C]">Habis</span>{" "}
                otomatis terkunci agar kamu tidak salah pesan.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSyncCatalog}
                className="min-h-[44px] px-4 border border-[#DFD6CA] bg-[#FFFDF9] text-sm font-medium text-[#1C1C1C] hover:bg-[#EBE3D7] transition-colors cursor-pointer"
              >
                {isRefreshing ? "Menyegarkan..." : "Segarkan Stok"}
              </button>
              {totalInCart > 0 && (
                <button
                  type="button"
                  onClick={openDrawer}
                  className="min-h-[44px] px-5 bg-[#B85016] text-white text-sm font-semibold hover:bg-[#9D4210] transition-colors cursor-pointer tabular-nums"
                >
                  Lihat Keranjang ({totalInCart})
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Controls: Search + Category Tabs + Tenant Filter */}
        <div className="mt-7 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Filter kategori menu"
              className="flex flex-wrap gap-2"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-[44px] px-4 text-sm font-medium border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#1C1C1C] text-white border-[#1C1C1C]"
                        : "bg-[#FFFDF9] text-[#1C1C1C] border-[#DFD6CA] hover:bg-[#EBE3D7]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Search Input & Ready Toggle */}
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
              <label className="relative block flex-1 sm:w-64">
                <span className="sr-only">Cari menu atau nomor stan</span>
                <SearchIcon className="w-4 h-4 text-[#575049] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari menu atau kode stan..."
                  className="w-full min-h-[44px] pl-10 pr-4 bg-[#FFFDF9] border border-[#DFD6CA] text-sm text-[#1C1C1C] placeholder:text-[#575049]"
                />
              </label>

              <button
                type="button"
                aria-pressed={readyOnly}
                onClick={() => setReadyOnly((v) => !v)}
                className={`min-h-[44px] px-4 text-sm font-medium border transition-colors cursor-pointer shrink-0 ${
                  readyOnly
                    ? "bg-[#B85016] text-white border-[#B85016]"
                    : "bg-[#FFFDF9] text-[#1C1C1C] border-[#DFD6CA] hover:bg-[#EBE3D7]"
                }`}
              >
                {readyOnly ? "Hanya Stok Ready" : "Semua Status"}
              </button>
            </div>
          </div>

          {/* Tenant Booth Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#575049] mr-1">
              Stan Kios:
            </span>
            <button
              type="button"
              onClick={() => setTenantId("all")}
              className={`min-h-[44px] px-3.5 text-xs font-semibold border transition-colors cursor-pointer ${
                tenantId === "all"
                  ? "bg-[#1C1C1C] text-white border-[#1C1C1C]"
                  : "bg-[#FFFDF9] text-[#575049] border-[#DFD6CA] hover:text-[#1C1C1C]"
              }`}
            >
              Semua Stan
            </button>
            {TENANTS.map((tenant) => {
              const active = tenantId === tenant.id;
              return (
                <button
                  key={tenant.id}
                  type="button"
                  onClick={() => setTenantId(tenant.id)}
                  className={`min-h-[44px] px-3.5 text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1C1C1C] text-white border-[#1C1C1C]"
                      : "bg-[#FFFDF9] text-[#575049] border-[#DFD6CA] hover:text-[#1C1C1C]"
                  }`}
                >
                  {tenant.boothNumber} · {tenant.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Data View States: Error / Loading / Empty / Grid (R-27) */}
        {hasError ? (
          <div className="mt-8 bg-[#FFFDF9] border border-[#DFD6CA] p-8 text-center">
            <p className="font-serif text-xl font-bold text-[#1C1C1C] mb-2">
              Katalog Gagal Dimuat
            </p>
            <p className="text-sm text-[#575049] mb-5">
              Terjadi gangguan saat memuat daftar menu stan. Coba muat ulang
              katalog.
            </p>
            <button
              type="button"
              onClick={handleSyncCatalog}
              className="min-h-[44px] px-5 bg-[#1C1C1C] text-white text-sm font-semibold cursor-pointer"
            >
              Muat Ulang Katalog
            </button>
          </div>
        ) : isRefreshing ? (
          <div
            aria-live="polite"
            className="mt-8 bg-[#FFFDF9] border border-[#DFD6CA] p-10 text-center"
          >
            <p className="text-sm font-semibold text-[#1C1C1C]">
              Memeriksa ketersediaan menu terbaru dari stan Gedung Viktor...
            </p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="mt-8 bg-[#FFFDF9] border border-[#DFD6CA] p-10 text-center">
            <p className="font-serif text-2xl font-bold text-[#1C1C1C] mb-2">
              Menu Tidak Ditemukan
            </p>
            <p className="text-sm text-[#575049] mb-6 max-w-md mx-auto">
              Belum ada menu yang cocok dengan kata kunci atau filter stan yang
              dipilih.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[44px] px-6 bg-[#1C1C1C] text-white text-sm font-semibold hover:bg-[#312D2A] transition-colors cursor-pointer"
            >
              Tampilkan Semua Menu
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map((item) => {
              const cartEntry = entries.find((e) => e.item.id === item.id);
              const qty = cartEntry?.quantity ?? 0;

              return (
                <article
                  key={item.id}
                  className={`group flex flex-col bg-[#FFFDF9] border border-[#DFD6CA] transition-transform duration-200 ease-out ${
                    item.isAvailable
                      ? "hover:-translate-y-0.5"
                      : "opacity-75 bg-[#F5F1EB]"
                  }`}
                >
                  <div className="relative h-48 overflow-hidden bg-[#EBE3D7]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={`object-cover transition-transform duration-500 ease-out ${
                        item.isAvailable
                          ? "group-hover:scale-[1.04]"
                          : "grayscale"
                      }`}
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 bg-[#1C1C1C] text-white text-xs font-semibold">
                        Stan {item.boothNumber}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span
                        className={`px-2.5 py-1 text-xs font-semibold ${
                          item.isAvailable
                            ? "bg-[#FFFDF9] text-[#1C1C1C] border border-[#DFD6CA]"
                            : "bg-[#1C1C1C] text-[#F5F1EB]"
                        }`}
                      >
                        {item.isAvailable ? `~${item.prepMinutes} mnt` : "Habis"}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#A24310] mb-1">
                        {item.tenantName}
                      </p>
                      <h3 className="font-serif text-lg font-bold text-[#1C1C1C] leading-snug">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#575049] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#DFD6CA] flex items-center justify-between gap-3">
                      <p className="text-base font-bold text-[#1C1C1C] tabular-nums">
                        {formatRupiah(item.price)}
                      </p>

                      {!item.isAvailable ? (
                        <button
                          type="button"
                          disabled
                          className="min-h-[44px] px-4 bg-[#EBE3D7] text-[#575049] text-xs font-semibold cursor-not-allowed"
                        >
                          Stok Habis
                        </button>
                      ) : qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => addItem(item)}
                          className="min-h-[44px] px-4 bg-[#1C1C1C] text-white text-xs font-semibold hover:bg-[#312D2A] transition-colors cursor-pointer"
                        >
                          + Tambah
                        </button>
                      ) : (
                        <div className="inline-flex items-center border border-[#1C1C1C] bg-[#FFFDF9]">
                          <button
                            type="button"
                            aria-label={`Kurangi jumlah ${item.name}`}
                            onClick={() => updateQty(item.id, -1)}
                            className="min-h-[44px] min-w-[40px] flex items-center justify-center text-sm font-bold text-[#1C1C1C] hover:bg-[#EBE3D7] transition-colors cursor-pointer"
                          >
                            -
                          </button>
                          <span className="px-2.5 text-sm font-bold text-[#1C1C1C] tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Tambah jumlah ${item.name}`}
                            onClick={() => updateQty(item.id, 1)}
                            className="min-h-[44px] min-w-[40px] flex items-center justify-center text-sm font-bold text-[#1C1C1C] hover:bg-[#EBE3D7] transition-colors cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
