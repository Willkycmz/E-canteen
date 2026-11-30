"use client";

import { useEffect } from "react";
import { formatRupiah } from "@/data/canteen";
import { useCartStore } from "@/store/cartStore";
import { BagIcon } from "./Icons";

export function SwRegistrar() {
  const entries = useCartStore((s) => s.entries);
  const activeOrder = useCartStore((s) => s.activeOrder);
  const isDrawerOpen = useCartStore((s) => s.isDrawerOpen);
  const openDrawer = useCartStore((s) => s.openDrawer);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      "serviceWorker" in navigator &&
      process.env.NODE_ENV === "production"
    ) {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/", updateViaCache: "none" })
        .catch(() => undefined);
    }
  }, []);

  const totalQty = entries.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = entries.reduce(
    (sum, item) => sum + item.item.price * item.quantity,
    0
  );

  if (isDrawerOpen || (totalQty === 0 && !activeOrder)) {
    return null;
  }

  return (
    <div className="fixed bottom-4 inset-x-4 sm:left-auto sm:right-6 sm:w-auto z-40">
      <button
        type="button"
        onClick={openDrawer}
        className="w-full sm:w-auto min-h-[48px] px-5 py-3 bg-[#1C1C1C] text-white border border-[#3B3530] shadow-lg flex items-center justify-between gap-5 hover:bg-[#312D2A] transition-colors cursor-pointer"
      >
        <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
          <BagIcon className="w-4 h-4 text-[#F19A67]" />
          <span>
            {totalQty > 0
              ? `${totalQty} item di keranjang`
              : `Antrean ${activeOrder?.orderCode}`}
          </span>
        </span>
        <span className="text-sm font-bold text-[#F19A67] tabular-nums">
          {totalQty > 0 ? formatRupiah(totalAmount) : "Pantau Status"}
        </span>
      </button>
    </div>
  );
}
