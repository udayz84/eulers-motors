"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import DecorativeIcon from "@/components/ui/DecorativeIcon";
import { useDraggableScroll } from "@/lib/hooks/useDraggableScroll";

type ShepherdCard = {
  title: string;
  description: string;
  image: string;
  imageClassName: string;
};

// Official Euler Motors listing on Google Play ("Shepherd Lite",
// com.euler.shepherdlite). Swap for an iOS/App Store URL here when one exists.
const SHEPHERD_DOWNLOAD_URL =
  "https://play.google.com/store/apps/details?id=com.euler.shepherdlite";

const CARDS: ShepherdCard[] = [
  {
    title: "Live tracking",
    description: "See its location in real time.",
    image: "/assets/neo/technology/shepherd/cards-sheet.png",
    imageClassName: "absolute h-[248.26%] left-[-15.15%] max-w-none top-[-18.7%] w-[261.93%]",
  },
  {
    title: "Vehicle health",
    description: "Stay updated on vehicle status.",
    image: "/assets/neo/technology/shepherd/cards-sheet.png",
    imageClassName: "absolute h-[246.52%] left-[-140%] max-w-none top-[-18.7%] w-[260.09%]",
  },
  {
    title: "Trip history",
    description: "Review trips and distance travelled.",
    image: "/assets/neo/technology/shepherd/card-trip.png",
    imageClassName: "absolute h-[113.11%] left-[-11.98%] max-w-none top-[-0.5%] w-[111.99%]",
  },
  {
    title: "Service alerts",
    description: "Get reminders when service is due.",
    image: "/assets/neo/technology/shepherd/cards-sheet.png",
    imageClassName: "absolute h-[251.74%] left-[-148.39%] max-w-none top-[-130%] w-[265.6%]",
  },
  {
    title: "Performance",
    description: "Understand usage and performance.",
    image: "/assets/neo/technology/shepherd/cards-sheet.png",
    imageClassName: "absolute h-[254.35%] left-[-22.14%] max-w-none top-[-132.17%] w-[268.35%]",
  },
];

