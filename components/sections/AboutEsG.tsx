"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import Eyebrow from "../ui/Eyebrow";
import type { StrapiAboutEsgSection } from "@/types/strapi";
import { DEFAULT_ABOUT_PAGE } from "@/lib/strapi/defaults/about";
import { mediaUrl } from "@/lib/strapi/client";

export interface AboutEsGProps {
  data?: StrapiAboutEsgSection;
}

/**
 * ESG in action section (desktop Figma 3537:18846 · mobile 2937:15792).
 * "Building a Better Tomorrow" — ESG tab pills (Environment active), the
 * photo card with headline/description and the 480M km · 1,000+ · 40 cities
 * stat row split by hairlines, and the 01/02/03 impact cards (mobile keeps
 * two in a snap row with the pill indicator).
 */
export default function AboutEsG({ data }: AboutEsGProps = {}) {
  const fallback = DEFAULT_ABOUT_PAGE.esgSection!;
  const eyebrow = data?.eyebrow || fallback.eyebrow || "Esg in Action";
  const title = data?.title || "Building a Better\nTomorrow";
  const description = data?.description || fallback.description || "";
  const tabs = data?.tabs && data.tabs.length > 0 ? data.tabs : fallback.tabs!;

  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = activeIndex < tabs.length ? activeIndex : 0;
  const activeTab = tabs[safeIndex] || tabs[0];
  const photoUrl = mediaUrl(activeTab?.image, "/assets/about-euler/esg-photo.png");
  const stats = activeTab?.stats || [];
  const cards = activeTab?.cards || [];

  return (
    <section className="esg-bg py-10 lg:py-8 xl:py-9" aria-label="ESG in action">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 sm:gap-7 px-5 sm:px-8 lg:gap-7 xl:gap-8 lg:px-14 xl:px-20">
        {/* Header */}
        <div className="flex flex-col items-start gap-3 lg:items-center lg:gap-2 lg:pb-1 lg:text-center">
          <Eyebrow dark label={eyebrow} />
          <h2 className="whitespace-pre-line font-display text-[28px] sm:text-[34px] font-semibold leading-[1.12] tracking-[-0.56px] text-white lg:max-w-[720px] lg:text-[38px] xl:text-[44px] lg:tracking-[-0.88px]">
            {title}
          </h2>
          <p className="text-[12px] sm:text-[14px] font-normal leading-[1.45] text-white/90 lg:max-w-[680px] lg:text-[14px] xl:text-[15px]">
            {description}
          </p>
        </div>

        {/* Photo + statement/stats */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-8 xl:gap-[42px]">
          <div className="relative h-[220px] sm:h-[300px] w-full shrink-0 overflow-hidden rounded-[12px] lg:h-[268px] lg:w-[48%] xl:h-[296px] xl:w-[590px]">
            <Image
              key={`photo-${safeIndex}-${photoUrl}`}
              src={photoUrl}
              alt={activeTab?.headline || "Euler electric commercial vehicle on a delivery route"}
              fill
              sizes="(min-width: 1024px) 590px, 353px"
              className="animate-esg-photo object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"
            />
            <div
              key={`badge-${safeIndex}`}
              className="animate-esg-enter pointer-events-none absolute bottom-3 left-3 sm:bottom-4 sm:left-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/55 px-3 py-1.5 backdrop-blur-md"
            >
              <span className="size-2 rounded-full bg-[#4d8eff]" aria-hidden />
              <span className="font-display text-[12px] font-semibold tracking-wide text-white">
                {`0${safeIndex + 1}`} · {activeTab?.tabTitle}
              </span>
            </div>
          </div>

          <div className="flex w-full flex-col gap-5 lg:min-h-[268px] xl:min-h-[296px] lg:justify-between lg:gap-3">
            <div className="flex flex-col gap-4 lg:gap-4 xl:gap-5">
              {/* ESG focus areas tabs */}
              <div className="flex w-full gap-2.5 sm:gap-3 lg:w-auto lg:justify-start lg:gap-3" role="tablist" aria-label="ESG focus areas">
                {tabs.map((t, index) => {
                  const active = index === safeIndex;
                  return (
                    <button
                      key={t.id || t.tabTitle}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveIndex(index)}
                      className={`flex h-8 sm:h-9 flex-1 items-center justify-center whitespace-nowrap rounded-[24.381px] px-3.5 font-display text-[12px] sm:text-[14px] font-semibold leading-none cursor-pointer transition-all duration-300 ease-out lg:flex-none lg:h-[38px] lg:px-5 lg:text-[14px] xl:text-[15px] ${active
                          ? "border-[0.641px] border-white bg-white text-ink shadow-[0_4px_14px_rgba(255,255,255,0.22)]"
                          : "border-[0.762px] border-white/15 bg-black/75 text-white/85 backdrop-blur-[7.619px] hover:border-white/35 hover:bg-black hover:text-white"
                        }`}
                    >
                      {t.tabTitle}
                    </button>
                  );
                })}
              </div>

              <div
                key={`copy-${safeIndex}`}
                role="tabpanel"
                aria-label={activeTab?.tabTitle}
                className="animate-esg-enter flex flex-col gap-1.5 xl:gap-2"
              >
                <h3 className="font-display text-[18px] sm:text-[22px] font-semibold leading-[1.18] tracking-[-0.36px] text-white lg:text-[24px] xl:text-[28px] xl:tracking-[-0.56px]">
                  {activeTab?.headline}
                </h3>
                <p className="text-[12px] sm:text-[14px] font-normal leading-[1.45] text-white/90 lg:text-[14px] xl:text-[16px]">
                  {activeTab?.summary}
                </p>
              </div>
            </div>

            <div
              key={`stats-${safeIndex}`}
              className="animate-esg-enter flex items-start justify-between pt-1"
              style={{ animationDelay: "100ms" }}
            >
              {stats.map((s, i) => (
                <Fragment key={`${s.label}-${i}`}>
                  {i > 0 && (
                    <div className="flex flex-1 items-center justify-center self-stretch px-3 xl:px-4">
                      <span aria-hidden className="block h-[44px] xl:h-[52px] w-px bg-white/40" />
                    </div>
                  )}
                  <div className="flex flex-col gap-[2px] text-white">
                    <p className="font-display text-[22px] sm:text-[26px] font-semibold leading-[1.15] tracking-[-0.48px] whitespace-nowrap lg:text-[28px] xl:text-[32px] xl:tracking-[-0.64px]">
                      {s.value}{" "}
                      {s.unit && (
                        <span
                          className={`font-medium text-[14px] leading-[1.15] lg:text-[16px] xl:text-[18px] ${s.unit.toLowerCase() === "cities" ? "tracking-[-0.32px] lg:tracking-[-0.36px]" : ""
                            }`}
                        >
                          {s.unit}
                        </span>
                      )}
                    </p>
                    <p className="max-w-[165px] text-[12px] sm:text-[13px] font-normal leading-[1.3] text-white/85 lg:text-[13px] xl:text-[14px]">{s.label}</p>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Impact cards — desktop row of 3 · mobile snap row of 2 + indicator */}
        <div className="flex flex-col gap-4 lg:gap-0">
          <div className="snap-row -mx-5 sm:-mx-8 gap-2.5 sm:gap-4 px-5 sm:px-8 scroll-px-5 sm:scroll-px-8 lg:mx-0 lg:gap-4 xl:gap-5 lg:items-stretch lg:overflow-visible lg:px-0 lg:scroll-px-0">
            {cards.map((card, i) => (
              <article
                key={`${safeIndex}-${card.id || card.number}-${i}`}
                style={{ animationDelay: `${60 + i * 80}ms` }}
                className="animate-esg-card w-[247px] sm:w-[280px] shrink-0 rounded-[8px] border border-white/20 bg-white/[0.09] p-4 sm:p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.13] lg:flex lg:min-w-px lg:w-auto lg:flex-[1_0_0] lg:items-start lg:p-4 xl:p-5"
              >
                <div className="flex flex-col gap-1.5 lg:min-w-0 lg:flex-1 lg:gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="bg-gradient-to-b from-[rgba(255,255,255,0.9)] to-[rgba(255,255,255,0.2)] bg-clip-text text-[22px] font-bold leading-none text-transparent lg:text-[24px] xl:text-[26px]">
                      {card.number}
                    </p>
                    <span className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#5ca0ff] to-white/30" aria-hidden />
                  </div>
                  <p
                    className={`text-[15px] font-bold leading-[1.25] text-white lg:text-[17px] xl:text-[19px] ${i === 2 ? "lg:tracking-[-0.36px]" : ""
                      }`}
                  >
                    {card.title}
                  </p>
                  <p className="text-[12px] font-normal leading-[1.45] text-white/85 lg:text-[13px] xl:text-[14px]">{card.description}</p>
                </div>
              </article>
            ))}
          </div>
          {/* Mobile pill indicator (2937:3329:13511) */}
          <div aria-hidden className="mx-auto flex h-5 w-[116.199px] items-center rounded-[14.4px] bg-[rgba(204,204,204,0.2)] p-1 lg:hidden">
            <div className="h-full w-[29.891px] shrink-0 rounded-[23.04px] bg-white" />
          </div>
        </div>
      </div>
    </section>
  );
}
