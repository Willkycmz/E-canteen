"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  MenuItem,
  OrderStatus,
  OrderType,
  PaymentMethod,
} from "@/data/canteen";

export interface CartEntry {
  item: MenuItem;
  quantity: number;
  note: string;
}

export interface ActiveOrder {
  orderCode: string;
  customerName: string;
  nimNip: string;
  tableNumber: string;
  orderType: OrderType;
  paymentMethod: PaymentMethod;
  paymentProofName: string;
  status: OrderStatus;
  totalAmount: number;
  createdAt: string;
  items: {
    name: string;
    boothNumber: string;
    quantity: number;
    subtotal: number;
    note: string;
  }[];
}

interface CartStoreState {
  entries: CartEntry[];
  isDrawerOpen: boolean;
  activeOrder: ActiveOrder | null;
  queueCounter: number;
  addItem: (item: MenuItem) => void;
  updateQty: (itemId: string, delta: number) => void;
  updateNote: (itemId: string, note: string) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  placeOrder: (payload: {
    customerName: string;
    nimNip: string;
    tableNumber: string;
    orderType: OrderType;
    paymentMethod: PaymentMethod;
    paymentProofName: string;
  }) => ActiveOrder | null;
  advanceOrderStatus: () => void;
  cancelActiveOrder: () => void;
  resetActiveOrder: () => void;
}

const STATUS_FLOW: OrderStatus[] = [
  "pending",
  "processing",
  "ready",
  "completed",
];

export const useCartStore = create<CartStoreState>()(
  persist(
    (set, get) => ({
      entries: [],
      isDrawerOpen: false,
      activeOrder: null,
      queueCounter: 42,

      addItem: (item) => {
        if (!item.isAvailable) return;
        set((state) => {
          const existing = state.entries.find((e) => e.item.id === item.id);
          if (existing) {
            return {
              entries: state.entries.map((e) =>
                e.item.id === item.id
                  ? { ...e, quantity: e.quantity + 1 }
                  : e
              ),
            };
          }
          return {
            entries: [...state.entries, { item, quantity: 1, note: "" }],
          };
        });
      },

      updateQty: (itemId, delta) => {
        set((state) => ({
          entries: state.entries
            .map((e) =>
              e.item.id === itemId
                ? { ...e, quantity: e.quantity + delta }
                : e
            )
            .filter((e) => e.quantity > 0),
        }));
      },

      updateNote: (itemId, note) => {
        set((state) => ({
          entries: state.entries.map((e) =>
            e.item.id === itemId ? { ...e, note } : e
          ),
        }));
      },

      removeItem: (itemId) => {
        set((state) => ({
          entries: state.entries.filter((e) => e.item.id !== itemId),
        }));
      },

      clearCart: () => set({ entries: [] }),

      openDrawer: () => set({ isDrawerOpen: true }),

      closeDrawer: () => set({ isDrawerOpen: false }),

      placeOrder: ({
        customerName,
        nimNip,
        tableNumber,
        orderType,
        paymentMethod,
        paymentProofName,
      }) => {
        const { entries, queueCounter } = get();
        if (entries.length === 0) return null;

        const nextNumber = queueCounter + 1;
        const orderCode = `V-${String(nextNumber).padStart(3, "0")}`;
        const totalAmount = entries.reduce(
          (sum, entry) => sum + entry.item.price * entry.quantity,
          0
        );

        const newOrder: ActiveOrder = {
          orderCode,
          customerName: customerName.trim(),
          nimNip: nimNip.trim(),
          tableNumber: tableNumber.trim(),
          orderType,
          paymentMethod,
          paymentProofName,
          status: "pending",
          totalAmount,
          createdAt: new Date().toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
          }),
          items: entries.map((e) => ({
            name: e.item.name,
            boothNumber: e.item.boothNumber,
            quantity: e.quantity,
            subtotal: e.item.price * e.quantity,
            note: e.note.trim(),
          })),
        };

        set({
          activeOrder: newOrder,
          entries: [],
          queueCounter: nextNumber,
        });

        return newOrder;
      },

      advanceOrderStatus: () => {
        set((state) => {
          if (!state.activeOrder) return state;
          const idx = STATUS_FLOW.indexOf(state.activeOrder.status);
          if (idx === -1 || idx >= STATUS_FLOW.length - 1) return state;
          const nextStatus = STATUS_FLOW[idx + 1];
          if (
            nextStatus === "ready" &&
            typeof navigator !== "undefined" &&
            "vibrate" in navigator
          ) {
            try {
              navigator.vibrate([100, 50, 100]);
            } catch {
              // Ignore vibration errors on unsupported browsers
            }
          }
          return {
            activeOrder: {
              ...state.activeOrder,
              status: nextStatus,
            },
          };
        });
      },

      cancelActiveOrder: () => {
        set((state) => {
          if (!state.activeOrder || state.activeOrder.status !== "pending") {
            return state;
          }
          return {
            activeOrder: {
              ...state.activeOrder,
              status: "cancelled",
            },
          };
        });
      },

      resetActiveOrder: () => set({ activeOrder: null }),
    }),
    {
      name: "ecanteen-unpam-cart-v1",
      partialize: (state) => ({
        entries: state.entries,
        activeOrder: state.activeOrder,
        queueCounter: state.queueCounter,
      }),
    }
  )
);
