"use client";

import Link from "next/link";

export default function NeoTechChargingNetwork() {
  return (
    <section
      aria-label="Charging network"
      className="relative h-[540px] w-full overflow-hidden bg-[#101820] text-white sm:h-[580px] lg:h-[680px]"
      data-node-id="4257:12271"
    >
      {/* Mobile background layers (Figma 4889:14719) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 lg:hidden">
        <img
          src="/assets/neo/technology/charging-network/mobile-bg-1.png"
          alt=""
          className="h-full w-full select-none object-cover object-bottom"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0, 0, 0, 0.45) 34.13%, rgba(0, 0, 0, 0) 48%)",
          }}
        />
        <img
          src="/assets/neo/technology/charging-network/mobile-bg-2.png"
          alt=""
          className="absolute inset-x-0 bottom-0 h-full w-full select-none object-cover object-bottom"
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
        <img
          src="/assets/neo/technology/charging-network/bg.png"
          alt=""
          className="h-full w-full select-none object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/15 to-transparent" />
      </div>

      {/* Desktop left feathered readability blur (no hard box edges) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-full max-w-[760px] bg-black/45 backdrop-blur-[18px] [mask-image:radial-gradient(ellipse_85%_75%_at_22%_50%,black_25%,rgba(0,0,0,0.55)_55%,transparent_80%)] lg:block"
        data-node-id="4708:15861"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] items-start px-5 pt-[36px] sm:px-8 lg:items-center lg:px-[80px] lg:pt-0">
        <div
          className="flex max-w-[353px] flex-col items-start gap-[14px] sm:max-w-[440px]"
          data-node-id="4257:12273"
        >
          <div className="flex items-center gap-[6px] lg:gap-[12px]" data-node-id="4257:12275">
            <img
              src="/assets/neo/technology/logo.svg"
              alt=""
              width={14}
              height={14}
              className="size-[14px] shrink-0"
            />
            <p
              className="font-sans text-[12px] font-normal uppercase leading-normal text-white lg:text-[16px]"
              data-node-id="4257:12278"
            >
              Charging network
            </p>
          </div>

          <h2
            className="max-w-[259px] font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-white sm:max-w-[355px] sm:text-[36px] lg:w-[355px] lg:text-[42px] lg:tracking-[-0.84px]"
            data-node-id="4257:12279"
          >
            Need a charge on the way?
          </h2>

          <p
            className="max-w-[413px] font-sans text-[12px] font-normal leading-normal text-white/95 sm:text-[14px] lg:text-[16px]"
            data-node-id="4257:12280"
          >
            Find a charging station near your route.
          </p>

          <Link
            href="/charging-stations"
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
              Find Charging Stations
            </span>
            <span
              className="flex size-[32px] shrink-0 items-center justify-center rounded-[1.684px] bg-[#121212] lg:size-[38px] lg:rounded-[2px]"
              data-node-id="4257:12304"
            >
              <img
                src="/assets/neo/technology/arrow-container.svg"
                alt=""
                width={22}
                height={14}
                className="h-[11.79px] w-[18.53px] transition-transform duration-200 group-hover:translate-x-0.5 lg:h-[14px] lg:w-[22px]"
              />
            </span>
          </Link>
        </div>

        {/* Bottom-right indicator dots (desktop) */}
        <div
          aria-hidden
          className="hidden items-center gap-[12px] rounded-[24px] bg-white/[0.12] p-[12px] backdrop-blur-sm lg:absolute lg:bottom-8 lg:right-[80px] lg:flex"
          data-node-id="4257:12312"
        >
          <span className="h-[8px] w-[20px] rounded-full bg-white" />
          <span className="size-[8px] rounded-full bg-white/50" />
          <span className="size-[8px] rounded-full bg-white/50" />
        </div>
      </div>
    </section>
  );
}
