import { Fragment } from "react";
import Image from "next/image";

export type Stat = {
  value: string;
  unit?: string;
  /** mobile node 1:4542 renders "+" / "%" as small Manrope units; desktop keeps them in the number */
  valueMobile?: string;
  unitMobile?: string;
  label: string;
};

/** Figma 1:1385 desktop stats: Archia 44.167 numbers · Manrope Bold 22 units/labels
 *  Figma 1:4542 mobile stats: Archia 40 numbers · Manrope Bold 16 units/labels */
export const DEFAULT_STATS: Stat[] = [
  { value: "15,000+", valueMobile: "15,000", unitMobile: "+", label: "Trucks delivered" },
  { value: "480", unit: "M", label: "Kilometres driven" },
  { value: "96.4%", valueMobile: "96.4", unitMobile: "%", label: "Trucks up & running" },
  { value: "112+", label: "Dealers & service" },
  { value: "08", unit: "yrs", label: "Battery warranty" },
];

function StatValue({ value, unit, mobile }: { value: string; unit?: string; mobile?: boolean }) {
  const trimmedUnit = unit?.trim();
  const hasTrailingPlus = Boolean(mobile && trimmedUnit && trimmedUnit !== "+" && trimmedUnit.endsWith("+"));
  const unitBase = hasTrailingPlus ? trimmedUnit!.slice(0, -1) : trimmedUnit;

  return (
    <span
      className={
        mobile
          ? "whitespace-nowrap font-display text-[30px] sm:text-[34px] font-semibold leading-[1.1] tracking-[-0.6px] text-white"
          : "whitespace-nowrap font-display text-[40px] font-semibold leading-[1.15] tracking-[-0.78px] text-white lg:text-[44.167px] lg:tracking-[-0.8833px]"
      }
    >
      {value}{" "}
      {trimmedUnit && (
        <span
          className={
            mobile
              ? `${
                  trimmedUnit === "+"
                    ? "text-[24px] sm:text-[26px] align-middle"
                    : "inline-flex items-center gap-[1px] text-[15px] sm:text-[16px]"
                } font-bold font-sans leading-[1.15] text-[#8BB8FF]`
              : "text-[16px] font-bold font-sans leading-[1.15] lg:text-[22px]"
          }
        >
          {unitBase}
          {hasTrailingPlus && (
            <span className="text-[18px] sm:text-[20px] font-bold leading-none">+</span>
          )}
        </span>
      )}
    </span>
  );
}

/**
 * Dark stats band — desktop 1:1384/1:1385 · mobile 1:4542.
 * Rebuilt from the Figma structure: the section itself is one flat solid
 * #041231 (the file's gradient + photo layers sit fully under a solid fill
 * and contribute nothing). Decorative rings/glows are SVG layers above it.
 * Desktop: 1322 row (gap-24 around zero-width divider slots → 48px between
 * the five 226×167 r24 cells), cells justify-center py-32 gap-20,
 * value 44.167×1.15 + label 22 → 42/42 padding = 251 band.
 */
