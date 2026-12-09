"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Eyebrow from "@/components/ui/Eyebrow";
import { useDraggableScroll } from "@/lib/hooks/useDraggableScroll";
import type { StrapiOverviewCard, StrapiProductOverviewSection } from "@/types/strapi";
import { useProductVariant } from "./ProductVariantContext";

interface CardVisualConfig {
  image: string;
  alt: string;
  imgClass: string;
  cardBgClass?: string;
  hasBottomGradient?: boolean;
  hasLightBorder?: boolean;
}

const CARD_VISUALS: CardVisualConfig[] = [
  {
    image: "/assets/products/overview/figma-features.png",
    alt: "Euler Storm EV features and capabilities",
    imgClass: "absolute inset-0 size-full max-w-none object-cover rounded-[16px]",
    hasBottomGradient: false,
  },
  {
    image: "/assets/products/overview/figma-shepherd.png",
    alt: "Euler Shepherd App dashboard",
    imgClass:
      "absolute left-[0.03%] top-[-2.6%] h-[106.28%] w-[99.94%] max-w-none object-cover",
    hasBottomGradient: true,
  },
  {
    image: "/assets/products/overview/figma-benefits.png",
    alt: "Benefits of Euler commercial EV",
    imgClass: "absolute inset-0 size-full max-w-none object-cover rounded-[16px]",
    hasBottomGradient: true,
  },
  {
    image: "/assets/products/overview/ideal-fleet.png",
    alt: "Fleet of Euler commercial vehicles",
    imgClass:
      "absolute inset-0 size-full max-w-none object-cover object-[42%_bottom] rounded-[16px]",
    cardBgClass: "bg-[linear-gradient(180deg,#d7e2ec_0%,#eef3f7_58%,#cfd9e3_100%)]",
    hasBottomGradient: true,
    hasLightBorder: true,
  },
  {
    image: "/assets/products/overview/figma-usecases.png",
    alt: "Loading logistics cargo into Euler truck",
    imgClass: "absolute inset-0 size-full max-w-none object-cover rounded-[16px]",
    hasBottomGradient: true,
    hasLightBorder: true,
  },
];

const FALLBACK_CARDS = [
  {
    title: "Features",
    description:
      "Designed for Indian roads, rugged for heat. Fast charging, long range, smart connectivity.",
  },
  {
    title: "Shepherd App",
    description:
      "Track battery health, trips, charging, and updates from one dashboard.",
  },
  {
    title: "Benefits",
    description:
      "Lower costs with less fuel and maintenance. Reliable, quiet, eco-friendly performance.",
  },
  {
    title: "Ideal for",
    description: "Fleet owners and transport businesses. 10 vehicles and up.",
  },
  {
    title: "Key Use Cases",
    description:
      "Ideal for last-mile delivery and fleet operations, designed for daily routes in urban areas.",
  },
];

/**
 * "{sectionTitle}" — Figma node 4859:9766
 * Horizontal frosted-glass carousel matching CustomerReviews behavior:
 * continuous desktop auto-flow (pauses on hover/drag/arrows), manual arrows & drag,
 * left-aligned spacer matching header x=80, right-edge fade, and progress pill.
 */
