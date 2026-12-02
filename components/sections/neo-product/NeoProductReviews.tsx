"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useDraggableScroll } from "@/lib/hooks/useDraggableScroll";

interface DriverReview {
  id: string;
  image: string;
  imgClass: string;
  duration: string;
  badge: string;
  quote: string;
  name: string;
  role: string;
  rating: string;
  avatar: string;
}

const REVIEWS: DriverReview[] = [
  {
    id: "review-1",
    image: "/assets/neo/product/review-1.png",
    imgClass: "h-[112.5%] left-0 top-[-6.25%] w-full",
    duration: "02:32",
    badge: "₹41,000 saved a month",
    quote: '"14 gaadi hain. Diesel ka kharcha hi khatam ho gaya."',
    name: "Saurabh Patil",
    role: "Fleet Owner",
    rating: "4.9",
    avatar: "/assets/neo/product/review-avatar.png",
  },
  {
    id: "review-2",
    image: "/assets/neo/product/review-2.png",
    imgClass: "h-[112.5%] left-0 top-[-11.81%] w-full",
    duration: "02:32",
    badge: "₹41,000 saved a month",
    quote: '"14 gaadi hain. Diesel ka kharcha hi khatam ho gaya."',
    name: "Saurabh Patil",
    role: "Fleet Owner",
    rating: "4.9",
    avatar: "/assets/neo/product/review-avatar.png",
  },
  {
    id: "review-3",
    image: "/assets/neo/product/review-3.png",
    imgClass: "h-[112.5%] left-0 top-[-5.56%] w-full",
    duration: "02:32",
    badge: "₹41,000 saved a month",
    quote: '"14 gaadi hain. Diesel ka kharcha hi khatam ho gaya."',
    name: "Saurabh Patil",
    role: "Fleet Owner",
    rating: "4.9",
    avatar: "/assets/neo/product/review-avatar.png",
  },
  {
    id: "review-4",
    image: "/assets/neo/product/review-4.png",
    imgClass: "h-full left-0 top-0 w-full object-cover",
    duration: "02:32",
    badge: "₹41,000 saved a month",
    quote: '"14 gaadi hain. Diesel ka kharcha hi khatam ho gaya."',
    name: "Saurabh Patil",
    role: "Fleet Owner",
    rating: "4.9",
    avatar: "/assets/neo/product/review-avatar.png",
  },
  {
    id: "review-5",
    image: "/assets/neo/product/review-1.png",
    imgClass: "h-[112.5%] left-0 top-[-6.25%] w-full",
    duration: "02:32",
    badge: "₹41,000 saved a month",
    quote: '"14 gaadi hain. Diesel ka kharcha hi khatam ho gaya."',
    name: "Saurabh Patil",
    role: "Fleet Owner",
    rating: "4.9",
    avatar: "/assets/neo/product/review-avatar.png",
  },
];

/**
 * NEO Product Driver Reviews ("From the road — What other drivers say")
 * Figma node 4100:12735 (1440×797.64 desktop + responsive mobile).
 */
