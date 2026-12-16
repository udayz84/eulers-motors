import type { ComponentType } from "react";
import SavingsCalculator from "@/components/sections/SavingsCalculator";
import CustomerReviews, { type ReviewItem as ReviewsReviewItem } from "@/components/sections/CustomerReviews";
import ContactSection from "@/components/sections/ContactSection";
import ProductHero from "@/components/sections/products/ProductHero";
import HiLoadHero from "@/components/sections/products/HiLoadHero";
import TurboHero from "@/components/sections/products/TurboHero";
import StormT1500Hero from "@/components/sections/products/StormT1500Hero";
import ProductSpecs, {
  SPEC_CONTENT,
  HILOAD_SPEC_CONTENT,
  TURBO_SPEC_CONTENT,
  STORM_T1500_SPEC_CONTENT,
  type SpecContent,
} from "@/components/sections/products/ProductSpecs";
import ProductVariantsCompare, {
  STORM_LR200_VARIANTS,
  HILOAD_VARIANTS,
  TURBO_VARIANTS,
  STORM_T1500_VARIANTS,
  type VariantData,
} from "@/components/sections/products/ProductVariantsCompare";
import ProductLoanCalculator from "@/components/sections/products/ProductLoanCalculator";
import ProductOverview from "@/components/sections/products/ProductOverview";
import ProductOtherVehicles, { type VehicleCard } from "@/components/sections/products/ProductOtherVehicles";
import { ProductVariantProvider } from "@/components/sections/products/ProductVariantContext";
import { getHomePageData, getProductDetail, mediaUrl, VERIFY_CMS } from "@/lib/strapi/client";
import { mapSpecCategories, mapSpecContent, mapVariants, mapTruckImage } from "./mapProduct";

export type ProductKey = "storm-ev-lr200" | "hiload-ev" | "turbo-ev-1000" | "storm-ev-t1500";

/**
 * Per-product presentation config: the bespoke hero component and the
 * hardcoded spec/variant fallbacks used when Strapi is offline or a product
 * has no CMS content yet. CMS data (when present) always takes precedence.
 */
const PRODUCT_CONFIG: Record<
  ProductKey,
  {
    Hero: ComponentType<{ data?: import("@/types/strapi").StrapiProductHero }>;
    specFallback: SpecContent;
    variantsFallback: VariantData[];
    truckImgFallback: string;
    loanDefaultVehicleIndex: number;
  }
> = {
  "storm-ev-lr200": {
    Hero: ProductHero,
    specFallback: SPEC_CONTENT,
    variantsFallback: STORM_LR200_VARIANTS,
    truckImgFallback: "/assets/products/vehicle-storm-lr200-clean.png",
    loanDefaultVehicleIndex: 0,
  },
  "hiload-ev": {
    Hero: HiLoadHero,
    specFallback: HILOAD_SPEC_CONTENT,
    variantsFallback: HILOAD_VARIANTS,
    truckImgFallback: "/assets/products/vehicle-hiload-ev-clean.png",
    loanDefaultVehicleIndex: 3,
  },
  "turbo-ev-1000": {
    Hero: TurboHero,
    specFallback: TURBO_SPEC_CONTENT,
    variantsFallback: TURBO_VARIANTS,
    truckImgFallback: "/assets/products/vehicle-turbo-1000-clean.png",
    loanDefaultVehicleIndex: 2,
  },
  "storm-ev-t1500": {
    Hero: StormT1500Hero,
    specFallback: STORM_T1500_SPEC_CONTENT,
    variantsFallback: STORM_T1500_VARIANTS,
    truckImgFallback: "/assets/products/vehicle-storm-t1500-clean.png",
    loanDefaultVehicleIndex: 1,
  },
};

