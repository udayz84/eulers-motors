"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import CarouselArrows from "../ui/CarouselArrows";
import { useDraggableScroll } from "@/lib/hooks/useDraggableScroll";
import type { StrapiAboutTimelineSection, StrapiTimelineMilestone } from "@/types/strapi";
import { mediaUrl } from "@/lib/strapi/client";

const YEARS = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];

/* Card image = 642.09×354.531 rounded-left, CSS background layers transcribed
   from Figma (image order: last background paints underneath). */
const CARD_BG_BASE =
  "url('/assets/timeline/timeline-2.png') -99.486px 0 / 130.973% 135.138% no-repeat, url('/assets/timeline/timeline-1.png') 0.151px -190.305px / 99.953% 234.094% no-repeat, #D9D9D9";
const CARD_BG_TOP =
  "url('/assets/timeline/timeline-3.png') 0 0 / 100% 185.99% no-repeat, " + CARD_BG_BASE;

const BASE_ITEMS = [
  {
    year: "2018",
    title: "One thousand vehicles at work.",
    descLine1: "Enough data from enough routes to design the",
    descLine2: "next one with confidence.",
    badges: ["CCS2", "60 kW", "4 of 6 free"],
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    background: CARD_BG_BASE,
  },
  {
    year: "2020",
    title: "One thousand vehicles at work.",
    descLine1: "Enough data from enough routes to design the",
    descLine2: "next one with confidence.",
    badges: ["CCS2", "60 kW", "4 of 6 free"],
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    background: CARD_BG_TOP,
  },
  {
    year: "2022",
    title: "One thousand vehicles at work.",
    descLine1: "Enough data from enough routes to design the",
    descLine2: "next one with confidence.",
    badges: ["CCS2", "60 kW", "4 of 6 free"],
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    background: CARD_BG_BASE,
  },
  {
    year: "2024",
    title: "One thousand vehicles at work.",
    descLine1: "Enough data from enough routes to design the",
    descLine2: "next one with confidence.",
    badges: ["CCS2", "60 kW", "4 of 6 free"],
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    background: CARD_BG_TOP,
  },
  {
    year: "2025",
    title: "One thousand vehicles at work.",
    descLine1: "Enough data from enough routes to design the",
    descLine2: "next one with confidence.",
    badges: ["CCS2", "60 kW", "4 of 6 free"],
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    background: CARD_BG_BASE,
  },
  {
    year: "2026",
    title: "One thousand vehicles at work.",
    descLine1: "Enough data from enough routes to design the",
    descLine2: "next one with confidence.",
    badges: ["CCS2", "60 kW", "4 of 6 free"],
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    background: CARD_BG_TOP,
  },
];

