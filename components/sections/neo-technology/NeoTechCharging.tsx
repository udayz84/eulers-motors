"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type ChargingCard = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageClassName: string;
};

const CHARGING_CARDS: ChargingCard[] = [
  {
    eyebrow: "Home",
    title: "Charge overnight.",
    description: "Plug in at home and start the day ready to go.",
    image: "/assets/neo/technology/charging/home.png",
    imageClassName:
      "absolute h-[118.73%] left-[-88.2%] max-w-none top-[-18.75%] w-[188.24%] md:h-[128.18%] md:left-[-102.58%] md:top-[-22.93%] md:w-[202.62%]",
  },
  {
    eyebrow: "Depot / Work",
    title: "Charge while you park.",
    description: "Use your work location to get ready for the next route.",
    image: "/assets/neo/technology/charging/depot.png",
    imageClassName:
      "absolute h-full left-[-17.94%] max-w-none top-0 w-[127.25%] md:h-[99.9%] md:left-[-19.13%] md:top-[0.04%] md:w-[126.74%]",
  },
  {
    eyebrow: "Public",
    title: "Charge when you’re out.",
    description: "Find a public charging point when your route takes you away from home.",
    image: "/assets/neo/technology/charging/public.png",
    imageClassName:
      "absolute h-[104.29%] left-[-15.91%] max-w-none top-[-6.91%] w-[154.74%] md:h-[101.48%] md:left-[-12.19%] md:top-[-0.75%] md:w-[150.11%]",
  },
];

export default function NeoTechCharging() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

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

  useEffect(() => {
    updateProgress();
    window.addEventListener("resize", updateProgress);
    return () => window.removeEventListener("resize", updateProgress);
  }, [updateProgress]);

  return (
    <section
      aria-label="Charging"
      className="w-full bg-white pb-[32px] pt-[42px] lg:px-[80px] lg:pb-[56px] lg:pt-[42px]"
      data-node-id="4257:12217"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-[24px] lg:gap-[32px]">
        {/* Header */}
        <div
          className="flex max-w-[353px] flex-col items-center justify-center gap-[14px] px-5 text-center sm:max-w-[520px] lg:max-w-none lg:px-0"
          data-node-id="4257:12218"
        >
          <div className="flex items-center gap-[6px] lg:gap-[12px]" data-node-id="4257:12219">
            <img
              src="/assets/neo/technology/logo.svg"
              alt=""
              width={14}
              height={14}
              className="size-[14px] shrink-0"
            />
            <p
              className="font-sans text-[12px] font-normal uppercase leading-normal text-[#121212] lg:text-[16px]"
              data-node-id="4257:12222"
            >
              Charging
            </p>
          </div>

          <h2
            className="max-w-[260px] font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-[#121212] sm:max-w-none sm:text-[36px] lg:text-[42px] lg:tracking-[-0.84px]"
            data-node-id="4257:12223"
          >
            Three ways to keep moving.
          </h2>

          <p
            className="font-sans text-[12px] font-normal leading-normal text-[#121212] sm:text-[14px] lg:text-[18px]"
            data-node-id="4260:13031"
          >
            Charge where it works best for your day.
          </p>
        </div>

        {/* Mobile/Tablet horizontal snap carousel (< lg) / Desktop 3-col grid (>= lg) */}
        <div
          ref={scrollRef}
          onScroll={updateProgress}
          className="no-scrollbar flex w-full gap-[12px] overflow-x-auto px-5 snap-x snap-mandatory sm:gap-[16px] sm:px-8 lg:grid lg:grid-cols-3 lg:gap-[20px] lg:overflow-visible lg:px-0"
          data-node-id="4257:12224"
        >
          {CHARGING_CARDS.map((card) => (
            <article
              key={card.eyebrow}
              className="relative h-[320px] w-[324px] shrink-0 snap-center overflow-clip rounded-[12.58px] sm:h-[360px] sm:w-[340px] lg:h-[407px] lg:w-full lg:shrink lg:rounded-[16px]"
            >
              {/* Photo */}
              <img
                src={card.image}
                alt={card.eyebrow}
                className={`pointer-events-none select-none ${card.imageClassName}`}
              />

              {/* Bottom readability gradient */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-[44%] to-black/65 to-[88%]"
              />

              {/* Frosted glass info box */}
              <div className="absolute inset-x-3 bottom-3 flex flex-col items-start gap-[6px] rounded-[8px] border border-white/15 bg-white/20 p-3 text-white backdrop-blur-[14px] md:inset-x-4 md:bottom-4 md:gap-[10px] md:rounded-[10px] md:p-4 md:backdrop-blur-[16px]">
                <p className="font-sans text-[12px] font-extrabold uppercase leading-[1.15] tracking-[1.2px] text-white/85 lg:text-[14px] lg:tracking-[1.4px]">
                  {card.eyebrow}
                </p>
                <h3 className="font-sans text-[16px] font-bold leading-normal tracking-[-0.32px] text-white md:text-[18px] md:font-semibold lg:text-[20px] lg:tracking-[-0.4px]">
                  {card.title}
                </h3>
                <p className="font-sans text-[12px] font-normal leading-[1.5] text-white/95 md:text-[13px] lg:text-[14px]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile/Tablet progress indicator pill */}
        <div
          role="progressbar"
          aria-label="Charging options scroll progress"
          aria-valuenow={Math.round(scrollProgress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="flex h-[20px] w-[116.2px] items-center rounded-[14.4px] bg-[#121212] p-[4px] lg:hidden"
          data-node-id="4889:14675"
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
