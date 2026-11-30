"use client";

import Image from "next/image";
import Link from "next/link";

export default function NeoAboutHero() {
  return (
    <section
      className="relative h-[800px] w-full overflow-hidden bg-black text-white"
      data-node-id="4243:12053"
      data-name="Hero section"
    >
      {/* Background Image Layer */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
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

      {/* Main Content Area */}
      <div
        className="absolute left-1/2 top-[572px] z-10 flex w-[1280px] max-w-[calc(100%-64px)] -translate-x-1/2 items-end justify-between max-lg:top-auto max-lg:bottom-12 max-lg:flex-col max-lg:items-start max-lg:gap-6"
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
            className="font-display text-[52px] font-semibold leading-[1.15] tracking-[-1.04px] text-white max-sm:text-[36px]"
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
            className="w-[360.74px] max-w-full font-sans text-[18px] font-normal leading-[25px] text-white max-sm:text-[16px]"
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
    </section>
  );
}
