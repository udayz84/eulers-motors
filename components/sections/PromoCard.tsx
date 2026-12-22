import Image from "next/image";
import Eyebrow from "../ui/Eyebrow";
import Button from "../ui/Button";
import DecorativeIcon from "../ui/DecorativeIcon";

type PromoCardProps = {
  eyebrow?: string;
  title: string;
  body: string;
  cta: string;
  /** desktop content alignment, per Figma */
  align?: "left" | "right";
  image: string;
  mobileImage?: string;
  imageAlt: string;
  /** card wash: "blue" both breakpoints · "mobile-blue" = blue only on mobile (Figma) */
  wash?: "blue" | "white" | "mobile-blue";
  icon?: "arrow" | "phone";
  /** bigger text variant (Talk card): title 30/56 · body 13/18 · lg content column 470px */
  /** desktop card height (Figma: Neo 413 · Talk 450; 480 per review) */
  cardH?: "413" | "450" | "470" | "480" | "500";
  /** desktop section frame (Figma): "neo" 80px sides / 48px top-bottom (1:1442) ·
      "talk" 60px sides / 58px top-bottom (1:1472) — both inside a 1440px container */
  frame?: "neo" | "talk";
  /** desktop photo placement: [left%, top%, width%, height%] of the card (Figma crop) */
  crop?: [number, number, number, number];
  /** mobile photo placement (Figma mobile crop, e.g. Neo 1:4671) */
  cropMobile?: [number, number, number, number];
  /** stacked mobile image layers — [src, left%, top%, width%, height%]
      (e.g. Talk 1:4691 uses two: desktop-bg + talk-3) */
  mobileLayers?: { src: string; box: [number, number, number, number] }[];
  /** mobile photo object-position */
  mobilePosition?: string;
  /** desktop photo object-position (defaults to right-anchored for left-aligned text, left-anchored for right-aligned text) */
  desktopPosition?: string;
  href?: string;
};

/**
 * Shared pattern for the "Neo by Euler" (Figma 1:1442) and
 * "Talk to an expert" (Figma 1:1472) promo cards.
 * Desktop: content column over a 413/450px card · Mobile: 353×420 centered card.
 */
