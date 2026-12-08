import type { Metadata } from "next";
import ProductDetailView from "@/components/sections/products/ProductDetailView";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import SiteFooter from "@/components/sections/chrome/SiteFooter";

export const metadata: Metadata = {
  title: "Storm EV LongRange 200 | Euler Motors",
  description:
    "Discover Storm EV LongRange 200 with 200+ km RealRange™, 1,500 kg payload capacity and advanced vehicle features.",
};

export default function Lr200Page() {
  return (
    <>
      <SiteNavbar />
      <ProductDetailView slug="storm-ev-lr200" />
      <SiteFooter />
    </>
  );
}
