"use client";

import Link from "next/link";
import { mediaUrl } from "@/lib/strapi/client";
import type { StrapiNeoTechHero } from "@/types/strapi";

export default function NeoTechHero({ data }: { data?: StrapiNeoTechHero } = {}) {
  const eyebrow = data?.eyebrow || "Neo Technology";
  const title = data?.title || "Technology that works for your day.";
  const subtitle =
    data?.subtitle ||
    "Every part of Neo is built to help you drive, earn and worry less.";
  const ctaLabel = data?.cta?.label || "Explore Vehicles";
  const ctaHref = data?.cta?.href || "/neo/product";
  const desktopBg = data?.desktopImage
    ? mediaUrl(data.desktopImage, "/assets/neo/technology/hero-bg.png")
    : "/assets/neo/technology/hero-bg.png";
  const mobileBg = data?.mobileImage
    ? mediaUrl(data.mobileImage, "/assets/neo/technology/mobile-hero-bg.png")
    : "/assets/neo/technology/mobile-hero-bg.png";
  return (
    <section
      className="relative h-[670px] w-full overflow-hidden bg-[#040a10] text-white md:h-[800px]"
      data-node-id="4257:11882"
      data-name="Hero section"
    >
      {/* DESKTOP BACKGROUND */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
        data-node-id="4257:11883"
      >
        <div className="relative mx-auto h-full w-full max-w-[1440px]">
          <div
            className="absolute right-0 top-[22px] h-[calc(100%-22px)] w-full select-none bg-cover bg-right bg-no-repeat lg:translate-x-[8%] min-[1440px]:translate-x-0 [mask-image:linear-gradient(to_right,transparent_0%,black_22%,black_95%,transparent_100%)]"
            style={{ backgroundImage: `url("${desktopBg}")` }}
          />
        </div>
        {/* Left-to-right readability gradient matching Figma 4257:11884 */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(126.15deg, rgba(0, 0, 0, 0.8) 7.22%, rgba(0, 0, 0, 0) 31.29%)",
          }}
        />
        {/* Subtle bottom blend */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* MOBILE BACKGROUND (Figma 4992:17270) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden md:hidden"
      >
        <div
          className="bg-fill-to-sm-cover absolute h-[113.34%] left-[-34.85%] top-[0.04%] w-[150.27%] select-none bg-no-repeat sm:inset-0 sm:h-full sm:w-full sm:bg-center"
          style={{ backgroundImage: `url("${mobileBg}")` }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(179.18deg, rgba(0, 0, 0, 0) 58%, rgba(0, 0, 0, 0.85) 78%, rgb(0, 0, 0) 92%)",
          }}
        />
      </div>

      {/* RESPONSIVE CONTENT (ONE H1 ACROSS MOBILE & DESKTOP) */}
      <div className="max-md:absolute max-md:inset-x-5 max-md:bottom-8 max-md:z-10 max-md:mx-auto max-md:max-w-[353px] sm:max-md:inset-x-8 sm:max-md:max-w-[540px] md:relative md:z-10 md:mx-auto md:flex md:h-full md:w-full md:max-w-[1440px] md:flex-col md:px-10 md:pt-[140px] lg:px-12 lg:pt-[145px] min-[1440px]:px-20 min-[1440px]:pt-[150px]">
        <div
          className="flex flex-col items-start gap-[12px] md:max-w-[360px] md:gap-[14px] lg:w-[350px] lg:max-w-none min-[1440px]:w-[426px]"
          data-node-id="4257:11892"
        >
          <div className="flex items-center gap-[6px] md:gap-[12px]" data-node-id="4257:11893">
            <span
              aria-hidden="true"
              className="size-[14px] shrink-0 bg-contain bg-center bg-no-repeat"
              style={{ backgroundImage: "url('/assets/neo/technology/logo.svg')" }}
            />
            <p
              className="font-sans text-[12px] font-normal uppercase leading-normal text-white md:text-[16px]"
              data-node-id="4257:11896"
            >
              {eyebrow}
            </p>
          </div>

          <div className="h-px w-full bg-white/50 opacity-50 md:hidden" data-node-id="4992:17279" />

          <h1
            className="font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.64px] text-white md:text-[36px] md:tracking-[-0.84px] min-[1440px]:text-[42px]"
            data-node-id="4257:11897"
          >
            {title}
          </h1>

          <p
            className="hidden w-[255px] font-sans text-[16px] font-normal leading-normal text-white/95 md:block"
            data-node-id="4257:11898"
          >
            {subtitle}
          </p>

          <div className="mt-1 hidden items-start md:flex" data-node-id="4992:17157">
            <Link
              href={ctaHref}
              className="group flex h-[42px] items-center justify-center gap-[20px] rounded-[4px] pl-[24px] pr-[2px] text-white no-underline transition-opacity hover:opacity-95"
              style={{
                backgroundImage:
                  "linear-gradient(110.57deg, rgb(0, 255, 135) -28.56%, rgb(29, 111, 255) 124.97%)",
              }}
              data-node-id="4992:17158"
            >
              <span
                className="whitespace-nowrap font-display text-[16px] font-semibold leading-none text-white"
                data-node-id="4992:17159"
              >
                {ctaLabel}
              </span>
              <span
                className="flex size-[38px] shrink-0 items-center justify-center rounded-[2px] bg-[#121212]"
                data-node-id="4992:17160"
              >
                <span
                  aria-hidden="true"
                  className="h-[14px] w-[22px] bg-contain bg-center bg-no-repeat transition-transform duration-200 group-hover:translate-x-0.5"
                  style={{ backgroundImage: "url('/assets/neo/technology/arrow-container.svg')" }}
                />
              </span>
            </Link>
          </div>

          <div className="flex w-full items-start justify-between gap-3 md:hidden" data-node-id="4992:17281">
            <p
              className="min-w-0 flex-1 font-sans text-[12px] font-normal leading-normal text-white/95"
              data-node-id="4992:17282"
            >
              {subtitle}
            </p>

            <Link
              href={ctaHref}
              className="group flex shrink-0 items-center gap-[8px] rounded-[4px] py-[2px] pl-[10px] pr-[2px] text-white no-underline transition-opacity hover:opacity-95"
              style={{
                backgroundImage:
                  "linear-gradient(106.98deg, rgb(0, 255, 135) -28.56%, rgb(29, 111, 255) 124.97%)",
              }}
              data-node-id="4992:17283"
            >
              <span
                className="whitespace-nowrap font-display text-[12px] font-semibold leading-none text-white"
                data-node-id="4992:17284"
              >
                {ctaLabel}
              </span>
              <span
                className="flex size-[32px] shrink-0 items-center justify-center rounded-[1.684px] bg-[#121212]"
                data-node-id="4992:17285"
              >
                <span
                  aria-hidden="true"
                  className="h-[11.79px] w-[18.53px] bg-contain bg-center bg-no-repeat transition-transform duration-200 group-hover:translate-x-0.5"
                  style={{ backgroundImage: "url('/assets/neo/technology/arrow-container.svg')" }}
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
