"use client";

import { useRef, useState } from "react";
import DecorativeIcon from "@/components/ui/DecorativeIcon";

export default function NeoAboutDrivesUs() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll > 0) {
      setScrollProgress(Math.min(1, Math.max(0, scrollLeft / maxScroll)));
    }
  };

  return (
    <section
      className="relative isolate h-[450px] w-full overflow-hidden bg-[#121212] text-white md:h-[550px]"
      data-node-id="4251:19549"
      data-name="Saving Calculator"
    >
      {/* ================= DESKTOP LAYOUT ================= */}
      {/* Background Wave Graphic (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-51.04px] top-[233.16px] hidden h-[435.875px] w-[1559.973px] md:block"
        data-node-id="4259:9508"
      >
        <div className="absolute inset-[-34.41%_-9.62%]">
          <DecorativeIcon
            src="/assets/neo/about/drives-bg-wave.svg"
            className="size-full"
          />
        </div>
      </div>

      {/* Header Container (Desktop) */}
      <div
        className="absolute left-1/2 top-[57px] hidden w-[488.07px] max-w-[calc(100%-48px)] -translate-x-1/2 flex-col items-center gap-[14px] text-center md:flex"
        data-node-id="4251:19553"
      >
        {/* Eyebrow Tag: Logo + WHAT DRIVES US */}
        <div
          className="flex items-center gap-[12px]"
          data-node-id="4251:19554"
        >
          <div className="relative size-[14px] shrink-0" data-node-id="4304:8836">
            <DecorativeIcon
              src="/assets/neo/about/logo.svg"
              className="size-full"
            />
          </div>
          <p
            className="font-sans text-[16px] font-normal uppercase leading-[normal] text-white"
            data-node-id="4251:19557"
          >
            WHAT DRIVES US
          </p>
        </div>

        {/* Heading */}
        <h2
          className="w-[402.737px] max-w-full font-display text-[42px] font-semibold leading-[1.15] tracking-[-0.84px] text-white"
          data-node-id="4251:19558"
        >
          Making electric work for everyone.
        </h2>
      </div>

      {/* Four Cards Container (Desktop) */}
      <div
        className="absolute left-1/2 top-[249px] hidden h-[433px] w-full max-w-[1440px] -translate-x-1/2 items-center gap-[22px] px-[80px] md:flex"
        data-node-id="4253:19711"
      >
        {/* Card 1: Our mission */}
        <div
          className="flex h-full flex-[1_0_0] flex-col items-start gap-[24px] overflow-clip rounded-[12px] bg-gradient-to-b from-[rgba(0,0,0,0.42)] to-[rgba(0,0,0,0)] p-[24px] backdrop-blur-[38.85px]"
          data-node-id="4251:19656"
          data-name="Commitment"
        >
          <p
            className="w-full font-sans text-[22px] font-semibold leading-[normal] text-white"
            data-node-id="4251:19657"
          >
            Our mission
          </p>
          <p
            className="w-full font-sans text-[16px] font-normal leading-[1.62] text-[#e6e6e6]"
            data-node-id="4251:19658"
          >
            Make electric easier to choose. Build vehicles that make sense for
            the people who use them every day.
          </p>
        </div>

        {/* Card 2: Our vision */}
        <div
          className="flex h-full flex-[1_0_0] flex-col items-start gap-[24px] overflow-clip rounded-[12px] bg-gradient-to-b from-[rgba(0,0,0,0.42)] to-[rgba(0,0,0,0)] p-[24px] backdrop-blur-[38.85px]"
          data-node-id="4253:19708"
          data-name="Commitment"
        >
          <p
            className="w-full font-sans text-[22px] font-semibold leading-[normal] text-white"
            data-node-id="4253:19709"
          >
            Our vision
          </p>
          <p
            className="w-full font-sans text-[16px] font-normal leading-[1.62] text-[#e6e6e6]"
            data-node-id="4253:19710"
          >
            Make electric the everyday choice. A future where more drivers can
            switch to electric without changing how they work.
          </p>
        </div>

        {/* Card 3: Our promise */}
        <div
          className="flex h-full flex-[1_0_0] flex-col items-start gap-[24px] overflow-clip rounded-[12px] bg-gradient-to-b from-[rgba(0,0,0,0.42)] to-[rgba(0,0,0,0)] p-[24px] backdrop-blur-[38.85px]"
          data-node-id="4253:19712"
          data-name="Commitment"
        >
          <p
            className="w-full font-sans text-[22px] font-semibold leading-[normal] text-white"
            data-node-id="4253:19713"
          >
            Our promise
          </p>
          <p
            className="w-full font-sans text-[16px] font-normal leading-[1.62] text-[#e6e6e6]"
            data-node-id="4253:19714"
          >
            Build for real life. Better vehicles, useful technology and
            support that stays with you.
          </p>
        </div>

        {/* Card 4: Our belief */}
        <div
          className="flex h-full flex-[1_0_0] flex-col items-start gap-[24px] overflow-clip rounded-[12px] bg-gradient-to-b from-[rgba(0,0,0,0.42)] to-[rgba(0,0,0,0)] p-[24px] backdrop-blur-[38.85px]"
          data-node-id="4886:13845"
          data-name="Commitment"
        >
          <p
            className="w-full font-sans text-[22px] font-semibold leading-[normal] text-white"
            data-node-id="4886:13846"
          >
            Our belief
          </p>
          <p
            className="w-full font-sans text-[16px] font-normal leading-[1.62] text-[#e6e6e6]"
            data-node-id="4886:13847"
          >
            Some vehicles carry goods. Neo carries someone’s livelihood. Every
            part of Neo is designed with the working day in mind.
          </p>
        </div>
      </div>

      {/* Bottom Blur & Dark Gradient Transition (Desktop) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-[170px] backdrop-blur-[22px] md:block"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 45%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 45%, black 100%)",
        }}
        data-node-id="4259:9513"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-[160px] bg-gradient-to-b from-transparent via-[rgba(18,18,18,0.18)] to-[rgba(18,18,18,0.5)] md:block"
      />

      {/* ================= MOBILE LAYOUT (node-id="4738:16149") ================= */}
      {/* Mobile Wave Graphic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-51px] h-[250px] w-[1136px] md:hidden"
        data-node-id="4738:16150"
      >
        <DecorativeIcon
          src="/assets/neo/about/drives-bg-wave-mobile.svg"
          className="size-full"
        />
      </div>

      {/* Mobile Header Container */}
      <div
        className="absolute inset-x-[20px] top-[17.83px] mx-auto flex max-w-[353px] flex-col items-center gap-[14px] text-center min-[640px]:max-[1023px]:inset-x-8 min-[640px]:max-[1023px]:max-w-[760px] md:hidden"
        data-node-id="4738:16164"
      >
        {/* Eyebrow */}
        <div className="flex w-full items-center justify-center" data-node-id="4738:16165">
          <div className="flex items-center gap-[6px]" data-node-id="4738:16166">
            <div className="relative size-[14px] shrink-0" data-node-id="4738:16167">
              <DecorativeIcon src="/assets/neo/about/logo.svg" className="size-full" />
            </div>
            <p className="whitespace-nowrap font-sans text-[12px] font-normal uppercase leading-[normal] text-white" data-node-id="4738:16170">
              mission &amp; vision
            </p>
          </div>
        </div>

        {/* Heading */}
        <h2
          className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-white min-[640px]:max-[1023px]:text-[36px]"
          data-node-id="4738:16171"
        >
          Making electric work for everyone.
        </h2>
      </div>

      {/* Mobile Scrollable Cards Container */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="absolute bottom-[70px] left-0 right-0 flex h-[179px] snap-x snap-mandatory gap-[12px] overflow-x-auto px-[20px] scrollbar-none min-[640px]:max-[1023px]:px-8 md:hidden"
        data-node-id="4738:16153"
      >
        {/* Card 1: Our mission */}
        <div
          className="flex h-full w-[353px] shrink-0 snap-center flex-col items-center gap-[24px] overflow-clip rounded-[12px] border border-[rgba(204,204,204,0.12)] bg-[rgba(0,0,0,0.2)] px-[20px] py-[24px] text-center backdrop-blur-[38.85px]"
          data-node-id="4738:16154"
          data-name="Commitment"
        >
          <p className="w-full font-sans text-[22px] font-semibold leading-normal text-white text-center" data-node-id="4738:16155">
            Our mission
          </p>
          <p className="w-full font-sans text-[16px] font-normal leading-[1.62] text-[#ccc] text-center" data-node-id="4738:16156">
            Make electric easier to choose. Build vehicles that make sense for the people who use them every day.
          </p>
        </div>

        {/* Card 2: Our vision */}
        <div
          className="flex h-full w-[352px] shrink-0 snap-center flex-col items-start gap-[24px] overflow-clip rounded-[12px] border border-[rgba(204,204,204,0.12)] bg-[rgba(0,0,0,0.2)] px-[20px] py-[24px] text-left backdrop-blur-[38.85px]"
          data-node-id="4738:16157"
          data-name="Commitment"
        >
          <p className="w-full font-sans text-[22px] font-semibold leading-normal text-white" data-node-id="4738:16158">
            Our vision
          </p>
          <p className="w-full font-sans text-[16px] font-normal leading-[1.62] text-[#ccc]" data-node-id="4738:16159">
            Make electric the everyday choice. A future where more drivers can switch to electric without changing how they work.
          </p>
        </div>

        {/* Card 3: Our promise */}
        <div
          className="flex h-full w-[353px] shrink-0 snap-center flex-col items-start gap-[24px] overflow-clip rounded-[12px] border border-[rgba(204,204,204,0.12)] bg-[rgba(0,0,0,0.2)] px-[20px] py-[24px] text-left backdrop-blur-[38.85px]"
          data-node-id="4738:16160"
          data-name="Commitment"
        >
          <p className="w-full font-sans text-[22px] font-semibold leading-normal text-white" data-node-id="4738:16161">
            Our promise
          </p>
          <p className="w-full font-sans text-[16px] font-normal leading-[1.62] text-[#ccc]" data-node-id="4738:16162">
            Build for real life. Better vehicles, useful technology and support that stays with you.
          </p>
        </div>

        {/* Card 4: Our belief */}
        <div
          className="flex h-full w-[353px] shrink-0 snap-center flex-col items-start gap-[24px] overflow-clip rounded-[12px] border border-[rgba(204,204,204,0.12)] bg-[rgba(0,0,0,0.2)] px-[20px] py-[24px] text-left backdrop-blur-[38.85px]"
          data-node-id="4886:13845"
          data-name="Commitment"
        >
          <p className="w-full font-sans text-[22px] font-semibold leading-normal text-white" data-node-id="4886:13846">
            Our belief
          </p>
          <p className="w-full font-sans text-[16px] font-normal leading-[1.62] text-[#ccc]" data-node-id="4886:13847">
            Some vehicles carry goods. Neo carries someone’s livelihood. Every part of Neo is designed with the working day in mind.
          </p>
        </div>
      </div>

      {/* Mobile Blur Overlay */}
      <div
        className="pointer-events-none absolute bottom-[-101px] left-[-94px] h-[168px] w-[601px] blur-[66.2px] min-[640px]:max-[1023px]:w-[120%] md:hidden"
        data-node-id="4738:16163"
      >
        <div aria-hidden className="absolute inset-0 bg-[rgba(18,18,18,0.5)] backdrop-blur-[21.65px]" />
      </div>

      {/* Mobile Scroll Indicator Pill */}
      <div
        className="absolute bottom-[20px] left-1/2 flex h-[20px] w-[116.2px] -translate-x-1/2 items-center justify-start rounded-[14.4px] bg-[#121212] p-[4px] md:hidden"
        data-node-id="4738:16173"
      >
        <div
          className="h-full w-[29.89px] rounded-[23.04px] transition-transform duration-150 ease-out"
          style={{
            transform: `translateX(${scrollProgress * 78.31}px)`,
            backgroundImage:
              "linear-gradient(100.2deg, rgb(0, 255, 135) 28.56%, rgb(29, 111, 255) 124.97%), linear-gradient(90deg, rgb(18, 18, 18) 0%, rgb(18, 18, 18) 100%)",
          }}
          data-node-id="4738:16174"
        />
      </div>
    </section>
  );
}
