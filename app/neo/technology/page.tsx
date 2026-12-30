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
import { getNeoTechnologyPageData, mediaUrl } from "@/lib/strapi/client";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getNeoTechnologyPageData();
  const heroImage = data?.hero?.desktopImage
    ? mediaUrl(data.hero.desktopImage, "/assets/neo/technology/hero-bg.png")
    : "/assets/neo/technology/hero-bg.png";

  return buildPageMetadata({
    title: "NEO Technology | Technology that works for your day",
    description:
      "Every part of Neo is built to help you drive, earn and worry less.",
    canonicalPath: "/neo/technology",
    seo: data?.seo,
    siteName: "NEO by Euler",
    fallbackImage: heroImage,
  });
}

export default async function NeoTechnologyPage() {
  const data = await getNeoTechnologyPageData();

  return (
    <main className="relative min-h-screen overflow-x-clip bg-black text-white">
      <NeoNavbar glow borderless />
      <NeoTechHero data={data?.hero} />
      <NeoTechWhyMatters />
      <NeoTechBuiltByEuler data={data?.builtByEuler} />
      <NeoTechInsideNeo />
      <NeoTechCharging />
      <NeoTechTestedProven />
      <NeoTechChargingNetwork data={data?.chargingNetwork} />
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
