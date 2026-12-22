"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import DecorativeIcon from "@/components/ui/DecorativeIcon";
import { useDraggableScroll } from "@/lib/hooks/useDraggableScroll";

type WhyMattersCard = {
  tag: string;
  eyebrow: string;
  title: string;
  description: string;
  footnote: string;
  image: string;
  imageClassName: string;
  glow: string;
  glowWrapperClassName: string;
  glowInnerRotate: string;
  glowInnerSize: string;
};

const CARDS: WhyMattersCard[] = [
  {
    tag: "Cooling",
    eyebrow: "Heat & heavy use",
    title: "Built to keep cool.",
    description: "ArcReactor™ cooling helps manage battery and motor heat.",
    footnote: "Helps manage battery and motor heat.",
    image: "/assets/neo/technology/why-it-matters/card-1.png",
    imageClassName: "absolute h-[148.45%] left-[-104.2%] max-w-none top-[-53.63%] w-[251.37%]",
    glow: "/assets/neo/technology/why-it-matters/glow-1.svg",
    glowWrapperClassName: "bottom-[-96.59px] left-[-134.18px] h-[347.732px] w-[674.079px]",
    glowInnerRotate: "-scale-y-100 rotate-[-170.81deg]",
    glowInnerSize: "h-[248.279px] w-[642.676px]",
  },
  {
    tag: "Drivetrain",
    eyebrow: "City roads",
    title: "Power when you need it.",
    description: "A high-torque drivetrain that pulls cleanly from a standstill.",
    footnote: "Smooth, confident drive through everyday routes.",
    image: "/assets/neo/technology/why-it-matters/card-2.png",
    imageClassName: "absolute inset-0 size-full max-w-none object-cover",
    glow: "/assets/neo/technology/why-it-matters/glow-2.svg",
    glowWrapperClassName: "bottom-[-144.99px] left-[-175.72px] h-[469.272px] w-[831.916px]",
    glowInnerRotate: "-scale-y-100 rotate-[-167.19deg]",
    glowInnerSize: "h-[302.98px] w-[784.269px]",
  },
  {
    tag: "Cooling",
    eyebrow: "Heat & heavy use",
    title: "Built to keep cool.",
    description: "ArcReactor™ cooling helps manage battery and motor heat.",
    footnote: "Helps manage battery and motor heat.",
    image: "/assets/neo/technology/why-it-matters/card-3.png",
    imageClassName: "absolute h-full left-[-17.16%] max-w-none top-0 w-[119.97%] object-cover",
    glow: "/assets/neo/technology/why-it-matters/glow-1.svg",
    glowWrapperClassName: "bottom-[-96px] left-[-108px] h-[347.732px] w-[674.079px]",
    glowInnerRotate: "-scale-y-100 rotate-[-170.81deg]",
    glowInnerSize: "h-[248.279px] w-[642.676px]",
  },
  {
    tag: "Cooling",
    eyebrow: "Heat & heavy use",
    title: "Built to keep cool.",
    description: "ArcReactor™ cooling helps manage battery and motor heat.",
    footnote: "Helps manage battery and motor heat.",
    image: "/assets/neo/technology/why-it-matters/card-1.png",
    imageClassName: "absolute h-[148.45%] left-[-104.2%] max-w-none top-[-53.63%] w-[251.37%]",
    glow: "/assets/neo/technology/why-it-matters/glow-1.svg",
    glowWrapperClassName: "bottom-[-96.59px] left-[-134.18px] h-[347.732px] w-[674.079px]",
    glowInnerRotate: "-scale-y-100 rotate-[-170.81deg]",
    glowInnerSize: "h-[248.279px] w-[642.676px]",
  },
];

