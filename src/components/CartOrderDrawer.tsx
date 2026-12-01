"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  formatRupiah,
  type OrderStatus,
  type OrderType,
  type PaymentMethod,
} from "@/data/canteen";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import { QrisGlyph } from "./Icons";

const STATUS_STEPS: { id: OrderStatus; label: string; detail: string }[] = [
  {
    id: "pending",
    label: "Menunggu Konfirmasi",
    detail: "Pesanan dikirim ke layar stan kantin",
  },
  {
    id: "processing",
    label: "Sedang Disiapkan",
    detail: "Mitra kantin sedang meracik pesananmu",
  },
  {
    id: "ready",
    label: "Siap Diambil",
    detail: "Tunjukkan kode antrean ke loket stan",
  },
  {
    id: "completed",
    label: "Selesai",
    detail: "Pesanan sudah diterima",
  },
];

export function CartOrderDrawer() {
  const isDrawerOpen = useCartStore((s) => s.isDrawerOpen);
  const closeDrawer = useCartStore((s) => s.closeDrawer);
  const entries = useCartStore((s) => s.entries);
  const activeOrder = useCartStore((s) => s.activeOrder);
  const updateQty = useCartStore((s) => s.updateQty);
  const updateNote = useCartStore((s) => s.updateNote);
  const removeItem = useCartStore((s) => s.removeItem);
  const placeOrder = useCartStore((s) => s.placeOrder);
  const advanceOrderStatus = useCartStore((s) => s.advanceOrderStatus);
  const cancelActiveOrder = useCartStore((s) => s.cancelActiveOrder);
  const resetActiveOrder = useCartStore((s) => s.resetActiveOrder);

  const authUser = useAuthStore((s) => s.user);
  const [customerName, setCustomerName] = useState(
    () => authUser?.fullName ?? ""
  );
  const [nimNip, setNimNip] = useState(() => authUser?.nimNip ?? "");
  const [tableNumber, setTableNumber] = useState("");
  const [orderType, setOrderType] = useState<OrderType>(
    () => authUser?.preferences?.defaultOrderType ?? "dine_in"
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("qris");
  const [proofFileName, setProofFileName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalAmount = entries.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape" && isDrawerOpen) {
        closeDrawer();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  function handleCheckout(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");

    if (customerName.trim().length < 2) {
      setErrorMsg("Isi nama pemesan minimal 2 karakter.");
      return;
    }
    if (nimNip.trim().length < 5) {
      setErrorMsg("Isi NIM atau NIP untuk konfirmasi pengambilan di stan.");
      return;
    }
    if (paymentMethod === "qris" && !proofFileName) {
      setErrorMsg("Pilih atau lampirkan bukti bayar QRIS terlebih dahulu.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      placeOrder({
        customerName,
        nimNip,
        tableNumber,
        orderType,
        paymentMethod,
        paymentProofName: proofFileName,
      });
      setIsSubmitting(false);
    }, 300);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1C1C]/60"
      onClick={closeDrawer}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Keranjang dan Antrean Pesanan E-Canteen"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg h-full bg-[#FFFDF9] border-l border-[#DFD6CA] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#DFD6CA] bg-[#F5F1EB] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#A84712]">
              E-Canteen Unpam Viktor
            </p>
            <h2 className="font-serif text-xl font-bold text-[#1C1C1C]">
              {activeOrder && entries.length === 0
                ? "Status Antrean Digital"
                : "Keranjang Pesanan"}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="min-h-[44px] min-w-[44px] px-3 border border-[#DFD6CA] bg-[#FFFDF9] text-xs font-semibold text-[#1C1C1C] hover:bg-[#EBE3D7] transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Active Order Tracker */}
          {activeOrder && (
            <div className="border border-[#DFD6CA] bg-[#F5F1EB] p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#575049]">
                    Nomor Antrean Digital
                  </p>
                  <p className="font-serif text-3xl font-bold text-[#1C1C1C] tabular-nums">
                    {activeOrder.orderCode}
                  </p>
                  <p className="text-xs text-[#575049] mt-0.5">
                    {activeOrder.customerName} ({activeOrder.nimNip}) ·{" "}
                    {activeOrder.createdAt} WIB
                  </p>
                </div>
                <span className="px-3 py-1 bg-[#B85016] text-white text-xs font-semibold">
                  {activeOrder.status === "cancelled"
                    ? "Dibatalkan"
                    : STATUS_STEPS.find((s) => s.id === activeOrder.status)
                        ?.label}
                </span>
              </div>

              {activeOrder.status !== "cancelled" && (
                <ol className="space-y-2.5 border-t border-[#DFD6CA] pt-3.5">
                  {STATUS_STEPS.map((step, index) => {
                    const currentIndex = STATUS_STEPS.findIndex(
                      (s) => s.id === activeOrder.status
                    );
                    const reached = index <= currentIndex;
                    return (
                      <li key={step.id} className="flex items-start gap-3">
                        <span
                          className={`mt-1 w-3 h-3 shrink-0 border ${
                            reached
                              ? "bg-[#B85016] border-[#B85016]"
                              : "bg-[#FFFDF9] border-[#DFD6CA]"
                          }`}
                        />
                        <div>
                          <p
                            className={`text-xs font-semibold ${
                              reached ? "text-[#1C1C1C]" : "text-[#575049]"
                            }`}
                          >
                            {step.label}
                          </p>
                          <p className="text-xs text-[#575049]">{step.detail}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              )}

              <div className="border-t border-[#DFD6CA] pt-3 space-y-1.5 text-xs text-[#575049]">
                {activeOrder.items.map((it, idx) => (
                  <div
                    key={`${it.name}-${idx}`}
                    className="flex justify-between gap-2"
                  >
                    <span>
                      {it.quantity}x {it.name} ({it.boothNumber})
                      {it.note ? ` · "${it.note}"` : ""}
                    </span>
                    <span className="font-semibold text-[#1C1C1C] tabular-nums">
                      {formatRupiah(it.subtotal)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between pt-2 border-t border-[#DFD6CA] text-sm font-bold text-[#1C1C1C]">
                  <span>Total ({activeOrder.paymentMethod.toUpperCase()})</span>
                  <span className="tabular-nums">
                    {formatRupiah(activeOrder.totalAmount)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeOrder.status !== "completed" &&
                  activeOrder.status !== "cancelled" && (
                    <button
                      type="button"
                      onClick={advanceOrderStatus}
                      className="flex-1 min-h-[44px] px-4 bg-[#1C1C1C] text-white text-xs font-semibold hover:bg-[#312D2A] transition-colors cursor-pointer"
                    >
                      Simulasikan Tahap Berikutnya
                    </button>
                  )}
                {activeOrder.status === "pending" && (
                  <button
                    type="button"
                    onClick={cancelActiveOrder}
                    className="min-h-[44px] px-4 border border-[#DFD6CA] bg-[#FFFDF9] text-xs font-semibold text-[#1C1C1C] hover:bg-[#EBE3D7] transition-colors cursor-pointer"
                  >
                    Batalkan
                  </button>
                )}
                {(activeOrder.status === "completed" ||
                  activeOrder.status === "cancelled") && (
                  <button
                    type="button"
                    onClick={resetActiveOrder}
                    className="min-h-[44px] px-4 border border-[#DFD6CA] bg-[#FFFDF9] text-xs font-semibold text-[#1C1C1C] hover:bg-[#EBE3D7] transition-colors cursor-pointer"
                  >
                    Buat Pesanan Baru
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Empty State */}
          {entries.length === 0 && !activeOrder && (
            <div className="border border-[#DFD6CA] bg-[#F5F1EB] p-8 text-center">
              <p className="font-serif text-2xl font-bold text-[#1C1C1C] mb-2">
                Keranjang Masih Kosong
              </p>
              <p className="text-sm text-[#575049] mb-6">
                Pilih makanan, minuman, atau cemilan dari stan kantin Kampus
                Viktor untuk memulai pesanan.
              </p>
              <a
                href="#menu"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center min-h-[44px] px-6 bg-[#1C1C1C] text-white text-sm font-semibold hover:bg-[#312D2A] transition-colors"
              >
                Pilih Menu Kantin
              </a>
            </div>
          )}

          {/* Cart Items & Checkout Form */}
          {entries.length > 0 && (
            <form onSubmit={handleCheckout} noValidate className="space-y-6">
              <ul className="space-y-4">
                {entries.map((entry) => (
                  <li
                    key={entry.item.id}
                    className="border border-[#DFD6CA] bg-[#F5F1EB] p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-[#A84712]">
                          Stan {entry.item.boothNumber} · {entry.item.tenantName}
                        </p>
                        <h3 className="font-serif text-base font-bold text-[#1C1C1C]">
                          {entry.item.name}
                        </h3>
                        <p className="text-xs text-[#575049] tabular-nums">
                          {formatRupiah(entry.item.price)} / porsi
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(entry.item.id)}
                        className="min-h-[44px] px-2.5 text-xs font-semibold text-[#575049] hover:text-[#1C1C1C] cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="inline-flex items-center border border-[#1C1C1C] bg-[#FFFDF9] self-start">
                        <button
                          type="button"
                          aria-label={`Kurangi ${entry.item.name}`}
                          onClick={() => updateQty(entry.item.id, -1)}
                          className="min-h-[44px] min-w-[40px] flex items-center justify-center text-sm font-bold text-[#1C1C1C] cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-3 text-sm font-bold tabular-nums">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Tambah ${entry.item.name}`}
                          onClick={() => updateQty(entry.item.id, 1)}
                          className="min-h-[44px] min-w-[40px] flex items-center justify-center text-sm font-bold text-[#1C1C1C] cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <input
                        type="text"
                        value={entry.note}
                        onChange={(e) =>
                          updateNote(entry.item.id, e.target.value)
                        }
                        placeholder="Catatan (misal: pedas sedang)"
                        className="flex-1 min-h-[44px] px-3 bg-[#FFFDF9] border border-[#DFD6CA] text-xs text-[#1C1C1C] placeholder:text-[#575049]"
                      />
                    </div>
                  </li>
                ))}
              </ul>

              {/* Order Details */}
              <div className="space-y-4 border-t border-[#DFD6CA] pt-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="order-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1C] mb-1"
                    >
                      Nama Pemesan
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Nama Lengkap"
                      className="w-full min-h-[44px] px-3 bg-[#F5F1EB] border border-[#DFD6CA] text-sm text-[#1C1C1C] placeholder:text-[#575049]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-nim"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1C] mb-1"
                    >
                      NIM / NIP
                    </label>
                    <input
                      id="order-nim"
                      type="text"
                      value={nimNip}
                      onChange={(e) => setNimNip(e.target.value)}
                      placeholder="Nomor Induk"
                      className="w-full min-h-[44px] px-3 bg-[#F5F1EB] border border-[#DFD6CA] text-sm text-[#1C1C1C] placeholder:text-[#575049]"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1C] mb-1.5">
                    Tipe Pesanan
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setOrderType("dine_in")}
                      className={`min-h-[44px] px-3 text-xs font-semibold border cursor-pointer ${
                        orderType === "dine_in"
                          ? "bg-[#1C1C1C] text-white border-[#1C1C1C]"
                          : "bg-[#F5F1EB] text-[#1C1C1C] border-[#DFD6CA]"
                      }`}
                    >
                      Makan di Kantin
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderType("takeaway")}
                      className={`min-h-[44px] px-3 text-xs font-semibold border cursor-pointer ${
                        orderType === "takeaway"
                          ? "bg-[#1C1C1C] text-white border-[#1C1C1C]"
                          : "bg-[#F5F1EB] text-[#1C1C1C] border-[#DFD6CA]"
                      }`}
                    >
                      Bungkus (Takeaway)
                    </button>
                  </div>
                </div>

                {orderType === "dine_in" && (
                  <div>
                    <label
                      htmlFor="order-table"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1C] mb-1"
                    >
                      Nomor Meja (Opsional)
                    </label>
                    <input
                      id="order-table"
                      type="text"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      placeholder="Misal: Meja 08 Selasar"
                      className="w-full min-h-[44px] px-3 bg-[#F5F1EB] border border-[#DFD6CA] text-sm text-[#1C1C1C] placeholder:text-[#575049]"
                    />
                  </div>
                )}

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1C] mb-1.5">
                    Metode Pembayaran
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("qris")}
                      className={`min-h-[44px] px-3 text-xs font-semibold border inline-flex items-center justify-center gap-2 cursor-pointer ${
                        paymentMethod === "qris"
                          ? "bg-[#1C1C1C] text-white border-[#1C1C1C]"
                          : "bg-[#F5F1EB] text-[#1C1C1C] border-[#DFD6CA]"
                      }`}
                    >
                      <QrisGlyph className="w-4 h-4" />
                      <span>QRIS Statis Stan</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("cash")}
                      className={`min-h-[44px] px-3 text-xs font-semibold border cursor-pointer ${
                        paymentMethod === "cash"
                          ? "bg-[#1C1C1C] text-white border-[#1C1C1C]"
                          : "bg-[#F5F1EB] text-[#1C1C1C] border-[#DFD6CA]"
                      }`}
                    >
                      Tunai di Kasir
                    </button>
                  </div>
                </div>

                {paymentMethod === "qris" && (
                  <div className="border border-[#DFD6CA] bg-[#F5F1EB] p-4 space-y-2.5">
                    <p className="text-xs font-semibold text-[#1C1C1C]">
                      Unggah Bukti Pembayaran QRIS
                    </p>
                    <p className="text-xs text-[#575049]">
                      Setelah memindai QRIS milik kios, lampirkan tangkapan
                      layar bukti transfer.
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setProofFileName(e.target.files?.[0]?.name ?? "")
                      }
                      className="block w-full text-xs text-[#575049] file:mr-3 file:min-h-[40px] file:px-3 file:border file:border-[#DFD6CA] file:bg-[#FFFDF9] file:text-xs file:font-semibold file:text-[#1C1C1C] cursor-pointer"
                    />
                  </div>
                )}

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-xs font-semibold text-[#A24310] bg-[#F5F1EB] border border-[#B85016] px-3 py-2.5"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="border-t border-[#DFD6CA] pt-4 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#575049]">
                    Total Pembayaran
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#1C1C1C] tabular-nums">
                    {formatRupiah(totalAmount)}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] px-6 bg-[#B85016] text-white text-sm font-semibold hover:bg-[#9D4210] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isSubmitting
                    ? "Membuat Nomor Antrean..."
                    : "Kirim Pesanan ke Stan"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
