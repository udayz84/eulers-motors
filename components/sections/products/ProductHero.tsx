"use client";

import { Fragment, useState, useRef, useEffect } from "react";
import Image from "next/image";
import Arrow from "@/components/ui/Arrow";
import DecorativeIcon from "@/components/ui/DecorativeIcon";
import type { StrapiProductHero } from "@/types/strapi";
import { mediaUrl, VERIFY_CMS } from "@/lib/strapi/client";
import { useProductVariant } from "./ProductVariantContext";

const ASSET = "/assets/products/";

// Variant images may come from the CMS as absolute /uploads/... URLs or as
// bare filenames in /assets/products/ — resolve both.
const variantImg = (p: string) =>
  p.startsWith("/") || p.startsWith("http") ? p : `${ASSET}${p}`;

/** Stats entries */
const STATS = [
  { value: "200+", unit: "km", label: "Real Range" },
  { value: "1,500", unit: "kg", label: "Certified Payload" },
  { value: "70", unit: "kmph", label: "Maximum Speed" },
  { value: "15", unit: "min", label: "100 km DC Fast Charge" },
];

const VARIANTS = [
  {
    name: "LR 200 DV",
    fullName: "Storm EV LongRange 200",
    range: "200+ km RealRange™",
    price: "₹13.94 L",
    image: "vehicle-storm-lr200-clean.png",
  },
  {
    name: "LR 200 PV",
    fullName: "Storm EV LongRange 200 PV",
    range: "200+ km RealRange™",
    price: "₹13.49 L",
    image: "vehicle-storm-lr200-clean.png",
  },
  {
    name: "LR 200 FB",
    fullName: "Storm EV LongRange 200 FB",
    range: "200+ km RealRange™",
    price: "₹13.60 L",
    image: "vehicle-storm-lr200-clean.png",
  },
];

type HeroStat = { value: string; unit: string; label: string };
type HeroVariant = {
  name: string;
  fullName?: string;
  range: string;
  price: string;
  image: string;
  tagline?: string;
  stats?: HeroStat[];
};

type VariantSelectorProps = {
  selectedIndex: number;
  expanded: boolean;
  onToggle: () => void;
  onSelect: (index: number) => void;
};

function VariantOptions({
  selectedIndex,
  onSelect,
  variants,
}: Pick<VariantSelectorProps, "selectedIndex" | "onSelect"> & {
  variants: HeroVariant[];
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {variants.map((variant, index) => (
        <button
          key={variant.name}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(index);
          }}
          className={`flex w-full items-center gap-2 rounded-[10px] px-2 py-1.5 text-left transition-colors ${index === selectedIndex ? "bg-[#eaf1ff] font-bold" : "hover:bg-[#f4f7fb]"}`}
          aria-pressed={index === selectedIndex}
        >
          <span className="relative size-9 shrink-0 overflow-hidden rounded-[5px] bg-[#d9d9d9]">
            <Image
              src={`${variantImg(variant.image)}`}
              alt={variant.name}
              fill
              sizes="36px"
              className="object-contain p-0.5"
            />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-sans text-[13px] font-bold leading-tight text-[#0E2F6D]">
              {variant.name}
            </span>
            <span className="block truncate font-sans text-[11px] font-medium leading-tight text-[#0E2F6D]">
              {variant.range}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

/**
 * 3 elements: Image gallery thumbnails (42x42, rounded-4px)
 */
function Thumbs({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-end justify-start gap-[10px] lg:gap-2 ${className}`}
    >
      {/* Thumb 1 */}
      <div className="relative size-[42px] shrink-0 overflow-hidden rounded-[4px] bg-[#D9D9D9] shadow-sm lg:size-[62px]">
        <Image
          src="/assets/products/vehicle-storm-lr200-clean.png"
          alt="Storm EV LR 200 front angle"
          fill
          sizes="42px"
          className="object-contain p-1"
        />
      </div>

      {/* Thumb 2 */}
      <div
        aria-hidden="true"
        className="relative size-[42px] shrink-0 overflow-hidden rounded-[4px] bg-[#D9D9D9] shadow-sm lg:size-[62px]"
      >
        <span
          className="absolute inset-0 size-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${ASSET}thumb-base.png")` }}
        />
        <span
          className="absolute inset-0 size-full bg-bottom bg-no-repeat"
          style={{
            backgroundImage: `url("${ASSET}thumb-2-mid.png")`,
            backgroundSize: "100% 100%",
          }}
        />
        <span
          className="absolute inset-0 size-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${ASSET}thumb-2-top.png")` }}
        />
      </div>

      {/* Thumb 3 (+5 overlay) */}
      <div
        aria-hidden="true"
        className="relative size-[42px] shrink-0 overflow-hidden rounded-[4px] bg-[#D9D9D9] shadow-sm lg:size-[62px]"
      >
        <span
          className="absolute inset-0 size-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url("${ASSET}thumb-base.png")` }}
        />
        <span
          className="absolute inset-0 size-full bg-bottom bg-no-repeat"
          style={{
            backgroundImage: `url("${ASSET}thumb-2-mid.png")`,
            backgroundSize: "100% 100%",
          }}
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-sans text-[13px] font-semibold text-white">
          +5
        </span>
      </div>
    </div>
  );
}

