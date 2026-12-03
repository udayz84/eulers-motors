"use client";

import Link from "next/link";
import { Fragment } from "react";

const STATS = [
  { label: "on one charge", value: "200", unit: "km", spaceBeforeUnit: true },
  { label: "Load capacity", value: "1,200", unit: "kg", spaceBeforeUnit: true },
  { label: "Running cost", value: "₹1.05", unit: "/km", spaceBeforeUnit: false },
  { label: "Charging Time", value: "90", unit: "min", spaceBeforeUnit: true },
];

/**
 * NEO Product Other Vehicles ("Other vehicles — Also worth a look.")
 * Figma node 4168:9226 (1440×600 desktop + responsive mobile).
 */
export default function NeoProductOtherVehicles() {
  return (
    <section
      aria-label="Other NEO Vehicles"
      data-node-id="4168:9226"
      data-name="Background Image"
      className="relative w-full overflow-hidden bg-[#060b11] lg:h-[600px] lg:bg-black"
    >
      {/* Mobile Layout (Figma 4736:15486) */}
      <div
        data-node-id="4736:15486"
        className="relative h-[580px] w-full overflow-hidden bg-[#060b11] lg:hidden"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[#060b11]" />
          <img
            alt="Neo HiCITY electric three-wheeler"
            src="/assets/neo/product/other-vehicles-hicity-mobile.png"
            className="absolute inset-0 size-full max-w-none object-bottom"
          />
        </div>

        <div
          data-node-id="4736:15487"
          className="relative z-10 flex w-full flex-col items-start justify-center gap-[14px] px-[20px] pt-[36.33px]"
        >
          <div className="flex items-center gap-[6px]">
            <div className="relative size-[14px] shrink-0">
              <img
                alt=""
                aria-hidden
                src="/assets/neo/product/neo-logo-icon.svg"
                className="block size-full max-w-none"
              />
            </div>
            <p className="font-sans text-[12px] font-normal uppercase leading-normal text-white whitespace-nowrap">
              Other vehicles
            </p>
          </div>

          <h2 className="font-display text-[28px] font-semibold leading-normal tracking-[-0.56px] text-white">
            Also worth a look.
          </h2>

          <p className="font-sans text-[12px] font-normal leading-normal text-white">
            Looking for something different? Explore another Neo.
          </p>

          <p className="font-display text-[20px] font-bold leading-[1.15] tracking-[-0.4px] text-white whitespace-nowrap">
            Neo HiCITY
          </p>

          {/* Teal Features Panel (4736:15496) */}
          <div
            data-node-id="4736:15496"
            className="w-full rounded-[5.507px] p-[10px]"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(19, 157, 216, 0.5) 0%, rgba(19, 157, 216, 0.5) 100%), linear-gradient(90deg, rgba(14, 47, 109, 0.35) 0%, rgba(14, 47, 109, 0.35) 100%)",
            }}
          >
            <div className="flex w-full items-center justify-between gap-[8px]">
              <div className="flex flex-col items-start gap-[11px]">
                <div className="flex items-center gap-[5.507px] whitespace-nowrap">
                  <span className="font-display text-[14px] font-bold leading-[1.15] tracking-[-0.28px] text-[#f3f4f5]">
                    200 km
                  </span>
                  <span className="h-[4.406px] w-[4.956px] rounded-full bg-white/50" />
                  <span className="font-sans text-[12px] font-normal leading-normal text-[#ccc]">
                    on one charge
                  </span>
                </div>
                <div className="flex items-center gap-[5.507px] whitespace-nowrap">
                  <span className="font-display text-[14px] font-bold leading-[1.15] tracking-[-0.28px] text-[#f3f4f5]">
                    1,200 kg
                  </span>
                  <span className="h-[4.406px] w-[4.956px] rounded-full bg-white/50" />
                  <span className="font-sans text-[12px] font-normal leading-normal text-[#ccc]">
                    Load capacity
                  </span>
                </div>
              </div>

              <div className="h-[42px] w-px shrink-0 bg-white/25" />

              <div className="flex flex-col items-start gap-[11px]">
                <div className="flex items-center gap-[5.507px] whitespace-nowrap">
                  <span className="font-display text-[14px] font-bold leading-[1.15] tracking-[-0.28px] text-[#f3f4f5]">
                    ₹1.05/km
                  </span>
                  <span className="h-[4.406px] w-[4.956px] rounded-full bg-white/50" />
                  <span className="font-sans text-[12px] font-normal leading-normal text-[#ccc]">
                    Running cost
                  </span>
                </div>
                <div className="flex items-center gap-[5.507px] whitespace-nowrap">
                  <span className="font-display text-[14px] font-bold leading-[1.15] tracking-[-0.28px] text-[#f3f4f5]">
                    90 min
                  </span>
                  <span className="h-[4.406px] w-[4.956px] rounded-full bg-white/50" />
                  <span className="font-sans text-[12px] font-normal leading-normal text-[#ccc]">
                    Charging Time
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button (4736:15517) */}
          <Link
            href="/neo"
            className="inline-flex items-center justify-center gap-[8px] rounded-[4px] py-[2px] pl-[12px] pr-[2px] transition-opacity hover:opacity-95"
            style={{
              backgroundImage:
                "linear-gradient(106.7658998937599deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)",
            }}
          >
            <span className="font-display text-[12px] font-semibold leading-none text-white whitespace-nowrap">
              See all vehicles
            </span>
            <span className="flex size-[32px] shrink-0 items-center justify-center rounded-[1.684px] bg-[#121212]">
              <img
                alt=""
                aria-hidden
                src="/assets/neo/product/arrow-white.svg"
                className="h-[11.789px] w-[18.526px]"
              />
            </span>
          </Link>
        </div>
      </div>

      {/* Desktop Layout (Figma 4168:9226) */}
      <div className="hidden h-full w-full lg:block">
      {/* Full-bleed dark studio backdrop (4168:9226) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgb(0, 0, 0) 0%, rgb(0, 0, 0) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.2) 24.792%, rgba(0, 0, 0, 0) 54.063%)",
          }}
        />
        <img
          alt=""
          src="/assets/neo/product/other-vehicles-hicity.png"
          className="hidden lg:block absolute inset-0 size-full max-w-none object-cover object-bottom"
        />
      </div>

      {/* Left Blur Overlay (4168:9227) */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[-205px] top-[-74.64px] hidden h-[817px] w-[687px] blur-[102.15px] lg:block"
        data-node-id="4168:9227"
      >
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.2)] backdrop-blur-[16px]" />
      </div>

      {/* Content Frame */}
      <div className="relative mx-auto flex h-full w-full max-w-[1440px] flex-col justify-center gap-6 px-5 py-10 sm:px-8 sm:py-12 lg:block lg:p-0">
        {/* Left Content Container (4168:9228) */}
        <div
          className="relative z-10 flex w-full flex-col items-start gap-[20px] lg:absolute lg:left-[80px] lg:top-[calc(50%+0.5px)] lg:w-[636px] lg:-translate-y-1/2 lg:gap-[25px]"
          data-node-id="4168:9228"
        >
          <div className="flex flex-col items-start gap-[12px] lg:gap-[14px]" data-node-id="4168:9229">
            <div className="flex items-center gap-[12px]" data-node-id="4168:9230">
              <div className="relative size-[14px] shrink-0" data-node-id="4304:8824">
                <img
                  alt=""
                  aria-hidden
                  src="/assets/neo/product/neo-logo-icon.svg"
                  className="block size-full max-w-none"
                />
              </div>
              <p
                className="font-sans text-[14px] font-normal uppercase leading-normal text-white whitespace-nowrap lg:text-[16px]"
                data-node-id="4168:9233"
              >
                Other vehicles
              </p>
            </div>
            <h2
              className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-white sm:text-[36px] lg:w-[552.26px] lg:text-[42px] lg:tracking-[-0.84px]"
              data-node-id="4168:9234"
            >
              Also worth a look.
            </h2>
          </div>

          <p
            className="font-sans text-[14px] font-normal leading-normal text-white lg:w-[413px] lg:text-[16px]"
            data-node-id="4168:9235"
          >
            Looking for something different? Explore another Neo.
          </p>

          <p
            className="font-display text-[24px] font-bold leading-[1.15] tracking-[-0.48px] text-white whitespace-nowrap lg:text-[28px] lg:tracking-[-0.56px]"
            data-node-id="4744:18044"
          >
            Neo HiCITY
          </p>

          {/* Teal Stats Bar (4168:9241) */}
          <div
            className="grid w-full grid-cols-2 gap-4 rounded-[10px] bg-[rgba(19,157,216,0.5)] p-4 sm:flex sm:items-center sm:justify-between lg:p-[20px]"
            data-node-id="4168:9241"
          >
            {STATS.map((stat, idx) => (
              <Fragment key={stat.label}>
                {idx > 0 && (
                  <div className="hidden size-[8px] shrink-0 rounded-full bg-[rgba(255,255,255,0.5)] sm:block" />
                )}
                <div className="flex flex-col items-start justify-center gap-[8px] whitespace-nowrap lg:gap-[10px]">
                  <p className="font-sans text-[13px] font-medium leading-[1.15] tracking-[-0.26px] text-[#ccc] lg:text-[14px] lg:tracking-[-0.28px]">
                    {stat.label}
                  </p>
                  <p className="font-display font-bold leading-[1.15] tracking-[-0.54px] text-white">
                    <span className="text-[22px] lg:text-[27px]">
                      {stat.value}
                      {stat.spaceBeforeUnit ? " " : ""}
                    </span>
                    <span className="font-medium text-[15px] tracking-[-0.36px] lg:text-[18px]">
                      {stat.unit}
                    </span>
                  </p>
                </div>
              </Fragment>
            ))}
          </div>

          {/* CTA Button (4168:9257) */}
          <Link
            href="/neo"
            className="flex h-[42px] items-center justify-center gap-[20px] rounded-[4px] pl-[24px] pr-[2px] transition-opacity hover:opacity-95"
            data-node-id="4168:9257"
            style={{
              backgroundImage:
                "linear-gradient(110.05032650498339deg, rgb(0, 255, 135) 28.559%, rgb(29, 111, 255) 124.97%)",
            }}
          >
            <span
              className="font-display text-[16px] font-semibold leading-none text-white whitespace-nowrap"
              data-node-id="4168:9258"
            >
              See all vehicles
            </span>
            <span
              className="flex size-[38px] shrink-0 items-center justify-center rounded-[2px] bg-[#121212]"
              data-node-id="4168:9259"
            >
              <img
                alt=""
                aria-hidden
                src="/assets/neo/product/arrow-white.svg"
                className="h-[14px] w-[22px]"
              />
            </span>
          </Link>
        </div>

        {/* Mobile Vehicle Image */}
        <div className="relative h-[240px] w-full overflow-hidden rounded-[12px] lg:hidden">
          <img
            alt="Neo HiCITY electric three-wheeler"
            src="/assets/neo/product/other-vehicles-hicity.png"
            className="size-full object-cover object-right-bottom"
          />
        </div>

        {/* Bottom-Right Carousel Dots (4168:9267) */}
        <div
          className="hidden lg:flex absolute bottom-[36px] right-[80px] z-10 items-center justify-center gap-[12px] rounded-[24px] bg-[rgba(255,255,255,0.12)] p-[12px]"
          data-node-id="4168:9267"
        >
          <span className="h-[8px] w-[20px] rounded-[500px] bg-white" />
          <span className="size-[8px] rounded-[500px] bg-[rgba(255,255,255,0.5)]" />
          <span className="size-[8px] rounded-[500px] bg-[rgba(255,255,255,0.5)]" />
        </div>
      </div>
      </div>
    </section>
  );
}
