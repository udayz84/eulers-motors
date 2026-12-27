"use client";

import React from "react";
import Link from "next/link";
import DecorativeIcon from "@/components/ui/DecorativeIcon";
import { mediaUrl } from "@/lib/strapi/client";
import type { StrapiNeoAboutHero } from "@/types/strapi";

const HERO_STATS = [
  { value: "6,200+", label: "Vehicles on the road" },
  { value: "11 Cr+", label: "Kilometres driven" },
  { value: "1.5 Cr+", label: "Kg CO₂ saved" },
  { value: "31", label: "Touchpoints across India", shrink: true },
] as const;

const MOBILE_STAT_ROWS = [
  HERO_STATS.slice(0, 2),
  HERO_STATS.slice(2, 4),
] as const;

export default function NeoAboutHero({
  data,
}: { data?: StrapiNeoAboutHero } = {}) {
  const eyebrow = data?.eyebrow || "About Neo";
  const title = data?.title || "Built around the people who keep India moving.";
  const ctaLabel = data?.cta?.label || "Explore Vehicles";
  const ctaHref = data?.cta?.href || "/neo/product";
  const desktopBg = data?.desktopImage
    ? mediaUrl(data.desktopImage, "/assets/neo/about/hero-bg.png")
    : "/assets/neo/about/hero-bg.png";
  const mobileBg = data?.mobileImage
    ? mediaUrl(data.mobileImage, "/assets/neo/about/mobile-hero-bg.png")
    : "/assets/neo/about/mobile-hero-bg.png";
  return (
    <>
      <section
        className="relative h-[729px] w-full overflow-hidden bg-black text-white md:h-[800px]"
        data-node-id="4243:12053"
        data-name="Hero section"
      >
      {/* DESKTOP BACKGROUND */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
      >
        {/* Full-bleed ambient backdrop for >1440px screens so edges blend naturally */}
        <img
          alt=""
          src={desktopBg}
          className="absolute inset-0 hidden size-full scale-110 object-cover object-[50%_14%] blur-[64px] brightness-[0.85] saturate-105 select-none min-[1441px]:block"
        />
        <div className="relative mx-auto h-full w-full max-w-[1440px] overflow-hidden min-[1441px]:[mask-image:linear-gradient(to_right,transparent_0%,black_22%,black_78%,transparent_100%)]">
          <img
            alt=""
            src={desktopBg}
            className="absolute left-[0.01%] top-[-35.45%] h-[325.95%] w-[113.89%] max-w-none select-none"
          />
        </div>
        {/* Bottom Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(185.18deg, rgba(0, 0, 0, 0) 52.58%, rgba(0, 0, 0, 0.8) 81.83%)",
          }}
        />
      </div>

      {/* MOBILE BACKGROUND */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[1200px] overflow-hidden md:hidden"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute left-0 -top-[21px] h-[1200px] w-full select-none bg-cover bg-top bg-no-repeat min-[640px]:max-[1023px]:hidden"
            style={{ backgroundImage: `url("${mobileBg}")` }}
          />
          <div
            className="hidden h-[540px] w-full select-none bg-cover bg-[center_18%] bg-no-repeat min-[640px]:max-[1023px]:block"
            style={{ backgroundImage: `url("${desktopBg}")` }}
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0, 0, 0, 0) 290px, rgba(0, 0, 0, 0.28) 340px, rgba(0, 0, 0, 0.54) 380px, rgba(0, 0, 0, 0.74) 420px, rgba(0, 0, 0, 0.9) 460px, rgb(16, 16, 16) 495px, rgb(18, 18, 18) 729px)",
          }}
        />
      </div>

      {/* RESPONSIVE CONTENT AREA (ONE H1 ACROSS MOBILE & DESKTOP) */}
      <div
        className="max-md:absolute max-md:inset-x-[20px] max-md:top-[495.83px] max-md:z-10 min-[640px]:max-[1023px]:max-md:inset-x-8 md:absolute md:bottom-0 md:left-1/2 md:z-10 md:flex md:w-full md:max-w-[1440px] md:-translate-x-1/2 md:items-end md:justify-between md:gap-[12px] md:px-[80px]"
        data-node-id="4249:19548"
      >
        {/* Left Column: Eyebrow + Headline + Explore Vehicles CTA */}
        <div
          className="flex flex-col items-start gap-[12px] md:w-[455.246px] md:shrink-0 md:gap-[14px] md:pb-[45px]"
          data-node-id="4249:19544"
        >
          {/* Tag: Icon + About Neo */}
          <div
            className="flex h-[16px] items-center gap-[6px] md:h-auto md:gap-[12px]"
            data-node-id="4249:19511"
          >
            <div
              className="relative size-[14px] shrink-0"
              data-node-id="4304:8832"
            >
              <span
                aria-hidden="true"
                className="block size-full bg-contain bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/assets/neo/about/logo.svg')" }}
              />
            </div>
            <p
              className="font-sans text-[12px] font-normal uppercase leading-[normal] text-white md:text-[16px] md:leading-[normal]"
              data-node-id="4249:19514"
            >
              {eyebrow}
            </p>
          </div>

          {/* Mobile divider line */}
          <div
            className="h-[1px] w-full shrink-0 bg-white/50 opacity-50 md:hidden"
            data-node-id="4738:16096"
          />

          {/* Heading */}
          <h1
            className="max-w-[340px] font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] text-white md:w-[455px] md:max-w-full md:text-[52px] md:leading-[1.15] md:tracking-[-0.02em]"
            data-node-id="4249:19517"
          >
            {title}
          </h1>

          {/* Gradient CTA Button (Mobile & Desktop) */}
          <div
            className="flex items-start"
            data-node-id="4992:17169"
          >
            <Link
              href={ctaHref}
              className="flex h-[36px] w-[170px] items-center justify-between gap-[8px] rounded-[4px] py-[2px] pl-[23px] pr-[2px] text-white no-underline transition-transform hover:scale-[1.02] md:h-[42px] md:w-[218px] md:justify-between md:gap-[20px] md:py-0 md:pl-[24px]"
              style={{
                backgroundImage:
                  "linear-gradient(110.57deg, rgb(0, 255, 135) -28.56%, rgb(29, 111, 255) 124.97%)",
              }}
              data-node-id="4992:17170"
            >
              <span
                className="whitespace-nowrap font-display text-[12px] font-semibold leading-none text-white md:text-[16px]"
                data-node-id="4992:17171"
              >
                {ctaLabel}
              </span>
              <span className="flex size-[32px] shrink-0 items-center justify-center rounded-[2px] bg-[#121212] md:size-[38px]">
                <img
                  src="/assets/neo/about/arrow-container.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-[16.4px] w-[19.5px] shrink-0 max-w-none md:h-[19.5px] md:w-[23.12px]"
                />
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom-Right Stats Bar (Desktop) */}
        <div
          className="hidden min-w-0 flex-1 max-w-[812px] items-center gap-[14px] rounded-tl-[9.023px] rounded-tr-[9.023px] border border-b-0 border-solid border-white/30 bg-[#00000033] px-[22px] py-[16px] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.18)] backdrop-blur-[20px] md:flex"
          data-node-id="4884:13771"
        >
          {[
            { value: "6,200+", label: "Vehicles on the road" },
            { value: "11 Cr+", label: "Kilometres driven" },
            { value: "1.5 Cr+", label: "Kg CO₂ saved" },
            { value: "31", label: "Touchpoints across India", shrink: true },
          ].flatMap((stat, idx) => {
            const item = (
              <div
                key={stat.label}
                className={`flex min-w-0 flex-col items-start gap-[6px] ${stat.shrink ? "shrink-0" : "flex-1"}`}
              >
                <span className="whitespace-nowrap font-display text-[27px] font-medium leading-[1.15] tracking-[-0.02em] text-white">
                  {stat.value}
                </span>
                <span className="whitespace-nowrap font-sans text-[14px] font-medium capitalize leading-[normal] text-[#c7c7c7]">
                  {stat.label}
                </span>
              </div>
            );
            return idx > 0
              ? [
                  <div
                    key={`${stat.label}-div`}
                    className="h-[23.845px] w-px shrink-0 bg-white/40"
                  />,
                  item,
                ]
              : [item];
          })}
        </div>
      </div>
    </section>

      {/* Mobile Stats Card (figcraft://node/53974) */}
      <div
        className="relative flex w-full flex-col items-center overflow-x-clip bg-[#121212] px-[20px] py-[40px] text-white min-[640px]:max-[1023px]:px-8 md:hidden"
        data-node-id="53973"
      >
        <div
          className="relative flex w-full flex-col overflow-hidden rounded-[12px] bg-[rgba(0,0,0,0.42)] p-[20px] backdrop-blur-[38.85px]"
          data-node-id="53974"
        >
          {/* Glow Ellipses */}
          <div aria-hidden="true" className="pointer-events-none absolute left-[-129.4px] top-[6.34px] h-[172px] w-[182px] select-none">
            <div className="absolute inset-[-82.75%_-78.17%]">
              <DecorativeIcon
                src="/assets/neo/about/partner-ellipse-left.svg"
                className="size-full"
              />
            </div>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute right-[-119.6px] top-[6.34px] h-[172px] w-[182px] select-none">
            <div className="absolute inset-[-82.75%_-78.17%]">
              <DecorativeIcon
                src="/assets/neo/about/partner-ellipse-right.svg"
                className="size-full"
              />
            </div>
          </div>

          {MOBILE_STAT_ROWS.map((row, rowIdx) => (
            <div key={rowIdx} className="relative z-10 flex w-full flex-col">
              {rowIdx > 0 && (
                <div
                  aria-hidden
                  className="my-[15.5px] h-px w-full bg-white/40"
                />
              )}
              <div className="flex w-full items-center gap-[19.5px]">
                {row.map((stat, colIdx) => (
                  <React.Fragment key={stat.label}>
                    {colIdx > 0 && (
                      <div aria-hidden className="h-[32px] w-px shrink-0 bg-white/40" />
                    )}
                    <div className="flex min-w-0 flex-1 flex-col items-start justify-center gap-[8px] px-[2px]">
                      <p className="font-display text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-white">
                        {stat.value}
                      </p>
                      <p className="whitespace-nowrap font-sans text-[12px] font-medium leading-[normal] text-white/80">
                        {stat.label}
                      </p>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
