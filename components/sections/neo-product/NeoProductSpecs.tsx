"use client";

import { Fragment, useState } from "react";
import DecorativeIcon from "@/components/ui/DecorativeIcon";
import type { StrapiProductSpecs } from "@/types/strapi";

interface SpecRow {
  label: string;
  value: string;
  icon: string;
}

interface SpecCategory {
  id: string;
  label: string;
  image: string;
  rows: SpecRow[];
}

const SPEC_CATEGORIES: SpecCategory[] = [
  {
    id: "charging",
    label: "Charging",
    image: "/assets/neo/product/specs-charging.png",
    rows: [
      { label: "Full charge time", value: "3.5 hours", icon: "/assets/neo/product/spec-charger.svg" },
      { label: "Fast charging support", value: "Yes", icon: "/assets/neo/product/spec-capacity.svg" },
      { label: "Charger type", value: "Onboard AC", icon: "/assets/neo/product/spec-battery-type.svg" },
      { label: "Onboard charger warranty", value: "3 years", icon: "/assets/neo/product/spec-warranty.svg" },
    ],
  },
  {
    id: "battery",
    label: "Battery",
    image: "/assets/neo/product/specs-charging.png",
    rows: [
      { label: "Battery type", value: "Lithium-ion", icon: "/assets/neo/product/spec-battery-type.svg" },
      { label: "Usable capacity", value: "to be confirmed", icon: "/assets/neo/product/spec-capacity.svg" },
      { label: "Battery warranty", value: "5 years", icon: "/assets/neo/product/spec-warranty.svg" },
      { label: "Onboard charger warranty", value: "3 years", icon: "/assets/neo/product/spec-charger.svg" },
    ],
  },
  {
    id: "performance",
    label: "Performance",
    image: "/assets/neo/product/specs-charging.png",
    rows: [
      { label: "RealRange™", value: "200+ km", icon: "/assets/neo/product/spec-capacity.svg" },
      { label: "Drive modes", value: "Eco, Thunder", icon: "/assets/neo/product/spec-charger.svg" },
      { label: "Hill Assist", value: "Yes (Plus & Maxx)", icon: "/assets/neo/product/spec-warranty.svg" },
      { label: "Thermal management", value: "Active liquid cooled", icon: "/assets/neo/product/spec-battery-type.svg" },
    ],
  },
  {
    id: "comfort",
    label: "Comfort",
    image: "/assets/neo/product/specs-charging.png",
    rows: [
      { label: "Cabin layout", value: "Spacious walk-through", icon: "/assets/neo/product/spec-warranty.svg" },
      { label: "Seating", value: "Ergonomic D+3", icon: "/assets/neo/product/spec-battery-type.svg" },
      { label: "Suspension", value: "Heavy-duty dual", icon: "/assets/neo/product/spec-capacity.svg" },
      { label: "Weather protection", value: "Full canopy & wiper", icon: "/assets/neo/product/spec-charger.svg" },
    ],
  },
  {
    id: "safety",
    label: "Safety",
    image: "/assets/neo/product/specs-charging.png",
    rows: [
      { label: "Anti-theft protection", value: "Remote immobilizer", icon: "/assets/neo/product/spec-warranty.svg" },
      { label: "Chassis", value: "Reinforced steel", icon: "/assets/neo/product/spec-battery-type.svg" },
      { label: "IP protection", value: "IP67 battery pack", icon: "/assets/neo/product/spec-capacity.svg" },
      { label: "Lighting", value: "Dual projector LED", icon: "/assets/neo/product/spec-charger.svg" },
    ],
  },
  {
    id: "telematics",
    label: "Telematics",
    image: "/assets/neo/product/specs-charging.png",
    rows: [
      { label: "Digital cluster", value: "Xavier display", icon: "/assets/neo/product/spec-capacity.svg" },
      { label: "Connected app", value: "Shepherd app", icon: "/assets/neo/product/spec-warranty.svg" },
      { label: "GPS tracking", value: "Live fleet tracking", icon: "/assets/neo/product/spec-battery-type.svg" },
      { label: "OTA updates", value: "Included", icon: "/assets/neo/product/spec-charger.svg" },
    ],
  },
];

const SPEC_ICON_CYCLE = [
  "/assets/neo/product/spec-charger.svg",
  "/assets/neo/product/spec-capacity.svg",
  "/assets/neo/product/spec-battery-type.svg",
  "/assets/neo/product/spec-warranty.svg",
];

/**
 * NEO Product Specifications ("Specifications — Know your vehicle better")
 * Figma node 4099:9943 (1440×708 desktop + responsive mobile).
 */