export default function NeoTechWhyMatters() {
  const [scrollProgress, setScrollProgress] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(true);
  const isDraggingRef = useRef(false);
  const isInteractingRef = useRef(false);
  const interactionTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Repeat collection to provide comfortable continuous auto-sliding runway (matching global carousel behavior)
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
    const step = window.innerWidth >= 1024 ? 434 : 326;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Why it matters"
      className="relative w-full overflow-hidden bg-white py-[42px] lg:py-[56px]"
      data-node-id="4257:12122"
    >
      {/* Header */}
      <div
        className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[14px] px-5 text-center sm:px-8 lg:items-start lg:px-[80px] lg:text-left"
        data-node-id="4260:13004"
      >
        <div className="flex items-center gap-[6px] lg:gap-[12px]" data-node-id="4260:13005">
          <DecorativeIcon src="/assets/neo/technology/logo.svg" className="size-[14px]" />
          <p
            className="font-sans text-[12px] font-normal uppercase leading-normal text-[#121212] lg:text-[16px]"
            data-node-id="4260:13008"
          >
            Why it matters
          </p>
        </div>

        <h2
          className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-[#121212] sm:text-[36px] lg:text-[42px] lg:tracking-[-0.84px]"
          data-node-id="4260:13009"
        >
          The technology solves real problems.
        </h2>

        <p
          className="max-w-[251px] font-sans text-[12px] font-normal leading-normal text-[#121212] sm:max-w-[420px] sm:text-[14px] lg:max-w-none lg:text-[18px]"
          data-node-id="4741:16732"
        >
          From long days to rough roads, every system has a job to do.
        </p>
      </div>

      {/* Full-bleed Cards Carousel */}
      <div className="relative mt-[32px] w-full lg:mt-[50px]">
        <div
          ref={scrollRef}
          onScroll={() => {
            if (isDraggingRef.current) {
              pauseAutoScroll();
            }
          }}
          className="no-scrollbar flex w-full cursor-grab gap-4 overflow-x-auto pb-4 snap-x snap-mandatory active:cursor-grabbing lg:snap-none"
          data-node-id="4257:12849"
        >
          {/* Left alignment spacers */}
          <div aria-hidden className="shrink-0 sm:hidden" style={{ width: "calc(20px - 16px)" }} />
          <div aria-hidden className="hidden shrink-0 sm:block lg:hidden" style={{ width: "calc(32px - 16px)" }} />
          <div
            aria-hidden
            className="hidden shrink-0 lg:block"
            style={{
              width: "calc(max(0px, (100vw - 1440px) / 2) + 80px - 16px)",
            }}
          />

          {displayCards.map((card, index) => (
            <article
              key={`${card.tag}-${index}`}
              className="relative flex h-[300px] w-[320px] shrink-0 snap-center flex-col items-start justify-between overflow-clip rounded-[12px] border-4 border-white bg-white px-[14px] pb-[18px] pt-[14px] shadow-[0px_12px_12px_0px_#219eb633] sm:w-[360px] lg:h-[386px] lg:w-[418px] lg:p-4"
            >
              {/* Background image & dark gradient */}
              <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[8px]">
                <div className="absolute inset-0 bg-white" />
                <div className="absolute inset-0 overflow-hidden">
                  <div
                    className={card.imageClassName.replace(" max-w-none", "").replace(" object-cover", "")}
                    style={{
                      backgroundImage: `url("${card.image}")`,
                      backgroundSize: card.imageClassName.includes("object-cover") ? "cover" : "100% 100%",
                      backgroundPosition: "center",
                      backgroundRepeat: "no-repeat",
                    }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent from-[63%] to-black/80 to-[74%]" />
              </div>

              {/* Bottom blur */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-[-79px] top-[276px] h-[148px] w-[522px] blur-[24.65px]"
              >
                <div className="absolute inset-0 bg-black/65 backdrop-blur-[51px]" />
              </div>

              {/* Cyan/teal radial glow */}
              <div
                aria-hidden
                className={`pointer-events-none absolute flex items-center justify-center ${card.glowWrapperClassName}`}
              >
                <div className={`flex-none ${card.glowInnerRotate}`}>
                  <div className={`relative ${card.glowInnerSize}`}>
                    <div className="absolute inset-[-64.71%_-39.89%_-19.95%_-16.74%]">
                      <DecorativeIcon src={card.glow} className="size-full" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Top pill badge */}
              <div className="relative z-10 flex items-center justify-center rounded-[50px] bg-white px-[14px] py-1 lg:px-4">
                <span className="font-sans text-[12px] font-bold uppercase leading-normal text-black lg:text-[14px]">
                  {card.tag}
                </span>
              </div>

              {/* Bottom text stack */}
              <div className="relative z-10 flex w-full flex-col items-start gap-[6px] text-white lg:gap-[10px]">
                <p className="font-sans text-[12px] font-extrabold uppercase leading-[1.15] tracking-[1.2px] opacity-80 lg:text-[14px] lg:tracking-[1.4px]">
                  {card.eyebrow}
                </p>
                <h3 className="font-display text-[20px] font-semibold leading-[1.15] tracking-[-0.4px] lg:text-[22px] lg:tracking-[-0.44px]">
                  {card.title}
                </h3>
                <p className="max-w-[270px] font-sans text-[12px] font-normal leading-normal lg:max-w-[276px] lg:text-[14px]">
                  {card.description}
                </p>
                <p className="w-full truncate font-sans text-[12px] font-semibold leading-[1.4] text-white/95 lg:font-normal lg:leading-[1.5] lg:text-white/90">
                  {card.footnote}
                </p>
              </div>

              {/* Inner highlight */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_12px_0px_#ffffff40]"
              />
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
          aria-label="Previous card"
          className="hidden lg:flex absolute left-[max(24px,calc((100vw-1440px)/2+50px))] top-1/2 z-20 size-[55px] -translate-y-1/2 cursor-pointer items-center justify-center transition-transform hover:scale-105 active:scale-95"
          data-node-id="4992:17203"
        >
          <span className="-scale-y-100 rotate-180 block size-[55px]">
            <DecorativeIcon src="/assets/neo/technology/why-it-matters/arrow-left.svg" className="size-full" />
          </span>
        </button>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={() => stepScroll(1)}
          aria-label="Next card"
          className="hidden lg:flex absolute right-[max(24px,calc((100vw-1440px)/2+50px))] top-1/2 z-20 size-[55px] -translate-y-1/2 cursor-pointer items-center justify-center transition-transform hover:scale-105 active:scale-95"
          data-node-id="4992:17205"
        >
          <DecorativeIcon src="/assets/neo/technology/why-it-matters/arrow-right.svg" className="size-full" />
        </button>
      </div>

      {/* Carousel Progress Indicator Pill */}
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-center pt-4 lg:pt-6">
        <div
          role="progressbar"
          aria-label="Why it matters scroll progress"
          aria-valuenow={Math.round(scrollProgress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="flex h-5 w-[116.2px] items-center rounded-[14.4px] bg-[#121212] p-1"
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
      </div>
    </section>
  );
}
