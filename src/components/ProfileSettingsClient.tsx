"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { BowlLogoMark } from "@/components/Icons";
import {
  getRoleLabel,
  type AuthUser,
  type UserPreferences,
} from "@/lib/auth";
import { useAuthStore } from "@/store/authStore";

interface ProfileSettingsClientProps {
  initialUser: AuthUser;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  defaultOrderType: "dine_in",
  pushNotifications: true,
  vibrationFeedback: true,
};

export function ProfileSettingsClient({
  initialUser,
}: ProfileSettingsClientProps) {
  const router = useRouter();
  const storeUser = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const logout = useAuthStore((s) => s.logout);
  const isLoading = useAuthStore((s) => s.isLoading);

  const activeUser = storeUser ?? initialUser;

  // State Profil
  const [fullName, setFullName] = useState(activeUser.fullName);
  const [nimNip, setNimNip] = useState(activeUser.nimNip ?? "");
  const [phoneNumber, setPhoneNumber] = useState(activeUser.phoneNumber ?? "");
  const [profileNotice, setProfileNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // State Preferensi
  const initialPrefs = activeUser.preferences ?? DEFAULT_PREFERENCES;
  const [defaultOrderType, setDefaultOrderType] = useState<
    "dine_in" | "takeaway"
  >(initialPrefs.defaultOrderType);
  const [pushNotifications, setPushNotifications] = useState(
    initialPrefs.pushNotifications
  );
  const [vibrationFeedback, setVibrationFeedback] = useState(
    initialPrefs.vibrationFeedback
  );
  const [prefsNotice, setPrefsNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // State Ubah Kata Sandi
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordNotice, setPasswordNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSaveProfile(e: FormEvent) {
    e.preventDefault();
    setProfileNotice(null);

    const res = await updateProfile({
      fullName,
      nimNip,
      phoneNumber,
    });

    if (!res.ok) {
      setProfileNotice({
        type: "error",
        text: res.error || "Gagal menyimpan profil.",
      });
      return;
    }

    setProfileNotice({
      type: "success",
      text: "Informasi profil berhasil diperbarui.",
    });
    router.refresh();
  }

  async function handleSavePreferences(e: FormEvent) {
    e.preventDefault();
    setPrefsNotice(null);

    const res = await updateProfile({
      preferences: {
        defaultOrderType,
        pushNotifications,
        vibrationFeedback,
      },
    });

    if (!res.ok) {
      setPrefsNotice({
        type: "error",
        text: res.error || "Gagal menyimpan pengaturan.",
      });
      return;
    }

    setPrefsNotice({
      type: "success",
      text: "Preferensi pesanan & notifikasi tersimpan.",
    });
    router.refresh();
  }

  async function handleChangePassword(e: FormEvent) {
    e.preventDefault();
    setPasswordNotice(null);

    if (newPassword !== confirmPassword) {
      setPasswordNotice({
        type: "error",
        text: "Konfirmasi kata sandi baru tidak cocok.",
      });
      return;
    }

    const res = await updateProfile({
      currentPassword,
      newPassword,
    });

    if (!res.ok) {
      setPasswordNotice({
        type: "error",
        text: res.error || "Gagal mengubah kata sandi.",
      });
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordNotice({
      type: "success",
      text: "Kata sandi berhasil diperbarui.",
    });
  }

  async function handleLogout() {
    await logout();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#F5F1EB] text-[#1C1C1C]">
      {/* Header */}
      <header className="bg-[#FFFDF9] border-b border-[#DFD6CA] px-4 sm:px-8 py-4">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <BowlLogoMark className="w-8 h-8 text-[#1C1C1C] transition-transform group-hover:-translate-y-0.5" />
            <div className="leading-tight">
              <span className="block font-serif text-lg font-bold text-[#1C1C1C]">
                Profil &amp; Pengaturan
              </span>
              <span className="block text-xs text-[#575049]">
                E-Canteen Unpam Kampus Viktor
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2.5">
            {activeUser.role === "tenant" && (
              <Link
                href="/kds"
                className="min-h-[40px] inline-flex items-center px-3.5 border border-[#B85016] text-[#B85016] text-xs font-semibold hover:bg-[#B85016] hover:text-white transition-colors"
              >
                Kitchen KDS
              </Link>
            )}
            {activeUser.role === "admin" && (
              <Link
                href="/admin"
                className="min-h-[40px] inline-flex items-center px-3.5 border border-[#B85016] text-[#B85016] text-xs font-semibold hover:bg-[#B85016] hover:text-white transition-colors"
              >
                Admin Panel
              </Link>
            )}
            <Link
              href="/"
              className="min-h-[40px] inline-flex items-center px-3.5 border border-[#DFD6CA] bg-[#F5F1EB] text-xs font-semibold hover:bg-[#EBE3D7] transition-colors"
            >
              &larr; Katalog
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="min-h-[40px] px-3.5 bg-[#1C1C1C] text-white text-xs font-semibold hover:bg-[#312D2A] transition-colors cursor-pointer"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-8 py-8 space-y-6">
        {/* Ringkasan Akun */}
        <section className="bg-[#FFFDF9] border border-[#DFD6CA] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-serif text-2xl font-bold text-[#1C1C1C]">
                {activeUser.fullName}
              </h1>
              <span className="px-2.5 py-0.5 text-xs font-semibold bg-[#EBE3D7] border border-[#DFD6CA] text-[#1C1C1C]">
                {getRoleLabel(activeUser)}
              </span>
            </div>
            <p className="text-sm text-[#575049] mt-1">{activeUser.email}</p>
            {activeUser.boothNumber && (
              <p className="text-xs font-medium text-[#B85016] mt-1">
                {activeUser.tenantName} &bull; Stan {activeUser.boothNumber}
              </p>
            )}
          </div>
        </section>

        {/* Form 1: Informasi Profil */}
        <section className="bg-[#FFFDF9] border border-[#DFD6CA] p-6">
          <h2 className="font-serif text-xl font-bold text-[#1C1C1C]">
            Informasi Profil
          </h2>
          <p className="text-xs text-[#575049] mt-1">
            Data ini digunakan untuk identifikasi pesanan di loket stan dan
            konfirmasi WhatsApp.
          </p>

          {profileNotice && (
            <div
              role="status"
              className={`mt-4 px-4 py-3 text-sm font-medium border ${
                profileNotice.type === "success"
                  ? "bg-[#F0F7F1] border-[#2E6F40]/30 text-[#1E4D2B]"
                  : "bg-[#FDF2EC] border-[#B85016]/40 text-[#8F3A0B]"
              }`}
            >
              {profileNotice.text}
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="profile-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#575049] mb-1.5"
                >
                  Nama Lengkap
                </label>
                <input
                  id="profile-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 bg-[#F5F1EB]/60 border border-[#DFD6CA] text-sm focus:outline-none focus:border-[#1C1C1C]"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#575049] mb-1.5"
                >
                  Email (Tidak Dapat Diubah)
                </label>
                <input
                  id="profile-email"
                  type="email"
                  disabled
                  value={activeUser.email}
                  className="w-full min-h-[44px] px-3.5 bg-[#EBE3D7]/50 border border-[#DFD6CA] text-sm text-[#746B62] cursor-not-allowed"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-nim"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#575049] mb-1.5"
                >
                  NIM / NIP
                </label>
                <input
                  id="profile-nim"
                  type="text"
                  value={nimNip}
                  onChange={(e) => setNimNip(e.target.value)}
                  placeholder="Opsional untuk tenant"
                  className="w-full min-h-[44px] px-3.5 bg-[#F5F1EB]/60 border border-[#DFD6CA] text-sm focus:outline-none focus:border-[#1C1C1C]"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#575049] mb-1.5"
                >
                  Nomor WhatsApp
                </label>
                <input
                  id="profile-phone"
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="0812xxxxxxxx"
                  className="w-full min-h-[44px] px-3.5 bg-[#F5F1EB]/60 border border-[#DFD6CA] text-sm focus:outline-none focus:border-[#1C1C1C]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="min-h-[44px] px-5 bg-[#1C1C1C] text-white text-sm font-semibold hover:bg-[#312D2A] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {isLoading ? "Menyimpan..." : "Simpan Perubahan Profil"}
            </button>
          </form>
        </section>

        {/* Form 2: Preferensi Pesanan & Notifikasi */}
        <section className="bg-[#FFFDF9] border border-[#DFD6CA] p-6">
          <h2 className="font-serif text-xl font-bold text-[#1C1C1C]">
            Pengaturan Pesanan &amp; Notifikasi PWA
          </h2>
          <p className="text-xs text-[#575049] mt-1">
            Atur preferensi bawaan saat checkout dan peringatan ketika makanan
            siap diambil.
          </p>

          {prefsNotice && (
            <div
              role="status"
              className={`mt-4 px-4 py-3 text-sm font-medium border ${
                prefsNotice.type === "success"
                  ? "bg-[#F0F7F1] border-[#2E6F40]/30 text-[#1E4D2B]"
                  : "bg-[#FDF2EC] border-[#B85016]/40 text-[#8F3A0B]"
              }`}
            >
              {prefsNotice.text}
            </div>
          )}

          <form onSubmit={handleSavePreferences} className="mt-5 space-y-5">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#575049] mb-2">
                Tipe Pesanan Bawaan
              </span>
              <div className="flex flex-wrap gap-3">
                {[
                  { id: "dine_in" as const, label: "Dine-in (Makan di Tempat)" },
                  { id: "takeaway" as const, label: "Takeaway (Bungkus)" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDefaultOrderType(opt.id)}
                    className={`min-h-[44px] px-4 text-sm font-medium border transition-colors cursor-pointer ${
                      defaultOrderType === opt.id
                        ? "bg-[#1C1C1C] text-white border-[#1C1C1C]"
                        : "bg-[#F5F1EB] text-[#1C1C1C] border-[#DFD6CA] hover:bg-[#EBE3D7]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#DFD6CA]">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pushNotifications}
                  onChange={(e) => setPushNotifications(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#B85016]"
                />
                <span>
                  <span className="block text-sm font-semibold text-[#1C1C1C]">
                    Notifikasi Web Push (Status Siap Ambil)
                  </span>
                  <span className="block text-xs text-[#575049]">
                    Tampilkan notifikasi di layar HP saat pesanan selesai
                    disiapkan stan.
                  </span>
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={vibrationFeedback}
                  onChange={(e) => setVibrationFeedback(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#B85016]"
                />
                <span>
                  <span className="block text-sm font-semibold text-[#1C1C1C]">
                    Getar Perangkat (Vibration Feedback)
                  </span>
                  <span className="block text-xs text-[#575049]">
                    Aktifkan getaran singkat saat status pesanan berubah menjadi
                    Siap Diambil.
                  </span>
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="min-h-[44px] px-5 bg-[#B85016] text-white text-sm font-semibold hover:bg-[#9C4211] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {isLoading ? "Menyimpan..." : "Simpan Pengaturan"}
            </button>
          </form>
        </section>

        {/* Form 3: Keamanan & Kata Sandi */}
        <section className="bg-[#FFFDF9] border border-[#DFD6CA] p-6">
          <h2 className="font-serif text-xl font-bold text-[#1C1C1C]">
            Keamanan Akun
          </h2>
          <p className="text-xs text-[#575049] mt-1">
            Perbarui kata sandi akun Anda secara berkala.
          </p>

          {passwordNotice && (
            <div
              role="status"
              className={`mt-4 px-4 py-3 text-sm font-medium border ${
                passwordNotice.type === "success"
                  ? "bg-[#F0F7F1] border-[#2E6F40]/30 text-[#1E4D2B]"
                  : "bg-[#FDF2EC] border-[#B85016]/40 text-[#8F3A0B]"
              }`}
            >
              {passwordNotice.text}
            </div>
          )}

          <form onSubmit={handleChangePassword} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="current-pw"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#575049] mb-1.5"
                >
                  Kata Sandi Saat Ini
                </label>
                <input
                  id="current-pw"
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full min-h-[44px] px-3.5 bg-[#F5F1EB]/60 border border-[#DFD6CA] text-sm focus:outline-none focus:border-[#1C1C1C]"
                />
              </div>

              <div>
                <label
                  htmlFor="new-pw"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#575049] mb-1.5"
                >
                  Kata Sandi Baru
                </label>
                <input
                  id="new-pw"
                  type="password"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min. 6 karakter"
                  className="w-full min-h-[44px] px-3.5 bg-[#F5F1EB]/60 border border-[#DFD6CA] text-sm focus:outline-none focus:border-[#1C1C1C]"
                />
              </div>

              <div>
                <label
                  htmlFor="confirm-pw"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#575049] mb-1.5"
                >
                  Konfirmasi Kata Sandi
                </label>
                <input
                  id="confirm-pw"
                  type="password"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi kata sandi"
                  className="w-full min-h-[44px] px-3.5 bg-[#F5F1EB]/60 border border-[#DFD6CA] text-sm focus:outline-none focus:border-[#1C1C1C]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="min-h-[44px] px-5 border border-[#1C1C1C] bg-[#FFFDF9] text-[#1C1C1C] text-sm font-semibold hover:bg-[#1C1C1C] hover:text-white disabled:opacity-60 transition-colors cursor-pointer"
            >
              Ubah Kata Sandi
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
