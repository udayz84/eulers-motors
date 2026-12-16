import React from "react";
import Link from "next/link";

export default function NeoAboutLife() {
  return (
    <>
      {/* ================= DESKTOP LAYOUT ================= */}
      <section
        className="hidden lg:flex bg-[#121212] w-full flex-col items-center"
        data-name="Life at Neo"
      >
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
            <div className="flex flex-col items-start justify-end shrink-0">
              <Link
                href="/careers"
                className="flex gap-[28px] h-[54px] min-w-[268px] items-center justify-between pl-[32px] pr-[3px] rounded-[6px] shrink-0 transition-all hover:opacity-90 hover:scale-[1.01]"
                style={{
                  backgroundImage:
                    "linear-gradient(112.2deg, rgb(0, 255, 135) 28.56%, rgb(29, 111, 255) 124.97%)",
                }}
              >
                <span className="font-display font-semibold text-[18px] text-white leading-none whitespace-nowrap">
                  View Job Openings
                </span>
                <div className="bg-[#121212] flex flex-col items-center justify-center rounded-[4px] shrink-0 size-[48px]">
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

      {/* ================= MOBILE LAYOUT ================= */}
      <section
        className="lg:hidden relative w-full bg-[#121212] flex flex-col gap-[32px] items-center justify-center py-[32px] min-[640px]:max-[1023px]:py-12 overflow-hidden"
        data-node-id="4738:16247"
        data-name="life"
      >
        {/* Content container */}
        <div
          className="flex flex-col gap-[14px] items-center relative shrink-0 w-full px-[20px] min-[640px]:max-[1023px]:px-8 max-w-[393px] min-[640px]:max-[1023px]:max-w-[824px]"
          data-node-id="4738:16248"
          data-name="Content container"
        >
          {/* Eyebrow: Logo + Life at Neo */}
          <div className="flex gap-[6px] items-center relative shrink-0" data-node-id="4738:16249">
            <div className="relative shrink-0 size-[14px]" data-node-id="4738:16250" data-name="Logo">
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src="/assets/neo/about/logo.svg"
              />
            </div>
            <p
              className="font-sans text-[12px] font-normal uppercase leading-normal text-white whitespace-nowrap"
              data-node-id="4738:16253"
            >
              Life at Neo
            </p>
          </div>

          {/* Title */}
          <h2
            className="font-display font-semibold text-[28px] leading-[1.15] text-center text-white tracking-[-0.56px] w-[295px]"
            data-node-id="4738:16254"
          >
            Good work needs good people.
          </h2>

          {/* Description */}
          <div
            className="font-sans text-[12px] font-normal text-center text-white w-[318.758px]"
            data-node-id="4738:16255"
          >
            <p className="leading-normal mb-0">From the engineering floor to the test track,</p>
            <p className="leading-normal">people here work on problems that matter.</p>
          </div>

          {/* CTA Button */}
          <Link
            href="/careers"
            className="flex gap-[14px] items-center justify-between pl-[18px] pr-[3px] py-[3px] relative rounded-[5px] shrink-0 h-[44px] transition-opacity hover:opacity-90"
            data-node-id="4738:16256"
            style={{
              backgroundImage:
                "linear-gradient(108.75deg, rgb(0, 255, 135) 28.56%, rgb(29, 111, 255) 124.97%)",
            }}
            data-name="Right Button Container"
          >
            <span
              className="font-display font-semibold text-[14px] leading-none text-white whitespace-nowrap"
              data-node-id="4738:16257"
            >
              View Job Openings
            </span>
            <div
              className="bg-[#121212] flex flex-col items-center justify-center relative rounded-[3px] shrink-0 size-[38px]"
              data-node-id="4738:16258"
            >
              <div className="h-[11.789px] relative shrink-0 w-[18.526px]" data-node-id="4738:16259" data-name="Arrow Container">
                <div
                  className="absolute"
                  style={{
                    top: "-16.4%",
                    right: "-1.68%",
                    bottom: "-22.89%",
                    left: "-3.41%",
                  }}
                >
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src="/assets/neo/about/life-arrow-mobile.svg"
                  />
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Image Container — full-bleed viewport width while scrolling */}
        <div
          className="flex gap-[13.946px] h-[380px] items-center relative shrink-0 w-full px-[20px] min-[640px]:max-[1023px]:px-8 overflow-x-auto scrollbar-none"
          data-node-id="4738:16266"
          data-name="Image Container"
        >
          {/* Office Image */}
          <div
            className="h-full relative rounded-[6.973px] shrink-0 w-[310px]"
            data-node-id="4738:16267"
            data-name="Office Image"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[6.973px]">
              <img
                alt="Office culture"
                className="absolute h-[118.61%] left-0 max-w-none top-[-9.77%] w-full object-cover"
                src="/assets/neo/about/life-mobile-office.png"
              />
            </div>
          </div>

          {/* Vertical Image Container */}
          <div
            className="flex flex-col gap-[14px] h-full items-start relative shrink-0 w-[425.367px]"
            data-node-id="4738:16268"
            data-name="Vertical Image Container"
          >
            {/* Office handshake */}
            <div
              className="flex-[1_0_0] min-h-px relative rounded-[6.973px] w-[426px]"
              data-node-id="4738:16269"
              data-name="Office handshake"
            >
              <img
                alt="Office lounge"
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6.973px] size-full"
                src="/assets/neo/about/life-mobile-handshake.png"
              />
            </div>

            {/* Image */}
            <div
              className="flex-[1_0_0] min-h-px relative rounded-[6.973px] w-[426px]"
              data-node-id="4738:16270"
              data-name="Image"
            >
              <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[6.973px]">
                <img
                  alt="Team collaborating"
                  className="absolute h-[156.41%] left-0 max-w-none top-[-51.92%] w-full object-cover"
                  src="/assets/neo/about/life-mobile-workshop.png"
                />
              </div>
            </div>
          </div>

          {/* Column 3: 4th & 5th Images */}
          <div className="flex flex-col gap-[14px] h-full items-start relative shrink-0 w-[230px]">
            <div className="h-[257px] relative rounded-[6.973px] shrink-0 w-full">
              <img
                alt="Office work"
                className="absolute inset-0 max-w-none object-cover object-bottom pointer-events-none rounded-[6.973px] size-full"
                src="/assets/neo/about/life-img-4.png"
              />
            </div>
            <div className="flex-[1_0_0] min-h-px relative rounded-[6.973px] w-full">
              <img
                alt="Celebration"
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[6.973px] size-full"
                src="/assets/neo/about/life-img-5.png"
              />
            </div>
          </div>
          <div aria-hidden className="w-[6px] shrink-0" />
        </div>
      </section>
    </>
  );
}
