import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ProfileSettingsClient } from "@/components/ProfileSettingsClient";
import { AUTH_COOKIE_NAME, decodeSessionCookie } from "@/lib/auth";

async function ProfileContent() {
  const cookieStore = await cookies();
  const user = decodeSessionCookie(cookieStore.get(AUTH_COOKIE_NAME)?.value);

  if (!user) {
    redirect("/login?redirect=/profile");
  }

  return <ProfileSettingsClient initialUser={user} />;
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F1EB] flex items-center justify-center text-sm text-[#575049]">
          Memuat profil &amp; pengaturan...
        </div>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}