export default function StatsBanner({ stats }: { stats?: Stat[] } = {}) {
  const currentStats = stats !== undefined ? stats : DEFAULT_STATS;

  if (currentStats.length === 0) return null;

  return (
    <section className="relative z-10 -mt-[6px] overflow-clip bg-[#041231]" aria-label="Euler Motors in numbers">
      {/* desktop bg card — the exported 1440×251 "Banner image" fill: gradient +
          concentric rings + ellipse glows all baked in, so it replaces the flat
          #041231 (kept as fallback) and the separately-positioned SVG layers */}
      <Image
        src="/assets/products/banner-image.png"
        alt=""
        fill
        sizes="1440px"
        className="pointer-events-none hidden object-cover lg:block"
      />

      {/* Mobile-only blue ombre glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            "radial-gradient(110% 85% at 90% 5%, rgba(56, 132, 255, 0.45) 0%, rgba(14, 47, 109, 0.3) 48%, rgba(4, 18, 49, 0) 82%), radial-gradient(95% 80% at 10% 95%, rgba(74, 140, 255, 0.34) 0%, rgba(4, 18, 49, 0) 72%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[14px] px-5 py-7 lg:justify-center lg:px-[60px] lg:py-[42px]">
        {/* mobile: Option 4 — two-tone split cards (metric top / tinted label footer) */}
        <div className="grid w-full grid-cols-2 gap-3 lg:hidden">
          {currentStats.map((stat, i) => {
            const isLastOdd = currentStats.length % 2 === 1 && i === currentStats.length - 1;
            return (
              <MobileCard
                key={stat.label || i}
                stat={stat}
                className={isLastOdd ? "col-span-2" : undefined}
              />
            );
          })}
        </div>

        {/* desktop row — Figma 1:1385: 1322 wide, gap-24 around zero-width divider
            slots yields 48px between the five flex-1 (226 @ 1440) cells; the row's
            items-center puts each 62px divider's center at 52.5 of the 167 cells */}
        <div className="hidden w-full items-center gap-6 lg:flex">
          {currentStats.map((stat, i) => (
            <Fragment key={stat.label || i}>
              <div className="flex h-[167px] flex-1 flex-col items-center justify-center gap-5 overflow-clip rounded-[24px] px-[2px] py-8">
                <StatValue value={stat.value} unit={stat.unit} />
                <p className="font-sans text-center text-[22px] font-bold leading-[normal] text-white min-[1366px]:whitespace-nowrap">
                  {stat.label}
                </p>
              </div>
              {i < currentStats.length - 1 && <DesktopDivider />}
            </Fragment>
          ))}
        </div>
      </div>

      {/* mobile rings (Figma 1:4599) — 723.542² at right -384.58 / top 46.58,
          painted above the content like the Figma layer order; clipped at the right edge */}
      <div aria-hidden className="absolute -right-[384.58px] top-[46.58px] size-[723.542px] lg:hidden">
        <div className="absolute inset-[-1.73%]">
          <Image
            src="/assets/mobile/stats-concentric.svg"
            alt=""
            fill
            sizes="749px"
            className="pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
}

function MobileCard({ stat, className }: { stat: Stat; className?: string }) {
  return (
    <div
      className={`flex flex-col justify-between overflow-hidden rounded-[14px] border border-white/15 bg-white/[0.04] backdrop-blur-sm${
        className ? ` ${className}` : ""
      }`}
    >
      <div className="flex flex-1 items-center justify-center px-3 py-5 text-center">
        <StatValue value={stat.valueMobile ?? stat.value} unit={stat.unitMobile ?? stat.unit} mobile />
      </div>
      <div className="flex min-h-[48px] items-center justify-center border-t border-white/10 bg-white/[0.08] px-3 py-2 text-center">
        <p className="text-[12px] sm:text-[13px] font-semibold leading-tight text-white/90">{stat.label}</p>
      </div>
    </div>
  );
}

/** desktop hairline — Line 86 (62×1) rotated 90° inside a zero-width slot
 *  (Figma 1:1395 `w-0`); row items-center → line center lands at y 52.5 */
function DesktopDivider() {
  return (
    <span aria-hidden className="flex h-[62px] w-0 shrink-0 items-center justify-center">
      <Image
        src="/assets/products/divider.svg"
        alt=""
        width={62}
        height={1}
        className="h-px w-[62px] max-w-none rotate-90"
      />
    </span>
  );
}

/** mobile hairline — Line 86 (43.4×0.7, white @40%) rotated 90° in a zero-width slot */
function MobileDivider() {
  return (
    <span aria-hidden className="flex h-[43.4px] w-0 shrink-0 items-center justify-center">
      <Image
        src="/assets/mobile/stats-divider.svg"
        alt=""
        width={44}
        height={1}
        className="h-[0.7px] w-[43.4px] max-w-none rotate-90"
      />
    </span>
  );
}
