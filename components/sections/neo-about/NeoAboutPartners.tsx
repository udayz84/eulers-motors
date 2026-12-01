import React from "react";

const PARTNER_LOGOS = [
  {
    name: "QRG",
    src: "/assets/neo/about/partner-logo-1.png",
    width: "223.602px",
  },
  {
    name: "Moglix",
    src: "/assets/neo/about/partner-logo-2.png",
    width: "179.88px",
  },
  {
    name: "Jetty Ventures",
    src: "/assets/neo/about/partner-logo-3.png",
    width: "163.934px",
  },
  {
    name: "Blume",
    src: "/assets/neo/about/partner-logo-4.png",
    width: "163.934px",
  },
  {
    name: "GIC",
    src: "/assets/neo/about/partner-logo-5.png",
    width: "163.934px",
  },
];

function PartnerLogoGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-[62px] pr-[62px]"
      aria-hidden={duplicate}
    >
      {PARTNER_LOGOS.map((logo, index) => (
        <div
          key={`${duplicate ? "dup-" : ""}${logo.name}-${index}`}
          className="relative flex h-[100px] shrink-0 items-center justify-center"
          style={{ width: logo.width }}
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
    <section
      className="relative flex h-[386px] w-full flex-col items-center justify-between overflow-hidden bg-black py-[51px]"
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
  );
}