const LR200_OVERVIEW_FALLBACK: import("@/types/strapi").StrapiProductOverviewSection = {
  title: "The Strength Behind Every Delivery",
  cards: [
    {
      title: "Extended Range",
      description: "200+ km of real range with a certified payload of 1,500 kg.",
    },
    {
      title: "Motor Performance",
      description: "35 kW peak power and 160 Nm peak torque.",
    },
    {
      title: "Three Drive Modes",
      description: "Range, Thunder and Rhino modes for different driving requirements.",
    },
    {
      title: "Fast Charging",
      description: "Get 100 km of range with just 15 minutes of DC fast charging.",
    },
    {
      title: "Advanced Safety",
      description: "ADAS, night vision, dash cam and reverse camera are included.",
    },
    {
      title: "Cargo Capacity",
      description: "330 cu. ft. container volume with a 10 ft. deck length.",
    },
  ],
};

const LR200_OTHER_VEHICLES_FALLBACK: VehicleCard[] = [
  {
    id: "turbo-ev-1000-city",
    name: "Turbo EV 1000 City",
    image: "/assets/other-vehicles/turbo-ev-1000.png",
    ground: "#4B423F",
    href: "/products/turbo-ev-1000",
    stats: [
      { label: "On one charge", value: "135", unit: "km" },
      { label: "Load capacity", value: "1,000", unit: "kg" },
      { label: "Max speed", value: "65", unit: "kmph" },
      { label: "Charging time", value: "4–4.5", unit: "hrs" },
    ],
  },
  {
    id: "turbo-ev-1000-range-maxx",
    name: "Turbo EV 1000 Range Maxx",
    image: "/assets/other-vehicles/turbo-ev-1000.png",
    ground: "#4B423F",
    href: "/products/turbo-ev-1000",
    stats: [
      { label: "On one charge", value: "180 ± 10", unit: "km" },
      { label: "Load capacity", value: "1,000", unit: "kg" },
      { label: "Max speed", value: "70", unit: "kmph" },
      { label: "Charging time", value: "5–6", unit: "hrs" },
    ],
  },
  {
    id: "turbo-ev-1000-fast-charge",
    name: "Turbo EV 1000 Fast Charge",
    image: "/assets/other-vehicles/turbo-ev-1000.png",
    ground: "#4B423F",
    href: "/products/turbo-ev-1000",
    stats: [
      { label: "On one charge", value: "140 ± 10", unit: "km" },
      { label: "Load capacity", value: "1,000", unit: "kg" },
      { label: "Max speed", value: "70", unit: "kmph" },
      { label: "Charging time", value: "4.5–5", unit: "hrs" },
    ],
  },
  {
    id: "hiload-sr",
    name: "HiLoad SR",
    image: "/assets/other-vehicles/hiload-ev.png",
    ground: "#524F56",
    href: "/products/hiload-ev",
    stats: [
      { label: "On one charge", value: "120", unit: "km" },
      { label: "Max speed", value: "52", unit: "kmph" },
      { label: "Charging time", value: "4 hrs 36 min", unit: "" },
    ],
  },
  {
    id: "hiload-xr",
    name: "HiLoad XR",
    image: "/assets/other-vehicles/hiload-ev.png",
    ground: "#524F56",
    href: "/products/hiload-ev",
    stats: [
      { label: "On one charge", value: "155", unit: "km" },
      { label: "Load capacity", value: "702", unit: "kg (FB)" },
      { label: "Max speed", value: "52", unit: "kmph" },
      { label: "Charging time", value: "4 hrs 19 min", unit: "" },
    ],
  },
  {
    id: "storm-ev-t1500",
    name: "Storm EV T1500",
    image: "/assets/other-vehicles/storm-ev-t1500.png",
    ground: "#4B423F",
    href: "/products/storm-ev-t1500",
    stats: [
      { label: "On one charge", value: "140+", unit: "km" },
      { label: "Load capacity", value: "1,500", unit: "kg" },
      { label: "Max speed", value: "70", unit: "kmph" },
      { label: "Charging time", value: "6 hrs", unit: "(3.3 kW AC)" },
    ],
  },
];

