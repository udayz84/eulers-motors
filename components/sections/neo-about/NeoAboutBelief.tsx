"use client";

export default function NeoAboutBelief() {
  return (
    <>
      {/* ================= DESKTOP LAYOUT ================= */}
      <section
        className="relative hidden h-[500px] w-full overflow-hidden bg-black text-white min-[1024px]:block"
        data-node-id="4618:15385"
        data-name="Background Image"
      >
        {/* Background Image */}
        <img
          src="/assets/neo/about/belief-bg.png"
          alt=""
          className="pointer-events-none absolute inset-0 size-full max-w-none select-none object-fill"
        />

        {/* Dark Blur Overlay on Left for Contrast */}
        <div
          className="pointer-events-none absolute left-[-165px] top-0 h-[500px] w-[754px] blur-[102.15px]"
          data-node-id="4618:15415"
          data-name="Overlay"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[rgba(0,0,0,0.5)] backdrop-blur-[16px]"
          />
        </div>

        {/* Content Container */}
        <div
          className="absolute left-[80px] top-[calc(50%+0.5px)] z-10 flex -translate-y-1/2 flex-col items-start gap-[14px]"
          data-node-id="4618:15417"
        >
          {/* Eyebrow Tag: Logo + OUR BELIEF */}
          <div
            className="flex items-center gap-[12px]"
            data-node-id="4618:15418"
          >
            <div className="relative size-[14px] shrink-0" data-node-id="4618:15419">
              <img
                src="/assets/neo/about/belief-logo.svg"
                alt=""
                className="block size-full"
              />
            </div>
            <p
              className="font-sans text-[16px] font-normal uppercase leading-[normal] text-white"
              data-node-id="4618:15422"
            >
              Our belief
            </p>
          </div>

          {/* Heading */}
          <h2
            className="w-[502px] max-w-full font-display text-[42px] font-semibold leading-[1.15] tracking-[-0.84px] text-white"
            data-node-id="4618:15423"
          >
            <span className="block">Some vehicles carry goods.</span>
            <span className="block">Neo carries someone’s livelihood.</span>
          </h2>

          {/* Subtitle */}
          <p
            className="w-[430px] max-w-full font-sans text-[16px] font-normal leading-[normal] text-white"
            data-node-id="4618:15424"
          >
            Every part of Neo is designed with the working day in mind.
          </p>
        </div>
      </section>

      {/* ================= MOBILE LAYOUT (node-id="4738:16175") ================= */}
      <section
        className="relative h-[620px] w-full overflow-hidden bg-black text-white min-[1024px]:hidden"
        data-node-id="4738:16175"
        data-name="belief"
      >
        {/* Mobile Portrait Background Image */}
        <img
          src="/assets/neo/about/belief-mobile-bg.png"
          alt="Family riding inside NEO electric three-wheeler"
          className="pointer-events-none absolute inset-0 size-full max-w-none select-none object-cover object-top min-[640px]:max-[1023px]:object-center"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-black/80 via-black/35 to-transparent min-[640px]:max-[1023px]:block"
        />

        {/* Content Container */}
        <div
          className="absolute inset-x-[20px] bottom-[36px] z-10 mx-auto flex max-w-[353px] flex-col items-start gap-[14px] min-[640px]:max-[1023px]:inset-x-8 min-[640px]:max-[1023px]:max-w-[760px]"
          data-node-id="4738:16177"
          data-name="Content container"
        >
          {/* Eyebrow Tag: Logo + OUR BELIEF */}
          <div className="flex items-center gap-[6px]" data-node-id="4738:16179">
            <div className="relative size-[14px] shrink-0" data-node-id="4738:16180">
              <img
                src="/assets/neo/about/belief-logo.svg"
                alt=""
                className="block size-full"
              />
            </div>
            <p
              className="font-sans text-[12px] font-normal uppercase leading-normal text-white whitespace-nowrap"
              data-node-id="4738:16183"
            >
              Our belief
            </p>
          </div>

          {/* Heading */}
          <h2
            className="w-full max-w-[353px] font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-white min-[640px]:max-[1023px]:max-w-[520px] min-[640px]:max-[1023px]:text-[36px]"
            data-node-id="4738:16184"
          >
            Some vehicles carry goods. Neo carries someone’s livelihood.
          </h2>

          {/* Subtitle */}
          <p
            className="w-full max-w-[353px] font-sans text-[12px] font-normal leading-normal text-white min-[640px]:max-[1023px]:max-w-[520px] min-[640px]:max-[1023px]:text-[14px]"
            data-node-id="4738:16185"
          >
            Every part of Neo is designed with the working day in mind.
          </p>
        </div>
      </section>
    </>
  );
}
