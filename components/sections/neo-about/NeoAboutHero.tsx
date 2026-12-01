"use client";

import Link from "next/link";

export default function NeoAboutHero() {
  return (
    <section
      className="relative h-[749px] w-full overflow-hidden bg-black text-white min-[1024px]:h-[800px]"
      data-node-id="4243:12053"
      data-name="Hero section"
    >
      {/* DESKTOP BACKGROUND */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden min-[1024px]:block">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/assets/neo/about/hero-bg.png"
            alt=""
            className="absolute left-[0.05%] top-[-34.73%] h-[320.14%] w-[99.91%] max-w-none select-none object-cover"
          />
        </div>
        {/* Gradient Overlay from 64.25% transparent to 80% black */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(0,0,0,0)] from-[64.25%] to-[rgba(0,0,0,0.8)]" />
      </div>

      {/* MOBILE BACKGROUND */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[1200px] overflow-hidden min-[1024px]:hidden">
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
        className="absolute left-1/2 top-[572px] z-10 hidden w-[1280px] max-w-[calc(100%-64px)] -translate-x-1/2 items-end justify-between min-[1024px]:flex"
        data-node-id="4249:19548"
      >
        {/* Left Column: Eyebrow + Headline */}
        <div
          className="flex w-[679.678px] max-w-full shrink-0 flex-col gap-[14px] items-start"
          data-node-id="4249:19544"
        >
          {/* Tag: Icon + About Neo */}
          <div
            className="flex items-center gap-[12px]"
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
              className="font-sans text-[16px] font-normal uppercase leading-[normal] text-white"
              data-node-id="4249:19514"
            >
              About Neo
            </p>
          </div>

          {/* Heading */}
          <h1
            className="font-display text-[52px] font-semibold leading-[1.15] tracking-[-1.04px] text-white"
            data-node-id="4249:19517"
          >
            <span className="block">Built around the people</span>
            <span className="block">who keep India moving.</span>
          </h1>
        </div>

        {/* Right Column: Paragraph + CTA Button */}
        <div
          className="flex shrink-0 flex-col gap-[16px] items-start"
          data-node-id="4249:19518"
        >
          <p
            className="w-[360.74px] max-w-full font-sans text-[18px] font-normal leading-[25px] text-white"
            data-node-id="4249:19519"
          >
            We build electric vehicles around the needs
            <br className="hidden sm:inline" /> of the people who drive them
            every day.
          </p>

          <div
            className="flex items-start"
            data-node-id="4249:19520"
          >
            <Link
              href="/products"
              className="flex h-[42px] w-[174px] items-center justify-center rounded-[4px] border border-white/50 bg-white/[0.08] px-[24px] text-white no-underline backdrop-blur-sm transition-all duration-200 hover:border-white/80 hover:bg-white/20"
              data-node-id="4249:19521"
              data-name="Right Button Container"
            >
              <span
                className="whitespace-nowrap font-display text-[16px] font-semibold leading-none text-white"
                data-node-id="4249:19522"
              >
                Explore Vehicles
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* MOBILE CONTENT AREA */}
      <div
        className="absolute inset-x-[20px] top-[495.83px] z-10 mx-auto flex max-w-[353px] flex-col items-start min-[640px]:max-[1023px]:inset-x-8 min-[640px]:max-[1023px]:max-w-[760px] min-[1024px]:hidden"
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