export default function NeoProductSpecs({
  data,
  categoryImages,
}: {
  data?: StrapiProductSpecs;
  categoryImages?: string[];
} = {}) {
  const categories: SpecCategory[] = data?.categories?.length
    ? data.categories.map((cat, cIdx) => ({
        id: cat.categoryName.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        label: cat.categoryName,
        image: categoryImages?.[cIdx] || "/assets/neo/product/specs-charging.png",
        rows: (cat.rows || []).map((row, rIdx) => ({
          label: row.label,
          value: row.value,
          icon: SPEC_ICON_CYCLE[rIdx % SPEC_ICON_CYCLE.length],
        })),
      }))
    : SPEC_CATEGORIES;
  const [activeTab, setActiveTab] = useState(
    Math.min(1, Math.max(0, categories.length - 1))
  );
  const safeTab = activeTab < categories.length ? activeTab : 0;
  const current = categories[safeTab] ?? categories[0];
  const eyebrowText = data?.eyebrow || "Specifications";
  const headingText = data?.title || "Know your vehicle better";
  const descText =
    data?.description ||
    "The exact numbers, grouped so you can find what you need quickly.";

  return (
    <section
      aria-label="NEO Specifications"
      data-node-id="4099:9943"
      data-name="specs"
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[20px] px-[20px] py-[32px] sm:px-8 lg:gap-[42px] lg:px-[80px] lg:py-[48px]">
        {/* Header Row (4099:9944) */}
        <div
          className="flex w-full flex-col items-start justify-between gap-5 lg:w-[1280px] lg:flex-row lg:items-end"
          data-node-id="4099:9944"
        >
          <div className="flex flex-col items-start gap-[12px] lg:gap-[14px]" data-node-id="4099:9945">
            <div className="flex items-center gap-[6px] lg:gap-[12px]" data-node-id="4099:10116">
              <div className="relative size-[14px] shrink-0" data-node-id="4304:8808">
                <DecorativeIcon
                  src="/assets/neo/product/neo-logo-icon.svg"
                  className="size-full"
                />
              </div>
              <p
                className="font-sans text-[12px] font-normal uppercase leading-normal text-[#121212] whitespace-nowrap lg:text-[16px]"
                data-node-id="4099:10119"
              >
                {eyebrowText}
              </p>
            </div>
            <h2
              className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-[#121212] sm:text-[36px] lg:text-[42px] lg:tracking-[-0.84px]"
              data-node-id="4099:9950"
            >
              {headingText}
            </h2>
            <p
              className="font-sans text-[12px] font-normal leading-normal text-[#121212] lg:text-[16px]"
              data-node-id="4099:10124"
            >
              {descText}
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-[12px]" data-node-id="4100:10455">
            <a
              href="#spec-sheet"
              className="flex h-[42px] items-center justify-center gap-[16px] rounded-[4px] pl-[20px] pr-[2px] transition-opacity hover:opacity-95 lg:gap-[20px] lg:pl-[24px]"
              data-node-id="4100:10469"
              style={{
                backgroundImage:
                  "linear-gradient(113.78370103831233deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)",
              }}
            >
              <span
                className="font-display text-[14px] font-semibold leading-none text-white whitespace-nowrap lg:text-[16px]"
                data-node-id="4100:10470"
              >
                Download spec sheet
              </span>
              <span
                className="flex size-[38px] shrink-0 items-center justify-center rounded-[2px] bg-[#121212]"
                data-node-id="4100:10471"
              >
                <span className="relative h-[14px] w-[22px]">
                  <DecorativeIcon
                    src="/assets/neo/product/arrow-white.svg"
                    className="size-full"
                  />
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* ================= DESKTOP NOTCHED SPECS CARD (4099:9964) ================= */}
        <div
          className="hidden lg:flex relative h-[450px] w-[1280px] shrink-0 items-center gap-[42px] overflow-hidden rounded-[12px] bg-black px-[42px] pb-[42px] pt-[89px] backdrop-blur-[35px]"
          data-node-id="4099:9964"
        >
          {/* Inner notched dark panel (4099:9965) */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[12px] h-[425px] w-[1257px] -translate-x-1/2"
            data-node-id="4099:9965"
          >
            <DecorativeIcon
              src="/assets/neo/product/specs-panel-subtract.svg"
              className="size-full"
            />
          </div>

          {/* Top-center category tabs (4099:10067) */}
          <div
            className="absolute left-[316.25px] top-[11.54px] z-20 flex items-center"
            data-node-id="4099:10067"
          >
            {categories.map((cat, idx) => {
              const isActive = idx === activeTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  aria-pressed={isActive}
                  className={`flex h-[42px] shrink-0 cursor-pointer items-center justify-center transition-all ${
                    isActive
                      ? "rounded-[10px] px-[22px]"
                      : "rounded-[500px] px-[16px] hover:text-white/80"
                  }`}
                  style={
                    isActive
                      ? {
                          backgroundImage:
                            "linear-gradient(99.7679194700213deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)",
                        }
                      : undefined
                  }
                >
                  <span className="font-sans text-[16px] font-semibold leading-none text-white whitespace-nowrap">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Left Spec Rows (4099:9968) */}
          <div
            className="relative z-10 flex min-w-px flex-[1_0_0] flex-col items-start gap-[12px]"
            data-node-id="4099:9968"
          >
            {current.rows.map((row, idx) => (
              <Fragment key={row.label}>
                {idx > 0 && <div className="h-px w-full shrink-0 bg-white/15" />}
                <div className="flex h-[32px] w-full shrink-0 items-center justify-between px-[2px] py-[4px]">
                  <div className="flex items-center gap-[10px]">
                    <div className="flex size-[32px] shrink-0 items-center justify-center rounded-[8px] bg-[#f2f2f2] p-[6px]">
                      <DecorativeIcon src={row.icon} fit="contain" className="size-[20px]" />
                    </div>
                    <p className="font-sans text-[16px] font-bold capitalize leading-normal text-white whitespace-nowrap">
                      {row.label}
                    </p>
                  </div>
                  <p className="font-sans text-[16px] font-bold capitalize leading-normal text-white whitespace-nowrap">
                    {row.value}
                  </p>
                </div>
              </Fragment>
            ))}
          </div>

          {/* Vertical Divider (4099:10064) */}
          <div
            aria-hidden
            data-node-id="4099:10064"
            className="relative z-10 h-full w-px shrink-0 bg-white/15"
          />

          {/* Right Preview Image (4099:10065) */}
          <div
            className="relative z-10 h-full w-[557px] shrink-0 overflow-hidden rounded-[20px] border border-[rgba(0,0,0,0.02)]"
            data-node-id="4099:10065"
          >
            <div className="relative h-[330px] w-[557px] overflow-hidden rounded-[12px]">
              <img
                alt={current.label}
                src={current.image}
                className="absolute left-0 top-[-37.33%] h-[149.41%] w-full max-w-none"
              />
            </div>
          </div>
        </div>

        {/* ================= MOBILE / TABLET SPECS (< 1024px) — Figma 4736:15249 ================= */}
        <div className="flex w-full flex-col items-center gap-[20px] lg:hidden">
          {/* Top Scrollable Tab Strip (4736:15259) */}
          <div
            className="self-start w-[calc(100%+20px)] overflow-x-auto rounded-l-[10px] bg-[#121212] py-[4px] pl-[4px] pr-[20px] no-scrollbar sm:w-full sm:rounded-[10px] sm:px-[4px]"
            data-node-id="4736:15259"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <div className="inline-flex h-[32px] min-w-full items-center gap-[8px]" data-node-id="4736:15260">
              {categories.map((cat, idx) => {
                const isActive = idx === activeTab;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`flex h-full shrink-0 cursor-pointer items-center justify-center leading-none transition-colors ${
                      isActive
                        ? "min-w-[75px] rounded-[10px] px-[16px] py-[8px]"
                        : "rounded-[400px] px-[12px] py-[10px]"
                    }`}
                    style={
                      isActive
                        ? {
                            backgroundImage:
                              "linear-gradient(99.61816883817724deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)",
                          }
                        : undefined
                    }
                  >
                    <span className="font-sans text-[12px] font-semibold leading-none text-white whitespace-nowrap">
                      {cat.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Black Specs Card (4736:15273) */}
          <div
            className="flex w-full flex-col items-center gap-[12px] rounded-[12px] bg-black p-[16px] backdrop-blur-[35px]"
            data-node-id="4736:15273"
          >
            <div
              className="relative h-[230px] w-full overflow-hidden rounded-[12px]"
              data-node-id="4736:15274"
            >
              <img
                alt={current.label}
                src={current.image}
                className="absolute left-0 top-[-20.16%] h-[123.01%] w-full max-w-none object-cover"
              />
            </div>

            <div className="flex w-full flex-col items-start gap-[10px]" data-node-id="4736:15275">
              {current.rows.map((row, idx) => (
                <Fragment key={row.label}>
                  {idx > 0 && <div className="h-px w-full bg-white/15" />}
                  <div className="flex h-[26px] w-full items-center justify-between px-[2px]">
                    <div className="flex items-center gap-[8px]">
                      <div className="flex size-[26px] shrink-0 items-center justify-center rounded-[3.25px] bg-[#eff3f8]">
                        <DecorativeIcon src={row.icon} fit="contain" className="size-[16px]" />
                      </div>
                      <span className="font-sans text-[12px] font-bold capitalize leading-normal text-white whitespace-nowrap">
                        {row.label}
                      </span>
                    </div>
                    <span className="font-sans text-[12px] font-bold capitalize leading-normal text-white text-right whitespace-nowrap">
                      {row.value}
                    </span>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>

          {/* Bottom Centered CTA (4736:15323) */}
          <a
            href="#spec-sheet"
            className="flex h-[36px] w-[183px] items-center justify-between rounded-[4px] py-[2px] pl-[12px] pr-[2px]"
            data-node-id="4736:15323"
            style={{
              backgroundImage:
                "linear-gradient(112.1636452101122deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)",
            }}
          >
            <span className="font-display text-[12px] font-semibold leading-none text-white whitespace-nowrap">
              Download spec sheet
            </span>
            <span className="flex size-[32px] shrink-0 items-center justify-center rounded-[1.684px] bg-[#121212]">
              <DecorativeIcon
                src="/assets/neo/product/arrow-white.svg"
                className="h-[11.789px] w-[18.526px]"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
