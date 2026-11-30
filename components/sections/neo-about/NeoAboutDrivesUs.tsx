"use client";

import Image from "next/image";

export default function NeoAboutDrivesUs() {
  return (
    <section
      className="relative h-[620px] w-full overflow-hidden bg-[#121212] text-white max-lg:h-auto max-lg:py-16"
      data-node-id="4251:19549"
      data-name="Saving Calculator"
    >
      {/* Background Wave Graphic */}
      <div
        className="pointer-events-none absolute left-[-51.04px] top-[273.16px] h-[435.875px] w-[1559.973px] max-lg:hidden"
        data-node-id="4259:9508"
      >
        <div className="absolute inset-[-34.41%_-9.62%]">
          <img
            src="/assets/neo/about/drives-bg-wave.svg"
            alt=""
            className="block size-full max-w-none"
          />
        </div>
      </div>

      {/* Header Container */}
      <div
        className="absolute left-1/2 top-[52px] flex h-[196px] w-[488.07px] max-w-[calc(100%-48px)] -translate-x-1/2 flex-col items-center justify-between text-center max-lg:relative max-lg:left-auto max-lg:top-auto max-lg:mx-auto max-lg:h-auto max-lg:translate-x-0 max-lg:gap-4 max-lg:mb-12"
        data-node-id="4251:19553"
      >
        {/* Eyebrow Tag: Logo + WHAT DRIVES US */}
        <div
          className="flex items-center gap-[12px]"
          data-node-id="4251:19554"
        >
          <div className="relative size-[14px] shrink-0" data-node-id="4304:8836">
            <img
              src="/assets/neo/about/logo.svg"
              alt=""
              className="block size-full"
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
          className="w-[402.737px] max-w-full font-display text-[42px] font-semibold leading-[1.15] tracking-[-0.84px] text-white max-sm:text-[32px]"
          data-node-id="4251:19558"
        >
          Making electric work for everyone.
        </h2>

        {/* Subtitle */}
        <p
          className="w-[488.07px] max-w-full font-sans text-[18px] font-normal leading-[normal] text-white max-sm:text-[15px]"
          data-node-id="4251:19559"
        >
          We believe an electric vehicle should make everyday work simpler,
          more affordable and easier to manage.
        </p>
      </div>

      {/* Three Cards Container */}
      <div
        className="absolute left-1/2 top-[319px] flex h-[433px] w-[1280px] max-w-[calc(100%-64px)] -translate-x-1/2 items-center gap-[22px] max-lg:relative max-lg:left-auto max-lg:top-auto max-lg:mx-auto max-lg:h-auto max-lg:translate-x-0 max-lg:flex-col"
        data-node-id="4253:19711"
      >
        {/* Card 1: Our mission */}
        <div
          className="flex h-full flex-[1_0_0] flex-col items-start gap-[24px] overflow-clip rounded-[12px] bg-gradient-to-b from-[rgba(0,0,0,0.42)] to-[rgba(0,0,0,0)] p-[24px] backdrop-blur-[38.85px] max-lg:w-full max-lg:h-auto"
          data-node-id="4251:19656"
          data-name="Commitment"
        >
          <p
            className="w-full font-sans text-[22px] font-semibold leading-[30px] text-white"
            data-node-id="4251:19657"
          >
            Our mission
          </p>
          <p
            className="w-full font-sans text-[16px] font-normal leading-[26px] text-[#ccc]"
            data-node-id="4251:19658"
          >
            Make electric easier to choose. Build vehicles that make sense for
            the people who use them every day.
          </p>
        </div>

        {/* Card 2: Our vision */}
        <div
          className="flex h-full flex-[1_0_0] flex-col items-start gap-[24px] overflow-clip rounded-[12px] bg-gradient-to-b from-[rgba(0,0,0,0.42)] to-[rgba(0,0,0,0)] p-[24px] backdrop-blur-[38.85px] max-lg:w-full max-lg:h-auto"
          data-node-id="4253:19708"
          data-name="Commitment"
        >
          <p
            className="w-full font-sans text-[22px] font-semibold leading-[30px] text-white"
            data-node-id="4253:19709"
          >
            Our vision
          </p>
          <p
            className="w-full font-sans text-[16px] font-normal leading-[26px] text-[#ccc]"
            data-node-id="4253:19710"
          >
            Make electric the everyday choice. A future where more drivers can
            switch to electric without changing how they work.
          </p>
        </div>

        {/* Card 3: Our promise */}
        <div
          className="flex h-full flex-[1_0_0] flex-col items-start gap-[24px] overflow-clip rounded-[12px] bg-gradient-to-b from-[rgba(0,0,0,0.42)] to-[rgba(0,0,0,0)] p-[24px] backdrop-blur-[38.85px] max-lg:w-full max-lg:h-auto"
          data-node-id="4253:19712"
          data-name="Commitment"
        >
          <p
            className="w-full font-sans text-[22px] font-semibold leading-[30px] text-white"
            data-node-id="4253:19713"
          >
            Our promise
          </p>
          <p
            className="w-full font-sans text-[16px] font-normal leading-[26px] text-[#ccc]"
            data-node-id="4253:19714"
          >
            Build for real life. Better vehicles, useful technology and
            support that stays with you.
          </p>
        </div>
      </div>

      {/* Bottom Blur Transition */}
      <div
        className="pointer-events-none absolute bottom-[-369.33px] left-[-129.66px] h-[479.558px] w-[1699.403px] blur-[66.2px] max-lg:hidden"
        data-node-id="4259:9513"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[rgba(18,18,18,0.5)] backdrop-blur-[21.65px]"
        />
      </div>
    </section>
  );
}
