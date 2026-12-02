"use client";

import { useState } from "react";

interface GalleryThumb {
  id: string;
  alt: string;
  src: string;
  imgClass: string;
  is360?: boolean;
}

const THUMBNAILS: GalleryThumb[] = [
  {
    id: "front",
    alt: "NEO HiRANGE front three-quarter view",
    src: "/assets/neo/product/hero-bg-2.png",
    imgClass: "h-[143.75%] left-[-82.09%] top-[-21.44%] w-[264.19%]",
  },
  {
    id: "side",
    alt: "NEO HiRANGE side profile",
    src: "/assets/neo/product/gallery-thumb-2.png",
    imgClass: "h-[114.95%] left-[-37.38%] top-[-7.88%] w-[175.63%]",
  },
  {
    id: "rear",
    alt: "NEO HiRANGE rear view",
    src: "/assets/neo/product/gallery-thumb-sheet.png",
    imgClass: "h-[316.42%] left-[-4.15%] top-[-106.42%] w-[342.67%]",
  },
  {
    id: "top",
    alt: "NEO HiRANGE top view",
    src: "/assets/neo/product/gallery-thumb-sheet.png",
    imgClass: "h-[287.5%] left-[0.2%] top-[-187.5%] w-[311.36%]",
  },
  {
    id: "chassis",
    alt: "NEO HiRANGE drivetrain and chassis",
    src: "/assets/neo/product/gallery-thumb-sheet.png",
    imgClass: "h-[316.42%] left-[-227.18%] top-[-208.02%] w-[342.67%]",
  },
  {
    id: "360",
    alt: "360 degree view",
    src: "/assets/neo/product/thumb-3.png",
    imgClass: "h-[113.58%] left-[-77.63%] top-[-5.99%] w-[208.27%]",
    is360: true,
  },
];

/**
 * NEO Product Gallery ("Gallery — Take a closer look")
 * Figma node 4100:11897 (1440×800 desktop + responsive mobile).
 */
export default function NeoProductGallery() {
  const [activeThumb, setActiveThumb] = useState(0);

  return (
    <section
      aria-label="NEO Product Gallery"
      data-node-id="4100:11897"
      data-name="gallery"
      className="relative h-[520px] w-full overflow-hidden bg-[#121212] sm:h-[640px] lg:h-[800px]"
    >
      {/* Full-bleed studio backdrop + center vehicle stage */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img
          alt=""
          src="/assets/neo/product/gallery-bg.png"
          className="size-full max-w-none object-cover"
        />
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.16)]" />
      </div>

      <div className="relative mx-auto size-full max-w-[1440px]">
        {/* Center stage vehicle render (4100:11913) */}
        {activeThumb === 0 ? (
          <div
            className="pointer-events-none absolute inset-0 lg:h-[800px] lg:w-[1440px]"
            data-node-id="4100:11913"
          >
            <img
              alt="NEO by Euler front studio view"
              src="/assets/neo/product/gallery-overlay.png"
              className="size-full max-w-none object-cover object-center transition-opacity duration-300"
            />
          </div>
        ) : (
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 z-[5] size-[280px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[16px] bg-black/35 backdrop-blur-sm sm:size-[360px] lg:size-[480px]"
            data-node-id="4100:11913"
          >
            <img
              alt={THUMBNAILS[activeThumb]?.alt ?? "NEO by Euler view"}
              src={THUMBNAILS[activeThumb]?.src ?? "/assets/neo/product/gallery-overlay.png"}
              className={`absolute max-w-none transition-all duration-300 ${
                THUMBNAILS[activeThumb]?.imgClass ?? "inset-0 size-full object-contain"
              }`}
            />
          </div>
        )}

        {/* Top-Left Title Block (4100:11898) */}
        <div
          className="absolute left-5 top-8 z-10 flex flex-col items-start gap-[10px] sm:left-8 sm:top-12 lg:left-[80px] lg:top-[80px] lg:gap-[14px]"
          data-node-id="4100:11898"
        >
          <div className="flex items-center gap-[10px] lg:gap-[12px]" data-node-id="4100:11899">
            <div className="relative size-[14px] shrink-0" data-node-id="4304:8800">
              <img
                alt=""
                aria-hidden
                src="/assets/neo/product/neo-logo-icon.svg"
                className="block size-full max-w-none"
              />
            </div>
            <p
              className="font-sans text-[14px] font-normal uppercase leading-normal text-white whitespace-nowrap lg:text-[16px]"
              data-node-id="4100:11902"
            >
              Gallery
            </p>
          </div>
          <h2
            className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-white sm:text-[36px] lg:w-[455.246px] lg:text-[42px] lg:tracking-[-0.84px]"
            data-node-id="4100:11903"
          >
            Take a closer look
          </h2>
        </div>

        {/* Bottom-Left Thumbnail Strip (4100:11905) */}
        <div
          className="absolute bottom-6 left-5 z-10 flex max-w-[calc(100%-40px)] items-end gap-2.5 overflow-x-auto scrollbar-none sm:bottom-10 sm:left-8 sm:gap-4 lg:bottom-[60px] lg:left-[calc(50%-350px)] lg:-translate-x-1/2 lg:gap-[20px] lg:overflow-visible"
          data-node-id="4100:11905"
        >
          {THUMBNAILS.map((thumb, idx) => {
            const isSelected = idx === activeThumb;
            return (
              <button
                key={thumb.id}
                type="button"
                onClick={() => setActiveThumb(idx)}
                aria-label={thumb.alt}
                aria-pressed={isSelected}
                className={`relative size-[50px] shrink-0 cursor-pointer overflow-hidden rounded-[5.161px] bg-[rgba(207,207,207,0.3)] transition-all sm:size-[64px] lg:size-[80px] ${
                  isSelected ? "ring-2 ring-[#06dda2]" : "hover:opacity-90"
                }`}
              >
                <img
                  alt=""
                  aria-hidden
                  src={thumb.src}
                  className={`absolute max-w-none pointer-events-none ${thumb.imgClass}`}
                />
                {thumb.is360 && (
                  <>
                    <div className="absolute inset-0 rounded-[5.161px] bg-[rgba(0,0,0,0.8)]" />
                    <div className="absolute left-1/2 top-1/2 size-[28px] -translate-x-1/2 -translate-y-1/2 sm:size-[36px] lg:size-[45px]">
                      <img
                        alt=""
                        aria-hidden
                        src="/assets/neo/product/gallery-360-icon.svg"
                        className="block size-full max-w-none"
                      />
                    </div>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
