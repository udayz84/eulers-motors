import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductDetailView, {
  PRODUCT_ALIASES,
  type ProductKey,
} from "@/components/sections/products/ProductDetailView";
import { getProductMetadata } from "@/lib/product-seo";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import SiteFooter from "@/components/sections/chrome/SiteFooter";

export const revalidate = 3600;

function resolveCanonical(slug: string): ProductKey | null {
  return PRODUCT_ALIASES[slug] ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const canonical = resolveCanonical(slug);

  if (!canonical) return { title: "Product | Euler Motors" };

  return getProductMetadata(canonical);
}

export function generateStaticParams() {
  return Object.keys(PRODUCT_ALIASES).map((slug) => ({ slug }));
}

export default async function ProductSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const canonical = resolveCanonical(slug);

  if (!canonical) notFound();

  return (
    <>
      <SiteNavbar />
      <ProductDetailView slug={canonical} />
      <SiteFooter />
    </>
  );
}
