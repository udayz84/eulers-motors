import type { Metadata } from "next";
import ProductDetailView from "@/components/sections/products/ProductDetailView";
import { getProductDetail } from "@/lib/strapi/client";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import SiteFooter from "@/components/sections/chrome/SiteFooter";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const product = await getProductDetail("storm-ev-lr200");

  return {
    title: product?.metaTitle || "Storm EV LongRange 200 | Euler Motors",
    description:
      product?.metaDescription ||
      "Discover Storm EV LongRange 200 with 200+ km RealRange™, 1,500 kg payload capacity and advanced vehicle features.",
  };
}

export default function ProductsPage() {
  return (
    <>
      <SiteNavbar />
      <ProductDetailView slug="storm-ev-lr200" />
      <SiteFooter />
    </>
  );
}
