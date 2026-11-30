import React from "react";

const partnerLogos = [
  {
    name: "Partner 1",
    src: "/assets/neo/about/partner-logo-1.png",
    width: "223.602px",
    height: "100px",
  },
  {
    name: "Partner 2",
    src: "/assets/neo/about/partner-logo-2.png",
    width: "179.88px",
    height: "100px",
  },
  {
    name: "Partner 3",
    src: "/assets/neo/about/partner-logo-3.png",
    width: "163.934px",
    height: "100px",
  },
  {
    name: "Partner 4",
    src: "/assets/neo/about/partner-logo-4.png",
    width: "163.934px",
    height: "100px",
  },
  {
    name: "Partner 5",
    src: "/assets/neo/about/partner-logo-5.png",
    width: "163.934px",
    height: "100px",
  },
];

export default function NeoAboutPartners() {
  return (
    <section className="bg-black w-full flex flex-col items-center relative overflow-hidden">
      {/* Background Ellipses */}
      <div className="-translate-y-1/2 absolute h-[222px] left-[-150px] top-[calc(50%-0.23px)] w-[235px] pointer-events-none select-none">
        <div className="absolute inset-[-82.75%_-78.17%]">
          <img
            alt=""
            className="block max-w-none size-full"
            src="/assets/neo/about/partner-ellipse-left.svg"
          />
        </div>
      </div>
      <div className="-translate-y-1/2 absolute h-[222px] right-[-143px] top-[calc(50%+24.77px)] w-[235px] pointer-events-none select-none">
        <div className="absolute inset-[-82.75%_-78.17%]">
          <img
            alt=""
            className="block max-w-none size-full"
            src="/assets/neo/about/partner-ellipse-right.svg"
          />
        </div>
      </div>

      <div className="w-full max-w-[1440px] h-[386px] flex flex-col gap-[24px] items-center py-[51px] relative">
        {/* Header */}
        <div className="w-[437px] h-[160px] flex flex-col gap-[14px] items-center text-center text-white shrink-0 z-10">
          <h2 className="font-display font-semibold text-[42px] text-white tracking-[-0.84px] leading-[48px] w-[405px] h-[96px]">
            Built with the right people.
          </h2>
          <div className="font-sans font-normal text-[18px] text-white leading-[25px] w-[437px] h-[50px]">
            <p className="leading-[25px] m-0">
              Partners across technology, finance, service and
            </p>
            <p className="leading-[25px] m-0">mobility help us keep moving.</p>
          </div>
        </div>

        {/* Logos Marquee Container */}
        <div className="w-full h-[100px] relative overflow-hidden flex items-center">
          {/* Track */}
          <div
            className="flex gap-[62px] items-center shrink-0"
            style={{
              transform: "translateX(-438.096px)",
            }}
          >
            {/* Set 1 */}
            {partnerLogos.map((logo, index) => (
              <div
                key={`p1-${index}`}
                className="relative shrink-0 flex items-center justify-center"
                style={{ width: logo.width, height: logo.height }}
              >
                <img
                  alt={logo.name}
                  className="max-w-none object-cover pointer-events-none size-full"
                  src={logo.src}
                />
              </div>
            ))}

            {/* Set 2 (matching Figma's exact second sequence) */}
            <div
              className="relative shrink-0 flex items-center justify-center"
              style={{ width: "223.602px", height: "100px" }}
            >
              <img
                alt="Partner 1"
                className="max-w-none object-cover pointer-events-none size-full"
                src="/assets/neo/about/partner-logo-1.png"
              />
            </div>
            <div
              className="relative shrink-0 flex items-center justify-center"
              style={{ width: "147.502px", height: "82px" }}
            >
              <img
                alt="Partner 2"
                className="max-w-none object-cover pointer-events-none size-full"
                src="/assets/neo/about/partner-logo-2.png"
              />
            </div>
            <div
              className="relative shrink-0 flex items-center justify-center"
              style={{ width: "163.934px", height: "100px" }}
            >
              <img
                alt="Partner 3"
                className="max-w-none object-cover pointer-events-none size-full"
                src="/assets/neo/about/partner-logo-3.png"
              />
            </div>
            <div
              className="relative shrink-0 flex items-center justify-center"
              style={{ width: "163.934px", height: "100px" }}
            >
              <img
                alt="Partner 4"
                className="max-w-none object-cover pointer-events-none size-full"
                src="/assets/neo/about/partner-logo-4.png"
              />
            </div>
            <div
              className="relative shrink-0 flex items-center justify-center"
              style={{ width: "163.934px", height: "100px" }}
            >
              <img
                alt="Partner 5"
                className="max-w-none object-cover pointer-events-none size-full"
                src="/assets/neo/about/partner-logo-5.png"
              />
            </div>

            {/* Set 3 (for infinite track coverage) */}
            {partnerLogos.map((logo, index) => (
              <div
                key={`p3-${index}`}
                className="relative shrink-0 flex items-center justify-center"
                style={{ width: logo.width, height: logo.height }}
              >
                <img
                  alt={logo.name}
                  className="max-w-none object-cover pointer-events-none size-full"
                  src={logo.src}
                />
              </div>
            ))}
          </div>

          {/* Left Gradient Fade */}
          <div
            className="absolute left-0 top-0 h-[100px] w-[169px] z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0) 100%)",
            }}
          />

          {/* Right Gradient Fade */}
          <div
            className="absolute right-0 top-0 h-[100px] w-[169px] z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(to left, rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0) 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
