import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "E-Canteen Unpam Viktor | Kantin Kampus 2 Universitas Pamulang",
  description:
    "Platform pemesanan makanan dan minuman digital berbasis PWA untuk civitas akademika Universitas Pamulang Kampus 2 Viktor. Pesan dari kelas, ambil tanpa antre.",
  applicationName: "E-Canteen Unpam Viktor",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "E-Canteen",
  },
  icons: {
    icon: "/icon-192x192.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1C1C1C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F5F1EB] text-[#1C1C1C] selection:bg-[#B85016] selection:text-white">
        {children}
      </body>
    </html>
  );
}