/**
 * Variants tab pill
 */
function VariantsTab({
  selectedIndex,
  expanded,
  onToggle,
  onSelect,
  variants,
}: VariantSelectorProps & { variants: HeroVariant[] }) {
  const selected = variants[selectedIndex];
  return (
    <div className="relative z-40 flex w-full flex-col rounded-[8px] border border-white/40 bg-white/20 p-1.5 shadow-sm backdrop-blur-[12px]">
      <div className="flex w-full items-center justify-between">
        <span className="px-2 font-sans text-[14px] font-bold uppercase leading-normal tracking-[0.7px] text-[#0E2F6D]">
          VARIANTS
        </span>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onToggle();
          }}
          aria-expanded={expanded}
          aria-controls="mobile-variant-options"
          className="flex flex-1 min-w-0 items-center justify-between gap-2 rounded-[12px] bg-white py-[6px] pl-[6px] pr-3 text-left shadow-sm"
        >
          <div className="flex items-center gap-2 min-w-0">
            <div className="relative size-[30.414px] shrink-0 overflow-hidden rounded-[5.799px] bg-[#D9D9D9]">
              <Image
                src={`${variantImg(selected.image)}`}
                alt={`${selected.name} variant`}
                fill
                sizes="30px"
                className="object-contain p-0.5"
              />
            </div>

            <div className="flex flex-col justify-center items-start gap-[2px] min-w-0">
              <span className="truncate font-sans text-[14px] font-bold leading-[115%] tracking-[-0.28px] text-[#0E2F6D]">
                {selected.name}
              </span>
              <div className="flex items-center gap-1 font-sans text-[12px] font-medium leading-[115%] tracking-[-0.24px] text-[#0E2F6D] whitespace-nowrap">
                <span>{selected.range}</span>
              </div>
            </div>
          </div>

          <svg
            width="14"
            height="8"
            viewBox="0 0 14 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`shrink-0 text-[#121212] transition-transform ${expanded ? "rotate-180" : ""}`}
          >
            <path
              d="M1 1L7 7L13 1"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      {expanded && (
        <div
          id="mobile-variant-options"
          className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[280px] overflow-y-auto rounded-[8px] border border-gray-200 bg-white p-2 shadow-2xl"
        >
          <VariantOptions
            selectedIndex={selectedIndex}
            onSelect={onSelect}
            variants={variants}
          />
        </div>
      )}
    </div>
  );
}

/**
 * 2x2 Specs Grid Element
 */
