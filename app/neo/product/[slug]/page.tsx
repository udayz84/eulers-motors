import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
import { getProductDetail, mediaUrl } from "@/lib/strapi/client";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

const NEO_PRODUCT_SLUGS = [
  "hirange-plus-pro",
  "hirange-maxx-300",
  "neo-hicity-maxx-xr",
] as const;

export function generateStaticParams() {
  return NEO_PRODUCT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductDetail(slug);

  if (!product && !NEO_PRODUCT_SLUGS.includes(slug as (typeof NEO_PRODUCT_SLUGS)[number])) {
    return { title: "Product | NEO by Euler" };
  }

  const fallbackImage = product?.hero?.mainImage
    ? mediaUrl(product.hero.mainImage, "/assets/neo/product/hero-bg.png")
    : "/assets/neo/product/hero-bg.png";

  return buildPageMetadata({
    title: product?.metaTitle || `${product?.title || slug} | NEO by Euler`,
    description:
      product?.metaDescription ||
      product?.hero?.tagline ||
      "Explore NEO by Euler electric three-wheelers built for longer days, more rides, and fewer stops.",
    canonicalPath: `/neo/product/${slug}`,
    siteName: "NEO by Euler",
    fallbackImage,
  });
}

export default async function NeoProductSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const isKnownSlug = NEO_PRODUCT_SLUGS.includes(
    slug as (typeof NEO_PRODUCT_SLUGS)[number]
  );
  const product = await getProductDetail(slug);

  if (!product && !isKnownSlug) {
    notFound();
  }

  const heroMainImage = product?.hero?.mainImage
    ? mediaUrl(product.hero.mainImage, "/assets/neo/product/hero-bg.png")
    : undefined;
  const heroMobileImage = product?.mobileImage
    ? mediaUrl(product.mobileImage, "/assets/neo/product/hero-mobile-bg.png")
    : undefined;
  const featureCardImages = product?.overview?.cards?.map((c) =>
    c.image ? mediaUrl(c.image, "/assets/neo/product/feature-cluster.png") : ""
  );
  const specCategoryImages = product?.specs?.categories?.map((c) =>
    c.image ? mediaUrl(c.image, "/assets/neo/product/specs-charging.png") : ""
  );

  return (
    <main
      className="relative min-h-screen overflow-x-clip bg-white text-[#121212]"
      data-product-slug={slug}
    >
      <NeoProductMobileScale />
      <NeoNavbar glow borderless />
      <NeoProductHero
        data={product?.hero}
        mainImageUrl={heroMainImage}
        mobileImageUrl={heroMobileImage}
      />
      <NeoProductFeatures
        data={product?.overview}
        cardImages={featureCardImages}
      />
      <NeoProductVariants />
      <div className="lg:hidden">
        <NeoSavingsCalculatorMobile />
      </div>
      <div className="hidden lg:block">
        <NeoSavingsCalculator />
      </div>
      <NeoProductGallery />
      <NeoProductSpecs
        data={product?.specs}
        categoryImages={specCategoryImages}
      />
      <NeoProductLoan data={product?.loanCalculator} />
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