const T1500_OVERVIEW_FALLBACK: import("@/types/strapi").StrapiProductOverviewSection = {
  title: "The Strength Behind Every Delivery",
  cards: [
    {
      title: "Heavy-Duty Payload",
      description: "Carries a certified payload of 1,500 kg with 140+ km of real range.",
    },
    {
      title: "Motor Performance",
      description: "30 kW peak motor power and 140 Nm peak torque.",
    },
    {
      title: "Three Drive Modes",
      description: "Range, Thunder and Rhino modes for different driving requirements.",
    },
    {
      title: "Fast Charging",
      description: "Get 100 km of range with 30 minutes of DC fast charging.",
    },
    {
      title: "Advanced Safety",
      description: "ADAS, night vision, dash cam and reverse camera are included.",
    },
    {
      title: "Heavy-Duty Chassis",
      description: "Heavy-duty ladder frame chassis with increased thickness to bear extreme loads.",
    },
  ],
};

const T1500_OTHER_VEHICLES_FALLBACK: VehicleCard[] = [
  ...LR200_OTHER_VEHICLES_FALLBACK.slice(0, 5),
  {
    id: "storm-ev-lr200",
    name: "Storm EV LongRange 200",
    image: "/assets/other-vehicles/storm-ev-lr200.webp",
    ground: "#4B423F",
    href: "/products/lr200",
    stats: [
      { label: "On one charge", value: "200+", unit: "km" },
      { label: "Load capacity", value: "1,500", unit: "kg" },
      { label: "Max speed", value: "70", unit: "kmph" },
      { label: "Charging time", value: "5 hrs", unit: "(6.6 kW AC)" },
    ],
  },
];

const TURBO_OVERVIEW_FALLBACK: import("@/types/strapi").StrapiProductOverviewSection = {
  title: "The Strength Behind Every Delivery",
  cards: [
    {
      title: "Real-World Range",
      description: "135 km of real range with a certified payload capacity of 1,000 kg.",
    },
    {
      title: "Motor Performance",
      description: "15 kW peak power and 120 Nm peak torque for cargo operations.",
    },
    {
      title: "Drive Modes",
      description: "Range and Thunder modes let you choose between two driving modes.",
    },
    {
      title: "Braking & Control",
      description: "Regenerative braking and hill hold assist are built into the vehicle.",
    },
    {
      title: "Battery Protection",
      description: "IP67-rated battery protection with a water wading height of 1 foot.",
    },
    {
      title: "Cargo Capacity",
      description: "200 cu. ft. loadbody volume with a 7.6 ft. external deck length.",
    },
  ],
};

const TURBO_OTHER_VEHICLES_FALLBACK: VehicleCard[] = [
  LR200_OTHER_VEHICLES_FALLBACK[3], // HiLoad SR
  LR200_OTHER_VEHICLES_FALLBACK[4], // HiLoad XR
  LR200_OTHER_VEHICLES_FALLBACK[5], // Storm EV T1500
  T1500_OTHER_VEHICLES_FALLBACK[5], // Storm EV LongRange 200
];

const HILOAD_OVERVIEW_FALLBACK: import("@/types/strapi").StrapiProductOverviewSection = {
  title: "The Strength Behind Every Delivery.",
  cards: [
    {
      title: "Real-World Range",
      description: "120 km of real range for everyday cargo operations.",
    },
    {
      title: "Motor Performance",
      description: "8 kW peak power and 55 Nm peak torque.",
    },
    {
      title: "Drive Modes",
      description: "ECO and THUNDER modes for different driving requirements.",
    },
    {
      title: "Battery Capacity",
      description: "9.6 kWh lithium-ion battery with a nominal voltage of 48 V.",
    },
    {
      title: "Battery Protection",
      description: "IP67-rated battery protection with a water wading height of 250 mm.",
    },
    {
      title: "Easy Manoeuvrability",
      description: "3.4 m turning radius and 21% gradeability for everyday operations.",
    },
  ],
};

const HILOAD_OTHER_VEHICLES_FALLBACK: VehicleCard[] = [
  LR200_OTHER_VEHICLES_FALLBACK[0], // Turbo EV 1000 City
  LR200_OTHER_VEHICLES_FALLBACK[1], // Turbo EV 1000 Range Maxx
  LR200_OTHER_VEHICLES_FALLBACK[2], // Turbo EV 1000 Fast Charge
  LR200_OTHER_VEHICLES_FALLBACK[5], // Storm EV T1500
  T1500_OTHER_VEHICLES_FALLBACK[5], // Storm EV LongRange 200
];

