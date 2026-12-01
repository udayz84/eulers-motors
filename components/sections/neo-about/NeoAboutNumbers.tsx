"use client";

import React from "react";

const MOBILE_STAT_ROWS = [
  [
    { value: "6,200+", label: "Vehicles on the road" },
    { value: "11 Cr+", label: "Kilometres driven" },
  ],
  [
    { value: "1.5 Cr+", label: "Kg CO₂ saved" },
    { value: "31", label: "Touchpoints across India" },
  ],
] as const;

export default function NeoAboutNumbers() {
  return (
    <>
      <section
        className="relative hidden w-full flex-col items-center gap-[50px] overflow-x-clip bg-[#121212] px-[80px] py-[60px] text-white max-lg:px-6 max-lg:py-12 lg:flex"
        data-node-id="4618:15332"
        data-name="Neo in numbers"
      >
        {/* Header Container */}
        <div
          className="flex w-[1280px] max-w-full shrink-0 items-start justify-center"
          data-node-id="4618:15349"
        >
          <div
            className="flex max-w-full shrink-0 flex-col items-center gap-[14px] text-center"
            data-node-id="4621:16641"
          >
            {/* Eyebrow Tag: Logo + NEO IN NUMBERS */}
            <div
              className="flex items-center gap-[12px]"
              data-node-id="4618:15350"
            >
              <div className="relative size-[14px] shrink-0" data-node-id="4618:15351">
                <img
                  src="/assets/neo/about/logo.svg"
                  alt=""
                  className="block size-full"
                />
              </div>
              <p
                className="font-sans text-[16px] font-normal uppercase leading-[normal] text-white"
                data-node-id="4618:15354"
              >
                NEO IN NUMBERS
              </p>
            </div>

            {/* Heading */}
            <h2
              className="w-[402.737px] max-w-full font-display text-[42px] font-semibold leading-[1.15] tracking-[-0.84px] text-white max-sm:text-[32px]"
              data-node-id="4618:15355"
            >
              Already moving with India.
            </h2>

            {/* Subtitle */}
            <p
              className="font-sans text-[18px] font-normal leading-[normal] text-white max-sm:text-[15px]"
              data-node-id="4741:16726"
            >
              Thousands of journeys have already helped shape what we build next.
            </p>
          </div>
        </div>

        {/* Numbers Card with Glow Elements */}
        <div
          className="relative flex h-[121px] w-[1280px] max-w-full shrink-0 items-center justify-between overflow-clip rounded-[12px] bg-[rgba(0,0,0,0.42)] px-[40px] py-[20px] backdrop-blur-[38.85px] max-lg:h-auto max-lg:flex-wrap max-lg:gap-6 max-lg:p-6"
          data-node-id="4618:15333"
        >
          {/* Glow Ellipse Center */}
          <div
            className="pointer-events-none absolute left-[calc(50%-108.67px)] top-[-114.64px] flex h-[517.422px] w-[638.022px] -translate-x-1/2 items-center justify-center max-lg:hidden"
            data-node-id="4618:15358"
          >
            <div className="flex-none rotate-[-31.12deg]">
              <div className="relative h-[243.12px] w-[598.493px]">
                <div className="absolute inset-[-75.56%_-30.69%]">
                  <img
                    alt=""
                    className="block size-full max-w-none"
                    src="/assets/neo/about/numbers-ellipse-3430.svg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Glow Ellipse Left */}
          <div
            className="pointer-events-none absolute right-[1084.62px] top-[-189.54px] flex h-[566.454px] w-[737.948px] items-center justify-center max-lg:hidden"
            data-node-id="4618:15359"
          >
            <div className="-rotate-30 flex-none">
              <div className="relative h-[243.12px] w-[711.753px]">
                <div className="absolute inset-[-75.56%_-25.81%]">
                  <img
                    alt=""
                    className="block size-full max-w-none"
                    src="/assets/neo/about/numbers-ellipse-3435.svg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Glow Ellipse Right */}
          <div
            className="pointer-events-none absolute right-[23.62px] top-[-189.54px] flex h-[566.454px] w-[737.948px] items-center justify-center max-lg:hidden"
            data-node-id="4618:15360"
          >
            <div className="-rotate-30 flex-none">
              <div className="relative h-[243.12px] w-[711.753px]">
                <div className="absolute inset-[-75.56%_-25.81%]">
                  <img
                    alt=""
                    className="block size-full max-w-none"
                    src="/assets/neo/about/numbers-ellipse-3435.svg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Stat 1: 6,200+ Vehicles on the road */}
          <div
            className="relative z-10 flex shrink-0 items-center self-stretch"
            data-node-id="4618:15334"
          >
            <div className="flex h-full flex-col items-start justify-center gap-[8px] px-[2px]">
              <p
                className="font-display text-[44.167px] font-medium leading-[1.15] tracking-[-0.8833px] text-white max-sm:text-[34px]"
                data-node-id="4618:15335"
              >
                6,200+
              </p>
              <p
                className="font-sans text-[16px] font-medium leading-[normal] text-white/80"
                data-node-id="4618:15336"
              >
                Vehicles on the road
              </p>
            </div>
          </div>

          {/* Divider 1 */}
          <div
            className="relative z-10 flex h-[32px] w-0 shrink-0 items-center justify-center max-lg:hidden"
            data-node-id="4618:15337"
          >
            <div className="flex-none rotate-90">
              <div className="relative h-0 w-[32px]">
                <div className="absolute inset-[-1px_0_0_0]">
                  <img
                    alt=""
                    className="block size-full max-w-none"
                    src="/assets/neo/about/numbers-line-86.svg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Stat 2: 11 Cr+ Kilometres driven */}
          <div
            className="relative z-10 flex shrink-0 items-center self-stretch"
            data-node-id="4618:15338"
          >
            <div className="flex h-full flex-col items-start justify-center gap-[8px] px-[2px]">
              <p
                className="font-display text-[44.167px] font-medium leading-[1.15] tracking-[-0.8833px] text-white max-sm:text-[34px]"
                data-node-id="4618:15339"
              >
                11 Cr+
              </p>
              <p
                className="font-sans text-[16px] font-medium leading-[normal] text-white/80"
                data-node-id="4618:15340"
              >
                Kilometres driven
              </p>
            </div>
          </div>

          {/* Divider 2 */}
          <div
            className="relative z-10 flex h-[32px] w-0 shrink-0 items-center justify-center max-lg:hidden"
            data-node-id="4618:15341"
          >
            <div className="flex-none rotate-90">
              <div className="relative h-0 w-[32px]">
                <div className="absolute inset-[-1px_0_0_0]">
                  <img
                    alt=""
                    className="block size-full max-w-none"
                    src="/assets/neo/about/numbers-line-86.svg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Stat 3: 1.5 Cr+ Kg CO₂ saved */}
          <div
            className="relative z-10 flex shrink-0 items-center self-stretch"
            data-node-id="4618:15342"
          >
            <div className="flex h-full flex-col items-start justify-center gap-[8px] px-[2px]">
              <p
                className="font-display text-[44.167px] font-medium leading-[1.15] tracking-[-0.8833px] text-white max-sm:text-[34px]"
                data-node-id="4618:15343"
              >
                1.5 Cr+
              </p>
              <p
                className="font-sans text-[16px] font-medium leading-[normal] text-white/80"
                data-node-id="4618:15344"
              >
                Kg CO₂ saved
              </p>
            </div>
          </div>

          {/* Divider 3 */}
          <div
            className="relative z-10 flex h-[32px] w-0 shrink-0 items-center justify-center max-lg:hidden"
            data-node-id="4618:15345"
          >
            <div className="flex-none rotate-90">
              <div className="relative h-0 w-[32px]">
                <div className="absolute inset-[-1px_0_0_0]">
                  <img
                    alt=""
                    className="block size-full max-w-none"
                    src="/assets/neo/about/numbers-line-86.svg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Stat 4: 31 Touchpoints across India */}
          <div
            className="relative z-10 flex shrink-0 items-center self-stretch"
            data-node-id="4618:15346"
          >
            <div className="flex h-full flex-col items-start justify-center gap-[8px] px-[2px]">
              <p
                className="font-display text-[44.167px] font-medium leading-[1.15] tracking-[-0.8833px] text-white max-sm:text-[34px]"
                data-node-id="4618:15347"
              >
                31
              </p>
              <p
                className="font-sans text-[16px] font-medium leading-[normal] text-white/80"
                data-node-id="4618:15348"
              >
                Touchpoints across India
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Neo in Numbers Section (Figma 4738:16119) */}
      <section
        className="relative flex w-full flex-col items-center overflow-x-clip bg-[#121212] px-[20px] py-[40px] text-white min-[640px]:max-[1023px]:px-8 min-[640px]:max-[1023px]:py-12 lg:hidden"
        data-node-id="4738:16119"
        data-name="Neo in numbers"
      >
        <div className="mx-auto flex w-full max-w-[353px] flex-col items-start gap-[36px] min-[640px]:max-[1023px]:max-w-[760px]">
          <div className="flex w-full flex-col items-start gap-[14px]">
            <div className="flex items-center gap-[6px]">
              <img
                src="/assets/neo/about/logo.svg"
                alt=""
                className="h-[14px] w-[14px] shrink-0"
              />
              <span className="font-sans text-[12px] font-normal uppercase leading-[16px] text-white whitespace-nowrap">
                NEO IN NUMBERS
              </span>
            </div>
            <h2 className="font-display text-[28px] font-semibold leading-[32px] tracking-[-0.56px] text-white min-[640px]:max-[1023px]:text-[36px] min-[640px]:max-[1023px]:leading-[1.15]">
              Already moving with India.
            </h2>
            <p className="m-0 font-sans text-[12px] font-normal leading-[16px] text-white min-[640px]:max-[1023px]:text-[14px] min-[640px]:max-[1023px]:leading-[20px]">
              Thousands of journeys have already helped shape what we build next.
            </p>
          </div>

          <div className="relative flex w-full flex-col overflow-hidden rounded-[12px] bg-[rgba(0,0,0,0.42)] p-[20px] backdrop-blur-[38.85px]">
            {/* Glow Ellipses */}
            <div className="pointer-events-none absolute left-[-129.4px] top-[6.34px] h-[172px] w-[182px] select-none">
              <div className="absolute inset-[-82.75%_-78.17%]">
                <img
                  alt=""
                  className="block size-full max-w-none"
                  src="/assets/neo/about/partner-ellipse-left.svg"
                />
              </div>
            </div>
            <div className="pointer-events-none absolute right-[-119.6px] top-[6.34px] h-[172px] w-[182px] select-none">
              <div className="absolute inset-[-82.75%_-78.17%]">
                <img
                  alt=""
                  className="block size-full max-w-none"
                  src="/assets/neo/about/partner-ellipse-right.svg"
                />
              </div>
            </div>

            {MOBILE_STAT_ROWS.map((row, rowIdx) => (
              <div key={rowIdx} className="relative z-10 flex w-full flex-col">
                {rowIdx > 0 && (
                  <div
                    aria-hidden
                    className="my-[15.5px] h-px w-full bg-white/40"
                  />
                )}
                <div className="flex w-full items-center gap-[19.5px]">
                  {row.map((stat, colIdx) => (
                    <React.Fragment key={stat.label}>
                      {colIdx > 0 && (
                        <div aria-hidden className="h-[32px] w-px shrink-0 bg-white/40" />
                      )}
                      <div className="flex flex-1 min-w-0 flex-col items-start justify-center gap-[8px] px-[2px]">
                        <p className="font-display text-[28px] font-medium leading-[32px] tracking-[-0.56px] text-white">
                          {stat.value}
                        </p>
                        <p className="font-sans text-[12px] font-medium leading-[16px] text-white/80 whitespace-nowrap">
                          {stat.label}
                        </p>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
