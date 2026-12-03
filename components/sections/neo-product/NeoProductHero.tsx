"use client";

import { Fragment, useState } from "react";

interface NeoVariant {
  id: string;
  name: string;
  range: string;
  price: string;
  image: string;
}

interface NeoModelConfig {
  id: "hirange" | "hicity";
  tabLabel: string;
  title: string;
  description: string;
  variants: NeoVariant[];
  stats: {
    value: string;
    unit: string;
    label: string;
    iconBoxClass: string;
    spriteClass: string;
  }[];
}

const MODELS: Record<"hirange" | "hicity", NeoModelConfig> = {
  hirange: {
    id: "hirange",
    tabLabel: "Neo HiRANGE",
    title: "HiRANGE",
    description:
      "Built for longer days, more rides and fewer stops. Made for drivers who are on the road from morning to night.",
    variants: [
      {
        id: "hirange-maxx",
        name: "Neo HiRange Maxx",
        range: "200 km",
        price: "₹11.49 L",
        image: "/assets/neo/product/variant-hirange-maxx.png",
      },
      {
        id: "hirange-plus",
        name: "Neo HiRange Plus",
        range: "170 km",
        price: "₹10.49 L",
        image: "/assets/neo/product/variant-hirange-maxx.png",
      },
    ],
    stats: [
      {
        value: "200",
        unit: "km",
        label: "RealRange™",
        iconBoxClass: "w-[43px]",
        spriteClass: "h-[234.78%] left-[-46.22%] top-[-6.85%] w-[324.65%]",
      },
      {
        value: "3.5",
        unit: "hrs",
        label: "Full charge",
        iconBoxClass: "w-[44px]",
        spriteClass: "h-[234.78%] left-[-185.96%] top-[-6.85%] w-[317.27%]",
      },
      {
        value: "5",
        unit: "years",
        label: "Vehicle warranty",
        iconBoxClass: "w-[45px]",
        spriteClass: "h-[234.78%] left-[-44.17%] top-[-116.73%] w-[310.22%]",
      },
      {
        value: "1",
        unit: "year",
        label: "Free service",
        iconBoxClass: "w-[43px]",
        spriteClass: "h-[234.78%] left-[-193.62%] top-[-118.22%] w-[324.65%]",
      },
    ],
  },
  hicity: {
    id: "hicity",
    tabLabel: "Neo HiCITY",
    title: "HiCITY",
    description:
      "Agile electric passenger mobility engineered for effortless city commutes, tight turns, and daily earnings.",
    variants: [
      {
        id: "hicity-std",
        name: "Neo HiCity",
        range: "150 km",
        price: "₹9.99 L",
        image: "/assets/neo/product/variant-hirange-maxx.png",
      },
    ],
    stats: [
      {
        value: "150",
        unit: "km",
        label: "RealRange™",
        iconBoxClass: "w-[43px]",
        spriteClass: "h-[234.78%] left-[-46.22%] top-[-6.85%] w-[324.65%]",
      },
      {
        value: "3.5",
        unit: "hrs",
        label: "Full charge",
        iconBoxClass: "w-[44px]",
        spriteClass: "h-[234.78%] left-[-185.96%] top-[-6.85%] w-[317.27%]",
      },
      {
        value: "5",
        unit: "years",
        label: "Vehicle warranty",
        iconBoxClass: "w-[45px]",
        spriteClass: "h-[234.78%] left-[-44.17%] top-[-116.73%] w-[310.22%]",
      },
      {
        value: "1",
        unit: "year",
        label: "Free service",
        iconBoxClass: "w-[43px]",
        spriteClass: "h-[234.78%] left-[-193.62%] top-[-118.22%] w-[324.65%]",
      },
    ],
  },
};

/**
 * NEO Product Hero — Figma node 4088:8828 (1440×800 desktop + responsive mobile).
 */
