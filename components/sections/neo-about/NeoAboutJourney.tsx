"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import DecorativeIcon from "@/components/ui/DecorativeIcon";
import { useDraggableScroll } from "@/lib/hooks/useDraggableScroll";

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
    imgClass: "absolute h-[226.41%] left-[-0.95%] max-w-none top-[-12.61%] w-[206%] object-cover",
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
    imgClass: "absolute h-[226.41%] left-[-0.95%] max-w-none top-[-12.61%] w-[206%] object-cover",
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
const CARD_WIDTH = 995.59;
const CARD_GAP = 20;
const CARD_STEP = CARD_WIDTH + CARD_GAP;

export default function NeoAboutJourney() {
  const [selectedYear, setSelectedYear] = useState("2018");
  const [scrollProgress, setScrollProgress] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(true);
  const isDraggingRef = useRef(false);
  const isInteractingRef = useRef(false);
  const interactionTimerRef = useRef<NodeJS.Timeout | null>(null);
  const programmaticTargetRef = useRef<number | null>(null);
  const programmaticTimerRef = useRef<NodeJS.Timeout | null>(null);

  const pauseAutoScroll = useCallback((duration = 1200) => {
    isInteractingRef.current = true;
    if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
    interactionTimerRef.current = setTimeout(() => {
      isInteractingRef.current = false;
    }, duration);
  }, []);

  // Active index (defaulting to 2018 = index 0)
  const activeIndex = YEARS.indexOf(selectedYear);
  const currentItem = TIMELINE_DATA[activeIndex] || TIMELINE_DATA[0];

  const updateProgress = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll > 0) {
      const progress = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
      setScrollProgress(progress);

      if (programmaticTargetRef.current !== null) {
        if (Math.abs(el.scrollLeft - programmaticTargetRef.current) <= 2) {
          programmaticTargetRef.current = null;
          if (programmaticTimerRef.current) {
            clearTimeout(programmaticTimerRef.current);
            programmaticTimerRef.current = null;
          }
        }
        return;
      }

      const approxIdx = Math.round(progress * (YEARS.length - 1));
      const clampedIdx = Math.max(0, Math.min(YEARS.length - 1, approxIdx));
      setSelectedYear((prev) =>
        prev === YEARS[clampedIdx] ? prev : YEARS[clampedIdx]
      );
    } else {
      setScrollProgress(0);
    }
  }, []);

  useDraggableScroll(carouselRef, {
    onDragStart: () => {
      isDraggingRef.current = true;
      programmaticTargetRef.current = null;
      if (programmaticTimerRef.current) {
        clearTimeout(programmaticTimerRef.current);
        programmaticTimerRef.current = null;
      }
      pauseAutoScroll(1200);
    },
    onDragEnd: () => {
      isDraggingRef.current = false;
      pauseAutoScroll(800);
      updateProgress();
    },
  });

  // Track section visibility for auto-scroll
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      isVisibleRef.current = true;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Global desktop auto-scroll loop (pauses on hover, drag, arrow/year clicks)
  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return;

    let rafId: number;
    let lastTime: number | null = null;
    let accumulator = 0;
    const speed = 45;

    const step = (now: number) => {
      if (lastTime === null) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const isDesktop = typeof window !== "undefined" && window.innerWidth >= 1024;
      const reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (
        isDesktop &&
        !reducedMotion &&
        isVisibleRef.current &&
        !isDraggingRef.current &&
        !isInteractingRef.current
      ) {
        accumulator += speed * dt;
        if (accumulator >= 1) {
          const px = Math.floor(accumulator);
          const maxScroll = container.scrollWidth - container.clientWidth;
          if (container.scrollLeft < maxScroll - 1) {
            container.scrollLeft = Math.min(maxScroll, container.scrollLeft + px);
            accumulator -= px;
            updateProgress();
          } else {
            accumulator = 0;
          }
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
      if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current);
    };
  }, [updateProgress]);

  // Scroll/resize progress tracking starting on the first card (2018)
  useEffect(() => {
    const row = carouselRef.current;
    if (!row) return;

    updateProgress();

    row.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      row.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [updateProgress]);

  const scrollToIndex = (index: number) => {
    pauseAutoScroll(1800);
    const validIndex = Math.max(0, Math.min(YEARS.length - 1, index));
    setSelectedYear(YEARS[validIndex]);
    if (carouselRef.current) {
      const maxScroll =
        carouselRef.current.scrollWidth - carouselRef.current.clientWidth;
      const targetLeft =
        validIndex === YEARS.length - 1
          ? maxScroll
          : Math.min(maxScroll, validIndex * CARD_STEP);
      programmaticTargetRef.current = targetLeft;
      if (programmaticTimerRef.current) clearTimeout(programmaticTimerRef.current);
      programmaticTimerRef.current = setTimeout(() => {
        programmaticTargetRef.current = null;
        programmaticTimerRef.current = null;
      }, 900);
      carouselRef.current.scrollTo({
        left: targetLeft,
        behavior: "smooth",
      });
    }
  };

  const handlePrev = () => {
    pauseAutoScroll(1800);
    const row = carouselRef.current;
    if (!row) return;
    if (row.scrollLeft <= 12) {
      scrollToIndex(YEARS.length - 1);
    } else {
      scrollToIndex(activeIndex - 1);
    }
  };

  const handleNext = () => {
    pauseAutoScroll(1800);
    const row = carouselRef.current;
    if (!row) return;
    const maxScroll = row.scrollWidth - row.clientWidth;
    if (row.scrollLeft >= maxScroll - 12) {
      scrollToIndex(0);
    } else {
      scrollToIndex(activeIndex + 1);
    }
  };

  return (
    <>
      {/* ================= DESKTOP LAYOUT ================= */}
      <section
        ref={sectionRef}
        className="relative hidden min-h-[774px] w-full flex-col items-center gap-[52px] overflow-hidden bg-white py-[60px] lg:flex"
        data-node-id="4619:16245"
        data-name="Journey"
      >
        {/* Top Header & Year Selector */}
        <div
          className="mx-auto flex w-full max-w-[1440px] shrink-0 items-end justify-between px-[80px]"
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
                <DecorativeIcon src="/assets/neo/about/belief-logo.svg" className="size-full" />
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
                      className={`relative flex h-[32px] cursor-pointer items-center justify-center rounded-[10px] border-0 bg-transparent px-[16px] font-sans text-[16px] font-semibold leading-none tabular-nums transition-colors duration-200 ${
                        isActive ? "text-white" : "text-white/90 hover:text-white"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 rounded-[10px] bg-[linear-gradient(99.11deg,#00ff87_28.56%,#1d6fff_124.97%)] transition-opacity duration-200 ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                      <span className="relative z-10">{yr}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Carousel Track Container */}
        <div className="relative w-full">
          <div
            id="neo-about-journey-row"
            ref={carouselRef}
            className="no-scrollbar flex w-full cursor-grab items-center gap-[20px] overflow-x-auto select-none active:cursor-grabbing"
            data-node-id="4619:16268"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {/* Left gutter spacer aligned with 1440px header grid */}
            <div
              aria-hidden
              className="shrink-0"
              style={{ width: "max(60px, calc((100vw - 1440px) / 2 + 60px))" }}
            />

            {TIMELINE_DATA.map((item, idx) => (
              <div
                key={item.year}
                className="flex h-[354.53px] w-[995.59px] shrink-0 items-start gap-[24px] overflow-clip rounded-[12px] bg-[#121212] select-none"
                data-node-id={idx === 3 ? "4619:16269" : `card-${item.year}`}
              >
                {/* Card Left: Photo */}
                <div
                  className="relative h-[354.53px] w-[642.09px] shrink-0 overflow-hidden rounded-l-[12px]"
                  data-node-id="4619:16270"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    draggable={false}
                    className={
                      item.imgClass ||
                      "absolute h-[117.81%] left-[-19.06%] max-w-none top-[-17.65%] w-[136.18%] object-cover"
                    }
                  />
                </div>

                {/* Card Right: Year + Content Container */}
                <div
                  className="flex h-full w-[329.5px] shrink-0 flex-col justify-between py-[24px] pr-[24px] text-white"
                  data-node-id="4619:16271"
                >
                  {/* Year */}
                  <p
                    className="font-display text-[42px] font-semibold leading-[1.15] tracking-[-0.84px] text-white"
                    data-node-id="4619:16272"
                  >
                    {item.year}
                  </p>

                  {/* Content Group */}
                  <div
                    className="flex flex-col gap-[16px] items-start"
                    data-node-id="4619:16273"
                    data-name="Content container"
                  >
                    <p
                      className="font-display text-[24px] font-semibold leading-[1.15] tracking-[-0.48px] text-white whitespace-nowrap"
                      data-node-id="4619:16274"
                    >
                      {item.title}
                    </p>
                    <p
                      className="w-[310px] max-w-full font-sans text-[16px] font-normal leading-[normal] text-white/80"
                      data-node-id="4619:16275"
                    >
                      {item.description}
                    </p>
                    <p
                      className="font-sans text-[16px] font-normal leading-[normal] text-white whitespace-nowrap"
                      data-node-id="4619:16325"
                    >
                      {item.metric}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Right end spacer */}
            <div
              aria-hidden
              className="shrink-0"
              style={{ width: "max(60px, calc((100vw - 1440px) / 2 + 60px))" }}
            />
          </div>

          {/* Right Soft Gradient Fade */}
          <div
            aria-hidden
            className="pointer-events-none absolute right-0 top-0 bottom-0 z-[5] h-full w-[268px] bg-gradient-to-l from-white to-transparent"
            data-node-id="4619:16299"
          />

          {/* Left Navigation Arrow */}
          <button
            type="button"
            aria-label="Previous timeline slide"
            onClick={handlePrev}
            className="absolute top-1/2 z-20 flex size-[55px] -translate-y-1/2 cursor-pointer items-center justify-center border-0 bg-transparent p-0 transition-all duration-200 hover:scale-105 hover:opacity-90 active:scale-95"
            style={{ left: "max(24px, calc((100vw - 1440px) / 2 + 50px))" }}
            data-node-id="4619:16313"
          >
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="relative size-[55px]">
                <DecorativeIcon
                  src="/assets/neo/about/journey-arrow-prev.svg"
                  className="size-full"
                />
              </div>
            </div>
          </button>

          {/* Right Navigation Arrow */}
          <button
            type="button"
            aria-label="Next timeline slide"
            onClick={handleNext}
            className="absolute top-1/2 z-20 flex size-[55px] -translate-y-1/2 cursor-pointer items-center justify-center border-0 bg-transparent p-0 transition-all duration-200 hover:scale-105 hover:opacity-90 active:scale-95"
            style={{ right: "max(24px, calc((100vw - 1440px) / 2 + 50px))" }}
            data-node-id="4619:16316"
          >
            <DecorativeIcon
              src="/assets/neo/about/journey-arrow-next.svg"
              className="size-full"
            />
          </button>
        </div>

        {/* Bottom Slider Progress Indicator (matching Timeline & Figma 3321:13258) */}
        <div
          role="progressbar"
          aria-label="Our journey scroll progress"
          aria-valuenow={Math.round(scrollProgress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="flex h-[20px] w-[116.2px] shrink-0 items-center justify-start rounded-[14.4px] bg-[#121212] p-[4px]"
          data-node-id="4619:16305"
        >
          <div
            className="h-[12px] w-[29.891px] rounded-[23.04px] bg-[linear-gradient(100.21deg,#00ff87_28.56%,#1d6fff_124.97%)] transition-transform duration-75 ease-out will-change-transform"
            style={{
              transform: `translateX(${scrollProgress * 78.308}px)`,
            }}
            data-node-id="4619:16306"
          />
        </div>
      </section>

      {/* ================= MOBILE LAYOUT (node-id="4738:16186") ================= */}
      <section
        className="flex min-h-[683px] w-full flex-col items-center justify-between gap-[20px] overflow-x-clip bg-white px-[20px] py-[32px] min-[640px]:max-[1023px]:px-8 min-[640px]:max-[1023px]:py-12 lg:hidden"
        data-node-id="4738:16186"
        data-name="journey"
      >
        {/* Header container */}
        <div
          className="mx-auto flex w-full max-w-[353px] flex-col items-start gap-[14px] shrink-0 min-[640px]:max-[1023px]:max-w-[760px]"
          data-node-id="4738:16187"
          data-name="Content container"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-[6px]" data-node-id="4738:16188">
            <div className="relative size-[14px] shrink-0" data-node-id="4738:16189">
              <DecorativeIcon src="/assets/neo/about/logo.svg" className="size-full" />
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
          className="mx-auto flex h-[405px] w-full max-w-[353px] shrink-0 flex-col overflow-clip rounded-[12px] bg-[#121212] text-white min-[640px]:max-[1023px]:h-[460px] min-[640px]:max-[1023px]:max-w-[760px]"
          data-node-id="4738:16195"
        >
          {/* Card Image */}
          <div className="relative h-[234px] w-full overflow-hidden min-[640px]:max-[1023px]:h-[280px]" data-node-id="4738:16196">
            <img
              src={currentItem.image}
              alt={`${currentItem.year} — ${currentItem.title}`}
              className="block size-full object-cover"
            />
          </div>

          {/* Card Content */}
          <div
            className="flex flex-col gap-[10px] items-start px-[12px] pb-[14px] pt-[17px]"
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
          className="mx-auto flex h-[42px] w-full max-w-[353px] items-center rounded-[12px] bg-black py-[5px] px-[5px] shrink-0 overflow-x-auto scrollbar-none min-[640px]:max-[1023px]:max-w-[760px] min-[640px]:max-[1023px]:justify-center"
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
                  className={`relative flex h-[32px] shrink-0 cursor-pointer items-center justify-center rounded-[10px] border-0 bg-transparent px-[16px] font-sans text-[12px] font-semibold leading-none tabular-nums transition-colors duration-200 ${
                    isActive ? "text-white shadow-sm" : "text-white/90 hover:text-white"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-[10px] transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                    style={{
                      backgroundImage:
                        "linear-gradient(97.85deg, rgb(0, 255, 135) 28.56%, rgb(29, 111, 255) 124.97%)",
                    }}
                  />
                  <span className="relative z-10">{yr}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
