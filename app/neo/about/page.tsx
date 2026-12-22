import type { Metadata } from "next";
import NeoNavbar from "@/components/sections/NeoNavbar";
import NeoAboutHero from "@/components/sections/neo-about/NeoAboutHero";
import NeoAboutNumbers from "@/components/sections/neo-about/NeoAboutNumbers";
import NeoAboutDrivesUs from "@/components/sections/neo-about/NeoAboutDrivesUs";
import NeoAboutBelief from "@/components/sections/neo-about/NeoAboutBelief";
import NeoAboutJourney from "@/components/sections/neo-about/NeoAboutJourney";
import NeoAboutPeople from "@/components/sections/neo-about/NeoAboutPeople";
import NeoAboutLife from "@/components/sections/neo-about/NeoAboutLife";
import NeoAboutPartners from "@/components/sections/neo-about/NeoAboutPartners";
import NeoAboutESG from "@/components/sections/neo-about/NeoAboutESG";
import NeoAboutReports from "@/components/sections/neo-about/NeoAboutReports";
import NeoContactSection from "@/components/sections/NeoContactSection";
import NeoFooter from "@/components/sections/NeoFooter";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About NEO | Built around the people who keep India moving",
  description:
    "We build electric vehicles around the needs of the people who drive them every day. Learn about NEO by Euler.",
  canonicalPath: "/neo/about",
  siteName: "NEO by Euler",
  fallbackImage: "/assets/neo/about/hero-bg.png",
});

export default function NeoAboutPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-black text-white">
      <NeoNavbar glow borderless />
      <NeoAboutHero />
      <NeoAboutNumbers />
      <NeoAboutDrivesUs />
      <NeoAboutBelief />
      <NeoAboutJourney />
      <NeoAboutPeople />
      <NeoAboutLife />
      <NeoAboutPartners />
      <NeoAboutESG />
      <NeoAboutReports />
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
