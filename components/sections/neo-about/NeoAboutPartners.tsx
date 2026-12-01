import React from "react";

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
  height = 100,
  gapClass = "gap-[62px] pr-[62px]",
  rowKey = "desktop",
  duplicate = false,
}: {
  scale?: number;
  height?: number;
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
          className="relative flex shrink-0 items-center justify-center"
          style={{
            height: `${height}px`,
            width: `${(logo.width * scale).toFixed(3)}px`,
          }}
        >
          <img
            alt={duplicate ? "" : logo.name}
            className="pointer-events-none size-full max-w-none object-contain"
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
        className="relative hidden h-[386px] w-full flex-col items-center justify-between overflow-hidden bg-black py-[51px] lg:flex"
        data-node-id="4621:16667"
        data-name="Partners"
      >
        {/* Background Ellipses */}
        <div className="pointer-events-none absolute left-[-150px] top-[calc(50%-0.23px)] h-[222px] w-[235px] -translate-y-1/2 select-none">
          <div className="absolute inset-[-82.75%_-78.17%]">
            <img
              alt=""
              className="block size-full max-w-none"
              src="/assets/neo/about/partner-ellipse-left.svg"
            />
          </div>
        </div>
        <div className="pointer-events-none absolute right-[-143px] top-[calc(50%+24.77px)] h-[222px] w-[235px] -translate-y-1/2 select-none">
          <div className="absolute inset-[-82.75%_-78.17%]">
            <img
              alt=""
              className="block size-full max-w-none"
              src="/assets/neo/about/partner-ellipse-right.svg"
            />
          </div>
        </div>

        {/* Header */}
        <div className="relative z-10 flex w-full max-w-[1440px] flex-col items-center px-5">
          <div className="flex h-[160px] w-[437px] max-w-full shrink-0 flex-col items-center gap-[14px] text-center text-white">
            <h2 className="h-[96px] w-[405px] max-w-full font-display text-[42px] font-semibold leading-[48px] tracking-[-0.84px] text-white">
              Built with the right people.
            </h2>
            <div className="h-[50px] w-[437px] max-w-full font-sans text-[18px] font-normal leading-[25px] text-white">
              <p className="m-0 leading-[25px]">
                Partners across technology, finance, service and
              </p>
              <p className="m-0 leading-[25px]">mobility help us keep moving.</p>
            </div>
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
        <div className="pointer-events-none absolute left-[-168.4px] top-[142px] h-[172px] w-[182px] select-none">
          <div className="absolute inset-[-82.75%_-78.17%]">
            <img
              alt=""
              className="block size-full max-w-none"
              src="/assets/neo/about/partner-ellipse-left.svg"
            />
          </div>
        </div>
        <div className="pointer-events-none absolute left-[370.6px] top-[142px] h-[172px] w-[182px] select-none">
          <div className="absolute inset-[-82.75%_-78.17%]">
            <img
              alt=""
              className="block size-full max-w-none"
              src="/assets/neo/about/partner-ellipse-right.svg"
            />
          </div>
        </div>

        {/* Header */}
        <div className="relative z-10 flex w-full flex-col items-center px-[20px] min-[640px]:max-[1023px]:px-8">
          <div className="flex w-[353px] max-w-full flex-col items-center gap-[14px] text-center text-white min-[640px]:max-[1023px]:w-[760px]">
            <h2 className="font-display text-[28px] font-semibold leading-[32px] tracking-[-0.56px] text-white min-[640px]:max-[1023px]:text-[36px] min-[640px]:max-[1023px]:leading-[1.15]">
              Built with the right people.
            </h2>
            <p className="m-0 max-w-[319px] font-sans text-[12px] font-normal leading-[16px] text-white min-[640px]:max-[1023px]:max-w-[460px] min-[640px]:max-[1023px]:text-[14px] min-[640px]:max-[1023px]:leading-[20px]">
              Partners across technology, finance, service and mobility help us
              keep moving.
            </p>
          </div>
        </div>

        {/* Dual-Row Seamless Infinite Logos Marquee */}
        <div
          aria-label="Our partners"
          className="relative z-10 mt-[34.15px] flex w-full flex-col gap-[30.3px] overflow-hidden"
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
                    scale={MOBILE_LOGO_SCALE}
                    height={35.704}
                    gapClass="gap-[24px] pr-[24px]"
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
