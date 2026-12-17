"use client";

import Link from "next/link";

export default function NeoTechHero() {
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
          <img
            src="/assets/neo/technology/hero-bg.png"
            alt=""
            className="absolute right-0 top-[22px] h-[calc(100%-22px)] w-full select-none object-cover object-right lg:translate-x-[8%] min-[1440px]:translate-x-0 [mask-image:linear-gradient(to_right,transparent_0%,black_22%,black_95%,transparent_100%)]"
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
        <img
          src="/assets/neo/technology/mobile-hero-bg.png"
          alt=""
          className="absolute h-[113.34%] left-[-34.85%] top-[0.04%] w-[150.27%] max-w-none select-none sm:inset-0 sm:h-full sm:w-full sm:object-cover sm:object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(179.18deg, rgba(0, 0, 0, 0) 58%, rgba(0, 0, 0, 0.85) 78%, rgb(0, 0, 0) 92%)",
          }}
        />
      </div>

      {/* DESKTOP CONTENT (Figma 4257:11892) */}
      <div className="relative z-10 mx-auto hidden h-full w-full max-w-[1440px] flex-col px-10 pt-[140px] md:flex lg:px-12 lg:pt-[145px] min-[1440px]:px-20 min-[1440px]:pt-[150px]">
        <div
          className="flex max-w-[360px] flex-col items-start gap-[14px] lg:w-[350px] lg:max-w-none min-[1440px]:w-[426px]"
          data-node-id="4257:11892"
        >
          <div className="flex items-center gap-[12px]" data-node-id="4257:11893">
            <img
              src="/assets/neo/technology/logo.svg"
              alt=""
              width={14}
              height={14}
              className="size-[14px] shrink-0"
            />
            <p
              className="font-sans text-[16px] font-normal uppercase leading-normal text-white"
              data-node-id="4257:11896"
            >
              Neo Technology
            </p>
          </div>

          <h1
            className="font-display text-[36px] font-semibold leading-[1.15] tracking-[-0.84px] text-white min-[1440px]:text-[42px]"
            data-node-id="4257:11897"
          >
            Technology that works for your day.
          </h1>

          <p
            className="w-[255px] font-sans text-[16px] font-normal leading-normal text-white/95"
            data-node-id="4257:11898"
          >
            Every part of Neo is built to help you drive, earn and worry less.
          </p>

          <div className="mt-1 flex items-start" data-node-id="4992:17157">
            <Link
              href="/neo/product"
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
                Explore Vehicles
              </span>
              <span
                className="flex size-[38px] shrink-0 items-center justify-center rounded-[2px] bg-[#121212]"
                data-node-id="4992:17160"
              >
                <img
                  src="/assets/neo/technology/arrow-container.svg"
                  alt=""
                  width={22}
                  height={14}
                  className="h-[14px] w-[22px] transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* MOBILE CONTENT (Figma 4992:17272) */}
      <div
        className="absolute inset-x-5 bottom-8 z-10 mx-auto flex max-w-[353px] flex-col items-start gap-[12px] sm:inset-x-8 sm:max-w-[540px] md:hidden"
        data-node-id="4992:17272"
      >
        <div className="flex items-center gap-[6px]" data-node-id="4992:17274">
          <img
            src="/assets/neo/technology/logo.svg"
            alt=""
            width={14}
            height={14}
            className="size-[14px] shrink-0"
          />
          <p
            className="font-sans text-[12px] font-normal uppercase leading-normal text-white"
            data-node-id="4992:17278"
          >
            Neo Technology
          </p>
        </div>

        <div className="h-px w-full bg-white/50 opacity-50" data-node-id="4992:17279" />

        <h1
          className="font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.64px] text-white"
          data-node-id="4992:17280"
        >
          <span className="block">Technology that</span>
          <span className="block">works for your day.</span>
        </h1>

        <div className="flex w-full items-start justify-between gap-3" data-node-id="4992:17281">
          <p
            className="min-w-0 flex-1 font-sans text-[12px] font-normal leading-normal text-white/95"
            data-node-id="4992:17282"
          >
            Every part of Neo is built to help you drive, earn and worry less.
          </p>

          <Link
            href="/neo/product"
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
              Explore Vehicles
            </span>
            <span
              className="flex size-[32px] shrink-0 items-center justify-center rounded-[1.684px] bg-[#121212]"
              data-node-id="4992:17285"
            >
              <img
                src="/assets/neo/technology/arrow-container.svg"
                alt=""
                width={19}
                height={12}
                className="h-[11.79px] w-[18.53px] transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
