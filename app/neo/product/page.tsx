import type { Metadata } from "next";
import NeoNavbar from "@/components/sections/NeoNavbar";
import NeoProductMobileScale from "@/components/sections/neo-product/NeoProductMobileScale";
import NeoProductHero from "@/components/sections/neo-product/NeoProductHero";
import NeoProductFeatures from "@/components/sections/neo-product/NeoProductFeatures";
import NeoProductVariants from "@/components/sections/neo-product/NeoProductVariants";
import NeoSavingsCalculator from "@/components/sections/NeoSavingsCalculator";
import NeoSavingsCalculatorMobile from "@/components/sections/NeoSavingsCalculatorMobile";
import NeoProductGallery from "@/components/sections/neo-product/NeoProductGallery";
import NeoProductSpecs from "@/components/sections/neo-product/NeoProductSpecs";
import NeoProductLoan from "@/components/sections/neo-product/NeoProductLoan";
import NeoProductReviews from "@/components/sections/neo-product/NeoProductReviews";
import NeoProductOtherVehicles from "@/components/sections/neo-product/NeoProductOtherVehicles";
import NeoContactSection from "@/components/sections/NeoContactSection";
import NeoFooter from "@/components/sections/NeoFooter";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "NEO HiRANGE & HiCITY | NEO by Euler",
  description:
    "Explore NEO by Euler electric three-wheelers built for longer days, more rides, and fewer stops.",
  canonicalPath: "/neo/product",
  siteName: "NEO by Euler",
  fallbackImage: "/assets/neo/product/hero-bg.png",
});

export default function NeoProductPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-white text-[#121212]">
      <NeoProductMobileScale />
      <NeoNavbar glow borderless />
      <NeoProductHero />
      <NeoProductFeatures />
      <NeoProductVariants />
      <div className="lg:hidden">
        <NeoSavingsCalculatorMobile />
      </div>
      <div className="hidden lg:block">
        <NeoSavingsCalculator />
      </div>
      <NeoProductGallery />
      <NeoProductSpecs />
      <NeoProductLoan />
      <NeoProductReviews />
      <NeoProductOtherVehicles />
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