/** Hardcoded other-vehicle cards kept as fallback stats/colors per canonical slug. */
const OTHER_VEHICLE_FALLBACKS: Record<string, VehicleCard> = {
  "storm-ev-lr200": {
    id: "storm-ev-lr200",
    name: "Storm EV LR 200",
    image: "/assets/other-vehicles/storm-ev-lr200.webp",
    ground: "#4B423F",
    href: "/products/lr200",
    stats: [
      { label: "on one charge", value: "200+", unit: "km" },
      { label: "Load capacity", value: "1,500", unit: "kg" },
      { label: "Running cost", value: "₹1.05", unit: "/km" },
      { label: "Charging Time", value: "15", unit: "min" },
    ],
  },
  "turbo-ev-1000": {
    id: "turbo-ev-1000",
    name: "TURBO EV 1000",
    image: "/assets/other-vehicles/turbo-ev-1000.png",
    ground: "#4B423F",
    href: "/products/turbo-ev-1000",
    stats: [
      { label: "on one charge", value: "220", unit: "km" },
      { label: "Load capacity", value: "1,000", unit: "kg" },
      { label: "Running cost", value: "₹0.98", unit: "/km" },
      { label: "Charging Time", value: "15", unit: "min" },
    ],
  },
  "hiload-ev": {
    id: "hiload-ev",
    name: "HiLoad EV",
    image: "/assets/other-vehicles/hiload-ev.png",
    ground: "#524F56",
    href: "/products/hiload-ev",
    stats: [
      { label: "on one charge", value: "170", unit: "km" },
      { label: "Load capacity", value: "688", unit: "kg" },
      { label: "Running cost", value: "₹0.85", unit: "/km" },
      { label: "Charging Time", value: "60", unit: "min" },
    ],
  },
  "storm-ev-t1500": {
    id: "storm-ev-t1500",
    name: "Storm EV T1500",
    image: "/assets/other-vehicles/storm-ev-t1500.png",
    ground: "#4B423F",
    href: "/products/storm-ev-t1500",
    stats: [
      { label: "on one charge", value: "210", unit: "km" },
      { label: "Load capacity", value: "1,500", unit: "kg" },
      { label: "Running cost", value: "₹1.15", unit: "/km" },
      { label: "Charging Time", value: "15", unit: "min" },
    ],
  },
};

function mapOtherVehicles(
  items:
    | import("@/types/strapi").StrapiOtherVehicleItem[]
    | undefined
): VehicleCard[] | undefined {
  if (!items || items.length === 0) return undefined;

  return items
    .filter((item) => item.slug)
    .map((item) => {
      const fb = OTHER_VEHICLE_FALLBACKS[item.slug] || Object.values(OTHER_VEHICLE_FALLBACKS)[0];
      const cmsImageUrl = item.image ? mediaUrl(item.image, "") : "";
      // If CMS has the duplicate generic cutout or is missing, use the dedicated local artwork
      const isPlaceholderCutout =
        !cmsImageUrl ||
        cmsImageUrl.includes("vehicle_storm_lr200_clean") ||
        cmsImageUrl.includes("vehicle_storm_t1500_clean");
      const image = isPlaceholderCutout ? (fb?.image || "") : cmsImageUrl;
      return {
        id: item.slug,
        name: fb?.name || item.slug,
        image,
        ground: fb?.ground || "#4B423F",
        href: fb?.href || `/products/${item.slug}`,
        stats: fb?.stats || [],
      };
    });
}

