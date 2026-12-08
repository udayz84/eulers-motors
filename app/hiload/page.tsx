import type { Metadata } from "next";
import ProductDetailView from "@/components/sections/products/ProductDetailView";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import SiteFooter from "@/components/sections/chrome/SiteFooter";

export const metadata: Metadata = {
  title: "HiLoad EV | Electric Cargo Vehicle",
  description:
    "Explore Euler HiLoad EV, an electric cargo three-wheeler available in SR and XR variants, built for everyday commercial operations.",
};

export default function HiLoadPage() {
  return (
    <>
      <SiteNavbar />
      <ProductDetailView slug="hiload-ev" />
      <SiteFooter />
    </>
  );
}
