import type { Metadata } from "next";
import NeoNavbar from "@/components/sections/NeoNavbar";
import NeoTechHero from "@/components/sections/neo-technology/NeoTechHero";
import NeoTechWhyMatters from "@/components/sections/neo-technology/NeoTechWhyMatters";
import NeoTechBuiltByEuler from "@/components/sections/neo-technology/NeoTechBuiltByEuler";
import NeoTechInsideNeo from "@/components/sections/neo-technology/NeoTechInsideNeo";
import NeoTechCharging from "@/components/sections/neo-technology/NeoTechCharging";
import NeoTechTestedProven from "@/components/sections/neo-technology/NeoTechTestedProven";
import NeoTechChargingNetwork from "@/components/sections/neo-technology/NeoTechChargingNetwork";
import NeoTechShepherd from "@/components/sections/neo-technology/NeoTechShepherd";
import NeoContactSection from "@/components/sections/NeoContactSection";
import NeoFooter from "@/components/sections/NeoFooter";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "NEO Technology | Technology that works for your day",
  description:
    "Every part of Neo is built to help you drive, earn and worry less.",
  canonicalPath: "/neo/technology",
  siteName: "NEO by Euler",
  fallbackImage: "/assets/neo/technology/hero-bg.png",
});

export default function NeoTechnologyPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-black text-white">
      <NeoNavbar glow borderless />
      <NeoTechHero />
      <NeoTechWhyMatters />
      <NeoTechBuiltByEuler />
      <NeoTechInsideNeo />
      <NeoTechCharging />
      <NeoTechTestedProven />
      <NeoTechChargingNetwork />
      <NeoTechShepherd />
      <div className="md:hidden">
        <NeoContactSection mode="mobile" sectionId="contact-mobile" />
      </div>
      <div className="hidden md:block">
        <NeoContactSection mode="desktop" />
      </div>
      <NeoFooter />
    </main>
  );
}
