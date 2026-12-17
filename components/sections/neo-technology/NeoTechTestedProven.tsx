"use client";

import { useState } from "react";

type TestingItem = {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconFlip?: boolean;
  iconDarkByDefault?: boolean;
};

const TESTING_ITEMS: TestingItem[] = [
  {
    id: "arai",
    title: "ARAI",
    description:
      "Certified under ARAI standards for safety, range, braking and commercial road compliance.",
    icon: "/assets/neo/technology/tested-proven/icon-arai.svg",
  },
  {
    id: "real-roads",
    title: "Real Roads",
    description:
      "Tested across potholes, steep inclines, heavy traffic and daily commercial delivery routes.",
    icon: "/assets/neo/technology/tested-proven/icon-roads.svg",
  },
  {
    id: "thermal",
    title: "Thermal",
    description:
      "Validated in peak Indian summer temperatures to maintain battery and motor stability.",
    icon: "/assets/neo/technology/tested-proven/icon-thermal.svg",
    iconFlip: true,
  },
  {
    id: "safety",
    title: "Safety",
    description: "Electrical and structural safety validated through testing.",
    icon: "/assets/neo/technology/tested-proven/icon-safety.svg",
    iconDarkByDefault: true,
  },
];

export default function NeoTechTestedProven() {
  const [activeIndex, setActiveIndex] = useState(3); // Default: Safety

  return (
    <section
      aria-label="Tested, Certified, Proven"
      className="w-full bg-[#f3f4f5] px-5 py-[32px] sm:px-8 lg:px-12 lg:py-[54px] min-[1440px]:px-[80px] min-[1440px]:py-[62px]"
      data-node-id="4257:12317"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-start gap-[32px] lg:gap-[50px]">
        {/* Header */}
        <div
          className="flex flex-col items-start gap-[14px]"
          data-node-id="4265:13070"
        >
          <div className="flex items-center gap-[6px] lg:gap-[12px]" data-node-id="4257:12319">
            <img
              src="/assets/neo/technology/logo.svg"
              alt=""
              width={14}
              height={14}
              className="size-[14px] shrink-0"
            />
            <p
              className="font-sans text-[12px] font-normal uppercase leading-normal text-[#121212] lg:text-[16px]"
              data-node-id="4257:12322"
            >
              Tested. Certified. Proven.
            </p>
          </div>

          <h2
            className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-[#121212] sm:text-[36px] lg:w-[519px] lg:text-[42px] lg:tracking-[-0.84px]"
            data-node-id="4257:12323"
          >
            <span className="block">Built for Indian roads.</span>
            <span className="block">Tested on them.</span>
          </h2>

          <p
            className="max-w-[766px] font-sans text-[12px] font-normal leading-normal text-[#121212] sm:text-[14px] lg:text-[16px]"
            data-node-id="4741:16734"
          >
            Before it reaches you, Neo goes through real-world testing for performance, heat, endurance and safety.
          </p>
        </div>

        {/* Split layout: Left photo (desktop) | Divider | Right interactive accordion */}
        <div
          className="flex w-full flex-col items-stretch gap-6 lg:flex-row lg:items-stretch lg:justify-between lg:gap-8"
          data-node-id="4257:12325"
        >
          {/* Desktop Left photo */}
          <div
            className="relative hidden overflow-hidden rounded-[20px] border border-black/[0.03] lg:block lg:min-h-[340px] lg:w-[460px] lg:shrink-0 min-[1440px]:w-[586px]"
            data-node-id="4257:12379"
          >
            <img
              src="/assets/neo/technology/tested-proven/testing-rig.png"
              alt="Euler Neo vehicle on durability testing rig"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Center vertical divider */}
          <div
            aria-hidden
            className="hidden w-px self-stretch bg-black/10 lg:block"
            data-node-id="4257:12378"
          />

          {/* Accordion list */}
          <div
            className="flex w-full flex-col gap-[12px] lg:w-[626px] lg:gap-[16px]"
            data-node-id="4257:12326"
          >
            {TESTING_ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              const invertIcon = isActive
                ? !item.iconDarkByDefault
                : Boolean(item.iconDarkByDefault);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isActive}
                  className={`relative flex w-full cursor-pointer flex-col items-start overflow-clip text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "rounded-[12px] bg-[#121212] px-[12px] pb-[16px] pt-[12px] text-white lg:rounded-[10px] lg:px-[10px] lg:pb-[16px] lg:pt-[10px]"
                      : "rounded-[6px] bg-white p-[12px] text-[#121212] hover:bg-white/80 lg:rounded-[10px] lg:px-[10px] lg:py-[8px]"
                  }`}
                >
                  {/* Active card right-side teal/blue glow */}
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ease-out ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="pointer-events-none absolute right-[-72px] top-[-49px] flex h-[251px] w-[328px] items-center justify-center">
                      <div className="-rotate-30 flex-none">
                        <img
                          src="/assets/neo/technology/tested-proven/glow-1.svg"
                          alt=""
                          className="h-[108px] w-[316px] max-w-none"
                        />
                      </div>
                    </div>
                    <div className="pointer-events-none absolute left-[calc(50%+101px)] top-[-73px] flex h-[261px] w-[336px] -translate-x-1/2 items-center justify-center">
                      <div className="rotate-[-31.12deg] flex-none">
                        <img
                          src="/assets/neo/technology/tested-proven/glow-2.svg"
                          alt=""
                          className="h-[106px] w-[329px] max-w-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Mobile inline image inside active card (smooth grid expand/collapse) */}
                  <div
                    className={`relative z-10 grid w-full transition-[grid-template-rows,opacity,margin] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
                      isActive ? "mb-[16px] grid-rows-[1fr] opacity-100" : "mb-0 grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="h-[174px] w-full overflow-hidden rounded-[12px] sm:h-[220px]">
                        <img
                          src="/assets/neo/technology/tested-proven/testing-rig.png"
                          alt="Euler Neo vehicle on durability testing rig"
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 flex w-full flex-col items-start">
                    <div className="flex items-center gap-[8px] lg:gap-[12px]">
                      <div
                        className={`flex size-[32px] shrink-0 items-center justify-center rounded-[5.8px] transition-colors duration-300 lg:size-[44px] lg:rounded-[8px] ${
                          isActive ? "bg-white" : "bg-[#121212]"
                        }`}
                      >
                        <img
                          src={item.icon}
                          alt=""
                          width={24}
                          height={24}
                          className={`size-[17.45px] object-contain transition-[filter] duration-300 lg:size-[24px] ${
                            item.iconFlip ? "-scale-x-100" : ""
                          } ${invertIcon ? "invert" : ""}`}
                        />
                      </div>
                      <span className="font-sans text-[16px] font-bold leading-normal transition-colors duration-300">
                        {item.title}
                      </span>
                    </div>

                    {/* Smooth description expand/collapse */}
                    <div
                      className={`grid w-full transition-[grid-template-rows,opacity,margin] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? "mt-[10px] grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="font-sans text-[12px] font-normal leading-normal text-white/95 lg:px-[2px] lg:text-[14px]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
