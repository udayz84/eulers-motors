import type { Metadata } from "next";
import ProductDetailView from "@/components/sections/products/ProductDetailView";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import SiteFooter from "@/components/sections/chrome/SiteFooter";
import { getProductMetadata } from "@/lib/product-seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return getProductMetadata("storm-ev-lr200", "/products");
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
