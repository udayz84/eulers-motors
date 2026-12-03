"use client";

import { useState } from "react";

interface GalleryThumb {
  id: string;
  alt: string;
  src: string;
  imgClass: string;
  stageContainerClass?: string;
  stageImgClass?: string;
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
    stageContainerClass: "bottom-[78px] h-[250px] w-[382px] lg:bottom-[30px] lg:h-[640px] lg:w-[980px]",
    stageImgClass: "inset-0 size-full object-contain",
  },
  {
    id: "rear",
    alt: "NEO HiRANGE rear view",
    src: "/assets/neo/product/gallery-thumb-sheet.png",
    imgClass: "h-[316.42%] left-[-4.15%] top-[-106.42%] w-[342.67%]",
    stageContainerClass: "bottom-[145px] size-[290px] lg:bottom-[145px] lg:size-[520px]",
  },
  {
    id: "top",
    alt: "NEO HiRANGE top view",
    src: "/assets/neo/product/gallery-thumb-sheet.png",
    imgClass: "h-[287.5%] left-[0.2%] top-[-187.5%] w-[311.36%]",
    stageContainerClass: "bottom-[145px] size-[290px] lg:bottom-[145px] lg:size-[520px]",
  },
  {
    id: "chassis",
    alt: "NEO HiRANGE drivetrain and chassis",
    src: "/assets/neo/product/gallery-thumb-sheet.png",
    imgClass: "h-[316.42%] left-[-227.18%] top-[-208.02%] w-[342.67%]",
    stageContainerClass: "bottom-[105px] size-[290px] lg:bottom-[80px] lg:size-[520px]",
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
      className="relative h-[620px] w-full overflow-hidden bg-[#121212] lg:h-[800px]"
    >
      {/* Full-bleed studio backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <img
          alt=""
          src="/assets/neo/product/gallery-mobile-bg.jpg"
          className="size-full max-w-none object-cover object-bottom lg:hidden"
        />
        <img
          alt=""
          src="/assets/neo/product/gallery-bg.jpg"
          className="hidden lg:block size-full max-w-none object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.2)] lg:bg-[rgba(0,0,0,0.16)]" />
      </div>

      {/* Top Ambient Blur on Mobile (4736:15225) */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-53px] h-[169px] w-[534px] -translate-x-1/2 blur-[102.15px] lg:hidden"
      >
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.6)] backdrop-blur-[16px]" />
      </div>

      <div className="relative mx-auto size-full max-w-[1440px]">
        {/* Center stage vehicle render (4100:11913 / 4736:15248) */}
        {activeThumb === 0 ? (
          <div
            className="pointer-events-none absolute inset-0 lg:h-[800px] lg:w-[1440px]"
            data-node-id="4100:11913"
          >
            <img
              alt="NEO by Euler front studio view"
              src="/assets/neo/product/gallery-mobile-overlay.png"
              className="size-full max-w-none object-bottom transition-opacity duration-300 lg:hidden"
            />
            <img
              alt="NEO by Euler front studio view"
              src="/assets/neo/product/gallery-overlay.png"
              className="hidden lg:block size-full max-w-none object-cover object-center transition-opacity duration-300"
            />
          </div>
        ) : (
          <div
            className={`pointer-events-none absolute left-1/2 z-[5] -translate-x-1/2 overflow-hidden ${
              THUMBNAILS[activeThumb]?.stageContainerClass ??
              "bottom-[105px] size-[290px] lg:bottom-[80px] lg:size-[520px]"
            }`}
            data-node-id="4100:11913"
          >
            <img
              alt={THUMBNAILS[activeThumb]?.alt ?? "NEO by Euler view"}
              src={THUMBNAILS[activeThumb]?.src ?? "/assets/neo/product/gallery-overlay.png"}
              className={`absolute max-w-none transition-all duration-300 ${
                THUMBNAILS[activeThumb]?.stageImgClass ??
                THUMBNAILS[activeThumb]?.imgClass ??
                "inset-0 size-full object-contain"
              }`}
            />
          </div>
        )}

        {/* Title Block (Centered on mobile 4736:15226, top-left on desktop 4100:11898) */}
        <div
          className="absolute left-1/2 top-[42px] z-10 flex -translate-x-1/2 flex-col items-center gap-[14px] text-center lg:left-[80px] lg:top-[80px] lg:translate-x-0 lg:items-start lg:text-left"
          data-node-id="4100:11898"
        >
          <div className="flex items-center gap-[6px] lg:gap-[12px]" data-node-id="4100:11899">
            <div className="relative size-[14px] shrink-0" data-node-id="4304:8800">
              <img
                alt=""
                aria-hidden
                src="/assets/neo/product/neo-logo-icon.svg"
                className="block size-full max-w-none"
              />
            </div>
            <p
              className="font-sans text-[12px] font-normal uppercase leading-normal text-white whitespace-nowrap lg:text-[16px]"
              data-node-id="4100:11902"
            >
              Gallery
            </p>
          </div>
          <h2
            className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-white whitespace-nowrap lg:w-[455.246px] lg:text-[42px] lg:tracking-[-0.84px]"
            data-node-id="4100:11903"
          >
            Take a closer look
          </h2>
        </div>

        {/* Bottom Thumbnail Strip (Centered 5 items on mobile 4736:15234, bottom-left 6 items on desktop 4100:11905) */}
        <div
          className="absolute bottom-[39.77px] left-1/2 z-10 flex -translate-x-1/2 items-end justify-center gap-[6.452px] lg:bottom-[60px] lg:left-[calc(50%-350px)] lg:gap-[20px]"
          data-node-id="4100:11905"
        >
          {THUMBNAILS.map((thumb, idx) => {
            const isSelected = idx === activeThumb;
            return (
              <button
                key={thumb.id}
                type="button"
                disabled={thumb.is360}
                onClick={() => {
                  if (!thumb.is360) setActiveThumb(idx);
                }}
                aria-label={thumb.alt}
                aria-pressed={thumb.is360 ? undefined : isSelected}
                aria-disabled={thumb.is360 || undefined}
                className={`relative size-[50px] shrink-0 overflow-hidden rounded-[3.226px] bg-[rgba(207,207,207,0.3)] transition-all lg:size-[80px] lg:rounded-[5.161px] ${
                  thumb.id === "chassis" ? "hidden lg:block" : ""
                } ${
                  thumb.is360
                    ? "cursor-default"
                    : isSelected
                    ? "cursor-pointer ring-2 ring-[#06dda2]"
                    : "cursor-pointer hover:opacity-90"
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
                    <div className="absolute inset-0 rounded-[3.226px] bg-[rgba(0,0,0,0.8)] lg:rounded-[5.161px]" />
                    <div className="absolute left-1/2 top-1/2 size-[30px] -translate-x-1/2 -translate-y-1/2 lg:size-[45px]">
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