function parseBadges(raw?: string[] | string): string[] {
  if (Array.isArray(raw)) return raw.filter(Boolean);
  if (typeof raw === "string") {
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

export interface TimelineProps {
  sectionData?: StrapiAboutTimelineSection;
  milestones?: StrapiTimelineMilestone[];
}

/**
 * Timeline section (Figma desktop: 3530:16872, mobile: 2929-14952).
 * Interactive timeline with year selection and milestone cards.
 * Supports year-pill jump, click-and-drag scrolling, and blue navigation
 * arrows with boundary auto-hide (no desktop auto-scroll).
 */
export default function Timeline({ sectionData, milestones }: TimelineProps = {}) {
  const eyebrow = sectionData?.eyebrow || "Timeline";
  const title = sectionData?.title || "Milestones That\nShaped Euler";
  const titleLines = title.includes("\n")
    ? title.split("\n")
    : title === "Milestones That Shaped Euler"
      ? ["Milestones That ", "Shaped Euler"]
      : [title];
  const description =
    sectionData?.description ||
    "Euler Motors is an Indian electric vehicle company focused on building reliable commercial vehicles for businesses that move India every day.";

  const items =
    milestones && milestones.length > 0
      ? milestones.map((m, idx) => {
        const descLines = (m.description || "").split("\n");
        const desktopImg = mediaUrl(m.desktopImage || m.mobileImage);
        const fallbackBg = idx % 2 === 0 ? CARD_BG_BASE : CARD_BG_TOP;
        const isDefaultTimelineAsset =
          !desktopImg ||
          desktopImg.includes("timeline-1") ||
          desktopImg.includes("timeline-2") ||
          desktopImg.includes("timeline-3");

        return {
          year: String(m.year),
          title: m.title,
          descLine1: descLines[0] || "",
          descLine2: descLines.slice(1).join(" "),
          badges: parseBadges(m.badges),
          mobileImage: mediaUrl(m.mobileImage || m.desktopImage, "/assets/timeline/mobile-timeline-1.png"),
          background: isDefaultTimelineAsset
            ? fallbackBg
            : `url('${desktopImg}') center / cover no-repeat, #D9D9D9`,
        };
      })
      : BASE_ITEMS;

  const years = Array.from(new Set(items.map((item) => Number(item.year)).filter(Boolean)));
  const activeYears = years.length > 0 ? years : YEARS;

  const [selectedYear, setSelectedYear] = useState(
    activeYears[0] ?? 2018
  );
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileScrollProgress, setMobileScrollProgress] = useState(0);

  const scrollRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const mobileYearRowRef = useRef<HTMLDivElement>(null);
  const scrollTargetRef = useRef<{ row: HTMLDivElement; left: number; timer: number } | null>(null);

  const getActiveYearFromRow = useCallback((row: HTMLDivElement): number | null => {
    const cards = Array.from(row.querySelectorAll<HTMLElement>("article[data-year]"));
    if (cards.length === 0) return null;

    const max = row.scrollWidth - row.clientWidth;
    if (max > 0 && row.scrollLeft >= max - 8) {
      const lastYear = Number(cards[cards.length - 1].dataset.year);
      return Number.isFinite(lastYear) ? lastYear : null;
    }

    const baseLeft = cards[0].offsetLeft;
    let closestYear: number | null = null;
    let minDiff = Infinity;

    for (const card of cards) {
      const cardPos = card.offsetLeft - baseLeft;
      const diff = Math.abs(cardPos - row.scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        const yr = Number(card.dataset.year);
        if (Number.isFinite(yr)) closestYear = yr;
      }
    }

    return closestYear;
  }, []);

  const syncFromRow = useCallback(
    (row: HTMLDivElement, setProgress: (v: number) => void, isMobileRow = false) => {
      const max = row.scrollWidth - row.clientWidth;
      setProgress(max > 0 ? Math.min(1, Math.max(0, row.scrollLeft / max)) : 0);

      // Don't flicker intermediate years while smooth-scrolling to a clicked year pill
      const pending = scrollTargetRef.current;
      if (pending && pending.row === row) {
        if (Math.abs(row.scrollLeft - pending.left) <= 4) {
          window.clearTimeout(pending.timer);
          scrollTargetRef.current = null;
        } else {
          return;
        }
      }

      const activeYr = getActiveYearFromRow(row);
      if (activeYr !== null) {
        setSelectedYear((prev) => (prev === activeYr ? prev : activeYr));
        if (isMobileRow && mobileYearRowRef.current) {
          const pill = mobileYearRowRef.current.querySelector<HTMLElement>(
            `button[data-year="${activeYr}"]`
          );
          if (pill) {
            const yrRow = mobileYearRowRef.current;
            const target = pill.offsetLeft - (yrRow.clientWidth - pill.offsetWidth) / 2;
            yrRow.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
          }
        }
      }
    },
    [getActiveYearFromRow]
  );

  const updateProgress = useCallback(() => {
    if (scrollRef.current) {
      syncFromRow(scrollRef.current, setScrollProgress, false);
    }
  }, [syncFromRow]);

  const updateMobileProgress = useCallback(() => {
    if (mobileScrollRef.current) {
      syncFromRow(mobileScrollRef.current, setMobileScrollProgress, true);
    }
  }, [syncFromRow]);

  const clearScrollTarget = useCallback(() => {
    if (scrollTargetRef.current) {
      window.clearTimeout(scrollTargetRef.current.timer);
      scrollTargetRef.current = null;
    }
  }, []);

  useDraggableScroll(scrollRef, {
    onDragStart: clearScrollTarget,
    onDragEnd: () => {
      updateProgress();
    },
  });

  // Track initial scroll progress and attach resize/scroll sync for desktop & mobile
  useEffect(() => {
    const desktopRow = scrollRef.current;
    const mobileRow = mobileScrollRef.current;

    if (desktopRow) {
      const max = desktopRow.scrollWidth - desktopRow.clientWidth;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, desktopRow.scrollLeft / max)) : 0);
      desktopRow.addEventListener("scroll", updateProgress, { passive: true });
    }
    if (mobileRow) {
      const max = mobileRow.scrollWidth - mobileRow.clientWidth;
      setMobileScrollProgress(max > 0 ? Math.min(1, Math.max(0, mobileRow.scrollLeft / max)) : 0);
      mobileRow.addEventListener("scroll", updateMobileProgress, { passive: true });
    }

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        updateProgress();
      } else {
        updateMobileProgress();
      }
    };
    window.addEventListener("resize", onResize);

    return () => {
      desktopRow?.removeEventListener("scroll", updateProgress);
      mobileRow?.removeEventListener("scroll", updateMobileProgress);
      window.removeEventListener("resize", onResize);
      if (scrollTargetRef.current) {
        window.clearTimeout(scrollTargetRef.current.timer);
      }
    };
  }, [updateProgress, updateMobileProgress]);

  const scrollToYear = (year: number) => {
    setSelectedYear(year);
    const isDesktop = typeof window !== "undefined" && window.innerWidth >= 1024;
    const row = isDesktop ? scrollRef.current : mobileScrollRef.current;
    if (!row) return;

    const cards = Array.from(row.querySelectorAll<HTMLElement>("article[data-year]"));
    const targetCard = cards.find((card) => Number(card.dataset.year) === year);
    if (!targetCard || cards.length === 0) return;

    const max = Math.max(0, row.scrollWidth - row.clientWidth);
    const targetLeft = Math.min(max, Math.max(0, targetCard.offsetLeft - cards[0].offsetLeft));

    if (scrollTargetRef.current) {
      window.clearTimeout(scrollTargetRef.current.timer);
    }
    const timer = window.setTimeout(() => {
      scrollTargetRef.current = null;
    }, 800);
    scrollTargetRef.current = { row, left: targetLeft, timer };

    row.scrollTo({
      left: targetLeft,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="relative overflow-hidden"
      aria-label="Timeline"
    >
      {/* Mobile Layout */}
      <div className="relative px-5 sm:px-8 py-[42px] sm:py-[52px] lg:hidden" style={{ backgroundImage: "linear-gradient(0deg, rgb(4, 18, 49) 0%, rgb(4, 18, 49) 100%), linear-gradient(0deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.4) 100%), linear-gradient(272deg, rgb(14, 47, 109) -63.51%, rgb(29, 111, 255) 87.23%)" }}>
        <div className="mx-auto flex w-full max-w-[680px] flex-col gap-[31px] items-start">
          {/* Header */}
          <div className="flex flex-col gap-[14px] w-full max-w-[680px]">
            {/* Eyebrow */}
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
              <div className="absolute h-[16px] left-[3.43px] top-[0.33px] w-[116.978px] overflow-hidden">
                <Image
                  src="/assets/timeline/mobile-rect-1.svg"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
              <div className="h-[16px] relative shrink-0 w-[14.794px] overflow-hidden">
                <Image
                  src="/assets/timeline/mobile-rect-2.svg"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
              <p className="font-sans font-bold leading-normal relative shrink-0 text-[12px] text-white tracking-[0.6px] uppercase whitespace-nowrap">
                {eyebrow}
              </p>
            </div>
            <h2 className="font-display text-[28px] sm:text-[36px] font-semibold leading-[1.15] tracking-[-0.56px] text-white w-full">
              {titleLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="font-sans font-normal leading-normal text-[12px] sm:text-[14px] text-white">
              {description}
            </p>
          </div>

          {/* Year Buttons — moveable (horizontal scroll) */}
          <div
            ref={mobileYearRowRef}
            className="no-scrollbar flex overflow-x-auto -mx-5 sm:-mx-8 w-[calc(100%+40px)] sm:w-[calc(100%+64px)] gap-[12px] px-5 sm:px-8"
          >
            {activeYears.map((year) => (
              <button
                key={year}
                type="button"
                data-year={year}
                onClick={() => scrollToYear(year)}
                className={`backdrop-blur-[7.619px] border-[0.762px] border-solid content-stretch flex h-[32px] sm:h-[36px] items-center justify-center px-[14px] sm:px-[18px] relative rounded-[24.381px] shrink-0 ${selectedYear === year
                    ? "bg-white border-[rgba(18,18,18,0.5)]"
                    : "bg-black border-[rgba(255,255,255,0.1)]"
                  }`}
              >
                <span className="font-display text-[12px] sm:text-[14px] font-semibold leading-none not-italic whitespace-nowrap" style={{ color: selectedYear === year ? "rgb(18,18,18)" : "white" }}>
                  {year}
                </span>
              </button>
            ))}
          </div>

          {/* Cards — moveable */}
          <div
            ref={mobileScrollRef}
            className="no-scrollbar flex overflow-x-auto -mx-5 sm:-mx-8 w-[calc(100%+40px)] sm:w-[calc(100%+64px)] gap-[12px] sm:gap-[16px] px-5 sm:px-8"
          >
            {items.map((item, idx) => (
              <article
                key={`mobile-${item.year}-${idx}`}
                data-year={item.year}
                className="border border-white/20 bg-[rgba(255,255,255,0.04)] content-stretch flex flex-col gap-[10px] items-start overflow-clip pb-[11px] pt-[252px] sm:pt-[295px] px-[12px] sm:px-[16px] relative rounded-[12px] shrink-0 w-[353px] sm:w-[420px]"
              >
                <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
                  <p className="font-display text-[42px] sm:text-[48px] font-semibold leading-[1.15] tracking-[-0.84px] text-white whitespace-nowrap">
                    {item.year}
                  </p>
                  <p className="font-display text-[18px] sm:text-[20px] font-semibold leading-[1.15] tracking-[-0.36px] text-white whitespace-nowrap">
                    {item.title}
                  </p>
                  <div className="font-sans font-normal leading-[0] min-w-full relative shrink-0 text-[12px] sm:text-[14px] text-white w-[min-content]">
                    <p className="leading-[normal] mb-0">{item.descLine1}</p>
                    {item.descLine2 && <p className="leading-[normal]">{item.descLine2}</p>}
                  </div>
                  <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
                    {item.badges.map((badge, bIdx) => (
                      <div key={bIdx} className="bg-[#d4dbec] content-stretch flex flex-col items-start px-[10px] sm:px-[14px] py-[4px] sm:py-[6px] relative rounded-[50px] shrink-0">
                        <div className="font-sans font-bold justify-center leading-[0] relative shrink-0 text-[12px] sm:text-[13px] text-black whitespace-nowrap">
                          <p className="leading-[normal]">{badge}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute h-[235.284px] sm:h-[280px] left-0 top-0 w-full">
                  <div aria-hidden className="absolute inset-0 pointer-events-none">
                    <div className="absolute bg-[#d9d9d9] inset-0" />
                    <div className="absolute inset-0 overflow-hidden">
                      <Image
                        src={item.mobileImage}
                        alt=""
                        fill
                        className="h-[234.09%] left-[0.02%] top-[-53.68%] w-[99.95%] object-cover"
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination Dots (Mobile) */}
          <div className="bg-[rgba(204,204,204,0.2)] content-stretch flex flex-col h-[20px] items-start justify-center p-[4px] relative rounded-[14.4px] self-center shrink-0 w-[116.199px]">
            <div
              className="bg-white relative h-[12px] w-[29.891px] rounded-[23.04px]"
              style={{ transform: `translateX(${mobileScrollProgress * 78.308}px)` }}
            />
          </div>
        </div>
      </div>

      {/* Desktop Layout — edge-to-edge full width so cards bleed smoothly without cutting */}
      <div
        className="relative hidden lg:block overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(0deg, rgb(4, 18, 49) 0%, rgb(4, 18, 49) 100%), linear-gradient(0deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.4) 100%), linear-gradient(272deg, rgb(14, 47, 109) -63.51%, rgb(29, 111, 255) 87.23%)",
        }}
      >
        {/* Header Row (Centered 1440 container) */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-[80px] pt-[60px] pb-[42px]">
          <div className="flex w-full flex-col items-center gap-4 text-center">
            {/* Eyebrow */}
            <div className="relative inline-flex items-center gap-[6px]">
              <div className="absolute h-[20.355px] left-[3.43px] top-0 w-[148.821px] overflow-hidden">
                <Image
                  src="/assets/timeline/desktop-rect-1.svg"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
              <div className="h-[20.355px] relative shrink-0 w-[18.821px] overflow-hidden">
                <Image
                  src="/assets/timeline/desktop-rect-2.svg"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
              <p className="relative shrink-0 font-sans text-[14px] font-bold uppercase leading-normal tracking-[0.7px] text-white">
                {eyebrow}
              </p>
            </div>
            {/* Title */}
            <h2 className="font-display text-[52px] font-semibold leading-[1.15] tracking-[-1.04px] text-white text-center">
              {title}
            </h2>
            {/* Description */}
            <p className="max-w-[580px] font-sans text-[16px] font-normal leading-normal text-white text-center">
              {description}
            </p>
            {/* Year selector pills */}
            <div className="mt-2 flex min-w-0 flex-nowrap items-center justify-center gap-[10px]">
              {activeYears.map((year) => (
                <button
                  key={year}
                  type="button"
                  onClick={() => scrollToYear(year)}
                  className={`backdrop-blur-[7.619px] border-[0.762px] border-solid flex h-[38px] items-center justify-center px-[12px] relative rounded-[24.381px] shrink-0 transition-colors ${selectedYear === year
                      ? "bg-white border-[rgba(18,18,18,0.5)]"
                      : "bg-black border-[rgba(255,255,255,0.1)]"
                    }`}
                >
                  <span
                    className="font-display text-[15px] font-semibold leading-none not-italic whitespace-nowrap"
                    style={{ color: selectedYear === year ? "rgb(18,18,18)" : "white" }}
                  >
                    {year}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Full-width Carousel Track Container */}
        <div className="relative w-full">
          <div
            id="timeline-snap-row"
            ref={scrollRef}
            className="no-scrollbar flex w-full gap-[20px] items-center overflow-x-auto cursor-grab active:cursor-grabbing select-none"
          >
            {/* Left gutter spacer so first card starts lined up with 1440px grid! */}
            <div
              aria-hidden
              className="shrink-0"
              style={{ width: "max(32px, calc((100vw - 1440px) / 2 + 80px))" }}
            />

            {items.map((card, idx) => (
              <article
                key={`${card.year}-${idx}`}
                data-year={card.year}
                className="border border-white/20 bg-[rgba(255,255,255,0.04)] flex gap-[24px] h-[354.531px] items-start overflow-clip relative rounded-[12px] shrink-0 w-[995px] select-none"
              >
                <div
                  aria-hidden
                  className="h-[354.531px] shrink-0 w-[642.09px] rounded-l-[12px]"
                  style={{ background: card.background }}
                />
                <div className="flex flex-col h-full items-start justify-between py-[20px] relative min-w-0 flex-1">
                  <p className="font-display text-[42px] font-semibold leading-[1.15] not-italic text-white tracking-[-0.84px] w-full">
                    {card.year}
                  </p>
                  <div className="flex flex-col gap-[12px] items-start relative shrink-0 w-full">
                    <p className="font-display text-[20px] font-semibold leading-[1.15] not-italic text-white tracking-[-0.4px]">
                      {card.title}
                    </p>
                    <div className="font-sans font-normal min-w-full text-[14px] text-white">
                      <p className="leading-[normal] mb-0">{card.descLine1}</p>
                      {card.descLine2 && <p className="leading-[normal]">{card.descLine2}</p>}
                    </div>
                    <div className="flex flex-wrap gap-x-[10px] gap-y-[8px] items-center relative shrink-0">
                      {card.badges.map((badge, bIdx) => (
                        <div
                          key={bIdx}
                          className="bg-[#d4dbec] flex flex-col items-start px-[10px] py-[4px] relative rounded-[50px] shrink-0"
                        >
                          <span className="font-sans font-bold leading-normal text-[12px] text-black whitespace-nowrap">
                            {badge}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {/* Right end spacer */}
            <div
              aria-hidden
              className="shrink-0"
              style={{ width: "max(32px, calc((100vw - 1440px) / 2 + 80px))" }}
            />
          </div>

          {/* Right-edge fade */}
          <div
            aria-hidden
            className="pointer-events-none absolute right-0 top-0 bottom-0 z-[5] h-full w-[210.811px]"
            style={{
              background:
                "linear-gradient(270deg, #041231 0%, rgba(4, 18, 49, 0.00) 100%)",
            }}
          />

          {/* Blue Navigation Arrows with boundary auto-hide */}
          <CarouselArrows
            rowId="timeline-snap-row"
            label="milestones timeline"
            variant="blue"
            onStep={clearScrollTarget}
          />
        </div>

        {/* Progress Indicator Pill */}
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-center pt-8 pb-[60px]">
          <div
            role="progressbar"
            aria-label="Timeline scroll progress"
            aria-valuenow={Math.round(scrollProgress * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            className="flex h-5 w-[116.2px] items-center rounded-[14.4px] bg-white/20 p-1"
          >
            <div
              className="h-full w-[29.891px] rounded-[23.04px] bg-white transition-transform duration-75 ease-out will-change-transform"
              style={{
                transform: `translateX(${scrollProgress * 78.308}px)`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
