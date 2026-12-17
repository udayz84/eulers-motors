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
          src="/assets/neo/technology/inside-neo/mob.png"
          alt=""
          className="h-full w-full select-none object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0, 0, 0, 0.56) 20.43%, rgba(0, 0, 0, 0.14) 32.11%, rgba(0, 0, 0, 0.14) 63.95%, rgba(0, 0, 0, 0.72) 78%)",
          }}
        />
      </div>

      {/* Desktop background stage (Figma 4257:12177) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="relative mx-auto h-full w-full max-w-[1440px]">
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
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[100px] bg-gradient-to-r from-[#08111c] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[100px] bg-gradient-to-l from-[#08111c] to-transparent" />
        </div>
      </div>

      {/* Desktop + Mobile Content Wrapper */}
      <div className="relative z-10 mx-auto flex min-h-[780px] w-full max-w-[1440px] flex-col items-center justify-between px-5 pb-[26px] pt-[34px] sm:px-8 lg:block lg:h-full lg:min-h-0 lg:p-0">
        {/* Top block on mobile (Header + Tabs) */}
        <div className="flex w-full flex-col items-center gap-4 lg:contents">
          {/* Header */}
          <div
            className="flex max-w-[300px] flex-col items-center gap-[14px] text-center sm:max-w-[440px] lg:absolute lg:left-10 lg:top-[72px] lg:max-w-[340px] lg:items-start lg:text-left min-[1440px]:left-[80px] min-[1440px]:top-[80px] min-[1440px]:max-w-[456px]"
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
              className="max-w-[376px] font-sans text-[12px] font-normal leading-[1.4] text-white/95 sm:text-[14px] lg:max-w-[305px] lg:text-[15px] lg:leading-normal min-[1440px]:max-w-[376px] min-[1440px]:text-[16px]"
              data-node-id="4372:9451"
            >
              Explore the technology that helps Neo handle the road and the working day.
            </p>
          </div>

          {/* Tab selector bar */}
          <div
            role="tablist"
            aria-label="Neo subsystems"
            className="no-scrollbar flex h-[42px] max-w-full items-center gap-1.5 overflow-x-auto rounded-[12px] border border-white/15 bg-black/35 px-1.5 py-[5px] backdrop-blur-[15px] lg:absolute lg:right-10 lg:top-[76px] lg:h-auto lg:gap-0 lg:overflow-visible lg:border-0 lg:bg-black/40 lg:py-[6px] min-[1440px]:right-[80px] min-[1440px]:top-[124px]"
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
                  className={`flex h-[32px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap px-[14px] font-sans text-[12px] font-semibold leading-none text-white transition-all lg:h-[38px] lg:px-3 lg:text-[14px] min-[1440px]:h-[42px] min-[1440px]:px-4 min-[1440px]:text-[16px] ${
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
        <div className="h-[310px] sm:h-[340px] lg:hidden" aria-hidden />

        {/* Bottom block on mobile (Info card + Progress pill) */}
        <div className="flex w-full flex-col items-center gap-[18px] lg:contents">
          {/* Active subsystem glass info card */}
          <div
            className="flex w-full max-w-[353px] flex-col items-start gap-[8px] rounded-[8px] border border-white/15 bg-black/35 p-[14px] text-left backdrop-blur-[24px] sm:max-w-[440px] lg:absolute lg:right-10 lg:top-[calc(50%+40px)] lg:w-[276px] lg:max-w-none lg:-translate-y-1/2 lg:items-end lg:gap-[12px] lg:bg-black/25 lg:p-4 lg:text-right min-[1440px]:right-[80px] min-[1440px]:w-[332px]"
            data-node-id="4372:9427"
          >
            <p className="font-sans text-[12px] font-extrabold uppercase leading-[1.15] tracking-[1.2px] text-white/80 lg:text-[16px] lg:tracking-[1.6px]">
              {active.eyebrow}
            </p>

            <h3 className="font-display text-[24px] font-semibold leading-[1.15] tracking-[-0.48px] text-white">
              <span className="block">{active.titleLine1}</span>
              <span className="block">{active.titleLine2}</span>
            </h3>

            <p className="font-sans text-[12px] font-normal leading-normal text-white/75 lg:w-full lg:text-[14px] lg:text-white/95 min-[1440px]:w-[300px] min-[1440px]:text-[16px]">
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
