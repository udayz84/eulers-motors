"use client";

import { useState } from "react";

type Subsystem = {
  id: string;
  label: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  statValue: string;
  statLabel: string;
};

const SUBSYSTEMS: Subsystem[] = [
  {
    id: "battery",
    label: "Battery",
    eyebrow: "Battery",
    titleLine1: "Power built for",
    titleLine2: "long shifts.",
    description:
      "High-density, weather-sealed battery pack engineered for reliable daily range and fast turnaround.",
    statValue: "IP67",
    statLabel: "water & dust protection",
  },
  {
    id: "cooling",
    label: "Cooling",
    eyebrow: "Cooling",
    titleLine1: "Built to stay cool",
    titleLine2: "in peak heat.",
    description:
      "ArcReactor™ active thermal management keeps the battery and motor performing consistently under heavy load.",
    statValue: "ArcReactor™",
    statLabel: "thermal management",
  },
  {
    id: "drivetrain",
    label: "Drivetrain",
    eyebrow: "Drivetrain",
    titleLine1: "Power when the road",
    titleLine2: "needs it.",
    description:
      "High-torque drive technology helps with traffic, slopes and everyday routes.",
    statValue: "Eco / Thunder",
    statLabel: "two drive modes",
  },
  {
    id: "digital-cluster",
    label: "Digital cluster",
    eyebrow: "Digital cluster",
    titleLine1: "Clarity at",
    titleLine2: "every glance.",
    description:
      "Bright, easy-to-read digital display showing range, speed, drive mode and real-time vehicle alerts.",
    statValue: "Real-time",
    statLabel: "trip & range telemetry",
  },
];

