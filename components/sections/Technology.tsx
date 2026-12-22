import Image from "next/image";
import Eyebrow from "../ui/Eyebrow";
import Button from "../ui/Button";
import DecorativeIcon from "../ui/DecorativeIcon";
import { StrapiMedia } from "@/types/strapi";
import { mediaUrl } from "@/lib/strapi/client";

export interface TechnologyCardItem {
  id?: number;
  tag?: string;
  title: string;
  description: string;
  image?: StrapiMedia | string;
  mobileImage?: StrapiMedia | string;
}

export interface TechnologyProps {
  eyebrow?: string;
  title?: string;
  subheading?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  cards?: TechnologyCardItem[];
}

const DEFAULT_CARDS: TechnologyCardItem[] = [
  {
    tag: "01 / Battery",
    title: "Performance through every season.",
    description:
      "Liquid cooling keeps battery temperatures stable across summers, winters and monsoons.",
  },
  {
    tag: "02 / Comfort & Safety",
    title: "Comfort built for the workday.",
    description:
      "Spacious cabin, comfortable seating, power steering and integrated features make every drive easier.",
  },
  {
    tag: "03 / Shepherd App",
    title: "Your fleet. One dashboard.",
    description:
      "Track vehicles, charging, operations and service alerts through the Shepherd mobile app.",
  },
  {
    tag: "04 / Performance",
    title: "Power through demanding terrain.",
    description:
      "Torque and driving modes tackle steep slopes, rough roads and demanding conditions.",
  },
];

/**
 * TECHNOLOGY section (desktop 1:1618 · mobile 1:4784).
 * Four cards: 01 Battery · 02 Safety (heading top-left on mobile) · 03 App
 * (+store badges, phone mockup on mobile) · 04 Performance. Mobile CTA sits
 * below the cards, centered (1:4818); desktop keeps it in the header.
 * Desktop card art/positions follow Figma 1:1640–1:1668 exactly.
 */
