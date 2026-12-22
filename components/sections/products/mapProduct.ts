import type {
  StrapiProductSpecs,
  StrapiSpecCategory,
  StrapiVariantsCompare,
} from "@/types/strapi";
import { mediaUrl } from "@/lib/strapi/client";
import type { SpecContent } from "./ProductSpecs";
import type { VariantData } from "./ProductVariantsCompare";

const FALLBACK_SPEC_IMAGE = "/assets/products/spec-image.png";
const ALL_SPEC_ICONS = [
  "spec-ic-bolt.png",
  "spec-ic-rocket.png",
  "spec-ic-speedometer.png",
  "spec-ic-steering.png",
  "spec-ic-target.svg",
  "spec-ic-charge.svg",
  "spec-ic-clock.svg",
  "spec-ic-bell.svg",
  "spec-ic-doc.svg",
  "spec-ic-location.svg",
  "spec-ic-analytics.svg",
  "spec-ic-phone.svg",
];

function resolveFallbackRowIcon(
  label: string,
  categoryName: string,
  index: number,
  used: Set<string>
): string {
  const lower = label.toLowerCase();
  let preferred = "";
  if (/speed/.test(lower)) preferred = "spec-ic-speedometer.png";
  else if (/torque|accel|gradeability/.test(lower)) preferred = "spec-ic-rocket.png";
  else if (/drive\s*mode|steering/.test(lower)) preferred = "spec-ic-steering.png";
  else if (/power|motor|charge|battery/.test(lower)) preferred = "spec-ic-bolt.png";

  if (preferred && !used.has(preferred)) return preferred;

  const startOffset = categoryName.toLowerCase() === "performance" ? 0 : 4;
  for (let offset = 0; offset < ALL_SPEC_ICONS.length; offset++) {
    const candidate = ALL_SPEC_ICONS[(startOffset + index + offset) % ALL_SPEC_ICONS.length];
    if (!used.has(candidate)) return candidate;
  }
  return ALL_SPEC_ICONS[index % ALL_SPEC_ICONS.length];
}

/**
 * Maps an array of Strapi spec categories to the SpecContent record shape.
 */
export function mapSpecCategories(categories?: StrapiSpecCategory[]): SpecContent | null {
  if (!categories || categories.length === 0) return null;

  const content: SpecContent = {};
  for (const category of categories) {
    if (!category.categoryName) continue;
    const categoryName = category.categoryName;
    const used = new Set<string>();
    content[categoryName] = {
      rows: (category.rows || []).map((row, idx) => {
        const icon =
          row.icon && !used.has(row.icon)
            ? row.icon
            : resolveFallbackRowIcon(row.label, categoryName, idx, used);
        used.add(icon);
        return {
          icon,
          label: row.label,
          value: row.value,
        };
      }),
      image: category.image
        ? mediaUrl(category.image, FALLBACK_SPEC_IMAGE)
        : FALLBACK_SPEC_IMAGE,
      imageAlt: category.imageAlt || "Euler Motors specifications",
    };
  }

  return Object.keys(content).length ? content : null;
}

/**
 * Maps the Strapi `product.specs` component to the SpecContent record shape
 * consumed by ProductSpecs. Returns null when no categories exist so callers
 * can fall back to their per-product hardcoded spec content.
 */
export function mapSpecContent(data?: StrapiProductSpecs): SpecContent | null {
  return mapSpecCategories(data?.categories);
}

/**
 * Maps the Strapi `product.variants-compare` variants to the VariantData[]
 * shape consumed by ProductVariantsCompare. Returns null when empty so callers
 * can fall back to their per-product hardcoded variant lists.
 */
export function mapVariants(data?: StrapiVariantsCompare): VariantData[] | null {
  const variants = data?.variants || [];
  if (variants.length === 0) return null;

  return variants.map((variant) => ({
    name: variant.name,
    price: variant.priceNumeric ?? 0,
    bodyType: variant.bodyType || "",
    payload: variant.payload || "",
    range: variant.range || "",
    runningCost: variant.runningCost || "",
    fullCharge: variant.fullCharge || "",
    cargoSpace: variant.cargoSpace || "",
    specRows: variant.specRows?.length
      ? variant.specRows.map((r) => ({ label: r.label, value: r.value }))
      : undefined,
  }));
}

/**
 * Resolves the comparison truck image, preferring the CMS media with the
 * per-product local asset as fallback.
 */
export function mapTruckImage(data: StrapiVariantsCompare | undefined, fallback: string): string {
  return data?.truckImage ? mediaUrl(data.truckImage, fallback) : fallback;
}
