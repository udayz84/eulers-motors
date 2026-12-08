import type { Metadata } from "next";
import ProductDetailView from "@/components/sections/products/ProductDetailView";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import SiteFooter from "@/components/sections/chrome/SiteFooter";

export const metadata: Metadata = {
  title: "Storm EV T1500 | Electric Truck",
  description:
    "Explore Storm EV T1500, a heavy-duty electric cargo vehicle with 1,500 kg payload capacity, 140+ km RealRange™ and fast charging.",
};

export default function StormT1500Page() {
  return (
    <>
      <SiteNavbar />
      <ProductDetailView slug="storm-ev-t1500" />
      <SiteFooter />
    </>
  );
}