function mapReviews(
  reviews: import("@/types/strapi").ReviewItem[] | undefined
): ReviewsReviewItem[] | undefined {
  if (!reviews) return undefined;

  return reviews.map((r) => ({
    id: r.id,
    documentId: r.documentId,
    youtubeUrl: r.youtubeUrl || r.videoUrl || undefined,
    customerName: r.customerName,
    roleOrCompany: r.roleOrCompany,
    location: r.location,
    quote: r.quote,
    rating: r.rating,
    savingsMonthly: r.savingsMonthly,
    videoDuration: r.videoDuration,
    storyImage: r.storyImage ? mediaUrl(r.storyImage as never) : undefined,
    overlayImage: r.overlayImage ? mediaUrl(r.overlayImage as never) : undefined,
    avatarImage: r.avatarImage ? mediaUrl(r.avatarImage as never) : undefined,
    video: r.video ? mediaUrl(r.video as never) : undefined,
    videoUrl: r.videoUrl || r.youtubeUrl || undefined,
  }));
}

/**
 * Canonical product alias map — every historical URL keeps working and
 * resolves to its canonical CMS product slug.
 */
export const PRODUCT_ALIASES: Record<string, ProductKey> = {
  lr200: "storm-ev-lr200",
  "storm-ev-lr200": "storm-ev-lr200",
  "storm-lr200": "storm-ev-lr200",
  "storm-ev-lr-200": "storm-ev-lr200",
  hiload: "hiload-ev",
  "hiload-ev": "hiload-ev",
  turbo: "turbo-ev-1000",
  "turbo-ev-1000": "turbo-ev-1000",
  "storm-t1500": "storm-ev-t1500",
  "storm-ev-t1500": "storm-ev-t1500",
};

/**
 * Unified product detail page. Hero copy/stats/variants, spec and variant
 * data, overview cards, other vehicles, and reviews come from the Strapi
 * `product` collection; the per-product hardcoded constants act as offline
 * fallbacks, exactly like the careers page.
 */