export default function NeoProductReviews() {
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

  // Global desktop auto-scroll (50px/s, pauses on drag/arrows only)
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
    const step = window.innerWidth >= 1024 ? 388.23 : 323;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Driver Reviews"
      data-node-id="4100:12735"
      className="relative w-full overflow-hidden bg-white py-10 sm:py-12 lg:py-[62px]"
    >
      {/* Centered Header (4100:12736) */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 sm:px-8 lg:px-[60px]">
        <div
          className="flex flex-col items-center justify-center gap-[12px] text-center lg:gap-[14px]"
          data-node-id="4100:12736"
        >
          <div className="flex items-center gap-[12px]" data-node-id="4100:12737">
            <div className="relative size-[14px] shrink-0" data-node-id="4304:8820">
              <img
                alt=""
                aria-hidden
                src="/assets/neo/product/neo-logo-icon.svg"
                className="block size-full max-w-none"
              />
            </div>
            <p
              className="font-sans text-[14px] font-normal uppercase leading-normal text-[#121212] whitespace-nowrap lg:text-[16px]"
              data-node-id="4100:12740"
            >
              From the road
            </p>
          </div>
          <h2
            className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-[#121212] sm:text-[36px] lg:text-[42px] lg:tracking-[-0.84px]"
            data-node-id="4100:12741"
          >
            What other drivers say
          </h2>
        </div>
      </div>

      {/* Horizontal Carousel (4100:12742) */}
      <div className="relative mt-[28px] w-full lg:mt-[42px]">
        <div
          ref={scrollRef}
          onScroll={() => {
            if (isDraggingRef.current) pauseAutoScroll();
          }}
          className="no-scrollbar flex w-full cursor-grab snap-x snap-mandatory gap-[14px] overflow-x-auto active:cursor-grabbing lg:snap-none lg:gap-[24px]"
          data-node-id="4100:12742"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {/* Left alignment spacers mirroring x=20 (mobile) / x=80 (desktop) */}
          <div aria-hidden className="w-[6px] shrink-0 lg:hidden" />
          <div
            aria-hidden
            className="hidden shrink-0 lg:block"
            style={{ width: "calc(max(0px, (100vw - 1440px) / 2) + 56px)" }}
          />

          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="relative aspect-[300/400] h-[413px] w-[310px] shrink-0 snap-center overflow-hidden rounded-[16px] select-none sm:h-[450px] sm:w-[337px] lg:h-[485.645px] lg:w-[364.233px] lg:rounded-[20.442px]"
            >
              {/* Background Story Image */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <img
                  alt={review.name}
                  src={review.image}
                  draggable={false}
                  className={`absolute max-w-none ${review.imgClass}`}
                />
              </div>

              {/* Bottom Dark Frosted Scrim */}
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-[-152.24px] left-[calc(50%-0.28px)] h-[316.052px] w-[604.301px] -translate-x-1/2 blur-[130.511px]"
              >
                <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-[20.442px]" />
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[230px] bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              />

              {/* Top-Left Duration Pill */}
              <div className="absolute left-[16px] top-[16px] z-10 rounded-[50px] bg-white px-[10px] py-[4px]">
                <span className="block font-sans text-[13px] font-bold leading-normal text-black lg:text-[14px]">
                  {review.duration}
                </span>
              </div>

              {/* Center Play Button */}
              <button
                type="button"
                aria-label={`Play ${review.name} testimonial`}
                className="absolute left-1/2 top-1/2 z-10 size-[48px] -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-105 lg:size-[52px]"
              >
                <img
                  alt=""
                  aria-hidden
                  src="/assets/neo/product/review-play.svg"
                  className="block size-full max-w-none"
                />
              </button>

              {/* Bottom Info Stack */}
              <div className="absolute bottom-[16px] left-[16px] right-[16px] z-10 flex flex-col items-start gap-[12px] lg:gap-[16.609px]">
                {/* Green Savings Pill */}
                <div className="flex h-[25.553px] items-center gap-[8px] rounded-[20.442px] border-[1.278px] border-[#6fcf97] bg-[rgba(111,207,151,0.24)] pl-[7.666px] pr-[15.332px] backdrop-blur-[12.776px]">
                  <img
                    alt=""
                    aria-hidden
                    src="/assets/neo/product/review-trend.svg"
                    className="size-[15.332px] -rotate-180 -scale-x-100"
                  />
                  <span className="font-sans text-[12.776px] font-bold leading-[1.15] tracking-[-0.2555px] text-white whitespace-nowrap">
                    {review.badge}
                  </span>
                </div>

                {/* Quote */}
                <p className="font-sans text-[16px] font-bold leading-normal tracking-[-0.32px] text-white lg:text-[17.887px] lg:tracking-[-0.3577px]">
                  {review.quote}
                </p>

                {/* Author Row */}
                <div className="flex items-center gap-[12px]">
                  <img
                    alt={review.name}
                    src={review.avatar}
                    className="size-[30.663px] shrink-0 rounded-full object-cover"
                  />
                  <div className="flex flex-col gap-[4px]">
                    <div className="flex items-center gap-[9px]">
                      <span className="font-sans text-[15px] font-bold leading-none text-white lg:text-[16px]">
                        {review.name}
                      </span>
                      <span className="font-sans text-[12px] font-medium leading-none text-white/50">
                        {review.role}
                      </span>
                    </div>
                    <div className="flex items-center gap-[5px]">
                      <div className="flex items-center gap-[3px]">
                        {[0, 1, 2, 3, 4].map((starIdx) => (
                          <img
                            key={starIdx}
                            alt=""
                            aria-hidden
                            src="/assets/neo/product/review-star.svg"
                            className="size-[12px]"
                          />
                        ))}
                      </div>
                      <span className="font-sans text-[10px] font-medium text-white">
                        {review.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Right trailing spacers */}
          <div aria-hidden className="w-[6px] shrink-0 lg:hidden" />
          <div
            aria-hidden
            className="hidden shrink-0 lg:block"
            style={{ width: "calc(max(0px, (100vw - 1440px) / 2) + 56px)" }}
          />
        </div>

        {/* Right-edge white fade overlay (4100:12885) */}
        <div
          aria-hidden
          data-node-id="4100:12885"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-[160px] bg-gradient-to-l from-white via-white/75 to-transparent lg:block xl:w-[210.811px]"
        />

        {/* Desktop Left & Right Arrows (4100:12886 & 4100:12888) */}
        <button
          type="button"
          aria-label="Previous driver review"
          onClick={() => scrollByCard(-1)}
          data-node-id="4100:12886"
          className="hidden lg:flex absolute left-[max(24px,calc((100vw-1440px)/2+50px))] top-1/2 z-20 size-[55px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[10px] shadow-[0_8px_20px_rgba(16,198,159,0.28)] transition-transform hover:scale-105 active:scale-95"
        >
          <img
            alt=""
            aria-hidden
            src="/assets/neo/product/review-arrow-left.svg"
            className="block size-full max-w-none rotate-180"
          />
        </button>

        <button
          type="button"
          aria-label="Next driver review"
          onClick={() => scrollByCard(1)}
          data-node-id="4100:12888"
          className="hidden lg:flex absolute right-[max(24px,calc((100vw-1440px)/2+50px))] top-1/2 z-20 size-[55px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-[10px] shadow-[0_8px_20px_rgba(29,111,255,0.28)] transition-transform hover:scale-105 active:scale-95"
        >
          <img
            alt=""
            aria-hidden
            src="/assets/neo/product/review-arrow-right.svg"
            className="block size-full max-w-none"
          />
        </button>
      </div>

      {/* Bottom Progress Indicator Pill (4100:12883–4100:12884) */}
      <div
        className="mt-[28px] flex w-full justify-center lg:mt-[42px]"
        data-node-id="4100:12883"
      >
        <div className="flex h-[20px] w-[116.199px] items-center rounded-[14.4px] bg-[#121212] p-[4px]">
          <div
            className="h-[12px] w-[29.891px] rounded-[23.04px] transition-transform duration-150 ease-out"
            data-node-id="4100:12884"
            style={{
              transform: `translateX(${scrollProgress * 78.308}px)`,
              backgroundImage:
                "linear-gradient(95deg, rgb(0, 255, 135) 15%, rgb(29, 111, 255) 115%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
