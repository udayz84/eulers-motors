"use client";

import { useState } from "react";

interface VariantColumn {
  id: string;
  name: string;
  subtitle: string;
  specs: string[];
}

const SPEC_LABELS = [
  "RealRange™",
  "Full charge time",
  "Drive modes",
  "Hill Assist",
  "Shepherd app",
  "Xavier digital cluster",
  "GPS and anti-theft",
  "Vehicle warranty",
  "Free service",
];

const VARIANT_COLUMNS: VariantColumn[] = [
  {
    id: "hirange",
    name: "HiRANGE",
    subtitle: "The standard build",
    specs: [
      "200+ km",
      "3.5 hours",
      "Eco, Thunder",
      "No",
      "Included",
      "Yes",
      "Yes",
      "5 years",
      "1 year",
    ],
  },
  {
    id: "hirange-plus",
    name: "HiRANGE PLUS",
    subtitle: "More range per charge",
    specs: [
      "200+ km",
      "3.5 hours",
      "Eco, Thunder",
      "Yes",
      "Included",
      "Yes",
      "Yes",
      "5 years",
      "1 year",
    ],
  },
  {
    id: "hirange-maxx",
    name: "HiRANGE MAXX",
    subtitle: "For the longest days",
    specs: [
      "200+ km",
      "3.5 hours",
      "Eco, Thunder",
      "Yes",
      "Included",
      "Yes",
      "Yes",
      "5 years",
      "1 year",
    ],
  },
];

const HIGHLIGHT_LEFT_POSITIONS = ["267px", "601px", "932px"];

/**
 * NEO Product Variants Comparison — Figma node 4100:11949 (1440×888 desktop + responsive mobile).
 */
