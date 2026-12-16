"use client";

import Link from "next/link";

export default function NeoAboutHero() {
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
            src="/assets/neo/about/hero-bg.png"
            alt=""
            className="absolute left-[0.05%] top-[-34.73%] h-[320.14%] w-[99.91%] max-w-none translate-x-[6%] scale-[1.06] origin-right select-none object-cover"
          />
        </div>
        {/* Left & Bottom Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0)] from-[64.25%] to-[rgba(0,0,0,0.85)]" />
      </div>

      {/* MOBILE BACKGROUND */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[1200px] overflow-hidden md:hidden">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/assets/neo/about/mobile-hero-bg.png"
            alt=""
            className="absolute left-0 -top-[21px] h-[1200px] w-full max-w-none select-none object-cover object-top min-[640px]:max-[1023px]:hidden"
          />
          <img
            src="/assets/neo/about/hero-bg.png"
            alt=""
            className="hidden h-[540px] w-full max-w-none select-none object-cover object-[center_18%] min-[640px]:max-[1023px]:block"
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

      {/* DESKTOP CONTENT AREA */}
      <div
        className="absolute bottom-0 left-1/2 z-10 hidden w-[1280px] max-w-[calc(100%-64px)] -translate-x-1/2 items-end justify-between gap-8 md:flex"
        data-node-id="4249:19548"
      >
        {/* Left Column: Eyebrow + Headline + Explore Vehicles CTA */}
        <div
          className="flex max-w-[460px] shrink-0 flex-col items-start gap-[16px] pb-[44px]"
          data-node-id="4249:19544"
        >
          {/* Tag: Icon + About Neo */}
          <div
            className="flex items-center gap-[10px]"
            data-node-id="4249:19511"
          >
            <div className="relative size-[14px] shrink-0" data-node-id="4304:8832">
              <img
                src="/assets/neo/about/logo.svg"
                alt=""
                className="block size-full"
              />
            </div>
            <p
              className="font-sans text-[14px] font-normal uppercase leading-[normal] tracking-[0.04em] text-white/90"
              data-node-id="4249:19514"
            >
              About Neo
            </p>
          </div>

          {/* Heading */}
          <h1
            className="font-display text-[52px] font-semibold leading-[1.08] tracking-[-1.04px] text-white"
            data-node-id="4249:19517"
          >
            Built around the people who keep India moving.
          </h1>

          {/* Gradient CTA Button */}
          <div className="pt-[4px]" data-node-id="4249:19520">
            <Link
              href="/neo/product"
              className="flex h-[42px] items-center justify-center gap-[16px] rounded-[4px] pl-[20px] pr-[2px] text-white no-underline transition-transform hover:scale-[1.02]"
              style={{
                backgroundImage:
                  "linear-gradient(107.75deg, rgb(0, 255, 135) 28.56%, rgb(29, 111, 255) 124.97%)",
              }}
              data-node-id="4249:19521"
            >
              <span
                className="whitespace-nowrap font-display text-[15px] font-semibold leading-none text-white"
                data-node-id="4249:19522"
              >
                Explore Vehicles
              </span>
              <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[2px] bg-[#121212]">
                <svg viewBox="0 0 24 24" className="size-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom-Right Stats Bar */}
        <div className="flex w-[740px] max-w-[60%] shrink-0 items-center justify-between gap-[24px] rounded-tl-[12px] rounded-tr-[12px] border border-b-0 border-white/15 bg-black/55 px-[36px] py-[26px] backdrop-blur-[20px]">
          {[
            { value: "6,200+", label: "Vehicles On The Road" },
            { value: "11 Cr+", label: "Kilometres Driven" },
            { value: "1.5 Cr+", label: "Kg CO₂ Saved" },
            { value: "31", label: "Touchpoints Across India" },
          ].map((stat, idx) => (
            <div key={stat.label} className="flex items-center gap-[24px]">
              {idx > 0 && <div className="h-[42px] w-px shrink-0 bg-white/20" />}
              <div className="flex flex-col items-start gap-[6px]">
                <span className="whitespace-nowrap font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.64px] text-white">
                  {stat.value}
                </span>
                <span className="whitespace-nowrap font-sans text-[13px] font-normal leading-[1.3] text-white/80">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MOBILE CONTENT AREA */}
      <div
        className="absolute inset-x-[20px] top-[495.83px] z-10 mx-auto flex max-w-[353px] flex-col items-start min-[640px]:max-[1023px]:inset-x-8 min-[640px]:max-[1023px]:max-w-[760px] md:hidden"
        data-node-id="4738:16089"
      >
        {/* Tag: Icon + About Neo */}
        <div className="flex h-[16px] items-center gap-[6px]" data-node-id="4738:16091">
          <div className="relative size-[14px] shrink-0" data-node-id="4738:16092">
            <img
              src="/assets/neo/about/logo.svg"
              alt=""
              className="block size-full"
            />
          </div>
          <p className="font-sans text-[12px] font-normal uppercase leading-none text-white" data-node-id="4738:16095">
            About Neo
          </p>
        </div>

        {/* Divider line */}
        <div className="mt-[12px] h-[1px] w-full bg-white/50 opacity-50 shrink-0" data-node-id="4738:16096" />

        {/* Heading */}
        <h1
          className="mt-[12px] font-display text-[32px] font-semibold leading-[37px] tracking-[-0.64px] text-white"
          data-node-id="4738:16097"
        >
          <span className="block">Built around the</span>
          <span className="block">people who keep</span>
          <span className="block">India moving.</span>
        </h1>

        {/* Bottom row: Paragraph + CTA Button */}
        <div className="mt-[12px] flex w-full items-start justify-between gap-[12px]" data-node-id="4738:16098">
          <p className="min-w-0 flex-1 max-w-[209px] font-sans text-[12px] font-normal leading-[16px] text-white min-[640px]:max-[1023px]:max-w-[420px] min-[640px]:max-[1023px]:text-[14px] min-[640px]:max-[1023px]:leading-[20px]" data-node-id="4738:16099">
            We build electric vehicles around the needs of the people who drive them every day.
          </p>

          <Link
            href="/products"
            className="flex h-[36px] w-[132px] shrink-0 items-center justify-center rounded-[4px] border border-white/50 bg-white/[0.08] px-[16px] py-[12px] text-white no-underline transition-all duration-200 hover:border-white/80 hover:bg-white/20"
            data-node-id="4738:16100"
            data-name="Right Button Container"
          >
            <span className="whitespace-nowrap font-display text-[12px] font-semibold leading-none text-white" data-node-id="4738:16101">
              Explore Vehicles
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
