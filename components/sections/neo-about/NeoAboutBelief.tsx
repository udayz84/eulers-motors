"use client";

import Image from "next/image";

export default function NeoAboutBelief() {
  return (
    <section
      className="relative h-[500px] w-full overflow-hidden bg-black text-white max-lg:h-auto max-lg:py-16"
      data-node-id="4618:15385"
      data-name="Background Image"
    >
      {/* Background Image */}
      <img
        src="/assets/neo/about/belief-bg.png"
        alt=""
        className="pointer-events-none absolute inset-0 size-full max-w-none select-none object-fill"
      />

      {/* Dark Blur Overlay on Left for Contrast */}
      <div
        className="pointer-events-none absolute left-[-165px] top-0 h-[500px] w-[754px] blur-[102.15px]"
        data-node-id="4618:15415"
        data-name="Overlay"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[rgba(0,0,0,0.5)] backdrop-blur-[16px]"
        />
      </div>

      {/* Content Container */}
      <div
        className="absolute left-[80px] top-[calc(50%+0.5px)] z-10 flex -translate-y-1/2 flex-col gap-[14px] items-start max-lg:relative max-lg:left-auto max-lg:top-auto max-lg:translate-y-0 max-lg:px-6"
        data-node-id="4618:15417"
      >
        {/* Eyebrow Tag: Logo + OUR BELIEF */}
        <div
          className="flex items-center gap-[12px]"
          data-node-id="4618:15418"
        >
          <div className="relative size-[14px] shrink-0" data-node-id="4618:15419">
            <img
              src="/assets/neo/about/belief-logo.svg"
              alt=""
              className="block size-full"
            />
          </div>
          <p
            className="font-sans text-[16px] font-normal uppercase leading-[normal] text-white"
            data-node-id="4618:15422"
          >
            Our belief
          </p>
        </div>

        {/* Heading */}
        <h2
          className="w-[502px] max-w-full font-display text-[42px] font-semibold leading-[1.15] tracking-[-0.84px] text-white max-sm:text-[32px]"
          data-node-id="4618:15423"
        >
          <span className="block">Some vehicles carry goods.</span>
          <span className="block">Neo carries someone’s livelihood.</span>
        </h2>

        {/* Subtitle */}
        <p
          className="w-[430px] max-w-full font-sans text-[16px] font-normal leading-[normal] text-white max-sm:text-[15px]"
          data-node-id="4618:15424"
        >
          Every part of Neo is designed with the working day in mind.
        </p>
      </div>
    </section>
  );
}
