import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductDetailView, {
  PRODUCT_ALIASES,
  type ProductKey,
} from "@/components/sections/products/ProductDetailView";
import { getProductDetail } from "@/lib/strapi/client";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import SiteFooter from "@/components/sections/chrome/SiteFooter";

export const revalidate = 60;

const FALLBACK_METADATA: Record<ProductKey, { title: string; description: string }> = {
  "storm-ev-lr200": {
    title: "Storm EV LongRange 200 | Euler Motors",
    description:
      "Discover Storm EV LongRange 200 with 200+ km RealRange™, 1,500 kg payload capacity and advanced vehicle features.",
  },
  "hiload-ev": {
    title: "HiLoad EV | Electric Cargo Vehicle",
    description:
      "Explore Euler HiLoad EV, an electric cargo three-wheeler available in SR and XR variants, built for everyday commercial operations.",
  },
  "turbo-ev-1000": {
    title: "Turbo EV 1000 | Electric Cargo Vehicle",
    description:
      "Explore the Euler Turbo EV 1000, an electric cargo vehicle with up to 1,000 kg payload capacity. Discover its range, performance and features.",
  },
  "storm-ev-t1500": {
    title: "Storm EV T1500 | Electric Truck",
    description:
      "Explore Storm EV T1500, a heavy-duty electric cargo vehicle with 1,500 kg payload capacity, 140+ km RealRange™ and fast charging.",
  },
};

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

  const product = await getProductDetail(canonical);
  const fallback = FALLBACK_METADATA[canonical];

  return {
    title: product?.metaTitle || fallback.title,
    description: product?.metaDescription || fallback.description,
  };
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