export default function NeoTechInsideNeo() {
  const [activeIndex, setActiveIndex] = useState(2); // Default: Drivetrain
  const active = SUBSYSTEMS[activeIndex] ?? SUBSYSTEMS[0];

  const prev = () => setActiveIndex((i) => (i - 1 + SUBSYSTEMS.length) % SUBSYSTEMS.length);
  const next = () => setActiveIndex((i) => (i + 1) % SUBSYSTEMS.length);

  const progressRatio = activeIndex / Math.max(SUBSYSTEMS.length - 1, 1);

  return (
    <section
      aria-label="Inside Neo"
      className="relative min-h-[780px] w-full overflow-hidden bg-[#08111c] text-white lg:h-[800px] lg:min-h-0"
      data-node-id="4257:12177"
    >
      {/* Mobile background stage (Figma 4889:14612) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 lg:hidden">
        <img
          src="/assets/neo/technology/inside-neo/mobile-bg-1.png"
          alt=""
          className="h-full w-full select-none object-cover object-bottom"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0, 0, 0, 0.56) 20.43%, rgba(0, 0, 0, 0.14) 32.11%, rgba(0, 0, 0, 0.14) 63.95%, rgba(0, 0, 0, 0.7) 75.13%)",
          }}
        />
        <img
          src="/assets/neo/technology/inside-neo/mobile-bg-2.png"
          alt=""
          className="absolute left-1/2 top-[calc(50%-20.5px)] h-[709px] w-[349px] max-w-none -translate-x-1/2 -translate-y-1/2 select-none object-contain object-bottom"
        />
      </div>

      {/* Desktop background stage (Figma 4257:12177) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <img
          src="/assets/neo/technology/inside-neo/bg-1.png"
          alt=""
          className="h-full w-full select-none object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/20" />
        <img
          src="/assets/neo/technology/inside-neo/bg-2.png"
          alt=""
          className="absolute inset-0 h-full w-full select-none object-cover object-center"
        />
      </div>

      {/* Desktop + Mobile Content Wrapper */}
      <div className="relative z-10 mx-auto flex min-h-[780px] w-full max-w-[1440px] flex-col items-center justify-between px-5 pb-[26px] pt-[34px] sm:px-8 lg:block lg:h-full lg:min-h-0 lg:p-0">
        {/* Top block on mobile (Header + Tabs) */}
        <div className="flex w-full flex-col items-center gap-4 lg:contents">
          {/* Header */}
          <div
            className="flex max-w-[300px] flex-col items-center gap-[14px] text-center sm:max-w-[440px] lg:absolute lg:left-[80px] lg:top-[80px] lg:max-w-[456px] lg:items-start lg:text-left"
            data-node-id="4257:12179"
          >
            <div className="flex items-center gap-[6px] lg:gap-[12px]" data-node-id="4257:12180">
              <img
                src="/assets/neo/technology/logo.svg"
                alt=""
                width={14}
                height={14}
                className="size-[14px] shrink-0"
              />
              <p
                className="font-sans text-[12px] font-normal uppercase leading-normal text-white lg:text-[16px]"
                data-node-id="4257:12183"
              >
                Inside Neo
              </p>
            </div>

            <h2
              className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-white sm:text-[36px] lg:text-[42px] lg:tracking-[-0.84px]"
              data-node-id="4257:12184"
            >
              Every part has a job.
            </h2>

            <p
              className="max-w-[376px] font-sans text-[12px] font-normal leading-[1.4] text-white/95 sm:text-[14px] lg:text-[16px] lg:leading-normal"
              data-node-id="4372:9451"
            >
              Explore the technology that helps Neo handle the road and the working day.
            </p>
          </div>

          {/* Tab selector bar */}
          <div
            role="tablist"
            aria-label="Neo subsystems"
            className="no-scrollbar flex h-[42px] max-w-full items-center gap-1.5 overflow-x-auto rounded-[12px] bg-black/40 px-1.5 py-[5px] backdrop-blur-[15px] lg:absolute lg:right-[80px] lg:top-[124px] lg:h-auto lg:gap-0 lg:overflow-visible lg:py-[6px]"
            data-node-id="4372:9435"
          >
            {SUBSYSTEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex h-[32px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap px-[14px] font-sans text-[12px] font-semibold leading-none text-white transition-all lg:h-[42px] lg:px-4 lg:text-[16px] ${
                    isActive
                      ? "rounded-[10px]"
                      : "rounded-[24px] opacity-85 hover:opacity-100 lg:rounded-[500px]"
                  }`}
                  style={
                    isActive
                      ? {
                          backgroundImage:
                            "linear-gradient(100.53deg, rgb(0, 255, 135) -28.56%, rgb(29, 111, 255) 124.97%)",
                        }
                      : undefined
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile spacer for central vehicle visual */}
        <div className="h-[290px] sm:h-[320px] lg:hidden" aria-hidden />

        {/* Bottom block on mobile (Info card + Progress pill) */}
        <div className="flex w-full flex-col items-center gap-[18px] lg:contents">
          {/* Active subsystem glass info card */}
          <div
            className="flex w-full max-w-[353px] flex-col items-start gap-[8px] rounded-[8px] border border-white/15 bg-white/15 p-[12px] text-left backdrop-blur-[24px] sm:max-w-[440px] lg:absolute lg:right-[80px] lg:top-[calc(50%+40px)] lg:w-[332px] lg:max-w-none lg:-translate-y-1/2 lg:items-end lg:gap-[12px] lg:bg-black/25 lg:p-4 lg:text-right"
            data-node-id="4372:9427"
          >
            <p className="font-sans text-[12px] font-extrabold uppercase leading-[1.15] tracking-[1.2px] text-white/80 lg:text-[16px] lg:tracking-[1.6px]">
              {active.eyebrow}
            </p>

            <h3 className="font-display text-[24px] font-semibold leading-[1.15] tracking-[-0.48px] text-white">
              <span className="block">{active.titleLine1}</span>
              <span className="block">{active.titleLine2}</span>
            </h3>

            <p className="font-sans text-[12px] font-normal leading-normal text-white/75 lg:w-[300px] lg:text-[16px] lg:text-white/95">
              {active.description}
            </p>

            <img
              src="/assets/neo/technology/inside-neo/divider.svg"
              alt=""
              className="h-px w-full object-cover opacity-60"
            />

            <div className="flex w-full items-end gap-[6px] whitespace-nowrap text-white lg:justify-end lg:gap-[10px]">
              <span className="font-sans text-[20px] font-extrabold leading-[18px] lg:text-[16px] lg:leading-[20px]">
                {active.statValue}
              </span>
              <span className="truncate font-sans text-[12px] font-normal leading-[1.5] text-white/85">
                {active.statLabel}
              </span>
            </div>
          </div>

          {/* Progress pill */}
          <div
            role="progressbar"
            aria-label="Inside Neo subsystem progress"
            aria-valuenow={Math.round(progressRatio * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            className="flex h-[20px] w-[116.2px] items-center rounded-[14.4px] bg-white p-[4px] lg:absolute lg:bottom-[80px] lg:left-1/2 lg:-translate-x-1/2"
            data-node-id="4341:9495"
          >
            <div
              className="h-full w-[29.891px] rounded-[23.04px] transition-transform duration-200 ease-out"
              style={{
                transform: `translateX(${progressRatio * (116.199 - 8 - 29.891)}px)`,
                backgroundImage:
                  "linear-gradient(100.21deg, rgb(0, 255, 135) -28.56%, rgb(29, 111, 255) 124.97%)",
              }}
            />
          </div>
        </div>

        {/* Desktop-only Prev / Next arrows */}
        <div
          className="hidden items-center gap-[20px] lg:absolute lg:bottom-[80px] lg:right-[80px] lg:flex"
          data-node-id="4372:9453"
        >
          <button
            type="button"
            onClick={prev}
            aria-label="Previous subsystem"
            className="size-[55px] cursor-pointer transition-transform hover:scale-105 active:scale-95"
          >
            <span className="-scale-y-100 rotate-180 block size-full">
              <img
                src="/assets/neo/technology/inside-neo/arrow-left.svg"
                alt=""
                width={55}
                height={55}
                className="block size-full"
              />
            </span>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next subsystem"
            className="size-[55px] cursor-pointer transition-transform hover:scale-105 active:scale-95"
          >
            <img
              src="/assets/neo/technology/inside-neo/arrow-right.svg"
              alt=""
              width={55}
              height={55}
              className="block size-full"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
