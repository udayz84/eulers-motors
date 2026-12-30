"use client";

import { useState } from "react";
import DecorativeIcon from "@/components/ui/DecorativeIcon";
import type { StrapiProductOverviewSection } from "@/types/strapi";

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconIsDarkOnLight?: boolean;
  image: string;
}

const FEATURES: FeatureItem[] = [
  {
    id: "spacious-cabin",
    title: "Spacious cabin",
    description:
      "Wide legroom, ergonomic seating, and easy walk-through entry designed to reduce fatigue across long shifts.",
    icon: "/assets/neo/product/icon-cabin.svg",
    image: "/assets/neo/product/feature-cluster.png",
  },
  {
    id: "hill-assist",
    title: "Hill Assist",
    description:
      "Prevents rollback on steep flyovers and ramps so you pull away smoothly even with a full passenger load.",
    icon: "/assets/neo/product/icon-hill-assist.svg",
    image: "/assets/neo/product/feature-cluster.png",
  },
  {
    id: "gps-tracking",
    title: "GPS tracking & anti-theft",
    description:
      "Real-time vehicle location, geofencing alerts, and remote immobilization keep your fleet secure around the clock.",
    icon: "/assets/neo/product/icon-gps.svg",
    image: "/assets/neo/product/feature-cluster.png",
  },
  {
    id: "xavier-cluster",
    title: "Xavier digital cluster",
    description:
      "Battery, range and speed on one clear screen. Everything you need to check at a glance, nothing you do not.",
    icon: "/assets/neo/product/icon-cluster.svg",
    iconIsDarkOnLight: true,
    image: "/assets/neo/product/feature-cluster.png",
  },
  {
    id: "built-in-house",
    title: "Built in-house",
    description:
      "Engineered from the ground up by Euler Motors for Indian roads, heat, and high-uptime commercial duty.",
    icon: "/assets/neo/product/icon-chip.svg",
    image: "/assets/neo/product/feature-cluster.png",
  },
];

/**
 * NEO Product Features ("Built in — What you get, and why it matters")
 * Figma node 4100:10486 (1440×724 desktop + responsive mobile).
 */
