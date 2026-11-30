import { CampusShowcaseSection } from "@/components/CampusShowcaseSection";
import { CartOrderDrawer } from "@/components/CartOrderDrawer";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { LocationContactSection } from "@/components/LocationContactSection";
import { MenuCatalogSection } from "@/components/MenuCatalogSection";
import { Navbar } from "@/components/Navbar";
import { SwRegistrar } from "@/components/SwRegistrar";

export default function HomePage() {
  return (
    <>
      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#1C1C1C] focus:text-white focus:text-sm focus:font-semibold"
      >
        Lewati ke Daftar Menu
      </a>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <MenuCatalogSection />
        <CampusShowcaseSection />
        <LocationContactSection />
      </main>
      <Footer />
      <CartOrderDrawer />
      <SwRegistrar />
    </>
  );
}
