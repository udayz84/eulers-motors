"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface JourneyItem {
  year: string;
  title: string;
  description: string;
  metric: string;
  image: string;
  imgClass?: string;
}

const TIMELINE_DATA: JourneyItem[] = [
  {
    year: "2018",
    title: "The beginning.",
    description: "Beginning the journey to build electric vehicles designed for India's roads.",
    metric: "First commercial prototypes",
    image: "/assets/neo/about/journey-card-1.png",
    imgClass: "absolute h-[117.81%] left-[-19.06%] max-w-none top-[-17.65%] w-[136.18%] object-cover",
  },
  {
    year: "2020",
    title: "Proven on the road.",
    description: "Testing durability and performance under real everyday commercial duty.",
    metric: "Fleet trials across 3 cities",
    image: "/assets/neo/about/journey-card-2.png",
    imgClass: "absolute h-[226.41%] left-[-0.95%] max-w-none top-[-12.61%] w-[180.81%] object-cover",
  },
  {
    year: "2022",
    title: "India takes notice.",
    description: "HiLoad emerges as the benchmark commercial 3-wheeler for top fleets.",
    metric: "10+ million km driven",
    image: "/assets/neo/about/journey-card-1.png",
    imgClass: "absolute h-[117.81%] left-[-19.06%] max-w-none top-[-17.65%] w-[136.18%] object-cover",
  },
  {
    year: "2024",
    title: "Neo takes shape.",
    description: "Years of learning come together in a new electric vehicle experience.",
    metric: "2 Neo models in development",
    image: "/assets/neo/about/journey-card-mobile.png",
    imgClass: "absolute h-[117.81%] left-[-19.06%] max-w-none top-[-17.65%] w-[136.18%] object-cover",
  },
  {
    year: "2025",
    title: "Built for drivers.",
    description: "Empowering owner-drivers with smarter, lower-cost daily transportation.",
    metric: "50+ city expansion",
    image: "/assets/neo/about/journey-card-2.png",
    imgClass: "absolute h-[226.41%] left-[-0.95%] max-w-none top-[-12.61%] w-[180.81%] object-cover",
  },
  {
    year: "2026",
    title: "Leading the shift.",
    description: "Setting the standard for commercial electric vehicles across India.",
    metric: "Pan-India presence",
    image: "/assets/neo/about/journey-card-1.png",
    imgClass: "absolute h-[117.81%] left-[-19.06%] max-w-none top-[-17.65%] w-[136.18%] object-cover",
  },
];

const YEARS = ["2018", "2020", "2022", "2024", "2025", "2026"];

