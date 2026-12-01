"use client";

import { useState, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Arrow from "../ui/Arrow";
import Eyebrow from "../ui/Eyebrow";
import VehicleGroundShadow from "../ui/VehicleGroundShadow";
import VehicleCompareModal from "./VehicleCompareModal";

export type VehicleData = {
  id: string;
  tabLabel: string;
  title: string;
  /** Truck cutout swapped into the scene's truck region (desktop carousel) */
  image: string;
  mobileImage?: string;
  crop: [number, number, number, number];
  specs: {
    range: string;
    capacity: string;
    chargeTime?: string;
    runningCost?: string;
  };
};

const VEHICLES: VehicleData[] = [
  {
    id: "storm-ev-t1500",
    tabLabel: "Storm EV T1500",
    title: "Storm EV T1500",
    image: "/assets/products/vehicle-storm-t1500-clean.webp",
    crop: [-228.13, -145.73, 335.27, 237.35],
    specs: {
      range: "140+ km",
      capacity: "1,500 kg",
      chargeTime: "15 min fast charge",
      runningCost: "₹1.15/km",
    },
  },
  {
    id: "storm-ev-lr-200",
    tabLabel: "Storm EV LR 200",
    title: "Storm EV LongRange 200",
    image: "/assets/products/vehicle-storm-lr200-clean.webp",
    crop: [-4.46, -140.4, 325.69, 230.57],
    specs: {
      range: "200+ km",
      capacity: "1,500 kg",
      chargeTime: "15 min fast charge",
      runningCost: "₹1.05/km",
    },
  },
  {
    id: "turbo-ev-1000",
    tabLabel: "Turbo EV 1000",
    title: "Turbo EV 1000",
    image: "/assets/products/vehicle-turbo-1000-clean.webp",
    crop: [-2.9, -6.56, 322.07, 228],
    specs: {
      range: "180+ km",
      capacity: "1,000 kg",
      chargeTime: "15 min fast charge",
      runningCost: "₹0.98/km",
    },
  },
  {
    id: "hiload-ev",
    tabLabel: "HiLoad EV",
    title: "HiLoad EV",
    image: "/assets/products/vehicle-hiload-ev-clean.webp",
    crop: [-295.3, -19.56, 415.35, 294.03],
    specs: {
      range: "170+ km",
      capacity: "688 kg",
      chargeTime: "15 min fast charge",
      runningCost: "₹0.85/km",
    },
  },
];

const VEHICLE_SCENE_STYLES: Record<string, string> = {
  "hiload-ev": "w-[62%] h-[57.5%] top-[21%]",
  "storm-ev-t1500": "w-[56%] h-[52%] top-[25.5%]",
  "storm-ev-lr-200": "w-[56%] h-[52%] top-[25.5%]",
  "turbo-ev-1000": "w-[56%] h-[52%] top-[25.5%]",
};

export interface ProductShowcaseProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  vehicles?: VehicleData[];
}

/**
 * Desktop renders the Figma scene (1:1319) with the truck swapping per
 * vehicle — the default (LR 200) IS the scene image, the others swap cutouts
 * into the same region. Arrows and tabs cycle the selection (specs + imagery).
 * Mobile (1:4605) is the static Figma scene; tabs cycle specs only.
 */