export default function NeoTechShepherd() {
  const [scrollProgress, setScrollProgress] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(true);
  const isDraggingRef = useRef(false);
  const isInteractingRef = useRef(false);
  const interactionTimerRef = useRef<NodeJS.Timeout | null>(null);

  const repeats = Math.max(2, Math.ceil(10 / CARDS.length));
  const displayCards = Array.from({ length: repeats }).flatMap(() => CARDS);

  const updateProgress = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max > 0) {
      setScrollProgress(Math.min(1, Math.max(0, el.scrollLeft / max)));
    } else {
      setScrollProgress(0);
    }
  }, []);

  const pauseAutoScroll = useCallback((duration = 600) => {
    isInteractingRef.current = true;
    if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
    interactionTimerRef.current = setTimeout(() => {
      isInteractingRef.current = false;
    }, duration);
  }, []);

  useDraggableScroll(scrollRef, {
    onDragStart: () => {
      isDraggingRef.current = true;
      pauseAutoScroll(600);
    },
    onDragEnd: () => {
      isDraggingRef.current = false;
      pauseAutoScroll(400);
      updateProgress();
    },
  });

  useEffect(() => {
    updateProgress();
    const row = scrollRef.current;
    if (!row) return;

    row.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      row.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [updateProgress]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      isVisibleRef.current = true;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          isVisibleRef.current = entry.isIntersecting;
        }
      },
      { threshold: 0 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Continuous auto-sliding loop on desktop (50px/s, stays at end, pauses on drag/arrow)
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let lastTime: number | null = null;
    let animId: number;
    let accumulator = 0;
    const speed = 50;

    const tick = (now: number) => {
      if (lastTime === null) lastTime = now;
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const isDesktop = typeof window !== "undefined" && window.innerWidth >= 768;
      if (
        isDesktop &&
        isVisibleRef.current &&
        !isInteractingRef.current &&
        !isDraggingRef.current
      ) {
        const maxScroll = container.scrollWidth - container.clientWidth;
        if (maxScroll > 1) {
          accumulator += speed * delta;
          if (accumulator >= 1) {
            const advance = Math.floor(accumulator);
            accumulator -= advance;

            if (container.scrollLeft < maxScroll - 1) {
              container.scrollLeft = Math.min(maxScroll, container.scrollLeft + advance);
              updateProgress();
            }
          }
        }
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
      if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
    };
  }, [updateProgress]);

  const stepScroll = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    pauseAutoScroll(600);
    const step = window.innerWidth >= 1024 ? 365 : 312;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Shepherd connected app"
      className="relative w-full overflow-hidden bg-[#121212] py-[44px] text-white lg:py-[60px]"
      data-node-id="4257:12388"
    >
      {/* Bottom ambient emerald-green to electric-blue glow (no hard box edges) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[-60px] h-[480px]"
        data-node-id="4707:15503"
        style={{
          background:
            "radial-gradient(ellipse 55% 65% at 20% 95%, rgba(0, 255, 135, 0.52) 0%, rgba(0, 200, 120, 0.18) 45%, transparent 75%), radial-gradient(ellipse 55% 65% at 85% 95%, rgba(29, 111, 255, 0.58) 0%, rgba(29, 111, 255, 0.2) 45%, transparent 75%)",
          filter: "blur(48px)",
        }}
      />

      {/* Header row */}
      <div
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-5 px-5 text-center sm:px-8 lg:flex-row lg:items-end lg:px-[80px] lg:text-left"
        data-node-id="4257:12391"
      >
        <div
          className="flex max-w-[353px] flex-col items-center gap-[14px] sm:max-w-[460px] lg:max-w-[540px] lg:items-start"
          data-node-id="4257:12392"
        >
          <div className="flex items-center gap-[6px] lg:gap-[12px]" data-node-id="4257:12393">
            <DecorativeIcon src="/assets/neo/technology/logo.svg" className="size-[14px]" />
            <p
              className="font-sans text-[12px] font-normal uppercase leading-normal text-white lg:text-[16px]"
              data-node-id="4257:12396"
            >
              Shepherd
            </p>
          </div>

          <h2
            className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-white sm:text-[36px] lg:text-[42px] lg:tracking-[-0.84px]"
            data-node-id="4257:12397"
          >
            Your Neo. On your phone.
          </h2>

          <p
            className="max-w-[291px] font-sans text-[12px] font-normal leading-normal text-white/95 sm:max-w-[400px] sm:text-[14px] lg:max-w-none lg:text-[16px]"
            data-node-id="4741:16736"
          >
            Track your vehicle, check its health and stay updated wherever you are.
          </p>
        </div>

        {/* Desktop CTA — opens the official store listing instead of scrolling
            to the enquiry form */}
        <a
          href={SHEPHERD_DOWNLOAD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group hidden h-[42px] shrink-0 items-center justify-center gap-[20px] rounded-[4px] pl-[24px] pr-[2px] text-white no-underline transition-opacity hover:opacity-95 lg:flex"
          style={{
            backgroundImage:
              "linear-gradient(112.87deg, rgb(0, 255, 135) -28.56%, rgb(29, 111, 255) 124.97%)",
          }}
          data-node-id="4741:16738"
        >
          <span
            className="whitespace-nowrap font-display text-[16px] font-semibold leading-none text-white"
            data-node-id="4741:16739"
          >
            Download Shepherd
          </span>
          <span
            className="flex size-[38px] shrink-0 items-center justify-center rounded-[2px] bg-[#121212]"
            data-node-id="4741:16740"
          >
            <DecorativeIcon
              src="/assets/neo/technology/arrow-container.svg"
              className="h-[14px] w-[22px] transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </span>
        </a>
      </div>

      {/* Full-bleed Cards Carousel */}
      <div className="relative z-10 mt-[32px] w-full lg:mt-[42px]">
        <div
          ref={scrollRef}
          onScroll={() => {
            if (isDraggingRef.current) {
              pauseAutoScroll();
            }
          }}
          className="no-scrollbar flex w-full cursor-grab gap-[12px] overflow-x-auto snap-x snap-mandatory active:cursor-grabbing lg:snap-none"
          data-node-id="4707:15556"
        >
          {/* Left alignment spacers */}
          <div aria-hidden className="shrink-0 sm:hidden" style={{ width: "calc(20px - 12px)" }} />
          <div aria-hidden className="hidden shrink-0 sm:block lg:hidden" style={{ width: "calc(32px - 12px)" }} />
          <div
            aria-hidden
            className="hidden shrink-0 lg:block"
            style={{
              width: "calc(max(0px, (100vw - 1440px) / 2) + 80px - 12px)",
            }}
          />

          {displayCards.map((card, index) => (
            <article
              key={`${card.title}-${index}`}
              className="flex w-[335px] shrink-0 snap-center flex-col items-start gap-[14px] overflow-clip rounded-[12px] border border-white/10 bg-white/[0.03] px-[12px] pb-[20px] pt-[12px] backdrop-blur-[24px] sm:w-[353px]"
            >
              <div className="relative h-[230px] w-full overflow-hidden rounded-[12px]">
                <img alt={card.title} src={card.image} className={card.imageClassName} />
              </div>
              <div className="flex w-full flex-col items-center gap-[8px] text-center text-white lg:gap-[10px]">
                <h3 className="font-sans text-[19px] font-semibold leading-normal lg:text-[22px]">
                  {card.title}
                </h3>
                <p className="font-sans text-[14px] font-normal leading-[1.62] text-white/90 lg:text-[16px]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}

          {/* Right alignment spacers */}
          <div aria-hidden className="shrink-0 sm:hidden" style={{ width: "20px" }} />
          <div aria-hidden className="hidden shrink-0 sm:block lg:hidden" style={{ width: "32px" }} />
          <div
            aria-hidden
            className="hidden shrink-0 lg:block"
            style={{
              width: "calc(max(0px, (100vw - 1440px) / 2) + 80px)",
            }}
          />
        </div>

        {/* Left Arrow */}
        <button
          type="button"
          onClick={() => stepScroll(-1)}
          aria-label="Previous Shepherd feature"
          className="hidden lg:flex absolute left-[max(24px,calc((100vw-1440px)/2+50px))] top-1/2 z-20 size-[55px] -translate-y-1/2 cursor-pointer items-center justify-center transition-transform hover:scale-105 active:scale-95"
          data-node-id="4992:17263"
        >
          <span className="-scale-y-100 rotate-180 block size-[55px]">
            <DecorativeIcon src="/assets/neo/technology/why-it-matters/arrow-left.svg" className="size-full" />
          </span>
        </button>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={() => stepScroll(1)}
          aria-label="Next Shepherd feature"
          className="hidden lg:flex absolute right-[max(24px,calc((100vw-1440px)/2+50px))] top-1/2 z-20 size-[55px] -translate-y-1/2 cursor-pointer items-center justify-center transition-transform hover:scale-105 active:scale-95"
          data-node-id="4992:17265"
        >
          <DecorativeIcon src="/assets/neo/technology/why-it-matters/arrow-right.svg" className="size-full" />
        </button>
      </div>

      {/* Progress indicator pill + Mobile CTA */}
      <div
        className="relative z-10 mx-auto mt-[28px] flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:mt-[42px] lg:justify-center lg:px-0"
        data-node-id="4723:15874"
      >
        <div
          role="progressbar"
          aria-label="Shepherd features scroll progress"
          aria-valuenow={Math.round(scrollProgress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="flex h-[20px] w-[116.2px] items-center rounded-[14.4px] bg-[#121212] p-[4px]"
          data-node-id="4707:15585"
        >
          <div
            className="h-full w-[29.891px] rounded-[23.04px] transition-transform duration-75 ease-out will-change-transform"
            style={{
              transform: `translateX(${scrollProgress * (116.199 - 8 - 29.891)}px)`,
              backgroundImage:
                "linear-gradient(100.21deg, rgb(0, 255, 135) -28.56%, rgb(29, 111, 255) 124.97%)",
            }}
          />
        </div>

        {/* Mobile CTA — opens the official store listing instead of scrolling
            to the enquiry form */}
        <a
          href={SHEPHERD_DOWNLOAD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-[36px] shrink-0 items-center justify-center gap-[8px] rounded-[4px] py-[2px] pl-[12px] pr-[2px] text-white no-underline transition-opacity hover:opacity-95 lg:hidden"
          style={{
            backgroundImage:
              "linear-gradient(112.87deg, rgb(0, 255, 135) -28.56%, rgb(29, 111, 255) 124.97%)",
          }}
        >
          <span className="whitespace-nowrap font-display text-[12px] font-semibold leading-none text-white">
            Download Shepherd
          </span>
          <span className="flex size-[32px] shrink-0 items-center justify-center rounded-[1.684px] bg-[#121212]">
            <DecorativeIcon
              src="/assets/neo/technology/arrow-container.svg"
              className="h-[11.79px] w-[18.53px] transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </span>
        </a>
      </div>
    </section>
  );
}