export default function NeoAboutJourney() {
  const [selectedYear, setSelectedYear] = useState("2024");
  const carouselRef = useRef<HTMLDivElement>(null);

  // Active index (defaulting to 2024 = index 3)
  const activeIndex = YEARS.indexOf(selectedYear);
  const currentItem = TIMELINE_DATA[activeIndex] || TIMELINE_DATA[3];

  useEffect(() => {
    if (carouselRef.current) {
      const cardWidth = 995.59 + 20;
      carouselRef.current.scrollLeft = activeIndex * cardWidth;
    }
  }, []);

  const scrollToIndex = (index: number) => {
    const validIndex = Math.max(0, Math.min(YEARS.length - 1, index));
    setSelectedYear(YEARS[validIndex]);
    if (carouselRef.current) {
      const cardWidth = 995.59 + 20; // card width + gap
      carouselRef.current.scrollTo({
        left: validIndex * cardWidth,
        behavior: "smooth",
      });
    }
  };

  const handlePrev = () => {
    scrollToIndex(activeIndex - 1);
  };

  const handleNext = () => {
    scrollToIndex(activeIndex + 1);
  };

  return (
    <>
      {/* ================= DESKTOP LAYOUT ================= */}
      <section
        className="relative hidden h-[774px] w-full flex-col items-center gap-[52px] overflow-hidden bg-white px-[80px] py-[60px] md:flex"
        data-node-id="4619:16245"
        data-name="Journey"
      >
        {/* Top Header & Year Selector */}
        <div
          className="flex w-full shrink-0 items-end justify-between"
          data-node-id="4619:16246"
        >
          {/* Left Column: Eyebrow + Headline + Subtitle */}
          <div
            className="flex w-[636px] max-w-full shrink-0 flex-col gap-[16px] items-start"
            data-node-id="4619:16247"
            data-name="Container"
          >
            {/* Eyebrow Tag: Logo + OUR JOURNEY */}
            <div
              className="flex items-center gap-[12px]"
              data-node-id="4619:16319"
            >
              <div className="relative size-[14px] shrink-0" data-node-id="4619:16320">
                <img
                  src="/assets/neo/about/logo.svg"
                  alt=""
                  className="block size-full"
                />
              </div>
              <p
                className="font-sans text-[16px] font-normal uppercase leading-[normal] text-[#121212]"
                data-node-id="4619:16323"
              >
                Our journey
              </p>
            </div>

            {/* Headline */}
            <h2
              className="w-[575.92px] max-w-full font-display text-[42px] font-semibold leading-[1.15] tracking-[-0.84px] text-[#121212]"
              data-node-id="4619:16252"
            >
              <span className="block">From one idea to</span>
              <span className="block">thousands of journeys.</span>
            </h2>

            {/* Subtitle */}
            <p
              className="w-[531px] max-w-full font-sans text-[18px] font-normal leading-[normal] text-[#121212]"
              data-node-id="4738:16605"
            >
              A few moments that changed what we built next.
            </p>
          </div>

          {/* Right Column: Year Selector Pill */}
          <div
            className="flex shrink-0 flex-col items-end justify-center"
            data-node-id="4619:16253"
          >
            <div
              className="flex items-center rounded-[12px] bg-black py-[5px] px-[8px]"
              data-node-id="4619:16330"
            >
              <div className="flex gap-[16px] items-center" data-node-id="4619:16331">
                {YEARS.map((yr, idx) => {
                  const isActive = yr === selectedYear;
                  return (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => scrollToIndex(idx)}
                      className={`flex h-[32px] cursor-pointer items-center justify-center border-0 font-sans text-[16px] font-semibold leading-none transition-all duration-200 ${
                        isActive
                          ? "rounded-[10px] bg-[linear-gradient(99.11deg,#00ff87_28.56%,#1d6fff_124.97%)] px-[16px] text-white"
                          : "rounded-[24.38px] bg-transparent px-[14px] text-white hover:text-white/80"
                      }`}
                    >
                      {yr}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Viewport Container */}
        <div
          ref={carouselRef}
          className="relative flex h-[415px] w-full items-center gap-[20px] overflow-x-hidden scroll-smooth"
          data-node-id="4619:16254"
        >
          {TIMELINE_DATA.map((item) => (
            <div
              key={item.year}
              className="relative flex h-[415px] w-[995.59px] shrink-0 overflow-hidden rounded-[12px] bg-[#121212] p-[12px]"
              data-node-id="4619:16255"
              data-name="Journey card"
            >
              {/* Card Image Left */}
              <div
                className="relative h-full w-[605px] shrink-0 overflow-hidden rounded-[8px]"
                data-node-id="4619:16256"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className={item.imgClass || "block size-full object-cover"}
                />
              </div>

              {/* Card Content Right */}
              <div
                className="flex flex-1 flex-col justify-between py-[24px] pl-[36px] pr-[24px]"
                data-node-id="4619:16257"
              >
                <div className="flex flex-col gap-[14px]">
                  <span
                    className="font-display text-[64px] font-semibold leading-[1.05] tracking-[-1.28px] text-white"
                    data-node-id="4619:16258"
                  >
                    {item.year}
                  </span>
                  <h3
                    className="font-display text-[24px] font-semibold leading-[1.2] text-white"
                    data-node-id="4619:16259"
                  >
                    {item.title}
                  </h3>
                  <p
                    className="font-sans text-[16px] font-normal leading-[24px] text-white/70"
                    data-node-id="4619:16260"
                  >
                    {item.description}
                  </p>
                </div>

                <div
                  className="border-t border-white/10 pt-[16px]"
                  data-node-id="4619:16261"
                >
                  <p className="font-sans text-[14px] font-medium text-white/90">
                    {item.metric}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows (Prev / Next) */}
        <div className="flex items-center gap-[16px]">
          <button
            type="button"
            aria-label="Previous card"
            onClick={handlePrev}
            disabled={activeIndex === 0}
            className={`flex size-[44px] items-center justify-center rounded-full border border-black/10 bg-black/5 transition-all duration-200 ${
              activeIndex === 0
                ? "cursor-not-allowed opacity-30"
                : "cursor-pointer hover:bg-black/10"
            }`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[#121212]"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next card"
            onClick={handleNext}
            disabled={activeIndex === YEARS.length - 1}
            className={`flex size-[44px] items-center justify-center rounded-full border border-black/10 bg-black/5 transition-all duration-200 ${
              activeIndex === YEARS.length - 1
                ? "cursor-not-allowed opacity-30"
                : "cursor-pointer hover:bg-black/10"
            }`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[#121212]"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </section>

      {/* ================= MOBILE LAYOUT (node-id="4738:16186") ================= */}
      <section
        className="flex h-[683px] w-full flex-col justify-between bg-white px-[20px] py-[32px] md:hidden"
        data-node-id="4738:16186"
        data-name="journey"
      >
        {/* Header container */}
        <div
          className="flex w-[353px] flex-col gap-[14px] items-start shrink-0"
          data-node-id="4738:16187"
          data-name="Content container"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-[6px]" data-node-id="4738:16188">
            <div className="relative size-[14px] shrink-0" data-node-id="4738:16189">
              <img
                src="/assets/neo/about/logo.svg"
                alt=""
                className="block size-full"
              />
            </div>
            <p
              className="font-sans text-[12px] font-normal uppercase leading-none text-[#121212] whitespace-nowrap"
              data-node-id="4738:16192"
            >
              Our journey
            </p>
          </div>

          {/* Heading */}
          <h2
            className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-[#121212]"
            data-node-id="4738:16193"
          >
            <span className="block">From one idea to</span>
            <span className="block">thousands of journeys.</span>
          </h2>

          {/* Subtitle */}
          <p
            className="w-[318.758px] font-sans text-[12px] font-normal leading-normal text-[#121212]"
            data-node-id="4738:16194"
          >
            A few moments that changed what we built next.
          </p>
        </div>

        {/* Card */}
        <div
          className="flex h-[405px] w-[353px] shrink-0 flex-col overflow-clip rounded-[12px] bg-[#121212] text-white"
          data-node-id="4738:16195"
        >
          {/* Card Image */}
          <div className="relative h-[234px] w-full overflow-hidden" data-node-id="4738:16196">
            <img
              src={currentItem.image}
              alt=""
              className="block size-full object-cover"
            />
          </div>

          {/* Card Content */}
          <div
            className="flex flex-col gap-[10px] items-start px-[12px] pb-[14px] pt-[10px]"
            data-node-id="4738:16197"
            data-name="Content container"
          >
            <p
              className="font-display text-[42px] font-semibold leading-[1.15] tracking-[-0.84px] text-white whitespace-nowrap"
              data-node-id="4738:16198"
            >
              {currentItem.year}
            </p>
            <p
              className="font-display text-[18px] font-semibold leading-[1.15] tracking-[-0.36px] text-white whitespace-nowrap"
              data-node-id="4738:16199"
            >
              {currentItem.title}
            </p>
            <p
              className="w-full font-sans text-[12px] font-normal leading-normal text-white opacity-70"
              data-node-id="4738:16200"
            >
              {currentItem.description}
            </p>
            <p
              className="font-sans text-[12px] font-normal leading-normal text-white whitespace-nowrap"
              data-node-id="4738:16201"
            >
              {currentItem.metric}
            </p>
          </div>
        </div>

        {/* Button List Container */}
        <div
          className="flex h-[42px] w-[353px] items-center rounded-[12px] bg-black py-[5px] px-[6px] shrink-0 overflow-x-auto scrollbar-none"
          data-node-id="4738:16202"
        >
          <div className="flex gap-[12px] items-center" data-node-id="4738:16203" data-name="Button List">
            {YEARS.map((yr) => {
              const isActive = yr === selectedYear;
              return (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`flex h-[32px] cursor-pointer items-center justify-center border-0 font-sans text-[12px] font-semibold leading-none transition-all duration-200 shrink-0 ${
                    isActive
                      ? "rounded-[10px] px-[16px] text-white shadow-sm"
                      : "rounded-[24.38px] bg-transparent px-[14px] text-white hover:text-white/80"
                  }`}
                  style={
                    isActive
                      ? {
                          backgroundImage:
                            "linear-gradient(97.85deg, rgb(0, 255, 135) 28.56%, rgb(29, 111, 255) 124.97%)",
                        }
                      : undefined
                  }
                >
                  {yr}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