export default async function ProductDetailView({ slug }: { slug: ProductKey }) {
  const config = PRODUCT_CONFIG[slug];
  const [product, homeData] = await Promise.all([
    getProductDetail(slug),
    getHomePageData(),
  ]);

  const specContent = VERIFY_CMS
    ? mapSpecContent(product?.specs) ?? {}
    : mapSpecContent(product?.specs) ?? config.specFallback;
  const variants = VERIFY_CMS
    ? mapVariants(product?.variantsCompare) ?? []
    : mapVariants(product?.variantsCompare) ?? config.variantsFallback;
  const heroPrimaryImage = product?.hero?.mainImage || product?.image;
  const truckImg = heroPrimaryImage
    ? mediaUrl(heroPrimaryImage, config.truckImgFallback)
    : mapTruckImage(product?.variantsCompare, config.truckImgFallback);
  const isLr200 = slug === "storm-ev-lr200";
  const isT1500 = slug === "storm-ev-t1500";
  const isTurbo = slug === "turbo-ev-1000";
  const isHiLoad = slug === "hiload-ev";
  const otherVehicles = VERIFY_CMS
    ? mapOtherVehicles(product?.otherVehicles?.items) ?? []
    : mapOtherVehicles(product?.otherVehicles?.items) ??
      (isLr200
        ? LR200_OTHER_VEHICLES_FALLBACK
        : isT1500
          ? T1500_OTHER_VEHICLES_FALLBACK
          : isTurbo
            ? TURBO_OTHER_VEHICLES_FALLBACK
            : isHiLoad
              ? HILOAD_OTHER_VEHICLES_FALLBACK
              : undefined);
  const overviewData =
    product?.overview ??
    (isLr200
      ? LR200_OVERVIEW_FALLBACK
      : isT1500
        ? T1500_OVERVIEW_FALLBACK
        : isTurbo
          ? TURBO_OVERVIEW_FALLBACK
          : isHiLoad
            ? HILOAD_OVERVIEW_FALLBACK
            : undefined);
  const reviews = VERIFY_CMS
    ? mapReviews(product?.reviews) ?? []
    : mapReviews(product?.reviews);
  const { Hero } = config;
  const collectionVariants = Array.isArray(product?.variants) ? product.variants : [];
  const heroVariants = collectionVariants.length
    ? collectionVariants.map((v) => ({
        id: v.id,
        name: v.name,
        fullName: v.fullName || v.name,
        range: v.range || "",
        price: v.price || "",
        image: v.image,
        tagline: v.tagline,
        stats: v.stats,
        specCategories: v.specCategories,
        overviewCards: v.overviewCards,
      }))
    : Array.isArray(product?.hero?.variants)
      ? product.hero.variants
      : [];

  const heroData = product?.hero
    ? {
        ...product.hero,
        mainImage: product.hero.mainImage || product.image,
        variants: heroVariants.length ? heroVariants : product.hero.variants,
      }
    : heroVariants.length || product?.image
      ? {
          ...(product?.image ? { mainImage: product.image } : {}),
          ...(heroVariants.length ? { variants: heroVariants } : {}),
        }
      : undefined;

  const fallbackVariantNames: Record<ProductKey, string[]> = {
    "hiload-ev": ["HiLoad SR", "HiLoad XR"],
    "turbo-ev-1000": ["Turbo EV 1000 City", "Turbo EV 1000 Range Maxx", "Turbo EV 1000 Fast Charge"],
    "storm-ev-t1500": ["T1500 – 220 cu. ft.", "T1500 – 260 cu. ft."],
    "storm-ev-lr200": ["LR 200 DV", "LR 200 PV", "LR 200 FB"],
  };
  const heroVariantNames =
    heroVariants.length ? heroVariants.map((v) => v.name) : fallbackVariantNames[slug];

  const showcaseImagesBySlug = Object.fromEntries(
    (homeData.productShowcase?.products ?? [])
      .map((p) => {
        const img = p.image ? mediaUrl(p.image) : "";
        return p.slug && img ? [p.slug, img] : null;
      })
      .filter((entry): entry is [string, string] => Boolean(entry))
  );

  const compareVariants =
    (isLr200 || isT1500) && Array.isArray(variants)
      ? variants.map((v) => {
          const lower = v.name.toLowerCase();
          const img = lower.includes("1500")
            ? (isT1500 ? truckImg : showcaseImagesBySlug["storm-ev-t1500"])
            : lower.includes("lr") || lower.includes("200") || lower.includes("long")
              ? (isLr200 ? truckImg : showcaseImagesBySlug["storm-ev-lr200"])
              : undefined;
          return img ? { ...v, image: img } : v;
        })
      : collectionVariants.some((v) => v.compareRows?.length)
        ? collectionVariants.map((v, idx) => {
            const cmpMatch = Array.isArray(variants) ? variants[idx] : undefined;
            return {
              name: v.name,
              price: v.priceNumeric ?? cmpMatch?.price ?? 0,
              bodyType: cmpMatch?.bodyType ?? "",
              payload: cmpMatch?.payload ?? "",
              range: v.range || cmpMatch?.range || "",
              runningCost: cmpMatch?.runningCost ?? "",
              fullCharge: cmpMatch?.fullCharge ?? "",
              cargoSpace: cmpMatch?.cargoSpace ?? "",
              specRows: v.compareRows?.length
                ? v.compareRows.map((r) => ({ label: r.label, value: r.value }))
                : cmpMatch?.specRows,
            };
          })
        : variants;

  const variantSpecContent: Record<string, SpecContent> = {};
  const variantOverviewCards: Record<string, import("@/types/strapi").StrapiOverviewCard[]> = {};
  for (const v of heroVariants) {
    const mappedSpecs = mapSpecCategories(v.specCategories);
    if (mappedSpecs) variantSpecContent[v.name] = mappedSpecs;
    if (v.overviewCards?.length) variantOverviewCards[v.name] = v.overviewCards;
  }

  return (
    <ProductVariantProvider variantNames={heroVariantNames}>
      <main className="overflow-clip">
        <Hero data={heroData} />
        <ProductSpecs
          specContent={specContent}
          variantSpecContent={Object.keys(variantSpecContent).length ? variantSpecContent : undefined}
          eyebrow={product?.specs?.eyebrow || undefined}
          title={
            product?.specs?.title ||
            (isLr200 || isT1500 || isTurbo || isHiLoad
              ? "Smart Features. Stronger Performance."
              : undefined)
          }
        />
        <SavingsCalculator
          eyebrow={homeData.savingsCalculator?.eyebrow}
          title={homeData.savingsCalculator?.title}
          defaultDailyKm={homeData.savingsCalculator?.defaultDailyKm}
          defaultYears={homeData.savingsCalculator?.defaultYears}
          vehicleImages={Object.fromEntries(
            (homeData.productShowcase?.products ?? [])
              .map((p) => {
                const key =
                  p.slug === "storm-ev-t1500"
                    ? "storm-t1500"
                    : p.slug === "storm-ev-lr200"
                      ? "storm-lr200"
                      : p.slug === "turbo-ev-1000"
                        ? "turbo-ev"
                        : p.slug === "hiload-ev"
                          ? "hiload-ev"
                          : null;
                const img = p.image ? mediaUrl(p.image) : "";
                return key && img ? [key, img] : null;
              })
              .filter((entry): entry is [string, string] => Boolean(entry))
          )}
        />
        <ProductVariantsCompare
          variants={compareVariants}
          truckImg={truckImg}
          stormImages={
            isLr200 || isT1500
              ? {
                  lr200: isLr200 ? truckImg : showcaseImagesBySlug["storm-ev-lr200"],
                  t1500: isT1500 ? truckImg : showcaseImagesBySlug["storm-ev-t1500"],
                }
              : undefined
          }
          eyebrow={product?.variantsCompare?.eyebrow || undefined}
          heading={
            product?.variantsCompare?.title ||
            (isTurbo
              ? "Compare Turbo variants side by side"
              : isLr200 || isT1500
                ? "Compare Storm EV LR200 & T1500"
                : undefined)
          }
        />
        <ProductLoanCalculator
          defaultVehicleIndex={config.loanDefaultVehicleIndex}
          vehicleImages={showcaseImagesBySlug}
          eyebrow={product?.loanCalculator?.eyebrow || undefined}
          title={
            product?.loanCalculator?.title ||
            (isLr200
              ? "Get Your Long EV on Easy EMIs"
              : isT1500
                ? "Get Your Storm EV on Easy EMIs"
                : isTurbo
                  ? "Get Your Turbo EV on Easy EMIs"
                  : isHiLoad
                    ? "Get Your HiLoad on Easy EMIs"
                    : undefined)
          }
          description={
            product?.loanCalculator?.subtitle ||
            (isLr200 || isT1500 || isTurbo || isHiLoad
              ? "Explore vehicle financing options and calculate your monthly EMI. Adjust the down payment and loan tenure to find a plan that works for you."
              : undefined)
          }
          defaultDownPayment={product?.loanCalculator?.defaultDownPayment ?? undefined}
          defaultTenureMonths={product?.loanCalculator?.defaultTenureMonths ?? undefined}
          defaultInterestRate={product?.loanCalculator?.defaultInterestRate ?? undefined}
          ctaLabel={product?.loanCalculator?.cta?.label || undefined}
          ctaHref={product?.loanCalculator?.cta?.href || undefined}
        />
        <CustomerReviews
          autoScrollOnMobile={false}
          reviews={reviews}
          eyebrow={product?.reviews?.length ? "Customer stories" : undefined}
          title={product?.reviews?.length ? "What our customers say" : undefined}
        />
        <ProductOverview
          data={overviewData}
          variantOverviewCards={Object.keys(variantOverviewCards).length ? variantOverviewCards : undefined}
        />
        <ProductOtherVehicles currentVehicleId={slug} vehicles={otherVehicles} />
        <ContactSection
          eyebrow={homeData.contactSection?.eyebrow}
          title={homeData.contactSection?.title}
          description={homeData.contactSection?.description}
          phone={homeData.contactSection?.phone}
          email={homeData.contactSection?.email}
          image={homeData.contactSection?.image ? mediaUrl(homeData.contactSection.image) : undefined}
          form={homeData.contactSection?.form}
        />
      </main>
    </ProductVariantProvider>
  );
}
