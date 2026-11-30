"use client";

import React, { useEffect, useRef, useState } from "react";

const tabs = ["Environment", "People", "Governance"];

export default function NeoAboutESG() {
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(section);

    // Fallback: Ensure cards settle for SSR/headless capture after initial load
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 500);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const getCardTransform = (index: number) => {
    if (isVisible) return "translate3d(0, 0, 0)";
    switch (index) {
      case 0:
        return "translate3d(-260px, -120px, 0)";
      case 1:
        return "translate3d(260px, -120px, 0)";
      case 2:
        return "translate3d(-260px, 120px, 0)";
      case 3:
        return "translate3d(0, 160px, 0)";
      case 4:
        return "translate3d(260px, 120px, 0)";
      default:
        return "translate3d(0, 40px, 0)";
    }
  };

  const getTransitionDelay = (index: number) => {
    const delays = [0, 100, 150, 220, 290];
    return `${delays[index] ?? 0}ms`;
  };

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsVisible(true)}
      className="bg-white w-full flex flex-col items-center justify-center relative overflow-hidden"
    >
      <div className="w-full max-w-[1440px] flex flex-col gap-[32px] items-center justify-center px-[80px] py-[40px]">
        {/* Header */}
        <div
          className="w-full flex items-end justify-between shrink-0"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible
              ? "translate3d(0, 0, 0)"
              : "translate3d(0, 20px, 0)",
            transition:
              "opacity 700ms ease-out, transform 700ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {/* Title & Tag */}
          <div className="w-[636px] h-[196px] flex flex-col gap-[14px] items-start shrink-0">
            {/* Tag */}
            <div className="flex gap-[12px] items-center h-[22px] shrink-0">
              <div className="relative shrink-0 size-[14px]">
                <img
                  alt="Euler icon"
                  className="absolute block inset-0 size-full"
                  src="/assets/neo/about/esg-logo.svg"
                />
              </div>
              <p className="font-sans font-normal text-[16px] text-[#121212] uppercase whitespace-nowrap leading-[22px]">
                ESG IN ACTION
              </p>
            </div>

            {/* Subheader */}
            <div className="w-[444px] h-[96px] font-display font-semibold text-[#121212] text-[42px] tracking-[-0.84px] leading-[48px] shrink-0">
              <p className="leading-[48px] m-0">Building a Better</p>
              <p className="leading-[48px] m-0">Tomorrow</p>
            </div>

            {/* Description */}
            <p className="font-sans font-normal text-[#121212] text-[18px] leading-[25px] w-[487px] h-[50px] shrink-0">
              See how we&apos;re creating a positive impact through sustainability,
              people and responsible business practices.
            </p>
          </div>

          {/* Button List / Tabs */}
          <div className="w-[487px] h-[42px] flex items-center justify-end shrink-0">
            <div className="flex gap-[16px] items-center justify-end w-full">
              {tabs.map((tab, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`flex flex-1 h-[42px] items-center justify-center px-[24px] rounded-[24.381px] font-display font-semibold text-[16px] leading-none whitespace-nowrap cursor-pointer transition-colors duration-200 ${
                      isActive
                        ? "bg-black text-white border-[0.762px] border-[rgba(255,255,255,0.1)] backdrop-blur-[7.619px]"
                        : "bg-white text-[#121212] border-[0.641px] border-[rgba(18,18,18,0.5)] hover:border-black"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Top Row: Photo + Dark Stats Card */}
        <div className="w-full flex gap-[32px] items-center shrink-0">
          {/* Left: Photo Card (Card 0) */}
          <div
            className="h-[384.279px] relative rounded-[12px] shrink-0 w-[738.814px] overflow-hidden"
            style={{
              transform: getCardTransform(0),
              opacity: isVisible ? 1 : 0,
              transition: `transform 900ms cubic-bezier(0.16, 1, 0.3, 1) ${getTransitionDelay(
                0
              )}, opacity 800ms ease-out ${getTransitionDelay(0)}`,
              willChange: "transform, opacity",
            }}
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
              <img
                alt="Euler vehicle in action"
                className="absolute h-[107.45%] left-[0.02%] max-w-none top-[0.07%] w-[99.96%] object-cover"
                src="/assets/neo/about/esg-photo.png"
              />
            </div>
          </div>

          {/* Right: Dark Stats Card (Card 1) */}
          <div
            className="flex flex-1 flex-row items-center self-stretch h-[384.279px]"
            style={{
              transform: getCardTransform(1),
              opacity: isVisible ? 1 : 0,
              transition: `transform 900ms cubic-bezier(0.16, 1, 0.3, 1) ${getTransitionDelay(
                1
              )}, opacity 800ms ease-out ${getTransitionDelay(1)}`,
              willChange: "transform, opacity",
            }}
          >
            <div className="bg-[#121212] flex flex-1 flex-col h-full items-start justify-between p-[20px] relative rounded-[12px]">
              {/* Content Container */}
              <div className="w-full flex flex-col gap-[10px] items-start shrink-0">
                <h3 className="font-display font-semibold text-[32px] text-white tracking-[-0.64px] leading-[1.15] w-full">
                  Every kilometre driven electric is diesel never burned.
                </h3>
                <p className="font-sans font-normal text-[16px] text-white/80 leading-normal w-[449px]">
                  Our vehicles replace diesel on routes that run six days a
                  week. The saving turns up in the fuel bill long before it turns
                  up in a report.
                </p>
              </div>

              {/* Stats Row */}
              <div className="w-full h-[65px] flex items-center justify-between shrink-0">
                {/* Stat 1 */}
                <div className="w-[133px] flex flex-col gap-[2px] items-start shrink-0">
                  <p className="font-display font-semibold text-white tracking-[-0.72px] leading-[1.15] text-[36px] w-full">
                    480M{" "}
                    <span className="font-medium text-[20px] leading-[1.15]">
                      km
                    </span>
                  </p>
                  <p className="font-sans font-normal text-[16px] text-white/80 leading-normal w-full">
                    driven electric
                  </p>
                </div>

                {/* Divider 1 */}
                <div className="w-px h-[65px] bg-white/20 shrink-0" />

                {/* Stat 2 */}
                <div className="w-[108px] flex flex-col gap-[2px] items-start shrink-0">
                  <p className="font-display font-semibold text-[36px] text-white tracking-[-0.72px] leading-[1.15] w-full">
                    1,000+
                  </p>
                  <p className="font-sans font-normal text-[16px] text-white/80 leading-normal w-full">
                    EVs on road
                  </p>
                </div>

                {/* Divider 2 */}
                <div className="w-px h-[65px] bg-white/20 shrink-0" />

                {/* Stat 3 */}
                <div className="w-[107px] flex flex-col gap-[2px] items-start shrink-0">
                  <p className="font-display font-semibold text-white tracking-[-0.72px] leading-[1.15] text-[36px] w-full">
                    40{" "}
                    <span className="font-medium text-[20px] leading-[1.15] tracking-[-0.4px]">
                      cities
                    </span>
                  </p>
                  <p className="font-sans font-normal text-[16px] text-white/80 leading-normal w-full">
                    with charging
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: 3 Impact Cards */}
        <div className="w-full flex gap-[20px] items-center shrink-0">
          {/* Card 01 (Card 2) */}
          <div
            className="flex-1 h-[280px] relative rounded-[6px] overflow-hidden shrink-0"
            style={{
              transform: getCardTransform(2),
              opacity: isVisible ? 1 : 0,
              transition: `transform 900ms cubic-bezier(0.16, 1, 0.3, 1) ${getTransitionDelay(
                2
              )}, opacity 800ms ease-out ${getTransitionDelay(2)}`,
              willChange: "transform, opacity",
            }}
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[6px]">
              <img
                alt=""
                className="absolute h-[407.14%] left-[-7.27%] max-w-none top-[-169.43%] w-[152.19%]"
                src="/assets/neo/about/esg-card-1.png"
              />
            </div>
            <div className="absolute left-[20px] top-[20px] w-[235px] flex flex-col gap-[8px] items-start">
              <p className="bg-clip-text text-transparent bg-gradient-to-b from-[rgba(18,18,18,0.8)] from-[27.25%] to-[rgba(18,18,18,0)] to-[77.27%] font-sans font-bold text-[32px] leading-[44px] h-[44px] whitespace-nowrap">
                01
              </p>
              <p className="font-sans font-bold text-[#121212] text-[20px] leading-[27px] h-[27px] whitespace-nowrap">
                Emissions cut at the source
              </p>
              <div className="font-sans font-normal text-[#121212] text-[14px] leading-[19px] w-[235px]">
                <p className="leading-[19px] m-0">
                  Every Euler on a route takes a diesel vehicle off it. Four
                  hundred and eighty million kilometres so far, none of them
                  burning fuel.
                </p>
              </div>
            </div>
          </div>

          {/* Card 02 (Card 3) */}
          <div
            className="flex-1 h-[280px] relative rounded-[6px] overflow-hidden shrink-0"
            style={{
              transform: getCardTransform(3),
              opacity: isVisible ? 1 : 0,
              transition: `transform 900ms cubic-bezier(0.16, 1, 0.3, 1) ${getTransitionDelay(
                3
              )}, opacity 800ms ease-out ${getTransitionDelay(3)}`,
              willChange: "transform, opacity",
            }}
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[6px]">
              <img
                alt=""
                className="absolute h-[102.4%] left-[-48.42%] max-w-none top-[-1.2%] w-[164.36%]"
                src="/assets/neo/about/esg-card-2.png"
              />
            </div>
            <div className="absolute left-[20px] top-[20px] w-[235px] flex flex-col gap-[8px] items-start">
              <p className="bg-clip-text text-transparent bg-gradient-to-b from-[rgba(18,18,18,0.8)] from-[27.25%] to-[rgba(18,18,18,0)] to-[77.27%] font-sans font-bold text-[32px] leading-[44px] h-[44px] whitespace-nowrap">
                02
              </p>
              <p className="font-sans font-bold text-[#121212] text-[20px] leading-[27px] h-[27px] whitespace-nowrap">
                A second life for every pack
              </p>
              <p className="font-sans font-normal text-[#121212] text-[14px] leading-[19px] w-[202.823px]">
                Packs come back to us at the end of their vehicle life. Cells
                that still hold charge go to stationary storage, the rest go to a
                licensed recycler.
              </p>
            </div>
          </div>

          {/* Card 03 (Card 4) */}
          <div
            className="flex-1 h-[280px] relative rounded-[6px] overflow-hidden shrink-0"
            style={{
              transform: getCardTransform(4),
              opacity: isVisible ? 1 : 0,
              transition: `transform 900ms cubic-bezier(0.16, 1, 0.3, 1) ${getTransitionDelay(
                4
              )}, opacity 800ms ease-out ${getTransitionDelay(4)}`,
              willChange: "transform, opacity",
            }}
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[6px]">
              <img
                alt=""
                className="absolute h-[106.96%] left-[-42.79%] max-w-none top-0 w-[171.88%]"
                src="/assets/neo/about/esg-card-3.png"
              />
            </div>
            <div className="absolute left-[20px] top-[20px] w-[235px] flex flex-col gap-[8px] items-start">
              <p className="bg-clip-text text-transparent bg-gradient-to-b from-[rgba(18,18,18,0.8)] from-[27.25%] to-[rgba(18,18,18,0)] to-[77.27%] font-sans font-bold text-[32px] leading-[44px] h-[44px] whitespace-nowrap">
                03
              </p>
              <p className="font-sans font-bold text-[#121212] text-[20px] leading-[27px] h-[27px] whitespace-nowrap">
                A plant that uses less to build more
              </p>
              <p className="font-sans font-normal text-[#121212] text-[14px] leading-[19px] w-[220px]">
                Rooftop solar, LED retrofits and a rebuilt compressed-air system
                cut the energy used for every vehicle we assemble.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