export default function Technology({
  eyebrow = "MADE FOR THE MILES",
  title = "Built for Indian roads.",
  ctaLabel = "See how it works",
  ctaHref = "/technology",
  cards,
}: TechnologyProps = {}) {
  const showCta = Boolean(ctaLabel && ctaHref);
  const activeCards = cards && cards.length >= 4 ? cards : DEFAULT_CARDS;
  const card1 = activeCards[0] || DEFAULT_CARDS[0];
  const card2 = activeCards[1] || DEFAULT_CARDS[1];
  const card3 = activeCards[2] || DEFAULT_CARDS[2];
  const card4 = activeCards[3] || DEFAULT_CARDS[3];

  const card1Img = card1.image ? mediaUrl(card1.image) : undefined;
  const card1MobileImg = card1.mobileImage ? mediaUrl(card1.mobileImage) : card1Img;

  const card2Img = card2.image ? mediaUrl(card2.image) : undefined;
  const card2MobileImg = card2.mobileImage ? mediaUrl(card2.mobileImage) : card2Img;

  const card3Img = card3.image ? mediaUrl(card3.image) : undefined;
  const card3MobileImg = card3.mobileImage ? mediaUrl(card3.mobileImage) : card3Img;

  const card4Img = card4.image ? mediaUrl(card4.image) : undefined;
  const card4MobileImg = card4.mobileImage ? mediaUrl(card4.mobileImage) : card4Img;

  return (
    <section id="technology" className="bg-white" aria-label="Technology">
      {/* container — Figma 1:1618: 1440×1036, padding 48/80, column, items-start,
          gap 42 (header 1280×100 → cards 1280×798: rows 431 + 20 + 343) */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 pb-10 pt-[42px] sm:pb-12 lg:h-[1036px] lg:items-center lg:gap-[42px] lg:px-[80px] lg:pb-12 lg:pt-12">
        {/* header */}
        <div className="flex w-full flex-col items-start gap-5 lg:items-center lg:text-center">
          <div className="flex flex-col items-start gap-4 lg:items-center">
            {eyebrow && <Eyebrow label={eyebrow} />}
            <h2 className="font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.56px] text-ink lg:text-[52px] lg:tracking-[-1.04px]">
              {title}
            </h2>
          </div>
          {/* wrapper hides on mobile — Button's base `inline-flex` beats a plain
              `hidden` under Tailwind v4's cascade, so the display toggle lives here */}
          {showCta && (
            <div className="hidden lg:block">
              <Button href={ctaHref!} variant="dark" arrow="white">
                {ctaLabel}
              </Button>
            </div>
          )}
        </div>

        {/* cards — mobile 12px apart, rows 20px apart on lg (Figma 1:1639) ·
            mobile CTA 24px below the cards, centered (Figma 1:4818) */}
        <div className="flex w-full flex-col gap-6">
          <div className="flex w-full flex-col gap-3 lg:gap-5">
            {/* row 1 */}
            <div className="flex w-full flex-col gap-3 lg:flex-row lg:gap-5">
              <article className={`relative min-h-[285px] h-[285px] w-full overflow-clip rounded-xl ${card1Img ? "bg-[#c5d2e5]" : "bg-[#d9e1eb]"} sm:min-h-[300px] sm:h-[300px] lg:h-[431px] lg:w-[519px] lg:rounded-3xl`}>
                {card1Img ? (
                  <>
                    <Image
                      src={card1Img}
                      alt={card1.title}
                      fill
                      sizes="(max-width:1024px) 393px, 519px"
                      className="hidden object-cover lg:block lg:scale-[1.3] lg:-translate-y-[14%] lg:translate-x-[10%]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 -top-12 bottom-0 overflow-hidden lg:hidden">
                      <Image
                        src={card1MobileImg || card1Img}
                        alt={card1.title}
                        fill
                        sizes="393px"
                        className="object-cover object-[right_top]"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    {/* desktop card art — both Figma CARD fills (1:1641), bottom-anchored */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-cover bg-bottom max-lg:hidden"
                      style={{ backgroundImage: "url('/assets/technology/card-battery.png')" }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-cover bg-bottom max-lg:hidden"
                      style={{ backgroundImage: "url('/assets/technology/card-battery2.png')" }}
                    />
                    {/* battery pack — mobile Figma 1:4798: 309.6×229.3 at (114.13, -81.26)
                        of the 353px card · desktop Figma 1:1646: 470.947×348.682 at (164.57, -108.52) */}
                    <Image
                      src="/assets/technology/battery.png"
                      alt="Water-cooled Euler battery pack"
                      width={471}
                      height={349}
                      className="pointer-events-none absolute left-auto right-[-10px] top-[-92px] w-[66%] max-w-[245px] object-cover sm:left-[35%] sm:right-auto sm:top-[-85px] sm:w-[60%] sm:max-w-[320px] lg:left-[185px] lg:top-[-125px] lg:h-[348.682px] lg:w-[470.947px] lg:max-w-none"
                    />
                  </>
                )}
                <CardHeading
                  className="z-10 inset-x-[14px] bottom-[14px] lg:inset-x-auto lg:top-auto lg:bottom-[24px] lg:left-[28px] lg:w-[465px]"
                  num={card1.tag || "01 / Battery"}
                  title={card1.title}
                  titleW="max-w-[260px] sm:max-w-none lg:max-w-[420px]"
                  desc={card1.description}
                  descW="max-lg:max-w-full lg:max-w-[465px]"
                />
              </article>
              <article className="relative h-[250px] w-full overflow-clip rounded-xl bg-[#d9e1eb] sm:h-[300px] lg:h-[431px] lg:flex-1 lg:rounded-3xl">
                {card2Img ? (
                  <>
                    <Image
                      src={card2Img}
                      alt={card2.title}
                      fill
                      sizes="(max-width:1024px) 393px, 741px"
                      className="object-cover max-lg:hidden"
                    />
                    <Image
                      src={card2MobileImg || card2Img}
                      alt={card2.title}
                      fill
                      sizes="393px"
                      className="object-cover lg:hidden"
                    />
                  </>
                ) : (
                  <>
                    {/* desktop: cabin interior · mobile: truck exterior photo (Figma node 2437:3959) */}
                    <Image
                      src="/assets/technology/card-safety.png"
                      alt={card2.title}
                      fill
                      sizes="(max-width:1024px) 393px, 741px"
                      className="object-cover max-lg:hidden"
                    />
                    {/* mobile: the truck split from its background */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-no-repeat lg:hidden"
                      style={{ backgroundImage: "url('/assets/technology/card-safety-mobile-bg.png')", backgroundSize: "100% 100%" }}
                    />
                    <Image
                      src="/assets/technology/card-safety-mobile-truck.png"
                      alt={card2.title}
                      width={1909}
                      height={1040}
                      sizes="240px"
                      className="pointer-events-none absolute -bottom-6 right-[-15px] w-[82%] [-webkit-mask-image:linear-gradient(to_bottom_right,transparent_15%,black_45%)] [mask-image:linear-gradient(to_bottom_right,transparent_15%,black_45%)] lg:hidden"
                    />
                    {/* mobile scrim behind the top-left heading (Figma 1:4800: #d0d9e9 fade) */}
                    <div aria-hidden className="absolute inset-x-0 top-0 h-[103px] bg-gradient-to-b from-[#d0d9e9] to-transparent lg:hidden" />
                    {/* desktop glow — Ellipse 3424 svg (Figma 1:1648 / 2437:3960): container 811.56×184.94
                        at (-79.29, -16.87), svg oversized via insets -85.11%/-19.39% */}
                    <div aria-hidden className="absolute left-[-79.29px] top-[-16.87px] hidden h-[184.94px] w-[811.56px] lg:block">
                      <div
                        className="pointer-events-none absolute inset-[-85.11%_-19.39%] bg-no-repeat"
                        style={{ backgroundImage: "url('/assets/technology/ellipse.svg')", backgroundSize: "100% 100%" }}
                      />
                    </div>
                  </>
                )}

                <CardHeading
                  className="z-10 left-[14px] top-[14px] w-[281px] lg:left-[28px] lg:top-[30px] lg:w-[534px]"
                  num={card2.tag || "02 / Safety"}
                  title={card2.title}
                  titleW="max-lg:max-w-[236px] lg:max-w-[244px]"
                  descW="max-lg:max-w-[220px] lg:max-w-[327px]"
                  desc={card2.description}
                />
              </article>
            </div>

            {/* row 2 */}
            <div className="flex w-full flex-col gap-3 lg:flex-row lg:gap-5">
              <article className={`relative min-h-[260px] h-[260px] w-full overflow-clip rounded-xl ${card3Img ? "bg-[#c5d2e5]" : "bg-[#d9e1eb]"} sm:h-[290px] lg:h-[343px] lg:w-[671px] lg:rounded-3xl`}>
                {card3Img ? (
                  <>
                    <Image
                      src={card3Img}
                      alt={card3.title}
                      fill
                      sizes="(max-width:1024px) 393px, 671px"
                      className="hidden object-contain object-right-bottom scale-[1.08] translate-y-[11%] origin-bottom-right lg:block"
                    />
                    <Image
                      src={card3MobileImg || card3Img}
                      alt={card3.title}
                      fill
                      sizes="393px"
                      className="object-contain object-right-bottom scale-[1.08] translate-y-[11%] origin-bottom-right lg:hidden"
                    />
                  </>
                ) : (
                  <>
                    {/* bg — Figma 1:1655: a 671×442 image frame at top-0.36, clipped by the card */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-[0.36px] h-[442px] w-[671px] bg-cover bg-center max-lg:hidden"
                      style={{ backgroundImage: "url('/assets/technology/app-photo.png')" }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 scale-[1.15] bg-cover bg-center lg:hidden"
                      style={{ backgroundImage: "url('/assets/technology/card-app-mobile.png')" }}
                    />
                    {/* mobile phone mockup — Figma 1:4799 overlay: 51.41% wide at
                        (55.15%, 6.34%), bleeding past the card bottom */}
                    <Image
                      src="/assets/technology/app-phone-mobile.png"
                      alt="Euler fleet app on a phone"
                      width={181}
                      height={259}
                      className="pointer-events-none absolute left-[55.15%] top-[6.34%] h-[103.63%] w-[51.41%] object-cover lg:hidden"
                    />
                    {/* phone — desktop Figma 1:1656: 292×440 at (370, 25.22) */}
                    <Image
                      src="/assets/technology/app-phone.png"
                      alt="Euler fleet app on a phone"
                      width={292}
                      height={440}
                      className="pointer-events-none absolute left-[370px] top-[25.22px] h-[440px] w-[292px] object-cover max-lg:hidden"
                    />
                  </>
                )}
                {/* on lg the wrapper spans the card so heading and badges place
                    independently (Figma 1:1657/1:1661); mobile keeps the narrow
                    heading column at bottom-left, badges in flow (Figma 1:4806) */}
                <div className="z-10 absolute bottom-[14px] left-[14px] flex w-[197.8px] flex-col gap-2 sm:gap-3 lg:inset-0 lg:w-auto lg:p-0">
                  <CardHeading
                    className={
                      card3Img
                        ? "max-lg:static lg:right-auto lg:top-[30px] lg:bottom-auto lg:left-[30px] lg:w-[320px]"
                        : "max-lg:static lg:right-auto lg:bottom-[123.36px] lg:left-[30px] lg:w-[376px]"
                    }
                    num={card3.tag || "03 / App"}
                    title={card3.title}
                    descW={card3Img ? "max-lg:max-w-[200px] lg:max-w-[280px]" : "lg:max-w-[376px]"}
                    desc={card3.description}
                  />
                  {!card3Img && (
                    <div className="flex items-start gap-[4.8px] lg:absolute lg:left-[30px] lg:top-[253.29px]">
                      {/* App Store badge — Figma "Component 2" (r6, border #a6a6a6). Width is
                          content-hugged: Manrope runs wider than Figma's SF Compact at 18.9px */}
                      <span className="flex h-[22.1px] w-auto shrink-0 items-center gap-[2.35px] rounded-[3.3px] border border-[#a6a6a6] bg-black px-[3.7px] lg:h-[42px] lg:gap-2 lg:rounded-md lg:px-[7.35px]">
                        <DecorativeIcon src="/assets/technology/apple.svg" className="h-[13px] w-[11px] lg:h-[25.2px] lg:w-[21px]" />
                        <span className="flex flex-col whitespace-nowrap text-white">
                          <span className="text-[5px] leading-[1.2] lg:text-[9.45px] lg:leading-[9.45px]">Download on the</span>
                          <span className="text-[9.9px] font-medium leading-none tracking-[-0.47px] lg:text-[18.9px]">App Store</span>
                        </span>
                      </span>
                      {/* Google Play badge — Figma "Component 3". The path90 wordmark is stored
                          vertically flipped in Figma and rendered with -scale-y-100 */}
                      <span className="flex h-[22.1px] w-auto shrink-0 items-center gap-[2.35px] rounded-[3.3px] border border-[#a6a6a6] bg-black px-[3.7px] lg:h-[42px] lg:gap-2 lg:rounded-md lg:px-[7.35px]">
                        <DecorativeIcon src="/assets/technology/playstore.svg" className="h-[13px] w-[12px] lg:h-[25.2px] lg:w-[22.05px]" />
                        <span className="flex flex-col gap-[1.7px] whitespace-nowrap text-white lg:gap-[3.15px]">
                          <span className="text-[5.5px] uppercase leading-none lg:text-[10.5px]">GET IT ON</span>
                          <span className="text-[9.9px] font-medium leading-none tracking-[-0.47px] lg:text-[18.9px]">Google Play</span>
                        </span>
                      </span>
                    </div>
                  )}
                </div>
              </article>
              <article className={`relative h-[250px] w-full overflow-clip rounded-xl ${card4Img ? "bg-[#c4d3e5]" : "bg-[#d9e1eb]"} sm:h-[290px] lg:h-[343px] lg:flex-1 lg:rounded-3xl`}>
                {card4Img ? (
                  <>
                    <Image
                      src={card4Img}
                      alt={card4.title}
                      fill
                      sizes="(max-width:1024px) 393px, 589px"
                      className="pointer-events-none object-cover object-top -translate-y-[12%] max-lg:hidden"
                    />
                    <Image
                      src={card4MobileImg || card4Img}
                      alt={card4.title}
                      fill
                      sizes="393px"
                      className="pointer-events-none object-cover object-top -translate-y-[10%] lg:hidden"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-[#c4d3e5] via-[#c4d3e5]/70 to-transparent"
                    />
                  </>
                ) : (
                  <>
                    {/* desktop: Figma node 2437:3954 */}
                    <Image
                      src="/assets/technology/card-perf.png"
                      alt={card4.title}
                      fill
                      sizes="(max-width:1024px) 393px, 589px"
                      className="pointer-events-none object-cover object-bottom max-lg:hidden"
                    />
                    <Image
                      src="/assets/technology/card-perf-mobile.png"
                      alt={card4.title}
                      fill
                      sizes="393px"
                      className="object-cover scale-[1.25] -translate-y-[10%] translate-x-[10%] lg:hidden"
                    />
                  </>
                )}
                <CardHeading
                  className="z-10 inset-x-[14px] bottom-[14px] lg:inset-x-[30px] lg:bottom-[24px]"
                  num={card4.tag || "04 / Performance"}
                  title={card4.title}
                  descW="lg:max-w-[484px]"
                  desc={card4.description}
                />
              </article>
            </div>
          </div>

          {/* mobile CTA (Figma 1:4818) — 24px below the cards, centered;
              the heading area carries no button on mobile (1:4785) */}
          {showCta && (
            <Button href={ctaHref!} variant="dark" arrow="white" className="self-center lg:hidden">
              {ctaLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

function CardHeading({
  num,
  title,
  desc,
  titleW = "",
  descW = "lg:max-w-[427px]",
  className = "inset-x-[14px] bottom-[14px]",
}: {
  num: string;
  title: string;
  desc: string;
  /** per-card title max-width (Figma), e.g. the Safety title wraps at 244px */
  titleW?: string;
  /** per-card description max-width (Figma: 427 · 327 · 376 · 484) */
  descW?: string;
  className?: string;
}) {
  return (
    <div className={`absolute flex flex-col items-start gap-2.5 sm:gap-3 ${className}`}>
      <p className="font-display text-[12px] font-bold leading-[10.75px] tracking-[1.19px] text-ink-3 lg:text-[11px] lg:leading-[17.82px] lg:tracking-[1.98px]">
        {num}
      </p>
      <h3 className={`font-display text-[18px] font-bold leading-[1.15] tracking-[-0.36px] text-ink lg:text-[28px] lg:font-semibold lg:tracking-[-0.84px] ${titleW}`}>
        {title}
      </h3>
      <p className={`max-w-full text-[12px] leading-snug text-ink lg:text-[15px] xl:text-[16px] lg:leading-normal ${descW}`}>
        {desc}
      </p>
    </div>
  );
}
