import React from "react";
import DecorativeIcon from "@/components/ui/DecorativeIcon";

const MOBILE_LOGO_SCALE = 0.357037;

const PARTNER_LOGOS = [
  {
    name: "QRG",
    src: "/assets/neo/about/partner-logo-1.png",
    width: 223.602,
  },
  {
    name: "Moglix",
    src: "/assets/neo/about/partner-logo-2.png",
    width: 179.88,
  },
  {
    name: "Jetty Ventures",
    src: "/assets/neo/about/partner-logo-3.png",
    width: 163.934,
  },
  {
    name: "Blume",
    src: "/assets/neo/about/partner-logo-4.png",
    width: 163.934,
  },
  {
    name: "GIC",
    src: "/assets/neo/about/partner-logo-5.png",
    width: 163.934,
  },
];

function PartnerLogoGroup({
  scale = 1,
  cardHeight = 88,
  cardWidth = 192,
  gapClass = "gap-[32px] pr-[32px]",
  rowKey = "desktop",
  duplicate = false,
}: {
  scale?: number;
  cardHeight?: number;
  cardWidth?: number;
  gapClass?: string;
  rowKey?: string;
  duplicate?: boolean;
}) {
  return (
    <div
      className={`flex shrink-0 items-center ${gapClass}`}
      aria-hidden={duplicate}
    >
      {PARTNER_LOGOS.map((logo, index) => (
        <div
          key={`${rowKey}-${duplicate ? "dup-" : ""}${logo.name}-${index}`}
          className="relative flex shrink-0 items-center justify-center rounded-[10px] border border-white/10 bg-[#1B1E22]/85 backdrop-blur-sm"
          style={{
            height: `${cardHeight}px`,
            width: `${cardWidth}px`,
            padding: `${Math.round(16 * scale)}px ${Math.round(26 * scale)}px`,
          }}
        >
          <img
            alt={logo.name}
            className="pointer-events-none max-h-full max-w-full object-contain"
            src={logo.src}
          />
        </div>
      ))}
    </div>
  );
}

export default function NeoAboutPartners() {
  return (
    <>
      <section
        className="relative hidden h-[340px] w-full flex-col items-center justify-center gap-[42px] overflow-hidden bg-black py-[52px] lg:flex"
        data-node-id="4621:16667"
        data-name="Partners"
      >
        {/* Background Ellipses */}
        <div aria-hidden="true" className="pointer-events-none absolute left-[-150px] top-[calc(50%-0.23px)] h-[222px] w-[235px] -translate-y-1/2 select-none">
          <div className="absolute inset-[-82.75%_-78.17%]">
            <DecorativeIcon
              src="/assets/neo/about/partner-ellipse-left.svg"
              className="size-full"
            />
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute right-[-143px] top-[calc(50%+24.77px)] h-[222px] w-[235px] -translate-y-1/2 select-none">
          <div className="absolute inset-[-82.75%_-78.17%]">
            <DecorativeIcon
              src="/assets/neo/about/partner-ellipse-right.svg"
              className="size-full"
            />
          </div>
        </div>

        {/* Header */}
        <div className="relative z-10 flex w-full max-w-[1440px] flex-col items-center px-5">
          <div className="flex max-w-full shrink-0 flex-col items-center gap-[12px] text-center text-white">
            <div className="flex items-center gap-[10px]">
              <DecorativeIcon src="/assets/neo/about/logo.svg" className="size-[14px]" />
              <span className="font-sans text-[13px] font-medium uppercase tracking-[0.06em] text-white/90">
                Partners and Investors
              </span>
            </div>
            <h2 className="font-display text-[42px] font-semibold leading-[1.15] tracking-[-0.84px] text-white">
              Trusted by investors.
            </h2>
          </div>
        </div>

        {/* Full-Width Seamless Infinite Logos Carousel (masked so glow shines cleanly at edges) */}
        <div
          aria-label="Our partners"
          className="relative z-10 flex h-[100px] w-full items-center overflow-hidden"
          data-node-id="4621:16680"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0px, black 169px, black calc(100% - 169px), transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0px, black 169px, black calc(100% - 169px), transparent 100%)",
          }}
        >
          <div className="partners-logo-loop flex w-max items-center">
            <PartnerLogoGroup />
            <PartnerLogoGroup duplicate />
            <PartnerLogoGroup duplicate />
          </div>
        </div>
      </section>

      {/* Mobile Partners Section (Figma 4738:16271) */}
      <section
        className="relative flex h-[315px] w-full flex-col items-center overflow-hidden bg-black pt-[32px] min-[640px]:max-[1023px]:h-[340px] min-[640px]:max-[1023px]:pt-12 lg:hidden"
        data-node-id="4738:16271"
        data-name="Logos"
      >
        {/* Background Ellipses */}
        <div aria-hidden="true" className="pointer-events-none absolute left-[-168.4px] top-[142px] h-[172px] w-[182px] select-none">
          <div className="absolute inset-[-82.75%_-78.17%]">
            <DecorativeIcon
              src="/assets/neo/about/partner-ellipse-left.svg"
              className="size-full"
            />
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute left-[370.6px] top-[142px] h-[172px] w-[182px] select-none">
          <div className="absolute inset-[-82.75%_-78.17%]">
            <DecorativeIcon
              src="/assets/neo/about/partner-ellipse-right.svg"
              className="size-full"
            />
          </div>
        </div>

        {/* Header */}
        <div className="relative z-10 flex w-full flex-col items-center px-[20px] min-[640px]:max-[1023px]:px-8">
          <div className="flex w-[353px] max-w-full flex-col items-center gap-[10px] text-center text-white min-[640px]:max-[1023px]:w-[760px]">
            <div className="flex items-center gap-[8px]">
              <DecorativeIcon src="/assets/neo/about/logo.svg" className="size-[12px]" />
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.06em] text-white/90">
                Partners and Investors
              </span>
            </div>
            <h2 className="font-display text-[28px] font-semibold leading-[32px] tracking-[-0.56px] text-white min-[640px]:max-[1023px]:text-[36px] min-[640px]:max-[1023px]:leading-[1.15]">
              Trusted by investors.
            </h2>
          </div>
        </div>

        {/* Dual-Row Seamless Infinite Logos Marquee */}
        <div
          aria-label="Our partners"
          className="relative z-10 mt-[28px] flex w-full flex-col gap-[16px] overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0px, black 49px, black calc(100% - 49px), transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0px, black 49px, black calc(100% - 49px), transparent 100%)",
          }}
        >
          {[
            { id: "r1", trackClass: "animate-logo-scroll-right ml-[-96px]" },
            { id: "r2", trackClass: "animate-logo-scroll-left ml-[-343px]" },
          ].map((row) => (
            <div key={row.id} className="w-full overflow-hidden">
              <div className={`${row.trackClass} flex w-max items-center`}>
                {[0, 1, 2, 3].map((copy) => (
                  <PartnerLogoGroup
                    key={`${row.id}-${copy}`}
                    scale={0.55}
                    cardHeight={52}
                    cardWidth={116}
                    gapClass="gap-[14px] pr-[14px]"
                    rowKey={`${row.id}-${copy}`}
                    duplicate={copy > 0}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