export default function ProductShowcase({
  eyebrow,
  title,
  subtitle,
  vehicles,
}: ProductShowcaseProps = {}) {
  const currentVehicles = vehicles && vehicles.length > 0 ? vehicles : VEHICLES;
  const [active, setActive] = useState(1); // Default to "Storm EV LR 200"
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const scrollAccumulator = useRef(0);

  const safeActive = Math.min(Math.max(0, active), currentVehicles.length - 1);

  const handlePrev = useCallback(() => {
    setActive((prev) => (prev === 0 ? currentVehicles.length - 1 : prev - 1));
  }, [currentVehicles.length]);

  const handleNext = useCallback(() => {
    setActive((prev) => (prev === currentVehicles.length - 1 ? 0 : prev + 1));
  }, [currentVehicles.length]);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      scrollAccumulator.current += e.deltaX;
      if (scrollAccumulator.current > 200) {
        handleNext();
        scrollAccumulator.current = 0;
      } else if (scrollAccumulator.current < -200) {
        handlePrev();
        scrollAccumulator.current = 0;
      }
    }
  }, [handleNext, handlePrev]);

  const current = currentVehicles[safeActive];

  return (
    <section
      id="product-showcase"
      className="relative overflow-hidden bg-white pb-8 pt-8 sm:pb-10 sm:pt-10 lg:pb-9 lg:pt-[66px]"
      aria-label="Choose your truck"
      onWheel={handleWheel}
    >
      {/* Clean showroom background (2880×1600 environment) covering full section height */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/vehicel images.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom"
          quality={100}
        />
      </div>
      {/* Scene box (1:1319, Figma 1440×874, bottom-anchored): all vehicles
          share normalized 1672×941 canvas dimensions with unified ground
          contact and horizontal centering for consistent layout transitions */}
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 hidden aspect-[1440/874] w-full max-w-[1440px] -translate-x-1/2 pointer-events-none lg:block"
      >
        <div
          key={current.id}
          className={`animate-fadeIn absolute left-1/2 -translate-x-1/2 ${
            VEHICLE_SCENE_STYLES[current.id] || "w-[56%] h-[52%] top-[25.5%]"
          }`}
        >
          <VehicleGroundShadow
            vehicleId={current.id}
            className="top-[93%] w-[84%] h-[68px] xl:h-[78px]"
          />
          <Image
            src={current.image}
            alt={current.title}
            fill
            sizes="(min-width: 1440px) 900px, 65vw"
            className="relative z-10 object-contain"
            quality={100}
            priority
          />
        </div>
      </div>
      <div
        aria-hidden
        className="absolute left-[calc(50%_-_25px)] top-[-170.73px] hidden h-[432px] w-[2160px] -translate-x-1/2 bg-surface blur-[173.2px] pointer-events-none lg:block"
      />


      {/* Figma 1:1321 header spans 77→1363 inside the 1440 frame — use the
          centered max-w-1440 frame with 80px gutters (like StatsBanner's 60px)
          so both sections track the same content box on wide viewports */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col px-5 sm:px-6 lg:px-[80px]">
        {/* Top Header Row: Eyebrow + Heading on Left, Vehicle Selector Tabs on Right */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Left: Eyebrow badge + Main heading */}
          {/* mobile (Figma 1:4608): gap 14 · title 28px/-0.56 wrapping at 322px */}
          <div className="flex flex-col gap-[14px] lg:max-w-[480px] lg:gap-3">
            <Eyebrow label={eyebrow || "Choose your truck"} />
            <h2 className="w-[322px] font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-ink sm:w-auto sm:text-[36px] lg:text-[42px] lg:leading-[1.15] lg:tracking-[-0.84px]">
              {title || (
                <>
                  Pick the vehicle
                  <br className="hidden lg:block" />{" "}
                  that fits your work.
                </>
              )}
            </h2>
            {subtitle && (
              <p className="font-sans text-[14px] leading-relaxed text-ink/75 sm:text-[15px] lg:text-[16px]">
                {subtitle}
              </p>
            )}
          </div>

          {/* Right: 4 vehicle cards — clickable, sync with the arrows.
              Desktop (Figma 1:1328): w 723, space-between (no gap), items-center */}
          <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:-mx-6 sm:px-6 lg:mx-0 lg:overflow-visible lg:px-0">
            <div
              className="flex min-w-full w-max items-center justify-between gap-3 sm:gap-4 lg:w-[723px] lg:gap-0"
              role="tablist"
              aria-label="Vehicle models"
            >
            {currentVehicles.map((vehicle, index) => {
              const isActive = index === safeActive;
              return (
                <button
                  key={vehicle.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(index)}
                  className={`group flex h-[73.215px] shrink-0 cursor-pointer flex-col items-center justify-between transition-all duration-200 lg:h-auto lg:w-[100.075px] lg:justify-start lg:gap-[10.868px] ${isActive ? "opacity-100" : "opacity-40 hover:opacity-85"
                    }`}
                >
                  <span className="relative flex h-[52px] w-[54.986px] items-center justify-center overflow-hidden rounded-[9.621px] bg-transparent transition-transform group-hover:scale-105 sm:h-[64px] sm:w-[72px] lg:h-[94.642px] lg:w-[100.075px] lg:rounded-[14.491px]">
                    {vehicle.crop ? (
                      <span
                        className="absolute"
                        style={{
                          left: `${vehicle.crop[0]}%`,
                          top: `${vehicle.crop[1]}%`,
                          width: `${vehicle.crop[2]}%`,
                          height: `${vehicle.crop[3]}%`,
                        }}
                      >
                        <Image
                          src="/assets/products/product.png"
                          alt=""
                          fill
                          /* crop windows are 322–416px wide inside the 100px
                             card (mobile 228 / sm 299) — sizes="120px" made the
                             optimizer serve a 119px sprite for ~4x upscale */
                          sizes="(min-width: 1024px) 420px, (min-width: 640px) 300px, 230px"
                          className={`object-cover ${isActive ? "drop-shadow-[0_5px_6px_rgba(14,47,109,0.35)]" : ""}`}
                          quality={100}
                        />
                      </span>
                    ) : (
                      <Image
                        src={vehicle.image}
                        alt={vehicle.tabLabel}
                        fill
                        className="object-contain"
                      />
                    )}
                  </span>
                  <span className="whitespace-nowrap text-center text-[12px] font-bold leading-[1.15] tracking-[-0.24px] text-ink lg:text-[16px] lg:tracking-[-0.32px]">
                    {vehicle.tabLabel}
                  </span>
                </button>
              );
            })}
            </div>
          </div>
        </div>

        {/* Stage — on mobile renders the active vehicle cutout with ground shadow
            in-flow between tabs and specs card so it never overlaps the tabs.
            Desktop maintains the bottom-anchored scene box with arrow controls. */}
        <div className="relative flex h-[210px] xs:h-[230px] sm:h-[260px] w-full items-center justify-center my-2 sm:my-3 lg:my-6 lg:h-auto lg:min-h-[420px]">
          {/* Mobile active vehicle display */}
          <div className="relative h-full w-full max-w-[340px] xs:max-w-[360px] sm:max-w-[420px] lg:hidden">
            <div
              key={current.id}
              className="animate-fadeIn relative flex h-full w-full items-center justify-center"
            >
              <VehicleGroundShadow
                vehicleId={current.id}
                className="top-[86%] w-[86%] h-[38px]"
              />
              <Image
                src={current.mobileImage || current.image}
                alt={current.title}
                fill
                sizes="(max-width: 640px) 360px, 420px"
                className="relative z-10 object-contain"
                quality={100}
                priority
              />
            </div>
          </div>

          {/* Left Arrow — desktop only */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous vehicle"
            className="absolute left-12 xl:left-24 top-1/2 -translate-y-1/2 z-20 hidden h-14 w-14 items-center justify-center rounded-2xl border border-gray-100/80 bg-white/70 shadow-[0_4px_20px_rgba(0,0,0,0.12)] backdrop-blur-md transition-all cursor-pointer hover:scale-105 hover:shadow-[0_6px_24px_rgba(0,0,0,0.12)] active:scale-95 lg:flex"
          >
            <svg
              className="h-5 w-5 text-[#1D6FFF]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Right Arrow — desktop only */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next vehicle"
            className="absolute right-12 xl:right-24 top-1/2 -translate-y-1/2 z-20 hidden h-14 w-14 items-center justify-center rounded-2xl border border-gray-100/80 bg-white/70 shadow-[0_4px_20px_rgba(0,0,0,0.12)] backdrop-blur-md transition-all cursor-pointer hover:scale-105 hover:shadow-[0_6px_24px_rgba(0,0,0,0.12)] active:scale-95 lg:flex"
          >
            <svg
              className="h-5 w-5 text-[#1D6FFF]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Bottom Bar: Specs Card + CTAs — mobile per Figma 1:4628–1:4663,
            desktop 1:1341–1:1377 */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          {/* Specs Card — desktop (1:1341): white/20 + GLASS r=100 (heavy
              background blur darkens/mutes what shows through), 757px, r18 ·
              mobile (1:4629): white/20 glass, r12, p16 — glass-rim-card is
              the sampled GLASS rim (bright hairline all round, TL brighter) */}
          <div className="glass-rim-card w-full rounded-[12px] bg-white/20 p-4 backdrop-blur-[100px] sm:p-5 lg:w-[757px] lg:rounded-[18px] lg:p-6">
            <h3 className="mb-6 font-display text-[24px] font-semibold leading-[1.15] tracking-[-0.48px] text-ink lg:mb-[27px] lg:text-[28px] lg:tracking-[-0.56px]">
              {current.title}
            </h3>

            {/* mobile: range + capacity split by a vertical hairline, charge
                time below (1:4634–1:4656) · desktop: 3 stats separated by
                flex-1 white/40 hairlines (line 84, 1:1342) — lg:contents
                dissolves the mobile row into the desktop flex row */}
            <div className="flex flex-col gap-5 lg:h-[58px] lg:flex-row lg:items-center lg:gap-[10px]">
              <div className="flex items-center gap-[17px] lg:contents">
                {/* Spec 1: Range per charge — icon 22 in a 38px white box
                    (mobile 1:4636) · 28 in a 52px box (desktop 1:1344) */}
                <div className="flex flex-1 items-center gap-2 lg:flex-none lg:gap-2.5">
                  <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[4px] bg-white lg:size-[52px] lg:rounded-[8px]">
                    <Image
                      src="/assets/products/icon-gauge.svg"
                      alt=""
                      width={28}
                      height={28}
                      aria-hidden
                      className="size-[22px] lg:size-7"
                    />
                  </span>
                  <span className="flex flex-col gap-[2px]">
                    <span className="text-[12px] font-normal leading-[normal] text-ink lg:text-[16px]">
                      Range per charge
                    </span>
                    <span className="font-display text-[16px] font-bold leading-[1.15] tracking-[-0.32px] text-ink lg:text-[28px] lg:tracking-[-0.56px]">
                      {current.specs.range}
                    </span>
                  </span>
                </div>

                {/* divider — line 84 hairline (white/40): mobile self-stretch
                    between range & capacity · desktop flex-1 centered (1:1342) */}
                <div aria-hidden className="flex self-stretch lg:h-full lg:flex-1 lg:items-center lg:justify-center">
                  <div className="h-full w-px bg-white/40" />
                </div>

                {/* Spec 2: Payload capacity — icon 20 (mobile 1:4645) · 24 (desktop 1:1354) */}
                <div className="flex flex-1 items-center gap-2 lg:flex-none lg:gap-2.5">
                  <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[4px] bg-white lg:size-[52px] lg:rounded-[8px]">
                    <Image
                      src="/assets/products/icon-package.svg"
                      alt=""
                      width={24}
                      height={24}
                      aria-hidden
                      className="size-[20px] lg:size-6"
                    />
                  </span>
                  <span className="flex flex-col gap-[2px]">
                    <span className="text-[12px] font-normal leading-[normal] text-ink lg:text-[16px]">
                      Payload capacity
                    </span>
                    <span className="font-display text-[16px] font-bold leading-[1.15] tracking-[-0.32px] text-ink lg:text-[28px] lg:tracking-[-0.56px]">
                      {current.specs.capacity}
                    </span>
                  </span>
                </div>
              </div>

              {/* desktop hairline between capacity and running cost (line 84) */}
              <div aria-hidden className="hidden lg:flex lg:h-full lg:flex-1 lg:items-center lg:justify-center">
                <div className="h-full w-px bg-white/40" />
              </div>

              {/* Spec 3: Running Cost — icon 20 (mobile 1:4652) · 24 (desktop 1:1361) */}
              <div className="flex flex-1 items-center gap-2 lg:flex-none lg:gap-2.5">
                <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[4px] bg-white lg:size-[52px] lg:rounded-[8px]">
                  <Image
                    src="/assets/products/icon-cost.svg"
                    alt=""
                    width={24}
                    height={24}
                    aria-hidden
                    className="size-[20px] lg:size-6"
                  />
                </span>
                <span className="flex flex-col gap-[2px]">
                  <span className="text-[12px] font-normal leading-[normal] text-ink lg:text-[16px]">
                    Running Cost
                  </span>
                  <span className="font-display text-[16px] font-bold leading-[1.15] tracking-[-0.32px] text-ink lg:text-[28px] lg:tracking-[-0.56px]">
                    {current.specs.runningCost ?? "₹1.05/km"}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex w-full items-center gap-2.5 sm:gap-3 self-stretch lg:w-auto lg:self-end">
            <button
              type="button"
              onClick={() => setIsCompareOpen(true)}
              className="inline-flex h-11 flex-1 sm:flex-none min-w-0 items-center justify-center gap-1.5 sm:gap-2 rounded-[4px] border border-ink/50 bg-[#F3F4F5] px-3 sm:px-6 font-display text-[14px] sm:text-[16px] font-semibold leading-none text-ink transition-all cursor-pointer hover:bg-white lg:h-[50px]"
            >
              <Image
                src="/assets/products/icon-compare.svg"
                alt=""
                width={14}
                height={14}
                aria-hidden
                className="h-[14px] w-[14px] shrink-0"
              />
              <span className="whitespace-nowrap font-display text-[14px] sm:text-[16px] font-semibold leading-none text-ink">
                <span className="hidden sm:inline">Compare vehicles</span>
                <span className="sm:hidden">Compare</span>
              </span>
            </button>
            <Link
              href={
                current.id === "storm-ev-lr-200"
                  ? "/products/lr200"
                  : current.id === "turbo-ev-1000"
                  ? "/products/turbo-ev-1000"
                  : current.id === "hiload-ev"
                  ? "/products/hiload-ev"
                  : "/products/storm-ev-t1500"
              }
              className="inline-flex h-11 flex-1 sm:flex-none min-w-0 items-center justify-center gap-1.5 sm:gap-2 rounded-[4px] bg-ink px-3 sm:px-6 font-display text-[14px] sm:text-[16px] font-semibold leading-none text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all cursor-pointer hover:bg-black lg:h-[50px]"
            >
              <span className="whitespace-nowrap font-display text-[14px] sm:text-[16px] font-semibold leading-none">View Variants</span>
              <Arrow color="white" />
            </Link>
          </div>
        </div>
      </div>

      {/* Compare Modal */}
      <VehicleCompareModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        initialVehicleIndex={active}
      />
    </section>
  );
}

