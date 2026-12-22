"use client";

import DecorativeIcon from "@/components/ui/DecorativeIcon";
import { mediaUrl } from "@/lib/strapi/client";
import type { StrapiNeoTechBuiltByEuler } from "@/types/strapi";

export default function NeoTechBuiltByEuler({ data }: { data?: StrapiNeoTechBuiltByEuler } = {}) {
  const eyebrow = data?.eyebrow || "Built by Euler";
  const title = data?.title;
  const description =
    data?.description ||
    "From battery and software to final assembly, every part comes together to make one vehicle.";
  const desktopBg = data?.desktopImage
    ? mediaUrl(data.desktopImage, "/assets/neo/technology/built-by-euler/banner-bg.png")
    : "/assets/neo/technology/built-by-euler/banner-bg.png";
  const mobileBg = data?.mobileImage
    ? mediaUrl(data.mobileImage, "/assets/neo/technology/built-by-euler/mobile-banner.png")
    : "/assets/neo/technology/built-by-euler/mobile-banner.png";
  return (
    <section
      aria-label="Built by Euler"
      className="w-full bg-white p-[20px] lg:px-5 lg:py-8"
      data-node-id="4257:12201"
    >
      <div
        className="relative mx-auto h-[620px] w-full max-w-[1400px] overflow-hidden rounded-[12px] bg-[#E2E4E7] lg:h-[720px] lg:bg-transparent"
        data-node-id="4257:12980"
      >
        {/* Mobile background (Figma 4889:14598) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[12px] lg:hidden"
        >
          <div
            className="bg-fill-to-sm-cover absolute h-[111.98%] left-[-85.51%] top-[19.36%] w-[264%] select-none bg-no-repeat sm:left-0 sm:top-0 sm:h-full sm:w-full sm:bg-[65%_bottom]"
            style={{ backgroundImage: `url("${mobileBg}")` }}
          />
          <div
            className="absolute inset-0 rounded-[12px]"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #E5E7E9 0%, #D9DCE0 28%, rgba(217, 220, 224, 0.88) 38%, rgba(217, 220, 224, 0) 54%)",
            }}
          />
        </div>

        {/* Desktop background layers (Figma 4257:12201) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden overflow-hidden rounded-[12px] lg:block"
        >
          <div
            className="size-full select-none bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url("${desktopBg}")` }}
          />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden overflow-hidden rounded-[12px] lg:block"
          data-node-id="4257:12981"
        >
          <div
            className="size-full select-none bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: 'url("/assets/neo/technology/built-by-euler/banner-overlay.png")' }}
          />
        </div>

        {/* Soft top-left white feathered readability scrim (desktop) */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 hidden h-[460px] w-[780px] bg-white/75 backdrop-blur-[16px] [mask-image:radial-gradient(ellipse_85%_80%_at_20%_25%,black_25%,rgba(0,0,0,0.55)_55%,transparent_80%)] lg:block"
          data-node-id="4257:12982"
        />

        {/* Top-left text block */}
        <div
          className="relative z-10 flex w-full max-w-[353px] flex-col items-start gap-[14px] px-[20px] pt-[24px] sm:max-w-[460px] sm:px-8 sm:pt-8 lg:max-w-[560px] lg:pl-[60px] lg:pt-[76px]"
          data-node-id="4257:12985"
        >
          <div className="flex items-center gap-[6px] lg:gap-[12px]" data-node-id="4257:12986">
            <DecorativeIcon src="/assets/neo/technology/logo.svg" className="size-[14px]" />
            <p
              className="font-sans text-[12px] font-normal uppercase leading-normal text-[#121212] lg:text-[16px]"
              data-node-id="4257:12989"
            >
              {eyebrow}
            </p>
          </div>

          <h2
            className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-[#121212] sm:text-[34px] lg:w-[502px] lg:text-[42px] lg:tracking-[-0.84px]"
            data-node-id="4257:12990"
          >
            {title || (
              <>
                <span className="block">Built with technology.</span>
                <span className="block lg:inline">Tested in the </span>
                <span className="block lg:inline">real world.</span>
              </>
            )}
          </h2>

          <p
            className="font-sans text-[12px] font-normal leading-[1.4] text-[#121212] sm:text-[14px] lg:max-w-[405px] lg:text-[16px] lg:leading-normal"
            data-node-id="4257:12991"
          >
            {description}
          </p>
        </div>

        {/* Centered Play Button */}
        <button
          type="button"
          aria-label="Play Built by Euler video"
          className="absolute left-1/2 top-[53%] z-20 size-[50px] -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-105 active:scale-95 lg:top-1/2 lg:size-[80px]"
          data-node-id="4265:13079"
        >
          <DecorativeIcon src="/assets/neo/technology/built-by-euler/play-button.svg" className="size-full" />
        </button>
      </div>
    </section>
  );
}