export default function PromoCard({
  eyebrow,
  title,
  body,
  cta,
  align = "left",
  image,
  mobileImage,
  imageAlt,
  wash = "blue",
  icon = "arrow",
  cardH = "413",
  frame = "neo",
  crop,
  cropMobile,
  mobileLayers,
  mobilePosition = "50% 100%",
  desktopPosition,
  href = "/products",
}: PromoCardProps) {
  const right = align === "right";
  const effectiveDesktopPosition = desktopPosition || (right ? "left center" : "right center");
  const washCls =
    frame === "talk"
      ? "bg-[#E8ECF2] max-lg:bg-[#D2E2FF]"
      : wash === "blue"
        ? "bg-[#D2E2FF]"
        : wash === "mobile-blue"
          ? "bg-white max-lg:bg-[#D2E2FF]"
          : "bg-white";
  const cropStyle: React.CSSProperties | undefined = crop
    ? {
        left: `${crop[0]}%`,
        top: `${crop[1]}%`,
        width: `${crop[2]}%`,
        height: `${crop[3]}%`,
        objectFit: "cover",
      }
    : undefined;
  return (
    <section className="bg-white" aria-label={title}>
      {/* Section frame — mobile (1:4670): 20px sides / 20px top-bottom;
          desktop is per-card Figma: Neo (1:1442) 80px sides / 48px top-bottom,
          Talk (1:1472) 60px sides / 58px top-bottom, both inside a 1440px
          container → cards 1280px (Neo) and 1320px (Talk) wide. */}
      <div
        className={`mx-auto w-full max-w-[1440px] px-5 py-5 ${
          frame === "talk" ? "lg:px-[60px] lg:py-[58px]" : "lg:px-[80px] lg:py-[48px]"
        }`}
      >
        <div
          className={`relative h-[420px] w-full overflow-clip rounded-[18px] lg:rounded-[20px] ${
            cardH === "450"
              ? "lg:h-[450px]"
              : cardH === "470"
                ? "lg:h-[470px]"
                : cardH === "480"
                  ? "lg:h-[480px]"
                  : cardH === "500"
                    ? "lg:h-[500px]"
                    : "lg:h-[413px]"
          } ${washCls}`}
        >
          {crop ? (
            /* desktop: exact Figma placement — the photo fills an oversized,
               absolutely-positioned box (left/top only apply when positioned;
               max-w-none escapes preflight's img max-width clamp at 114% width) */
            <Image
              src={image}
              alt={imageAlt}
              width={2400}
              height={1200}
              aria-hidden={false}
              style={cropStyle}
              className="pointer-events-none absolute hidden max-w-none lg:block"
            />
          ) : (
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 393px, 1320px"
              className="hidden object-cover lg:block"
              style={{ objectPosition: effectiveDesktopPosition }}
            />
          )}
          {mobileImage ? (
            <Image
              src={mobileImage}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 393px, 100vw"
              className="object-cover lg:hidden"
            />
          ) : mobileLayers ? (
            /* stacked mobile layers with exact Figma boxes (Talk 1:4691) */
            mobileLayers.map((m, i) =>
              i === mobileLayers.length - 1 ? (
                <Image
                  key={i}
                  src={m.src}
                  alt={imageAlt}
                  width={2400}
                  height={1200}
                  className="absolute max-w-none max-lg:block lg:hidden"
                  style={{
                    left: `${m.box[0]}%`,
                    top: `${m.box[1]}%`,
                    width: `${m.box[2]}%`,
                    height: `${m.box[3]}%`,
                    objectFit: "fill",
                  }}
                />
              ) : (
                <div
                  key={i}
                  aria-hidden="true"
                  className="absolute max-lg:block lg:hidden bg-no-repeat"
                  style={{
                    left: `${m.box[0]}%`,
                    top: `${m.box[1]}%`,
                    width: `${m.box[2]}%`,
                    height: `${m.box[3]}%`,
                    backgroundImage: `url("${m.src}")`,
                    backgroundSize: "100% 100%",
                  }}
                />
              )
            )
          ) : cropMobile ? (
            /* mobile: exact Figma crop box (Neo 1:4671) */
            <Image
              src={image}
              alt={imageAlt}
              width={2400}
              height={1200}
              aria-hidden={false}
              className="absolute max-w-none max-lg:block lg:hidden"
              style={{
                left: `${cropMobile[0]}%`,
                top: `${cropMobile[1]}%`,
                width: `${cropMobile[2]}%`,
                height: `${cropMobile[3]}%`,
                objectFit: "fill",
              }}
            />
          ) : (
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 393px, 1320px"
              className="object-cover lg:hidden"
              style={{ objectPosition: mobilePosition }}
            />
          )}
          {/* soft ellipse glow — desktop uses the exact Ellipse 74 svg placements:
              Neo (Figma 1:1444): container 932.512×750.623 at (-366.94,-119.11),
                svg oversized via insets -33.35%/-26.84%
              Talk (Figma 1:1474): container 1116.054×2002.27 at (670.5,-630.1),
                svg oversized via insets -12.5%/-22.43%
              Neo mobile (1:4672): container 505.519×329.738 at (-104.19,-119.24),
                svg oversized via insets -52.71%/-34.38% */}
          {!right && (
            <div aria-hidden className="absolute left-[-366.94px] top-[-119.11px] hidden h-[750.623px] w-[932.512px] lg:block">
              <div
                className="pointer-events-none absolute inset-[-33.35%_-26.84%] bg-no-repeat"
                style={{ backgroundImage: "url('/assets/neo/ellipse.svg')", backgroundSize: "100% 100%" }}
              />
            </div>
          )}
          {!right && (
            <div aria-hidden className="absolute left-[-104.19px] top-[-119.24px] block h-[329.738px] w-[505.519px] max-lg:block lg:hidden">
              <div
                className="pointer-events-none absolute inset-[-52.71%_-34.38%] bg-no-repeat"
                style={{ backgroundImage: "url('/assets/neo/ellipse-mobile.svg')", backgroundSize: "100% 100%" }}
              />
            </div>
          )}
          {/* Smooth gradient blend into #E8ECF2 over photo edge (Figma 2430:1985) */}
          {right && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent from-42% via-[#E8ECF2]/80 via-60% to-[#E8ECF2] to-71% lg:block"
            />
          )}
          {right && (
            <div aria-hidden className="pointer-events-none absolute left-[670.5px] top-[-630.1px] hidden h-[2002.27px] w-[1116.054px] lg:block">
              <div
                className="pointer-events-none absolute inset-[-12.5%_-22.43%] bg-no-repeat"
                style={{ backgroundImage: "url('/assets/talk/ellipse.svg')", backgroundSize: "100% 100%" }}
              />
            </div>
          )}
          {/* Talk mobile glow — #e8ecf2 blurred rect, 573.092×219.121 at
              (-120.74, -51.56), blur 17.6 (Figma 1:4692) */}
          {right && (
            <div
              aria-hidden
              className="absolute left-[-120.74px] top-[-51.56px] block h-[219.121px] w-[573.092px] bg-[#e8ecf2] blur-[17.6px] lg:hidden"
            />
          )}

          <div
            className={`absolute inset-0 flex px-5 ${
              right
                ? /* Talk mobile (1:4693): content centered in the upper part;
                     desktop stays right-aligned per 1:1484 */
                  "items-start justify-center pt-[7px] lg:items-center lg:justify-end lg:pt-0"
                : /* Neo mobile (1:4673): content sits in the upper part of the card */
                  "items-start justify-center pt-2.5 sm:pt-[15px] lg:items-center lg:justify-start lg:pt-0"
            } ${right ? "lg:pl-15 lg:pr-[69.57px]" : "lg:pl-15 lg:pr-15"}`}
          >
            <div
              className={`flex flex-col items-center text-center lg:w-[414.434px] lg:gap-4 ${
                right
                  ? "w-[312px] gap-[14px] lg:items-end lg:text-right"
                  : "w-[320px] max-w-full gap-2 sm:gap-[14px] lg:items-start lg:text-left lg:-translate-y-[34.81px]"
              }`}
            >
              {eyebrow && (
                <span className={frame === "talk" ? "hidden lg:inline-flex" : undefined}>
                  <Eyebrow label={eyebrow} />
                </span>
              )}
              <h2
                className={`whitespace-nowrap font-display font-semibold leading-[1.15] text-ink lg:text-[52px] lg:tracking-[-1.04px] ${
                  right ? "text-[28px] tracking-[-0.56px]" : "text-[22px] tracking-[-0.44px] sm:text-[28px] sm:tracking-[-0.56px]"
                }`}
              >
                {title}
              </h2>
              <p
                className={`font-normal text-ink lg:text-[16px] lg:leading-[22px] ${
                  right
                    ? "text-[12px] leading-normal"
                    : "text-[11px] leading-[14.5px] sm:text-[12px] sm:leading-normal"
                }`}
              >
                {body}
              </p>
              {/* mobile CTA (Figma 1:4680): h44 · px-20 · Archia Bold 12 ·
                  gap 8 — Button base already carries the sizing */}
              {cta && href && (
                <Button
                  href={href}
                  variant="dark"
                  arrow={icon === "phone" ? "none" : "white"}
                  className={`max-lg:font-bold ${
                    right ? "" : "max-lg:h-9 max-lg:px-4 max-lg:text-[11px]"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {cta}
                    {icon === "phone" && (
                      /* desktop 1:1496: 23.8×24 container, glyph 18×17.85 ·
                         mobile 1:4702: 16×16 container, glyph 11.94 */
                      <span className="inline-flex h-4 w-4 items-center justify-center lg:h-6 lg:w-[23.8px]" aria-hidden>
                        <DecorativeIcon
                          src="/assets/nav/phone-white.svg"
                          fit="contain"
                          className="h-3 w-3 lg:h-[17.85px] lg:w-[18px]"
                        />
                      </span>
                    )}
                  </span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
