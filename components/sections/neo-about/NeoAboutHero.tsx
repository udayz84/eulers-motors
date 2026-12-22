"use client";

import Link from "next/link";
import { mediaUrl } from "@/lib/strapi/client";
import type { StrapiNeoAboutHero } from "@/types/strapi";

export default function NeoAboutHero({ data }: { data?: StrapiNeoAboutHero } = {}) {
  const eyebrow = data?.eyebrow || "About Neo";
  const title = data?.title || "Built around the people who keep India moving.";
  const subtitle =
    data?.subtitle ||
    "We build electric vehicles around the needs of the people who drive them every day.";
  const ctaLabel = data?.cta?.label || "Explore Vehicles";
  const ctaHref = data?.cta?.href || "/neo/product";
  const desktopBg = data?.desktopImage
    ? mediaUrl(data.desktopImage, "/assets/neo/about/hero-bg.png")
    : "/assets/neo/about/hero-bg.png";
  const mobileBg = data?.mobileImage
    ? mediaUrl(data.mobileImage, "/assets/neo/about/mobile-hero-bg.png")
    : "/assets/neo/about/mobile-hero-bg.png";
  return (
    <section
      className="relative h-[749px] w-full overflow-hidden bg-black text-white md:h-[800px]"
      data-node-id="4243:12053"
      data-name="Hero section"
    >
      {/* DESKTOP BACKGROUND */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block">
        <div className="absolute inset-0 overflow-hidden">
          <img
            alt=""
            src={desktopBg}
            className="absolute left-[0.01%] top-[-35.45%] h-[325.95%] w-[113.89%] max-w-none select-none object-cover"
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
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[1200px] overflow-hidden md:hidden">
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
              "linear-gradient(180deg, rgba(0, 0, 0, 0) 290px, rgba(0, 0, 0, 0.28) 340px, rgba(0, 0, 0, 0.54) 380px, rgba(0, 0, 0, 0.74) 420px, rgba(0, 0, 0, 0.9) 460px, rgb(16, 16, 16) 495px, rgb(18, 18, 18) 749px)",
          }}
        />
      </div>

      {/* RESPONSIVE CONTENT AREA (ONE H1 ACROSS MOBILE & DESKTOP) */}
      <div
        className="max-md:absolute max-md:inset-x-[20px] max-md:top-[495.83px] max-md:z-10 max-md:mx-auto max-md:max-w-[353px] min-[640px]:max-[1023px]:max-md:inset-x-8 min-[640px]:max-[1023px]:max-md:max-w-[760px] md:absolute md:bottom-0 md:left-1/2 md:z-10 md:flex md:w-[1280px] md:max-w-[calc(100%-64px)] md:-translate-x-1/2 md:items-end md:justify-between md:gap-8"
        data-node-id="4249:19548"
      >
        {/* Left Column: Eyebrow + Headline + Explore Vehicles CTA */}
        <div
          className="flex flex-col items-start md:w-[455.246px] md:shrink-0 md:gap-[14px] md:pb-[52px]"
          data-node-id="4249:19544"
        >
          {/* Tag: Icon + About Neo */}
          <div
            className="flex h-[16px] items-center gap-[6px] md:h-auto md:gap-[12px]"
            data-node-id="4249:19511"
          >
            <div className="relative size-[14px] shrink-0" data-node-id="4304:8832">
              <span
                aria-hidden="true"
                className="block size-full bg-contain bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/assets/neo/about/logo.svg')" }}
              />
            </div>
            <p
              className="font-sans text-[12px] font-normal uppercase leading-none text-white md:text-[16px] md:leading-[normal]"
              data-node-id="4249:19514"
            >
              {eyebrow}
            </p>
          </div>

          {/* Mobile divider line */}
          <div className="mt-[12px] h-[1px] w-full shrink-0 bg-white/50 opacity-50 md:hidden" data-node-id="4738:16096" />

          {/* Heading */}
          <h1
            className="mt-[12px] font-display text-[32px] font-semibold leading-[37px] tracking-[-0.64px] text-white md:mt-0 md:w-[596px] md:max-w-[min(596px,44vw)] md:text-[52px] md:leading-[1.15] md:tracking-[-0.02em]"
            data-node-id="4249:19517"
          >
            {title}
          </h1>

          {/* Desktop Gradient CTA Button */}
          <div className="hidden md:flex md:items-start" data-node-id="4992:17169">
            <Link
              href={ctaHref}
              className="flex h-[42px] items-center justify-center gap-[20px] rounded-[4px] pl-[24px] pr-[2px] text-white no-underline transition-transform hover:scale-[1.02]"
              style={{
                backgroundImage:
                  "linear-gradient(110.57deg, rgb(0, 255, 135) -28.56%, rgb(29, 111, 255) 124.97%)",
              }}
              data-node-id="4992:17170"
            >
              <span
                className="whitespace-nowrap font-display text-[16px] font-semibold leading-none text-white"
                data-node-id="4992:17171"
              >
                {ctaLabel}
              </span>
              <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[2px] bg-[#121212]">
                <img
                  src="/assets/neo/about/arrow-container.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-[14px] w-[22px]"
                />
              </span>
            </Link>
          </div>

          {/* Mobile Bottom row: Paragraph + CTA Button */}
          <div className="mt-[12px] flex w-full items-start justify-between gap-[12px] md:hidden" data-node-id="4738:16098">
            <p className="min-w-0 flex-1 max-w-[209px] font-sans text-[12px] font-normal leading-[16px] text-white min-[640px]:max-[1023px]:max-w-[420px] min-[640px]:max-[1023px]:text-[14px] min-[640px]:max-[1023px]:leading-[20px]" data-node-id="4738:16099">
              {subtitle}
            </p>

            <Link
              href="/products"
              className="flex h-[36px] w-[132px] shrink-0 items-center justify-center rounded-[4px] border border-white/50 bg-white/[0.08] px-[16px] py-[12px] text-white no-underline transition-all duration-200 hover:border-white/80 hover:bg-white/20"
              data-node-id="4738:16100"
              data-name="Right Button Container"
            >
              <span className="whitespace-nowrap font-display text-[12px] font-semibold leading-none text-white" data-node-id="4738:16101">
                {ctaLabel}
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom-Right Stats Bar (Desktop) */}
        <div
          className="hidden w-[812px] max-w-[63.5%] shrink-0 items-center gap-[14px] rounded-tl-[9.023px] rounded-tr-[9.023px] bg-[#00000033] px-[22px] py-[16px] md:flex"
          data-node-id="4884:13771"
        >
          {[
            { value: "6,200+", label: "Vehicles on the road" },
            { value: "11 Cr+", label: "Kilometres driven" },
            { value: "1.5 Cr+", label: "Kg CO₂ saved" },
            { value: "31", label: "Touchpoints across India", shrink: true },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex items-center gap-[14px] ${stat.shrink ? "shrink-0" : "min-w-0 flex-1"}`}
            >
              {idx > 0 && <div className="h-[23.845px] w-px shrink-0 bg-white/40" />}
              <div className="flex min-w-0 flex-col items-start gap-[6px]">
                <span className="whitespace-nowrap font-display text-[27px] font-medium leading-[1.15] tracking-[-0.02em] text-white">
                  {stat.value}
                </span>
                <span className="whitespace-nowrap font-sans text-[14px] font-medium capitalize leading-[normal] text-[#c7c7c7]">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