export default function NeoProductHero() {
  const [activeModelId, setActiveModelId] = useState<"hirange" | "hicity">("hirange");
  const [variantIdx, setVariantIdx] = useState(0);
  const [variantsOpen, setVariantsOpen] = useState(false);

  const model = MODELS[activeModelId];
  const selectedVariant = model.variants[variantIdx] ?? model.variants[0];

  const handleModelSwitch = (nextId: "hirange" | "hicity") => {
    setActiveModelId(nextId);
    setVariantIdx(0);
    setVariantsOpen(false);
  };

  return (
    <section
      aria-label={`NEO ${model.title} Hero`}
      data-node-id="4088:8828"
      data-name="Hero section"
      className="relative w-full overflow-hidden bg-white lg:h-[800px]"
    >
      {/* ================= DESKTOP FULL-BLEED BACKDROP ================= */}
      <div
        aria-hidden
        className="pointer-events-none hidden lg:block absolute inset-0 bg-white"
      >
        <img
          alt={`NEO by Euler ${model.title} three-wheeler`}
          src="/assets/neo/product/hero-bg.png"
          className="size-full max-w-none object-cover object-center"
        />
      </div>

      {/* ================= DESKTOP 1440×800 LAYER ================= */}
      <div className="hidden lg:block relative mx-auto h-[800px] w-full max-w-[1440px]">

        {/* Left Content Container (4088:9111) */}
        <div
          className="absolute left-[80px] top-[130px] z-10 flex w-[456px] flex-col items-start gap-[14px]"
          data-node-id="4088:9111"
          data-name="Container"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-[12px]" data-node-id="4088:9112">
            <div className="relative size-[14px] shrink-0" data-node-id="4304:8769" data-name="Logo">
              <img
                alt=""
                aria-hidden
                src="/assets/neo/product/neo-logo-icon.svg"
                className="block size-full max-w-none"
              />
            </div>
            <p
              className="font-sans text-[16px] font-normal uppercase leading-normal text-[#121212] whitespace-nowrap"
              data-node-id="4088:9115"
            >
              NEO BY EULER
            </p>
          </div>

          {/* Model Title */}
          <h1
            className="font-display text-[42px] font-semibold leading-[1.15] tracking-[-0.84px] text-[#121212]"
            data-node-id="4088:9116"
          >
            {model.title}
          </h1>

          {/* Description */}
          <p
            className="w-[426px] font-sans text-[16px] font-normal leading-normal text-[#121212]"
            data-node-id="4088:9117"
          >
            {model.description}
          </p>

          {/* CTA Button */}
          <div className="flex items-start" data-node-id="4088:9118" data-name="Cta container">
            <a
              href="#brochure"
              className="flex h-[42px] items-center justify-center gap-[20px] rounded-[4px] pl-[24px] pr-[2px] transition-opacity hover:opacity-95"
              data-node-id="4088:9119"
              style={{
                backgroundImage:
                  "linear-gradient(112.61716218856415deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)",
              }}
            >
              <span
                className="font-display text-[16px] font-semibold leading-none text-white whitespace-nowrap"
                data-node-id="4088:9120"
              >
                Download Brochure
              </span>
              <span
                className="flex size-[38px] shrink-0 items-center justify-center rounded-[2px] bg-[#121212]"
                data-node-id="4088:9121"
              >
                <span className="relative h-[14px] w-[22px]" data-node-id="4088:9122">
                  <img
                    alt=""
                    aria-hidden
                    src="/assets/neo/product/arrow-white.svg"
                    className="absolute inset-[-16.4%_-1.68%_-22.89%_-3.41%] size-full max-w-none"
                  />
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Bottom-Left Thumbnails (4088:8832) */}
        <div
          className="absolute bottom-[32px] left-[80px] z-10 flex items-end justify-center gap-[8px]"
          data-node-id="4088:8832"
        >
          <div className="relative size-[62px] shrink-0 overflow-hidden rounded-[4px]" data-node-id="4088:8833">
            <img
              alt="NEO HiRANGE front view"
              src="/assets/neo/product/hero-bg-1.png"
              className="absolute left-[-56.71%] top-[-8.18%] h-[116.13%] w-[213.43%] max-w-none"
            />
          </div>
          <div className="relative size-[62px] shrink-0 overflow-hidden rounded-[4px]" data-node-id="4088:8834">
            <img
              alt="NEO HiRANGE side angle"
              src="/assets/neo/product/thumb-2.png"
              className="absolute left-[-25.87%] top-[0.05%] h-[99.89%] w-[152.62%] max-w-none"
            />
          </div>
          <div className="relative size-[62px] shrink-0 overflow-hidden rounded-[4px]" data-node-id="4088:8835">
            <img
              alt="More gallery photos"
              src="/assets/neo/product/thumb-3.png"
              className="absolute left-[-77.63%] top-[-5.99%] h-[113.58%] w-[208.27%] max-w-none"
            />
            <div className="absolute inset-0 rounded-[4px] bg-[rgba(0,0,0,0.8)]" />
            <span
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-sans text-[18px] font-semibold leading-normal text-white"
              data-node-id="4088:8837"
            >
              +5
            </span>
          </div>
        </div>

        {/* Top-Right Model Switcher (4088:9132) */}
        <div
          className="absolute left-[1072px] top-[130px] z-20 flex items-center justify-center rounded-tl-[8px] rounded-tr-[8px] bg-[rgba(0,0,0,0.12)] p-[4px]"
          data-node-id="4088:9132"
        >
          {(["hirange", "hicity"] as const).map((id) => {
            const m = MODELS[id];
            const isActive = activeModelId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleModelSwitch(id)}
                className={`flex h-[42px] cursor-pointer items-center justify-center rounded-[4px] px-[20px] backdrop-blur-[26px] transition-colors ${
                  isActive ? "bg-white text-[#121212]" : "text-white hover:bg-white/10"
                }`}
              >
                <span className="font-display text-[16px] font-semibold leading-none whitespace-nowrap">
                  {m.tabLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Top-Right Variants Card (4088:9138) */}
        <div
          className="absolute left-[1072px] top-[194px] z-20 flex w-[288px] flex-col items-center gap-[12px] rounded-bl-[8px] rounded-br-[8px] bg-[rgba(0,0,0,0.12)] p-[14px]"
          data-node-id="4088:9138"
        >
          <p
            className="w-full font-sans text-[14px] font-bold uppercase leading-normal tracking-[0.7px] text-white"
            data-node-id="4088:9139"
          >
            Variants
          </p>

          <button
            type="button"
            onClick={() => setVariantsOpen((v) => !v)}
            aria-expanded={variantsOpen}
            className="flex w-full cursor-pointer items-center justify-between rounded-[12px] bg-white py-[6px] pl-[6px] pr-[16px] text-left"
            data-node-id="4088:9140"
          >
            <span className="flex items-center gap-[8px]" data-node-id="4088:9141">
              <span
                className="relative flex size-[42px] shrink-0 items-center justify-center rounded-[6.146px] bg-[#f3f4f5]"
                data-node-id="4088:9142"
              >
                <img
                  alt=""
                  aria-hidden
                  src={selectedVariant.image}
                  className="h-[35px] w-[36px] rounded-[5.799px] object-cover"
                />
              </span>
              <span className="flex flex-col items-start justify-center gap-[4px]" data-node-id="4088:9145">
                <span
                  className="font-sans text-[14px] font-bold leading-[1.15] tracking-[-0.28px] text-[#0e2f6d] whitespace-nowrap"
                  data-node-id="4088:9146"
                >
                  {selectedVariant.name}
                </span>
                <span className="flex items-center gap-[4px]" data-node-id="4088:9147">
                  <span className="font-sans text-[12px] font-medium leading-[1.15] tracking-[-0.24px] text-[#0e2f6d] whitespace-nowrap">
                    {selectedVariant.range}
                  </span>
                  <span className="size-[4px] rounded-full bg-[rgba(14,47,109,0.3)]" />
                  <span className="font-sans text-[12px] font-medium leading-[1.15] tracking-[-0.24px] text-[#0e2f6d] whitespace-nowrap">
                    {selectedVariant.price}
                  </span>
                </span>
              </span>
            </span>

            <span className="relative flex h-[6px] w-[14px] shrink-0 items-center justify-center" data-node-id="4088:9151">
              <img
                alt=""
                aria-hidden
                src="/assets/neo/product/chevron-down.svg"
                className={`block size-full max-w-none transition-transform duration-200 ${
                  variantsOpen ? "" : "-scale-y-100"
                }`}
              />
            </span>
          </button>

          {variantsOpen && model.variants.length > 1 && (
            <div className="flex w-full flex-col gap-1 rounded-[10px] bg-white p-1.5 shadow-lg">
              {model.variants.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    setVariantIdx(idx);
                    setVariantsOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-[8px] px-2.5 py-2 text-left transition-colors ${
                    idx === variantIdx ? "bg-[#eef4ff]" : "hover:bg-[#f5f7fa]"
                  }`}
                >
                  <span className="font-sans text-[13px] font-bold text-[#0e2f6d]">{v.name}</span>
                  <span className="font-sans text-[12px] font-medium text-[#0e2f6d]">
                    {v.range} · {v.price}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bottom-Right Frosted Stats Bar (4100:10512) */}
        <div
          className="absolute bottom-[-1px] left-[calc(50%+280px)] z-10 flex w-[720px] -translate-x-1/2 items-center gap-[12px] rounded-tl-[8px] rounded-tr-[8px] bg-[rgba(255,255,255,0.5)] px-[20px] py-[14px] backdrop-blur-[12px]"
          data-node-id="4100:10512"
        >
          {model.stats.map((stat, idx) => (
            <Fragment key={stat.label}>
              {idx > 0 && <div className="h-[21.143px] w-px shrink-0 bg-black/15" />}
              <div className="relative flex min-w-px flex-[1_0_0] flex-col items-start gap-[4.8px] overflow-clip pr-[38px]">
                <p className="font-display font-semibold leading-[1.15] text-[#121212] whitespace-nowrap">
                  <span className="text-[20px] tracking-[-0.4px]">{stat.value} </span>
                  <span className="font-sans text-[14px] font-medium">{stat.unit}</span>
                </p>
                <p className="font-sans text-[14px] font-medium capitalize leading-normal text-[#121212] whitespace-nowrap">
                  {stat.label}
                </p>
                <div
                  className={`pointer-events-none absolute right-0 top-[calc(50%-0.1px)] h-[40px] -translate-y-1/2 mix-blend-darken ${stat.iconBoxClass}`}
                >
                  <div className="relative size-full overflow-hidden">
                    <img
                      alt=""
                      aria-hidden
                      src="/assets/neo/product/stats-icons.png"
                      className={`absolute max-w-none ${stat.spriteClass}`}
                    />
                  </div>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>

      {/* ================= MOBILE / TABLET LAYOUT (< 1024px) — Figma 4736:14902 ================= */}
      <div className="relative h-[835px] w-full overflow-hidden bg-[#f3f4f5] lg:hidden">
        {/* Background + Vehicle Stage (4736:14903) */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[1.65px] h-[762px] w-[545.304px] -translate-x-[calc(50%+14px)]"
          data-node-id="4736:14903"
        >
          <div className="absolute left-[0.22px] top-[0.01px] h-[859px] w-[545px]" data-node-id="4736:14904">
            <div className="absolute inset-0 overflow-hidden opacity-60">
              <img
                alt=""
                src="/assets/neo/product/hero-mobile-bg.png"
                className="absolute left-[-3.12%] top-[0.03%] h-[99.94%] w-[117.25%] max-w-none"
              />
            </div>
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(-0.391943225477533deg, rgb(243, 244, 245) 3.2179%, rgba(255, 255, 255, 0) 29.648%), linear-gradient(178.50428917120266deg, rgba(255, 255, 255, 0.95) 12.836%, rgba(255, 255, 255, 0) 32.756%)",
              }}
            />
          </div>
          <div
            className="absolute left-[calc(50%+30.22px)] top-[182.52px] h-[351.418px] w-[545.304px] -translate-x-1/2"
            data-node-id="4736:14905"
          >
            <img
              alt={`NEO by Euler ${model.title}`}
              src="/assets/neo/product/hero-bg-2.png"
              className="absolute inset-0 size-full max-w-none object-cover"
            />
          </div>
        </div>

        {/* Top Left Content (4736:14906) */}
        <div
          className="absolute left-[20px] top-[99.89px] z-10 flex w-[308px] flex-col items-start justify-center gap-[12px] sm:left-8"
          data-node-id="4736:14906"
        >
          <div className="flex items-center gap-[6px]" data-node-id="4736:14907">
            <div className="relative size-[14px] shrink-0">
              <img
                alt=""
                aria-hidden
                src="/assets/neo/product/neo-logo-icon.svg"
                className="block size-full max-w-none"
              />
            </div>
            <p className="font-sans text-[12px] font-normal uppercase leading-normal text-[#121212] whitespace-nowrap">
              NEO BY EULER
            </p>
          </div>
          <h1 className="font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.64px] text-[#121212]">
            {model.title}
          </h1>
          <p className="w-[308.685px] font-sans text-[12px] font-normal leading-normal text-[#121212]">
            {model.description}
          </p>
          <a
            href="#brochure"
            className="flex h-[36px] items-center gap-[8px] rounded-[4px] py-[2px] pl-[8px] pr-[2px]"
            data-node-id="4736:14914"
            style={{
              backgroundImage:
                "linear-gradient(108.74871174790059deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)",
            }}
          >
            <span className="font-display text-[12px] font-semibold leading-none text-white whitespace-nowrap">
              Download Brochure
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
        </div>

        {/* Bottom Controls + Variants + 2x2 Stats Stack (4736:14924) */}
        <div
          className="absolute inset-x-[20px] top-[496.89px] z-20 mx-auto flex max-w-[353px] flex-col items-center gap-[8px] sm:max-w-[520px]"
          data-node-id="4736:14924"
        >
          {/* Model Tabs (4736:14925) */}
          <div
            className="flex w-full items-center justify-center rounded-[8px] bg-[rgba(0,0,0,0.12)] p-[4px]"
            data-node-id="4736:14925"
          >
            {(["hirange", "hicity"] as const).map((id) => {
              const m = MODELS[id];
              const isActive = activeModelId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleModelSwitch(id)}
                  className={`flex h-[42px] flex-1 cursor-pointer items-center justify-center rounded-[4px] px-[20px] backdrop-blur-[26px] transition-colors ${
                    isActive ? "bg-white text-[#121212]" : "text-white"
                  }`}
                >
                  <span className="font-display text-[16px] font-semibold leading-none whitespace-nowrap">
                    {m.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Variants Row (4736:14930) */}
          <div
            className="flex w-full items-center justify-between rounded-[8px] bg-[rgba(255,255,255,0.2)] p-[8px]"
            data-node-id="4736:14930"
          >
            <p className="font-sans text-[14px] font-bold uppercase tracking-[0.7px] text-[#0e2f6d] whitespace-nowrap">
              Variants
            </p>
            <button
              type="button"
              onClick={() =>
                model.variants.length > 1 &&
                setVariantIdx((i) => (i + 1) % model.variants.length)
              }
              className="flex w-[240px] cursor-pointer items-center justify-between rounded-[12px] bg-white py-[6px] pl-[6px] pr-[16px] text-left"
              data-node-id="4736:14932"
            >
              <span className="flex items-center gap-[8px]">
                <span className="flex size-[42px] shrink-0 items-center justify-center rounded-[6.146px] bg-[#f3f4f5]">
                  <img
                    alt=""
                    aria-hidden
                    src={selectedVariant.image}
                    className="h-[35px] w-[36px] rounded-[5.799px] object-cover"
                  />
                </span>
                <span className="flex flex-col items-start justify-center gap-[4px]">
                  <span className="font-sans text-[14px] font-bold leading-[1.15] tracking-[-0.28px] text-[#0e2f6d] whitespace-nowrap">
                    {selectedVariant.name}
                  </span>
                  <span className="flex items-center gap-[4px]">
                    <span className="font-sans text-[12px] font-medium leading-[1.15] tracking-[-0.24px] text-[#0e2f6d]">
                      {selectedVariant.range}
                    </span>
                    <span className="size-[4px] rounded-full bg-[rgba(204,204,204,0.5)]" />
                    <span className="font-sans text-[12px] font-medium leading-[1.15] tracking-[-0.24px] text-[#0e2f6d]">
                      {selectedVariant.price}
                    </span>
                  </span>
                </span>
              </span>
              <img
                alt=""
                aria-hidden
                src="/assets/neo/product/chevron-down.svg"
                className="h-[6px] w-[14px] -scale-y-100 shrink-0"
              />
            </button>
          </div>

          {/* 2x2 Frosted Stats Card (4859:15546) */}
          <div
            className="flex w-full flex-col items-center gap-[12px] rounded-[8px] bg-[rgba(255,255,255,0.6)] p-[14px] backdrop-blur-[12px]"
            data-node-id="4859:15546"
          >
            {/* Row 1 */}
            <div className="flex w-full items-start gap-[20px]">
              {[model.stats[0], model.stats[1]].map((stat, i) => (
                <Fragment key={stat.label}>
                  {i > 0 && <div className="w-px self-stretch shrink-0 bg-black/15" />}
                  <div className="relative flex min-w-px flex-1 flex-col items-start gap-[4px] overflow-clip">
                    <p className="font-display font-semibold leading-[1.15] text-[#121212] whitespace-nowrap">
                      <span className="text-[20px] tracking-[-0.4px]">{stat.value} </span>
                      <span className="font-sans text-[14px] font-medium">{stat.unit}</span>
                    </p>
                    <p className="font-sans text-[12px] font-medium capitalize leading-normal text-[#121212] whitespace-nowrap">
                      {stat.label}
                    </p>
                    <div
                      className={`pointer-events-none absolute right-0 top-[calc(50%-0.22px)] h-[40px] -translate-y-1/2 mix-blend-darken ${stat.iconBoxClass}`}
                    >
                      <div className="relative size-full overflow-hidden">
                        <img
                          alt=""
                          aria-hidden
                          src="/assets/neo/product/stats-icons.png"
                          className={`absolute max-w-none ${stat.spriteClass}`}
                        />
                      </div>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>

            <div className="h-px w-full bg-black/15" />

            {/* Row 2 */}
            <div className="flex w-full items-start gap-[20px]">
              {[model.stats[2], model.stats[3]].map((stat, i) => (
                <Fragment key={stat.label}>
                  {i > 0 && <div className="w-px self-stretch shrink-0 bg-black/15" />}
                  <div className="relative flex min-w-px flex-1 flex-col items-start gap-[4px] overflow-clip">
                    <p className="font-display font-semibold leading-[1.15] text-[#121212] whitespace-nowrap">
                      <span className="text-[20px] tracking-[-0.4px]">{stat.value} </span>
                      <span className="font-sans text-[14px] font-medium">{stat.unit}</span>
                    </p>
                    <p className="font-sans text-[12px] font-medium capitalize leading-normal text-[#121212] whitespace-nowrap">
                      {stat.label}
                    </p>
                    <div
                      className={`pointer-events-none absolute right-0 top-[calc(50%-0.22px)] h-[40px] -translate-y-1/2 mix-blend-darken ${stat.iconBoxClass}`}
                    >
                      <div className="relative size-full overflow-hidden">
                        <img
                          alt=""
                          aria-hidden
                          src="/assets/neo/product/stats-icons.png"
                          className={`absolute max-w-none ${stat.spriteClass}`}
                        />
                      </div>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Progress Indicator Pill (4736:14986) */}
        <div
          className="absolute bottom-[20.33px] left-1/2 z-10 flex h-[20px] w-[116.199px] -translate-x-1/2 items-center rounded-[14.4px] bg-[#121212] p-[4px]"
          data-node-id="4736:14986"
        >
          <div
            className="h-[12px] w-[29.891px] rounded-[23.04px]"
            data-node-id="4736:14987"
            style={{
              backgroundImage:
                "linear-gradient(100.20989515648421deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
