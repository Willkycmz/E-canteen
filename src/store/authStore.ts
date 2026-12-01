"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthUser, UserPreferences } from "@/lib/auth";

interface RegisterBuyerPayload {
  fullName: string;
  email: string;
  password: string;
  nimNip: string;
  phoneNumber: string;
}

interface UpdateProfilePayload {
  fullName?: string;
  nimNip?: string;
  phoneNumber?: string;
  currentPassword?: string;
  newPassword?: string;
  preferences?: UserPreferences;
}

interface AuthStoreState {
  user: AuthUser | null;
  isLoading: boolean;
  hasHydrated: boolean;
  setUser: (user: AuthUser | null) => void;
  fetchSession: () => Promise<AuthUser | null>;
  login: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; user?: AuthUser; error?: string }>;
  registerBuyer: (
    payload: RegisterBuyerPayload
  ) => Promise<{ ok: boolean; user?: AuthUser; error?: string }>;
  updateProfile: (
    payload: UpdateProfilePayload
  ) => Promise<{ ok: boolean; user?: AuthUser; error?: string }>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthStoreState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      hasHydrated: false,

      setUser: (user) => set({ user }),

      fetchSession: async () => {
        try {
          const res = await fetch("/api/auth/me", { cache: "no-store" });
          if (!res.ok) {
            set({ user: null, hasHydrated: true });
            return null;
          }
          const data = (await res.json()) as { user: AuthUser | null };
          set({ user: data.user, hasHydrated: true });
          return data.user;
        } catch {
          set({ hasHydrated: true });
          return null;
        }
      },

      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          });
          const data = (await res.json()) as {
            user?: AuthUser;
            error?: string;
          };
          if (!res.ok || !data.user) {
            set({ isLoading: false });
            return {
              ok: false,
              error: data.error || "Email atau kata sandi salah.",
            };
          }
          set({ user: data.user, isLoading: false, hasHydrated: true });
          return { ok: true, user: data.user };
        } catch {
          set({ isLoading: false });
          return { ok: false, error: "Gagal terhubung ke server." };
        }
      },

      registerBuyer: async (payload) => {
        set({ isLoading: true });
        try {
          const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          const data = (await res.json()) as {
            user?: AuthUser;
            error?: string;
          };
          if (!res.ok || !data.user) {
            set({ isLoading: false });
            return {
              ok: false,
              error: data.error || "Gagal mendaftarkan akun.",
            };
          }
          set({ user: data.user, isLoading: false, hasHydrated: true });
          return { ok: true, user: data.user };
        } catch {
          set({ isLoading: false });
          return { ok: false, error: "Gagal terhubung ke server." };
        }
      },

      updateProfile: async (payload) => {
        set({ isLoading: true });
        try {
          const res = await fetch("/api/profile", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          const data = (await res.json()) as {
            user?: AuthUser;
            error?: string;
          };
          if (!res.ok || !data.user) {
            set({ isLoading: false });
            return {
              ok: false,
              error: data.error || "Gagal memperbarui profil.",
            };
          }
          set({ user: data.user, isLoading: false });
          return { ok: true, user: data.user };
        } catch {
          set({ isLoading: false });
          return { ok: false, error: "Gagal terhubung ke server." };
        }
      },

      logout: async () => {
        set({ isLoading: true });
        try {
          await fetch("/api/auth/logout", { method: "POST" });
        } finally {
          set({ user: null, isLoading: false });
        }
      },
    }),
    {
      name: "ecanteen-auth-storage",
      partialize: (state) => ({ user: state.user }),
    }
  )
);