export default function NeoProductFeatures({
  data,
  cardImages,
}: {
  data?: StrapiProductOverviewSection;
  cardImages?: string[];
} = {}) {
  const features: FeatureItem[] = data?.cards?.length
    ? data.cards.map((card, idx) => ({
        id: `feature-${idx}`,
        title: card.title,
        description: card.description,
        icon: FEATURES[idx % FEATURES.length].icon,
        iconIsDarkOnLight: FEATURES[idx % FEATURES.length].iconIsDarkOnLight,
        image: cardImages?.[idx] || FEATURES[idx % FEATURES.length].image,
      }))
    : FEATURES;
  const [activeIndex, setActiveIndex] = useState(
    Math.min(3, Math.max(0, features.length - 1))
  );
  const activeFeature = features[activeIndex] ?? features[0];
  const eyebrowText = data?.eyebrow || "Built in";
  const headingText = data?.title || "What you get, and why it matters";
  const subtitleText =
    data?.subtitle ||
    "Not a list of parts. These are the things that change how your day actually goes.";

  return (
    <section
      aria-label="NEO Product Features"
      data-node-id="4100:10486"
      data-name="features"
      className="w-full bg-[#f3f4f5]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[28px] px-5 py-10 sm:px-8 sm:py-12 lg:gap-[50px] lg:px-[80px] lg:py-[62px]">
        {/* Header (4100:10487) */}
        <div
          className="flex flex-col items-start gap-[12px] lg:gap-[14px]"
          data-node-id="4100:10487"
        >
          <div className="flex items-center gap-[6px] lg:gap-[12px]" data-node-id="4100:10488">
            <div className="relative size-[14px] shrink-0" data-node-id="4304:8792">
              <DecorativeIcon
                src="/assets/neo/product/neo-logo-icon.svg"
                className="size-full"
              />
            </div>
            <p
              className="font-sans text-[12px] font-normal uppercase leading-normal text-[#121212] whitespace-nowrap lg:text-[16px]"
              data-node-id="4100:10491"
            >
              {eyebrowText}
            </p>
          </div>
          <h2
            className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-[#121212] sm:text-[36px] lg:text-[42px] lg:tracking-[-0.84px]"
            data-node-id="4100:10492"
          >
            {headingText}
          </h2>
          <p
            className="font-sans text-[12px] font-normal leading-normal text-[#121212] lg:text-[16px]"
            data-node-id="4100:10493"
          >
            {subtitleText}
          </p>
        </div>

        {/* Content Row (4100:11893) — Desktop */}
        <div
          className="hidden lg:flex w-full flex-row items-start justify-between"
          data-node-id="4100:11893"
        >
          {/* Left Feature Accordion (4100:11687) */}
          <div
            className="flex w-full flex-col items-start gap-[12px] lg:w-[626px] lg:shrink-0 lg:gap-[16px]"
            data-node-id="4100:11687"
          >
            {features.map((item, idx) => {
              const isActive = idx === activeIndex;
              // Active card uses a white icon box with dark icon; inactive uses a #121212 box with white icon.
              const shouldInvertIcon = item.iconIsDarkOnLight ? !isActive : isActive;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isActive}
                  data-node-id={isActive ? "4100:11773" : undefined}
                  className={`relative flex w-full cursor-pointer flex-col items-start overflow-hidden rounded-[10px] px-[10px] text-left transition-all duration-300 ease-out ${
                    isActive
                      ? "bg-[#121212] pb-[16px] pt-[10px]"
                      : "bg-white py-[8px] hover:bg-white/85"
                  }`}
                >
                  {/* Top-right ambient emerald/blue glow (4742:18041 & 4742:18042) */}
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute right-[-72.3px] top-[-49.25px] flex h-[251.492px] w-[327.632px] items-center justify-center transition-opacity duration-300 ease-out ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="-rotate-30 flex-none">
                      <div className="relative h-[107.94px] w-[316.002px]">
                        <DecorativeIcon
                          src="/assets/neo/product/glow-green.svg"
                          className="absolute inset-[-170.19%_-58.13%] size-full"
                        />
                      </div>
                    </div>
                  </div>
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute left-[calc(50%+101.34px)] top-[-72.55px] flex h-[260.601px] w-[336.159px] -translate-x-1/2 items-center justify-center transition-opacity duration-300 ease-out ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="flex-none rotate-[-31.12deg]">
                      <div className="relative h-[106.013px] w-[328.66px]">
                        <DecorativeIcon
                          src="/assets/neo/product/glow-blue.svg"
                          className="absolute inset-[-173.28%_-55.89%] size-full"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Header Row */}
                  <div
                    className={`relative z-10 flex w-full items-center gap-[12px] transition-all duration-300 ease-out ${
                      isActive ? "px-[2px] py-[4px]" : ""
                    }`}
                  >
                    <div
                      className={`flex size-[44px] shrink-0 items-center justify-center rounded-[8px] transition-colors duration-300 ease-out ${
                        isActive ? "bg-white" : "bg-[#121212]"
                      }`}
                    >
                      <DecorativeIcon
                        src={item.icon}
                        fit="contain"
                        className={`size-[24px] transition-all duration-300 ease-out ${
                          shouldInvertIcon ? "invert" : ""
                        }`}
                      />
                    </div>
                    <span
                      className={`font-sans text-[16px] font-bold capitalize leading-normal transition-colors duration-300 ease-out ${
                        isActive ? "text-white" : "text-[#121212]"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  {/* Smooth collapsible description via CSS grid-template-rows */}
                  <div
                    className={`relative z-10 grid w-full transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
                      isActive
                        ? "mt-[10px] grid-rows-[1fr] opacity-100"
                        : "mt-0 grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden px-[2px]">
                      <p className="font-sans text-[14px] font-normal leading-normal text-white">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Vertical Divider (4100:11936) */}
          <div
            aria-hidden
            data-node-id="4100:11936"
            className="hidden lg:block w-px self-stretch shrink-0 bg-black/10"
          />

          {/* Right Feature Visual Preview (4100:11816) */}
          <div
            className="relative h-[430px] w-[586px] shrink-0 overflow-hidden rounded-[20px] border border-[rgba(0,0,0,0.02)]"
            data-node-id="4100:11816"
          >
            <img
              alt={activeFeature.title}
              src={activeFeature.image}
              className="size-full object-cover"
            />
          </div>
        </div>

        {/* Mobile Feature Accordion (Figma 4736:14988 — image inside active card) */}
        <div
          className="flex w-full flex-col items-start gap-[12px] lg:hidden"
          data-node-id="4736:14997"
        >
          {features.map((item, idx) => {
            const isActive = idx === activeIndex;
            const shouldInvertIcon = item.iconIsDarkOnLight ? !isActive : isActive;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-expanded={isActive}
                className={`relative flex w-full cursor-pointer flex-col items-start overflow-hidden px-[12px] text-left transition-all duration-300 ease-out ${
                  isActive
                    ? "rounded-[12px] bg-[#121212] pb-[16px] pt-[12px]"
                    : "rounded-[6px] bg-white py-[12px]"
                }`}
              >
                {/* Ambient glow inside active dark card */}
                <div
                  aria-hidden
                  className={`pointer-events-none absolute left-[238.66px] top-[-98px] h-[265.945px] w-[300.904px] transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <DecorativeIcon
                    src="/assets/neo/product/glow-green.svg"
                    className="absolute inset-[-69.07%_-61.05%] size-full"
                  />
                </div>
                <div
                  aria-hidden
                  className={`pointer-events-none absolute left-0 top-[-120.05px] h-[243.12px] w-[258.219px] transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <DecorativeIcon
                    src="/assets/neo/product/glow-blue.svg"
                    className="absolute inset-[-49.36%_-46.47%] size-full"
                  />
                </div>

                {/* Collapsible Preview Image ABOVE title when active */}
                <div
                  className={`relative z-10 grid w-full transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
                    isActive
                      ? "mb-[16px] grid-rows-[1fr] opacity-100"
                      : "mb-0 grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="relative h-[174px] w-full overflow-hidden rounded-[12px]">
                      <img
                        alt={item.title}
                        src={item.image}
                        className="size-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Title Row (32×32 icon tile + 16px bold title) */}
                <div className="relative z-10 flex h-[32px] w-full items-center gap-[8px]">
                  <div
                    className={`flex size-[32px] shrink-0 items-center justify-center rounded-[5.818px] transition-colors duration-300 ${
                      isActive ? "bg-white" : "bg-[#121212]"
                    }`}
                  >
                    <DecorativeIcon
                      src={item.icon}
                      fit="contain"
                      className={`size-[17.455px] transition-all duration-300 ${
                        shouldInvertIcon ? "invert" : ""
                      }`}
                    />
                  </div>
                  <span
                    className={`font-sans text-[16px] font-bold capitalize leading-normal transition-colors duration-300 ${
                      isActive ? "text-white" : "text-[#121212]"
                    }`}
                  >
                    {item.title}
                  </span>
                </div>

                {/* Collapsible Description */}
                <div
                  className={`relative z-10 grid w-full transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
                    isActive
                      ? "mt-[10px] grid-rows-[1fr] opacity-100"
                      : "mt-0 grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="font-sans text-[12px] font-normal leading-normal text-white">
                      {item.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
