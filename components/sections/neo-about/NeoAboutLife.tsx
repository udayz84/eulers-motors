import React from "react";
import Link from "next/link";

export default function NeoAboutLife() {
  return (
    <section className="bg-[#121212] w-full flex flex-col items-center">
      <div className="w-full max-w-[1440px] flex flex-col gap-[50px] items-center px-[80px] py-[60px]">
        {/* Header */}
        <div className="w-[1280px] h-[196px] flex items-end justify-between shrink-0">
          {/* Left Title & Description */}
          <div className="w-[454.458px] h-[196px] flex flex-col gap-[14px] items-start shrink-0">
            {/* Tag */}
            <div className="flex gap-[12px] items-center h-[22px] shrink-0">
              <div className="relative shrink-0 size-[14px]">
                <img
                  alt="Euler icon"
                  className="absolute block inset-0 size-full"
                  src="/assets/neo/about/life-logo.svg"
                />
              </div>
              <p className="font-sans font-normal text-[16px] text-white uppercase whitespace-nowrap leading-[22px]">
                Life at Neo
              </p>
            </div>

            {/* Heading */}
            <h2 className="font-display font-semibold text-[42px] text-white tracking-[-0.84px] leading-[48px] w-[454.458px] h-[96px]">
              Good work needs good people.
            </h2>

            {/* Description */}
            <p className="font-sans font-normal text-[18px] text-white leading-[25px] w-[371.324px] h-[50px]">
              From the engineering floor to the test track, people here work on problems that matter.
            </p>
          </div>

          {/* Right Button */}
          <div className="flex flex-col items-start justify-end shrink-0 h-[42px]">
            <Link
              href="/careers"
              className="flex gap-[20px] h-[42px] items-center justify-center pl-[24px] pr-[2px] rounded-[4px] shrink-0 transition-opacity hover:opacity-90"
              style={{
                backgroundImage:
                  "linear-gradient(112.2deg, rgb(0, 255, 135) 28.56%, rgb(29, 111, 255) 124.97%)",
              }}
            >
              <span className="font-display font-semibold text-[16px] text-white leading-none whitespace-nowrap">
                View Job Openings
              </span>
              <div className="bg-[#121212] flex flex-col items-center justify-center rounded-[2px] shrink-0 size-[38px]">
                <div className="h-[14px] relative shrink-0 w-[22px]">
                  <div
                    className="absolute"
                    style={{
                      top: "-16.41%",
                      right: "-1.68%",
                      bottom: "-22.88%",
                      left: "-3.41%",
                    }}
                  >
                    <img
                      alt=""
                      className="block max-w-none size-full"
                      src="/assets/neo/about/life-arrow.svg"
                    />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Gallery / Image Container */}
        <div className="w-[1280px] h-[489.701px] flex gap-[17.973px] items-center shrink-0">
          {/* Column 1: Office Image */}
          <div className="h-full relative rounded-[8.986px] shrink-0 w-[399.493px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8.986px]">
              <img
                alt="Office culture"
                className="absolute h-[118.61%] left-0 max-w-none top-[-9.77%] w-full"
                src="/assets/neo/about/life-img-1.png"
              />
            </div>
          </div>

          {/* Column 2: Vertical Image Container */}
          <div className="flex flex-col gap-[18.042px] h-full items-start shrink-0 w-[548.165px]">
            {/* Top: Office handshake */}
            <div className="flex-[1_0_0] min-h-px relative rounded-[8.986px] w-[548.98px]">
              <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8.986px]">
                <img
                  alt="Office handshake"
                  className="absolute h-[177.92%] left-0 max-w-none top-[-38.96%] w-full"
                  src="/assets/neo/about/life-img-2.png"
                />
              </div>
            </div>
            {/* Bottom: Team Image */}
            <div className="h-[265.951px] relative rounded-[8.986px] shrink-0 w-[548.98px]">
              <img
                alt="Team working together"
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8.986px] size-full"
                src="/assets/neo/about/life-img-3.png"
              />
            </div>
          </div>

          {/* Column 3: Vertical Image Container */}
          <div className="flex flex-col gap-[18.042px] h-full items-start shrink-0 w-[296.398px]">
            {/* Top: Office handshake portrait */}
            <div className="h-[330.998px] relative rounded-[8.986px] shrink-0 w-full">
              <img
                alt="Office work"
                className="absolute inset-0 max-w-none object-bottom pointer-events-none rounded-[8.986px] size-full"
                src="/assets/neo/about/life-img-4.png"
              />
            </div>
            {/* Bottom: Team event */}
            <div className="flex-[1_0_0] min-h-px relative rounded-[8.986px] w-full">
              <img
                alt="Celebration"
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8.986px] size-full"
                src="/assets/neo/about/life-img-5.png"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