function SpecsGrid({ stats }: { stats: HeroStat[] }) {
  return (
    <div className="relative z-10 flex w-full flex-col self-stretch rounded-[8px] bg-white/20 p-[14px] backdrop-blur-[12px] border border-white/30 shadow-sm">
      {/* Row 1 */}
      <div className="flex w-full items-start justify-between pb-2.5">
        {/* Spec 1 */}
        <div className="flex flex-1 flex-col items-start pr-3">
          <p className="font-display text-[20px] font-semibold leading-[115%] tracking-[-0.4px] text-[#121212]">
            {stats[0].value}{" "}
            <span className="font-sans text-[14px] font-medium">
              {stats[0].unit}
            </span>
          </p>
          <p className="font-sans text-[14px] font-medium capitalize leading-normal text-[#121212]">
            {stats[0].label}
          </p>
        </div>

        {/* Divider */}
        <div className="w-[1px] self-stretch bg-[#121212]/15" />

        {/* Spec 2 */}
        <div className="flex flex-1 flex-col items-start pl-4">
          <p className="font-display text-[20px] font-semibold leading-[115%] tracking-[-0.4px] text-[#121212]">
            {stats[1].value}{" "}
            <span className="font-sans text-[14px] font-medium">
              {stats[1].unit}
            </span>
          </p>
          <p className="font-sans text-[14px] font-medium capitalize leading-normal text-[#121212]">
            {stats[1].label}
          </p>
        </div>
      </div>

      {/* Horizontal Divider */}
      <div className="h-[1px] w-full bg-[#121212]/15" />

      {/* Row 2 */}
      <div className="flex w-full items-start justify-between pt-2.5">
        {/* Spec 3 */}
        <div className="flex flex-1 flex-col items-start pr-3">
          <p className="font-display text-[20px] font-semibold leading-[115%] tracking-[-0.4px] text-[#121212]">
            {stats[2].value}{" "}
            <span className="font-sans text-[14px] font-medium">
              {stats[2].unit}
            </span>
          </p>
          <p className="font-sans text-[14px] font-medium capitalize leading-normal text-[#121212]">
            {stats[2].label}
          </p>
        </div>

        {/* Divider */}
        <div className="w-[1px] self-stretch bg-[#121212]/15" />

        {/* Spec 4 */}
        <div className="flex flex-1 flex-col items-start pl-4">
          <p className="font-display text-[20px] font-semibold leading-[115%] tracking-[-0.4px] text-[#121212]">
            {stats[3].value}{" "}
            <span className="font-sans text-[14px] font-medium">
              {stats[3].unit}
            </span>
          </p>
          <p className="font-sans text-[14px] font-medium capitalize leading-normal text-[#121212]">
            {stats[3].label}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Desktop Variants Panel
 */
function DesktopVariantsPanel({
  selectedIndex,
  expanded,
  onToggle,
  onSelect,
  variants,
}: VariantSelectorProps & { variants: HeroVariant[] }) {
  const selected = variants[selectedIndex];
  return (
    <div className="relative z-30 flex w-[320px] flex-col gap-3 rounded-lg border border-white/30 bg-white/20 p-[14px] shadow-sm backdrop-blur-[12px]">
      <p className="w-full font-sans text-[14px] font-bold uppercase leading-normal tracking-[0.7px] text-[#0E2F6D]">
        Variants
      </p>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onToggle();
        }}
        aria-expanded={expanded}
        aria-controls="desktop-variant-options"
        className="flex w-full items-center justify-between gap-3 rounded-[12px] bg-white py-[6px] pl-2 pr-3.5 text-left shadow-sm transition-colors hover:bg-white/90"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative size-[42px] shrink-0 overflow-hidden rounded-[6px] bg-[#D9D9D9]">
            <Image
              src={`${variantImg(selected.image)}`}
              alt={selected.name}
              fill
              sizes="42px"
              className="object-contain p-0.5"
            />
          </div>
          <div className="flex flex-col justify-center gap-1 min-w-0">
            <p className="whitespace-nowrap font-sans text-[14px] font-bold leading-[1.15] tracking-[-0.28px] text-[#0E2F6D]">
              {selected.name}
            </p>
            <div className="flex items-center gap-1">
              <p className="whitespace-nowrap font-sans text-[12px] font-medium leading-[1.15] tracking-[-0.24px] text-[#0E2F6D]">
                {selected.range}
              </p>
            </div>
          </div>
        </div>
        <DecorativeIcon
          src={`${ASSET}variant-chevron.svg`}
          className={`h-[7.12px] w-[15.5px] transition-transform ${expanded ? "rotate-180" : "-scale-y-100"}`}
        />
      </button>
      {expanded && (
        <div
          id="desktop-variant-options"
          className="flex flex-col gap-1.5 rounded-lg border border-white/40 bg-white/95 p-2 shadow-lg backdrop-blur-md"
        >
          <VariantOptions
            selectedIndex={selectedIndex}
            onSelect={onSelect}
            variants={variants}
          />
        </div>
      )}
    </div>
  );
}

/**
 * Product Hero Section
 */
export default function ProductHero({ data }: { data?: StrapiProductHero }) {
  const variantCtx = useProductVariant();
  const [localSelectedVariant, setLocalSelectedVariant] = useState(0);
  const selectedVariant = variantCtx
    ? variantCtx.selectedIndex
    : localSelectedVariant;
  const setSelectedVariant = variantCtx
    ? variantCtx.setSelectedIndex
    : setLocalSelectedVariant;
  const [variantsExpanded, setVariantsExpanded] = useState(false);
  const desktopPanelRef = useRef<HTMLDivElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!variantsExpanded) return;
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (
        desktopPanelRef.current &&
        !desktopPanelRef.current.contains(target) &&
        mobilePanelRef.current &&
        !mobilePanelRef.current.contains(target)
      ) {
        setVariantsExpanded(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [variantsExpanded]);

  const toggleVariants = () => setVariantsExpanded((expanded) => !expanded);
  const selectVariant = (index: number) => {
    setSelectedVariant(index);
    setVariantsExpanded(false);
  };
  // Strictly CMS-driven: hidden when 0/1 variants in Strapi, appears automatically with 2+
  const variants: HeroVariant[] = data?.variants?.length
    ? data.variants.map((v) => ({
        name: v.name,
        fullName: v.fullName || v.name,
        range: v.range || "",
        price: v.price || "",
        image: v.image
          ? mediaUrl(v.image, `${ASSET}vehicle-storm-lr200-clean.png`)
          : `${ASSET}vehicle-storm-lr200-clean.png`,
        tagline: v.tagline || undefined,
        stats: v.stats?.length
          ? v.stats.map((s) => ({
              value: s.value,
              unit: s.unit || "",
              label: s.label,
            }))
          : undefined,
      }))
    : [];
  const showVariants = false;
  const selected = variants[selectedVariant] ?? variants[0];
  const heroTitle =
    selected?.fullName || data?.title || "Storm EV LongRange 200";
  const stats: HeroStat[] = selected?.stats?.length
    ? selected.stats
    : VERIFY_CMS
      ? (data?.stats ?? []).map((s) => ({
          value: s.value,
          unit: s.unit || "",
          label: s.label,
        }))
      : data?.stats?.length
        ? data.stats.map((s) => ({
            value: s.value,
            unit: s.unit || "",
            label: s.label,
          }))
        : STATS;
  const tagline =
    selected?.tagline ||
    (VERIFY_CMS
      ? (data?.tagline ?? "")
      : data?.tagline ||
        "Built for long-distance cargo runs. Delivers 200+ km of real range on a single charge.");
  const ctaLabel = VERIFY_CMS
    ? (data?.primaryCta?.label ?? "")
    : data?.primaryCta?.label || "Download Brochure";
  const heroVehicleImg = data?.mainImage
    ? mediaUrl(
        data.mainImage,
        variantImg(selected?.image || "vehicle-storm-lr200-clean.png"),
      )
    : variantImg(selected?.image || "vehicle-storm-lr200-clean.png");

  return (
    <section
      aria-label={heroTitle}
      className="relative w-full overflow-hidden bg-white max-lg:min-h-[762px] max-lg:h-auto sm:max-lg:min-h-[820px] max-lg:w-full lg:h-[800px]"
    >
      {/* Mobile background: Homepage perspective warehouse tunnel */}
      <div aria-hidden className="absolute inset-0 overflow-hidden lg:hidden">
        <Image
          src="/images/vehicel images.png"
          alt="Storm EV LR 200 background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom"
        />
      </div>

      {/* Desktop background: Homepage perspective warehouse tunnel */}
      <div
        aria-hidden
        className="absolute inset-0 hidden pointer-events-none lg:block"
      >
        <Image
          src="/images/vehicel images.png"
          alt="Storm EV LR 200 background scene"
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom"
          quality={100}
        />
      </div>

      {/* Desktop Storm EV LR 200 Cutout aligned in the tunnel perspective */}
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 hidden aspect-[1440/874] w-full max-w-[1440px] -translate-x-1/2 pointer-events-none lg:block"
      >
        <div className="absolute left-1/2 -translate-x-1/2 w-[82%] h-[75%] top-[12%]">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[68.5%] h-[38px] w-[58%] -translate-x-1/2 -rotate-[2.5deg] rounded-full blur-[7px] xl:h-[46px]"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.55) 45%, transparent 75%)",
            }}
          />
          <Image
            src={heroVehicleImg}
            alt="Storm EV LR 200"
            fill
            sizes="(min-width: 1440px) 900px, 65vw"
            className="relative z-10 object-contain drop-shadow-[0_14px_12px_rgba(4,18,49,0.22)]"
            priority
            quality={100}
          />
        </div>
      </div>

      {/* Responsive layout container (mobile flow -> 1440px desktop canvas) */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[393px] sm:max-w-[560px] flex-col justify-between px-4 sm:px-6 pb-4 sm:pb-6 pt-[90px] sm:pt-[100px] lg:block lg:max-w-[1440px] lg:p-0">
        {/* Header container */}
        <div className="flex w-[302.801px] sm:w-[420px] max-w-full flex-col items-start justify-center gap-[12px] lg:absolute lg:left-20 lg:top-[130px] lg:w-[303px] lg:gap-4">
          <h1 className="self-stretch font-display text-[28px] sm:text-[36px] font-semibold leading-[115%] tracking-[-0.56px] text-[#121212] lg:text-[42px] lg:leading-[1.15] lg:tracking-[-0.84px] lg:text-ink">
            {heroTitle}
          </h1>
          <p className="w-[308.685px] sm:w-[420px] max-w-full font-sans text-[12px] sm:text-[14px] font-normal leading-normal text-[#121212] lg:w-[308.7px] lg:text-[16px] lg:text-ink">
            {tagline}
          </p>
          <a
            href="#book-test-drive"
            className="flex h-[44px] sm:h-[48px] items-center justify-center gap-[8px] rounded-[4px] bg-[#121212] px-[20px] sm:px-[24px] font-sans text-[14px] sm:text-[15px] font-semibold text-white transition-transform active:scale-[0.98] lg:h-[50.477px] lg:px-[24px] lg:font-display lg:text-[16px]"
          >
            <span>{ctaLabel}</span>
            <Arrow color="white" />
          </a>
        </div>

        {/* In-flow vehicle cutout between header and thumbnails so neither can overlap */}
        <div className="pointer-events-none relative mx-auto my-1 w-full max-w-[400px] sm:max-w-[460px] aspect-[1672/941] shrink-0 lg:hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[78.5%] h-[26px] w-[68%] -translate-x-1/2 -rotate-[2.5deg] rounded-full blur-[5px]"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.50) 45%, transparent 75%)",
            }}
          />
          <Image
            src={heroVehicleImg}
            alt="Storm EV LR 200"
            fill
            priority
            sizes="460px"
            className={`relative z-10 object-contain drop-shadow-[0_10px_10px_rgba(4,18,49,0.2)] ${data?.mainImage ? "scale-[1.3]" : "scale-[1.1]"}`}
          />
        </div>

        {/* Bottom group (mobile) */}
        <div
          ref={mobilePanelRef}
          className="relative z-20 flex w-full flex-col items-start gap-3 lg:hidden"
        >
          {/* 3 Thumbnails element */}
          <Thumbs />

          {/* Variants tab pill */}
          {showVariants && (
            <VariantsTab
              selectedIndex={selectedVariant}
              expanded={variantsExpanded}
              onToggle={toggleVariants}
              onSelect={selectVariant}
              variants={variants}
            />
          )}

          {/* 2x2 Specs element */}
          <SpecsGrid stats={stats} />
        </div>

        {/* Right variants (desktop) */}
        {showVariants && (
          <div
            ref={desktopPanelRef}
            className="hidden lg:block lg:absolute lg:right-20 lg:top-[130px]"
          >
            <DesktopVariantsPanel
              selectedIndex={selectedVariant}
              expanded={variantsExpanded}
              onToggle={toggleVariants}
              onSelect={selectVariant}
              variants={variants}
            />
          </div>
        )}

        {/* Bottom-left thumbnails (desktop) */}
        <div className="hidden lg:block lg:absolute lg:bottom-8 lg:left-20">
          <Thumbs />
        </div>

        {/* Bottom-right horizontal stats (desktop) */}
        <div className="hidden lg:flex lg:absolute lg:bottom-8 lg:right-20 w-fit min-w-[720px] max-w-[calc(100%-160px)] items-center justify-between gap-5 rounded-lg bg-white/60 px-5 py-[14px] backdrop-blur-[10px] shadow-sm">
          {stats.map((s, i) => (
            <Fragment key={s.label}>
              {i > 0 && (
                <span className="h-[21.143px] w-[0.8px] shrink-0 bg-ink/30" />
              )}
              <div className="flex min-w-[120px] shrink-0 flex-col gap-[4.8px] whitespace-nowrap">
                <p className="font-display text-[20px] font-semibold leading-[1.15] tracking-[-0.4px] text-ink">
                  {s.value}{" "}
                  <span className="font-sans text-[14px] font-medium">
                    {s.unit}
                  </span>
                </p>
                <p className="font-sans text-[14px] font-medium capitalize leading-normal text-ink">
                  {s.label}
                </p>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
