import type { Metadata } from "next";
import type { ProductKey } from "@/components/sections/products/ProductDetailView";
import { getProductDetail, mediaUrl } from "@/lib/strapi/client";
import { buildPageMetadata } from "@/lib/seo";

export const PRODUCT_FALLBACK_METADATA: Record<
  ProductKey,
  { title: string; description: string; image: string }
> = {
  "storm-ev-lr200": {
    title: "Storm EV LongRange 200 | Euler Motors",
    description:
      "Discover Storm EV LongRange 200 with 200+ km RealRange™, 1,500 kg payload capacity and advanced vehicle features.",
    image: "/assets/products/vehicle-storm-lr200-clean.png",
  },
  "hiload-ev": {
    title: "HiLoad EV | Electric Cargo Vehicle",
    description:
      "Explore Euler HiLoad EV, an electric cargo three-wheeler available in SR and XR variants, built for everyday commercial operations.",
    image: "/assets/products/vehicle-hiload-ev-clean.png",
  },
  "turbo-ev-1000": {
    title: "Turbo EV 1000 | Electric Cargo Vehicle",
    description:
      "Explore the Euler Turbo EV 1000, an electric cargo vehicle with up to 1,000 kg payload capacity. Discover its range, performance and features.",
    image: "/assets/products/vehicle-turbo-1000-clean.png",
  },
  "storm-ev-t1500": {
    title: "Storm EV T1500 | Electric Truck",
    description:
      "Explore Storm EV T1500, a heavy-duty electric cargo vehicle with 1,500 kg payload capacity, 140+ km RealRange™ and fast charging.",
    image: "/assets/products/vehicle-storm-t1500-clean.png",
  },
};

export async function getProductMetadata(
  slug: ProductKey,
  canonicalPath = `/products/${slug}`
): Promise<Metadata> {
  const product = await getProductDetail(slug);
  const fallback = PRODUCT_FALLBACK_METADATA[slug];
  const heroImg = product?.hero?.mainImage || product?.image;
  const fallbackImage = heroImg ? mediaUrl(heroImg, fallback.image) : fallback.image;

  return buildPageMetadata({
    title: product?.metaTitle || fallback.title,
    description: product?.metaDescription || fallback.description,
    canonicalPath,
    fallbackImage,
  });
}