export default function ProductOverview({
  data,
  variantOverviewCards,
}: {
  data?: StrapiProductOverviewSection;
  variantOverviewCards?: Record<string, StrapiOverviewCard[]>;
}) {
  const variantCtx = useProductVariant();
  const allCards = data?.cards?.length ? data.cards : FALLBACK_CARDS;
  const selectedVariantName = variantCtx?.selectedVariantName;
  const perVariantCards =
    selectedVariantName && variantOverviewCards?.[selectedVariantName]?.length
      ? variantOverviewCards[selectedVariantName]
      : null;
  const variantMatchedCards =
    !perVariantCards &&
    selectedVariantName &&
    allCards.some((c) => "badge" in c && c.badge === selectedVariantName)
      ? allCards.filter((c) => "badge" in c && c.badge === selectedVariantName)
      : null;
  const baseCards = perVariantCards ?? variantMatchedCards ?? allCards;
  const displayCards = baseCards.map((cardItem, baseIdx) => ({
    cardItem: cardItem ?? FALLBACK_CARDS[baseIdx % FALLBACK_CARDS.length],
    visual: CARD_VISUALS[baseIdx % CARD_VISUALS.length],
    key: `overview-${baseIdx}-${cardItem?.title ?? "card"}`,
  }));

  const sectionTitle = data?.title || "What this vehicle is good at.";
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(true);
  const isDraggingRef = useRef(false);
  const isInteractingRef = useRef(false);
  const interactionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const updateProgress = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll > 0) {
      setScrollProgress(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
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
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      el.removeEventListener("scroll", updateProgress);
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
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Continuous desktop auto-flow matching CustomerReviews (50px/s)
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let rafId: number;
    let lastTime: number | null = null;
    let accumulator = 0;
    const speed = 50;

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
    };
  }, [updateProgress]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    pauseAutoScroll(600);
    const step = window.innerWidth >= 1024 ? 433.33 : 324;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Vehicle Overview"
      data-node-id="4859:9766"
      className="relative w-full overflow-hidden bg-white pb-[40px] pt-[32px] lg:pb-[56px] lg:pt-[42px]"
    >
      {/* Left-aligned Header */}
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[80px]">
        <div
          className="flex flex-col items-start gap-[14px] lg:gap-[16px]"
          data-node-id="4859:9767"
        >
          <div className="flex h-6 items-center">
            <Eyebrow
              label={data?.eyebrow || "Overview"}
              icons="navy"
              className="font-bold"
            />
          </div>
          <h2 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-ink sm:text-[36px] lg:text-[52px] lg:leading-[60px] lg:tracking-[-1.04px]">
            {sectionTitle}
          </h2>
        </div>
      </div>

      {/* Horizontal Auto-Flowing & Manually Driven Carousel */}
      <div className="relative mt-[24px] w-full lg:mt-[32px]">
        <div
          ref={scrollRef}
          onScroll={() => {
            if (isDraggingRef.current) pauseAutoScroll();
          }}
          className="no-scrollbar flex w-full cursor-grab snap-x snap-mandatory gap-[14px] overflow-x-auto active:cursor-grabbing lg:snap-none lg:gap-[20px]"
          data-node-id="4859:9774"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {/* Left alignment spacers mirroring header x=20 (mobile) / x=80 (desktop) */}
          <div aria-hidden className="w-[6px] shrink-0 lg:hidden" />
          <div
            aria-hidden
            className="hidden shrink-0 lg:block"
            style={{ width: "calc(max(0px, (100vw - 1440px) / 2) + 60px)" }}
          />

          {displayCards.map(({ cardItem, visual, key }) => (
            <article
              key={key}
              className={`group relative h-[350px] w-[310px] shrink-0 snap-center overflow-hidden rounded-[16px] select-none sm:h-[380px] sm:w-[360px] lg:h-[407px] lg:w-[413.333px] ${
                visual.cardBgClass || ""
              } ${visual.hasLightBorder ? "border border-[#f2f2f2]" : ""}`}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[16px]"
              >
                <Image
                  src={visual.image}
                  alt={visual.alt}
                  width={826}
                  height={814}
                  draggable={false}
                  className={`pointer-events-none transition-transform duration-500 ease-out group-hover:scale-[1.03] ${visual.imgClass}`}
                />
                {visual.hasBottomGradient && (
                  <div className="absolute inset-0 rounded-[16px] bg-gradient-to-b from-[rgba(0,0,0,0)] from-[44.003%] to-[rgba(0,0,0,0.5)] to-[87.738%]" />
                )}
              </div>

              {/* Figma ambient bottom backdrop blur */}
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-[-118.5px] left-[calc(50%-0.17px)] h-[247.371px] w-[472.982px] -translate-x-1/2 blur-[102.15px]"
              >
                <div className="absolute inset-0 bg-[rgba(0,0,0,0.2)] backdrop-blur-[16px]" />
              </div>

              {/* Bottom Frosted-Glass Text Card (Figma Highlight Info Container) */}
              <div className="absolute inset-x-[14px] bottom-[16px] z-10 flex flex-col gap-[12px] rounded-[10px] bg-[rgba(255,255,255,0.2)] p-[16px] text-white backdrop-blur-[16px] lg:inset-x-auto lg:left-[calc(50%+0.33px)] lg:w-[382px] lg:-translate-x-1/2">
                <h3 className="truncate font-sans text-[20px] font-semibold leading-normal tracking-[-0.4px] text-white">
                  {cardItem.title}
                </h3>
                <p className="font-sans text-[14px] font-normal leading-[1.5] text-white lg:line-clamp-2 lg:h-[42.156px]">
                  {cardItem.description}
                </p>
              </div>
            </article>
          ))}

          {/* Right trailing spacers */}
          <div aria-hidden className="w-[6px] shrink-0 lg:hidden" />
          <div
            aria-hidden
            className="hidden shrink-0 lg:block"
            style={{ width: "calc(max(0px, (100vw - 1440px) / 2) + 60px)" }}
          />
        </div>

        {/* Desktop Left & Right Navigation Arrows */}
        <button
          type="button"
          aria-label="Previous overview card"
          onClick={() => scrollByCard(-1)}
          data-node-id="4859:9814"
          className="hidden lg:flex absolute left-[max(24px,calc((100vw-1440px)/2+50px))] top-1/2 z-20 size-[55px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[10px] bg-[#1d6fff] text-white shadow-[0_8px_20px_rgba(29,111,255,0.3)] transition-transform hover:scale-105 active:scale-95"
        >
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" aria-hidden>
            <path
              d="M8.5 1.5L2 8L8.5 14.5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          aria-label="Next overview card"
          onClick={() => scrollByCard(1)}
          data-node-id="4859:9816"
          className="hidden lg:flex absolute right-[max(24px,calc((100vw-1440px)/2+50px))] top-1/2 z-20 size-[55px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[10px] bg-[#1d6fff] text-white shadow-[0_8px_20px_rgba(29,111,255,0.3)] transition-transform hover:scale-105 active:scale-95"
        >
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" aria-hidden>
            <path
              d="M1.5 1.5L8 8L1.5 14.5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Bottom Progress Indicator Pill (Figma 4859:9810–4859:9812) */}
      <div
        className="mt-[24px] flex w-full justify-center lg:mt-[32px]"
        data-node-id="4859:9810"
      >
        <div
          className="flex h-[20px] w-[116.199px] items-center rounded-[14.4px] bg-[rgba(204,204,204,0.5)] p-[4px]"
          data-node-id="4859:9811"
        >
          <div
            className="h-[12px] w-[29.891px] rounded-[23.04px] bg-[#121212] transition-transform duration-150 ease-out"
            data-node-id="4859:9812"
            style={{ transform: `translateX(${scrollProgress * 78.308}px)` }}
          />
        </div>
      </div>
    </section>
  );
}
