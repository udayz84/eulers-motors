"use client";

import Link from "next/link";
import DecorativeIcon from "@/components/ui/DecorativeIcon";
import { mediaUrl } from "@/lib/strapi/client";
import type { StrapiNeoTechChargingNetwork } from "@/types/strapi";

export default function NeoTechChargingNetwork({
  data,
}: {
  data?: StrapiNeoTechChargingNetwork;
} = {}) {
  const eyebrow = data?.eyebrow || "Charging network";
  const title = data?.title || "Need a charge on the way?";
  const description = data?.description || "Find a charging station near your route.";
  const ctaLabel = data?.cta?.label || "Find Charging Stations";
  const ctaHref = data?.cta?.href || "/charging-stations";
  const desktopBg = data?.desktopImage
    ? mediaUrl(data.desktopImage, "/assets/neo/technology/charging-network/bg.png")
    : "/assets/neo/technology/charging-network/bg.png";
  const mobileBg = data?.mobileImage
    ? mediaUrl(data.mobileImage, "/assets/neo/technology/charging-network/mobile.png")
    : "/assets/neo/technology/charging-network/mobile.png";
  return (
    <section
      aria-label="Charging network"
      className="relative h-[540px] w-full overflow-hidden bg-[#101820] text-white sm:h-[580px] lg:h-[680px]"
      data-node-id="4257:12271"
    >
      {/* Mobile background layers (Figma 4889:14719) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 lg:hidden">
        <div
          className="size-full select-none bg-cover bg-[78%_bottom] bg-no-repeat"
          style={{ backgroundImage: `url("${mobileBg}")` }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0, 0, 0, 0.42) 34.13%, rgba(0, 0, 0, 0) 52%)",
          }}
        />
      </div>

      {/* Mobile top feathered readability blur */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[280px] bg-black/25 backdrop-blur-[14px] [mask-image:linear-gradient(to_bottom,black_30%,rgba(0,0,0,0.45)_65%,transparent_100%)] lg:hidden"
        data-node-id="4889:14720"
      />

      {/* Desktop background photo (Figma 4257:12271) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="relative mx-auto h-full w-full max-w-[1440px]">
          <div
            className="size-full select-none bg-cover bg-bottom bg-no-repeat"
            style={{ backgroundImage: `url("${desktopBg}")` }}
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[100px] bg-gradient-to-r from-[#101820] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[100px] bg-gradient-to-l from-[#101820] to-transparent" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/15 to-transparent" />
      </div>

      {/* Desktop left feathered readability blur (no hard box edges) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-[max(0px,calc((100vw-1440px)/2))] hidden w-full max-w-[760px] bg-black/45 backdrop-blur-[18px] [mask-image:radial-gradient(ellipse_85%_75%_at_22%_50%,black_25%,rgba(0,0,0,0.55)_55%,transparent_80%)] lg:block"
        data-node-id="4708:15861"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] items-start px-5 pt-[36px] sm:px-8 lg:items-center lg:px-12 lg:pt-0 min-[1440px]:px-[80px]">
        <div
          className="flex max-w-[353px] flex-col items-start gap-[14px] sm:max-w-[440px]"
          data-node-id="4257:12273"
        >
          <div className="flex items-center gap-[6px] lg:gap-[12px]" data-node-id="4257:12275">
            <DecorativeIcon src="/assets/neo/technology/logo.svg" className="size-[14px]" />
            <p
              className="font-sans text-[12px] font-normal uppercase leading-normal text-white lg:text-[16px]"
              data-node-id="4257:12278"
            >
              {eyebrow}
            </p>
          </div>

          <h2
            className="max-w-[259px] font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-white sm:max-w-[355px] sm:text-[36px] lg:w-[355px] lg:text-[42px] lg:tracking-[-0.84px]"
            data-node-id="4257:12279"
          >
            {title}
          </h2>

          <p
            className="max-w-[413px] font-sans text-[12px] font-normal leading-normal text-white/95 sm:text-[14px] lg:text-[16px]"
            data-node-id="4257:12280"
          >
            {description}
          </p>

          <Link
            href={ctaHref}
            className="group flex h-[36px] items-center justify-center gap-[8px] rounded-[4px] py-[2px] pl-[12px] pr-[2px] text-white no-underline transition-opacity hover:opacity-95 lg:mt-1 lg:h-[42px] lg:gap-[20px] lg:py-0 lg:pl-[24px]"
            style={{
              backgroundImage:
                "linear-gradient(114.77deg, rgb(0, 255, 135) -28.56%, rgb(29, 111, 255) 124.97%)",
            }}
            data-node-id="4257:12302"
          >
            <span
              className="whitespace-nowrap font-display text-[12px] font-semibold leading-none text-white lg:text-[16px]"
              data-node-id="4257:12303"
            >
              {ctaLabel}
            </span>
            <span
              className="flex size-[32px] shrink-0 items-center justify-center rounded-[1.684px] bg-[#121212] lg:size-[38px] lg:rounded-[2px]"
              data-node-id="4257:12304"
            >
              <DecorativeIcon
                src="/assets/neo/technology/arrow-container.svg"
                className="h-[11.79px] w-[18.53px] transition-transform duration-200 group-hover:translate-x-0.5 lg:h-[14px] lg:w-[22px]"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