export default function NeoProductVariants() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const mobileVariant = VARIANT_COLUMNS[selectedIdx] ?? VARIANT_COLUMNS[0];

  return (
    <section
      aria-label="Compare NEO Variants"
      data-node-id="4100:11949"
      data-name="Container"
      className="w-full bg-gradient-to-b from-[#f3f4f5] to-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[28px] px-5 py-10 sm:px-8 sm:py-12 lg:items-end lg:gap-[42px] lg:px-[79px] lg:py-[47px]">
        {/* Header Row (4100:11950) */}
        <div
          className="flex w-full flex-col items-start justify-between gap-5 lg:w-[1280px] lg:flex-row lg:items-end"
          data-node-id="4100:11950"
        >
          <div className="flex flex-col items-start gap-[12px] lg:gap-[16px]" data-node-id="4100:11951">
            <div className="flex items-center gap-[6px] lg:gap-[12px]" data-node-id="4100:12032">
              <div className="relative size-[14px] shrink-0" data-node-id="4304:8812">
                <img
                  alt=""
                  aria-hidden
                  src="/assets/neo/product/neo-logo-icon.svg"
                  className="block size-full max-w-none"
                />
              </div>
              <p
                className="font-sans text-[12px] font-normal uppercase leading-normal text-[#121212] whitespace-nowrap lg:text-[16px]"
                data-node-id="4100:12035"
              >
                Variants
              </p>
            </div>
            <h2
              className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-[#121212] sm:text-[36px] lg:w-[538.842px] lg:text-[42px] lg:tracking-[-0.84px]"
              data-node-id="4100:11956"
            >
              Compare the variants
            </h2>
            <p
              className="font-sans text-[12px] font-normal leading-normal text-[#121212] lg:text-[16px]"
              data-node-id="4100:12055"
            >
              See what changes between the variants at a glance.
            </p>
          </div>

          {/* CTA Buttons (4100:12091 — desktop top-right, mobile bottom) */}
          <div className="hidden lg:flex flex-wrap items-center gap-[12px]" data-node-id="4100:12091">
            <a
              href="#contact"
              className="flex h-[42px] items-center justify-center gap-[16px] rounded-[4px] pl-[20px] pr-[2px] transition-opacity hover:opacity-95 lg:gap-[20px] lg:pl-[24px]"
              data-node-id="4100:12095"
              style={{
                backgroundImage:
                  "linear-gradient(110.74355848544143deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)",
              }}
            >
              <span
                className="font-display text-[14px] font-semibold leading-none text-white whitespace-nowrap lg:text-[16px]"
                data-node-id="4100:12096"
              >
                Talk to an expert
              </span>
              <span
                className="flex size-[38px] shrink-0 items-center justify-center rounded-[2px] bg-[#121212]"
                data-node-id="4100:12097"
              >
                <span className="relative h-[14px] w-[22px]">
                  <img
                    alt=""
                    aria-hidden
                    src="/assets/neo/product/arrow-white.svg"
                    className="block size-full max-w-none"
                  />
                </span>
              </span>
            </a>

            <a
              href="#brochure"
              className="flex h-[42px] items-center justify-center rounded-[4px] border border-[rgba(18,18,18,0.5)] bg-[#f3f4f5] px-[20px] transition-colors hover:bg-[#e9ecef] lg:px-[24px]"
              data-node-id="4744:18046"
            >
              <span
                className="font-display text-[14px] font-semibold leading-none text-[#121212] whitespace-nowrap lg:text-[16px]"
                data-node-id="4744:18047"
              >
                Download Brochure
              </span>
            </a>
          </div>
        </div>

        {/* ================= DESKTOP COMPARISON TABLE (4100:11969) ================= */}
        <div className="hidden lg:block relative h-[700px] w-[1277px] shrink-0" data-node-id="4100:11969">
          {/* Table Box (4100:11970) */}
          <div
            className="absolute bottom-0 left-0 flex h-[560px] w-[1277px] items-center justify-between overflow-hidden rounded-[16px] border border-[#ccc] bg-white px-[32px] py-[24px]"
            data-node-id="4100:11970"
          >
            {/* Active Highlight Column (4100:11971) */}
            <div
              className="pointer-events-none absolute top-1/2 flex h-[560px] w-[348px] -translate-y-1/2 flex-col items-start justify-between overflow-hidden rounded-[4px] transition-all duration-300"
              data-node-id="4100:11971"
              style={{
                left: HIGHLIGHT_LEFT_POSITIONS[selectedIdx] ?? "267px",
                backgroundImage:
                  "linear-gradient(180deg, rgba(6, 221, 162, 0.15) 0%, rgba(34, 150, 192, 0.06) 35.259%, rgba(34, 150, 192, 0.06) 75%, rgba(6, 221, 162, 0.15) 100%)",
              }}
            >
              <div className="h-[8px] w-full shrink-0 bg-[#06dda2]" data-node-id="4100:11972" />
              <div className="h-[8px] w-full shrink-0 bg-[#06dda2]" data-node-id="4100:11973" />
            </div>

            {/* Spec Labels Column (4100:11974) */}
            <div
              className="relative z-10 flex w-[242px] shrink-0 flex-col items-start gap-[32px]"
              data-node-id="4100:11974"
            >
              <div className="flex h-[50px] w-full items-center rounded-[12px] bg-white py-[12px]">
                <p className="font-sans text-[16px] font-semibold leading-[1.3] text-[#4a4f57] whitespace-nowrap">
                  Variants
                </p>
              </div>
              {SPEC_LABELS.map((label) => (
                <p
                  key={label}
                  className="w-full font-sans text-[16px] font-semibold leading-[1.3] text-[#4a4f57]"
                >
                  {label}
                </p>
              ))}
            </div>

            {/* 3 Variant Columns */}
            {VARIANT_COLUMNS.map((variant, colIdx) => {
              const isSelected = colIdx === selectedIdx;
              return (
                <div
                  key={variant.id}
                  onClick={() => setSelectedIdx(colIdx)}
                  className="relative z-10 flex h-[400px] w-[312.143px] shrink-0 cursor-pointer flex-col items-center justify-center gap-[32px]"
                >
                  <div
                    className={`flex shrink-0 items-center justify-center rounded-[12px] px-[16px] py-[6px] transition-colors ${
                      isSelected ? "bg-white shadow-xs" : "bg-[#f3f4f5]"
                    }`}
                  >
                    <div className="flex flex-col items-center justify-center gap-[6px] whitespace-nowrap">
                      <p className="font-sans text-[16px] font-bold leading-[1.15] tracking-[-0.32px] text-[#121212] text-center">
                        {variant.name}
                      </p>
                      <p className="font-sans text-[12px] font-normal leading-normal text-[#121212]">
                        {variant.subtitle}
                      </p>
                    </div>
                  </div>

                  {variant.specs.map((val, rowIdx) => (
                    <p
                      key={`${variant.id}-${rowIdx}`}
                      className="font-sans text-[20px] font-bold leading-none tracking-[-0.1px] text-[#121212] whitespace-nowrap"
                    >
                      {val}
                    </p>
                  ))}
                </div>
              );
            })}
          </div>

          {/* Floating Vehicle Renders Above Columns (4100:12020) */}
          <div
            className="pointer-events-none absolute left-[352.53px] top-[9px] flex items-center gap-[136px]"
            data-node-id="4100:12020"
          >
            {VARIANT_COLUMNS.map((variant) => (
              <div
                key={variant.id}
                className="relative h-[119.284px] w-[185.096px] shrink-0 overflow-hidden"
              >
                <img
                  alt={variant.name}
                  src="/assets/neo/product/hero-bg-2.png"
                  className="absolute left-[-64.03%] top-[-46.28%] h-[197.97%] w-[234.47%] max-w-none"
                />
              </div>
            ))}
          </div>
        </div>

        {/* ================= MOBILE / TABLET COMPARISON (< 1024px) — Figma 4736:15036 ================= */}
        <div className="flex w-full flex-col items-center gap-[20px] lg:hidden">
          {/* Matrix (4736:15045) */}
          <div className="relative flex h-[376px] w-full items-end" data-node-id="4736:15045">
            {/* Fixed Left Labels Column (4736:15094) */}
            <div
              className="flex h-[315px] w-[120px] shrink-0 flex-col items-start gap-[12px] pl-[6px] pt-[18px]"
              data-node-id="4736:15094"
            >
              <div className="flex h-[26px] items-center">
                <p className="font-sans text-[12px] font-semibold leading-[1.2] text-[#4a4f57]">
                  Variants
                </p>
              </div>
              {SPEC_LABELS.map((label) => (
                <p
                  key={label}
                  className={`w-[108px] font-sans text-[12px] font-semibold leading-[1.2] text-[#4a4f57] ${
                    label === "Xavier digital cluster" ? "h-[28px]" : ""
                  }`}
                >
                  {label}
                </p>
              ))}
            </div>

            {/* Right Scrollable 3-Column Table (4736:15046) */}
            <div
              className="relative h-[376px] flex-1 overflow-x-auto scrollbar-none"
              data-node-id="4736:15046"
            >
              <div className="relative flex h-[376px] w-[368.8px] flex-col justify-end">
                {/* Top Floating Vehicle Renders (4736:15090) */}
                <div className="pointer-events-none mb-[13px] flex items-center pl-[23px]">
                  <div className="relative h-[48px] w-[74px] shrink-0 overflow-hidden">
                    <img
                      alt="HiRANGE"
                      src="/assets/neo/product/hero-bg-2.png"
                      className="absolute left-[-64.03%] top-[-46.28%] h-[197.97%] w-[234.47%] max-w-none"
                    />
                  </div>
                  <div className="relative ml-[45px] h-[48px] w-[74px] shrink-0 overflow-hidden">
                    <img
                      alt="HiRANGE PLUS"
                      src="/assets/neo/product/hero-bg-2.png"
                      className="absolute left-[-64.03%] top-[-46.28%] h-[197.97%] w-[234.47%] max-w-none"
                    />
                  </div>
                  <div className="relative ml-[40px] h-[48px] w-[74px] shrink-0 overflow-hidden">
                    <img
                      alt="HiRANGE MAXX"
                      src="/assets/neo/product/hero-bg-2.png"
                      className="absolute left-[-64.03%] top-[-46.28%] h-[197.97%] w-[234.47%] max-w-none"
                    />
                  </div>
                </div>

                {/* Rounded White Table Body (4736:15047) */}
                <div
                  className="relative flex h-[315px] w-full items-start gap-[4px] overflow-hidden rounded-br-[9.6px] rounded-tr-[9.6px] border-y-[0.8px] border-r-[0.8px] border-[#ccc] bg-white pb-[16px] pr-[20px] pt-[12px]"
                  data-node-id="4736:15047"
                >
                  {/* Active Column Highlight (4736:15048) */}
                  <div
                    data-node-id="4736:15048"
                    className="pointer-events-none absolute top-1/2 flex h-[313px] w-[116px] -translate-y-1/2 flex-col items-start justify-between overflow-hidden rounded-br-[3.2px] rounded-tr-[3.2px] transition-all duration-300"
                    style={{
                      left:
                        selectedIdx === 0
                          ? "0px"
                          : selectedIdx === 1
                          ? "121px"
                          : "235px",
                      backgroundImage:
                        "linear-gradient(180deg, rgba(6, 221, 162, 0.15) 0%, rgba(34, 150, 192, 0.06) 35.259%, rgba(34, 150, 192, 0.06) 75%, rgba(6, 221, 162, 0.15) 100%)",
                    }}
                  >
                    <div className="h-[6.4px] w-full shrink-0 bg-[#06dda2]" />
                    <div className="h-[6.4px] w-full shrink-0 bg-[#06dda2]" />
                  </div>

                  {VARIANT_COLUMNS.map((variant, colIdx) => {
                    const isSelected = colIdx === selectedIdx;
                    return (
                      <div
                        key={variant.id}
                        onClick={() => setSelectedIdx(colIdx)}
                        className={`relative z-10 flex shrink-0 cursor-pointer flex-col items-center gap-[12px] ${
                          colIdx === 0 ? "w-[120px]" : "w-[110px]"
                        }`}
                      >
                        <div
                          className={`flex flex-col items-center justify-center gap-[3px] rounded-[9.6px] px-[10px] py-[3px] whitespace-nowrap transition-colors ${
                            isSelected ? "bg-white" : "bg-[#f3f4f5]"
                          }`}
                        >
                          <p className="font-sans text-[12px] font-bold leading-[1.2] tracking-[-0.24px] text-[#121212] text-center">
                            {variant.name}
                          </p>
                          <p className="font-sans text-[8px] font-normal leading-normal text-[#121212]">
                            {variant.subtitle}
                          </p>
                        </div>

                        {variant.specs.map((val, rowIdx) => (
                          <p
                            key={`${variant.id}-mob-${rowIdx}`}
                            className={`font-sans text-[12px] font-bold leading-[1.2] tracking-[-0.06px] text-[#121212] text-center whitespace-nowrap ${
                              SPEC_LABELS[rowIdx] === "Xavier digital cluster" ? "h-[28px]" : ""
                            }`}
                          >
                            {val}
                          </p>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Centered CTA Row (4736:15107) */}
          <div className="flex items-center justify-center gap-[8px]" data-node-id="4736:15107">
            <a
              href="#contact"
              className="flex h-[36px] w-[156px] items-center justify-between rounded-[4px] py-[2px] pl-[12px] pr-[2px]"
              style={{
                backgroundImage:
                  "linear-gradient(110.74355848544143deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)",
              }}
            >
              <span className="font-display text-[12px] font-semibold leading-none text-white whitespace-nowrap">
                Talk to an expert
              </span>
              <span className="flex size-[32px] shrink-0 items-center justify-center rounded-[1.684px] bg-[#121212]">
                <img
                  alt=""
                  aria-hidden
                  src="/assets/neo/product/arrow-white.svg"
                  className="h-[11.789px] w-[18.526px]"
                />
              </span>
            </a>

            <a
              href="#brochure"
              className="flex h-[36px] w-[156px] items-center justify-center rounded-[4px] border border-[rgba(18,18,18,0.5)] bg-[#f3f4f5] px-[12px]"
            >
              <span className="font-display text-[12px] font-semibold leading-none text-[#121212] whitespace-nowrap">
                Download Brochure
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
