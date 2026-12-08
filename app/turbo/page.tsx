import type { Metadata } from "next";
import ProductDetailView from "@/components/sections/products/ProductDetailView";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import SiteFooter from "@/components/sections/chrome/SiteFooter";

export const metadata: Metadata = {
  title: "Turbo EV 1000 | Electric Cargo Vehicle",
  description:
    "Explore the Euler Turbo EV 1000, an electric cargo vehicle with up to 1,000 kg payload capacity. Discover its range, performance and features.",
};

export default function TurboPage() {
  return (
    <>
      <SiteNavbar />
      <ProductDetailView slug="turbo-ev-1000" />
      <SiteFooter />
    </>
  );
}
