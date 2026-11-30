"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export function LogoutButton() {
  const router = useRouter();
  const logout = useAuthStore((s) => s.logout);

  async function handleLogout() {
    await logout();
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="min-h-[40px] px-3.5 bg-[#1C1C1C] text-white text-xs font-semibold hover:bg-[#312D2A] transition-colors cursor-pointer"
    >
      Keluar
    </button>
  );
}
