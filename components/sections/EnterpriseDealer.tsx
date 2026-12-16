import Image from "next/image";
import Link from "next/link";
import Eyebrow from "../ui/Eyebrow";
import Button from "../ui/Button";

const BULLETS = [
  "Your route is based on your data.",
  "Guaranteed spare parts at every hub.",
  "Complete setup for charging at the warehouse.",
  "A dedicated account manager for you.",
];

export interface EnterpriseDealerProps {
  enterpriseEyebrow?: string;
  enterpriseTitle?: string;
  enterpriseDesc?: string;
  enterpriseCtaLabel?: string;
  enterpriseCtaHref?: string;
  enterpriseBullets?: string[] | string;
  dealerEyebrow?: string;
  dealerTitle?: string;
  dealerDesc?: string;
  dealerSecondaryCtaLabel?: string;
  dealerSecondaryCtaHref?: string;
  dealerPrimaryCtaLabel?: string;
  dealerPrimaryCtaHref?: string;
  dealerImage?: string;
}

/**
 * Enterprise + Dealer cards (desktop 1:1908 · mobile 1:4965).
 * Desktop: 800px dark card + 460px light card, gap 20, pb 19 (no top pad).
 */
export default function EnterpriseDealer({
  enterpriseEyebrow = "Enterprise",
  enterpriseTitle = "Need 50+ trucks?",
  enterpriseDesc = "We check your routes on your own data first. Then connect with you.",
  enterpriseCtaLabel = "Talk to our team",
  enterpriseCtaHref = "/products",
  enterpriseBullets,
  dealerEyebrow = "38 cities open",
  dealerTitle = "Want to become a dealer?",
  dealerDesc = "Your area, with clear numbers.\nWe manage showroom setup and training.",
  dealerSecondaryCtaLabel = "Download details",
  dealerSecondaryCtaHref = "/products",
  dealerPrimaryCtaLabel = "Apply now",
  dealerPrimaryCtaHref = "/products",
  dealerImage,
}: EnterpriseDealerProps = {}) {
  const dealerPhotoSrc = dealerImage || "/assets/enterprise/dealer-photo.png";
  const currentBullets =
    typeof enterpriseBullets === "string"
      ? enterpriseBullets.split("\n").map((s) => s.trim()).filter(Boolean)
      : Array.isArray(enterpriseBullets) && enterpriseBullets.length > 0
      ? enterpriseBullets
      : BULLETS;
  const mid = Math.ceil(currentBullets.length / 2);
  const col1 = currentBullets.slice(0, mid);
  const col2 = currentBullets.slice(mid);
  const showEnterpriseCta = Boolean(enterpriseCtaLabel && enterpriseCtaHref);
  const showDealerSecondaryCta = Boolean(dealerSecondaryCtaLabel && dealerSecondaryCtaHref);
  const showDealerPrimaryCta = Boolean(dealerPrimaryCtaLabel && dealerPrimaryCtaHref);

  return (
    <section className="bg-white" aria-label="Enterprise and dealership">
      {/* Figma 1:1908 root — align-self stretch (max-w-1440) · padding 0 60px
          19px 60px · flex row · gap 20 · justify/align center. Cards cap at
          Figma's fixed 800/460 widths: at a 1440 viewport the 1280px row
          centers in the 1320px content box (20px sides), matching the frame
          exactly; below ~1420px the cards shrink proportionally instead of
          overflowing. Mobile (1:4965) keeps its own 20px gutters */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 pb-5 pt-2 lg:flex-row lg:items-center lg:justify-center lg:gap-5 lg:px-[60px] lg:pt-0 lg:pb-[19px]">
        {/* Enterprise card — 800×510 on #041231 (Figma 1:1909) */}
        <div className="relative h-[419px] w-full overflow-clip rounded-[8px] bg-deep lg:h-[510px] lg:w-auto lg:max-w-[800px] lg:flex-[800] lg:rounded-[24px]">
          {/* Ellipse 3427 — container 603.078×927.122 at (468.49, -395.37),
              rotated 61.22° · scale-y .92 · skew-x 23.46° (Figma 1:1910) */}
          <div aria-hidden className="absolute left-[468.49px] top-[-395.37px] hidden h-[927.122px] w-[603.078px] items-center justify-center lg:flex">
            <div className="flex-none rotate-[61.22deg] scale-y-92 skew-x-[23.46deg]">
              <div className="relative h-[526.727px] w-[582.672px]">
                <div className="absolute inset-[-40.25%_-36.38%]">
                  <Image src="/assets/enterprise/ellipse.svg" alt="" fill sizes="1007px" className="pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
          {/* concentric rings svg — 840.105² at (524, -294.6), svg inset -2.18% (Figma 1:1911) */}
          <div aria-hidden className="absolute left-[524px] top-[-294.6px] hidden h-[840.105px] w-[840.105px] lg:block">
            <div className="absolute inset-[-2.18%]">
              <Image src="/assets/enterprise/glow.svg" alt="" fill sizes="877px" className="pointer-events-none" />
            </div>
          </div>
          {/* Ellipse 3426 — container 227.546×365.607 at (649.23, -133.41) (Figma 1:1950) */}
          <div aria-hidden className="absolute left-[649.23px] top-[-133.41px] hidden h-[365.607px] w-[227.546px] items-center justify-center lg:flex">
            <div className="flex-none rotate-[61.22deg] scale-y-92 skew-x-[23.46deg]">
              <div className="relative h-[149.962px] w-[281.871px]">
                <div className="absolute inset-[-141.37%_-75.21%]">
                  <Image src="/assets/enterprise/ellipse2.svg" alt="" fill sizes="796px" className="pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
          {/* mobile glow — measured pixel-by-pixel from the Figma render of
              1:4966: the blurred #1D6FFF Ellipse 3427 reads as an elliptical
              wash entering from the top-right, peak α .95 at the corner fading
              to nothing ~250px left / ~350px down (the node's own coordinates
              keep the blob off-canvas, so the gradient reproduces its rendered
              result directly) */}
          <div
            aria-hidden
            className="absolute inset-0 lg:hidden"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 250px 350px at 370px 30px, rgba(29,111,255,0.95) 0%, rgba(29,111,255,0.84) 20%, rgba(29,111,255,0.66) 40%, rgba(29,111,255,0.45) 55%, rgba(29,111,255,0.28) 70%, rgba(29,111,255,0.13) 85%, rgba(29,111,255,0) 100%)",
            }}
          />
          {/* mobile concentric ellipses (Figma 1:4967-71) — four hairline ring
              svgs (203.1 / 321.7 / 463.3 / 599.1) entering the card from the
              top-right. Single pass at Figma's 6.525px blur: the render
              measures the bands at just +5–9/255 over the wash — subtle
              ripples, not dominant rings */}
          <div
            aria-hidden
            className="absolute left-[126.95px] right-[-353.05px] top-[calc(50%_-_239.07px)] h-[599.105px] -translate-y-1/2 blur-[6.525px] lg:hidden"
          >
            <div className="absolute left-0 top-0 size-[599.105px]">
              <Image src="/assets/enterprise/ellipse-66.svg" alt="" fill sizes="599px" className="pointer-events-none" />
            </div>
            <div className="absolute left-[67.92px] top-[67.92px] size-[463.273px]">
              <Image src="/assets/enterprise/ellipse-65.svg" alt="" fill sizes="463px" className="pointer-events-none" />
            </div>
            <div className="absolute left-[138.7px] top-[138.7px] size-[321.717px]">
              <Image src="/assets/enterprise/ellipse-64.svg" alt="" fill sizes="322px" className="pointer-events-none" />
            </div>
            <div className="absolute left-[198px] top-[198px] size-[203.104px]">
              <Image src="/assets/enterprise/ellipse-62.svg" alt="" fill sizes="203px" className="pointer-events-none" />
            </div>
          </div>

          {/* content — (36, 43.27) 727×408, justify-between (Figma 1:1916) */}
          <div className="relative z-10 flex h-full flex-col justify-between p-6 py-8 lg:absolute lg:left-[36px] lg:top-[43.27px] lg:h-[408px] lg:w-[727px] lg:p-0">
            <div className="flex flex-col gap-4 lg:gap-5">
              {enterpriseEyebrow && <Eyebrow label={enterpriseEyebrow} dark />}
              <h2 className="font-display text-[32px] font-semibold leading-[40px] tracking-[-0.64px] text-white lg:leading-[1.15] lg:tracking-[-1.04px] lg:text-[52px]">
                {enterpriseTitle}
              </h2>
              <p className="max-w-[260px] text-[12px] leading-snug text-white lg:max-w-[359px] lg:text-[16px] lg:leading-normal">
                {enterpriseDesc}
              </p>
            </div>

            {/* desktop: button + bullets, gap 24 (Figma 1:1924) — self-start
                keeps the button at its intrinsic ~208px width (1:1926) instead
                of stretching to the 727px column */}
            <div className="hidden lg:flex lg:flex-col lg:gap-6">
              {showEnterpriseCta && (
                <Button href={enterpriseCtaHref} variant="white" arrow="ink" className="self-start text-ink">
                  {enterpriseCtaLabel}
                </Button>
              )}
              {currentBullets.length > 0 && (
                <div className="flex gap-[26px]">
                  <div className="flex flex-col gap-4">
                    {col1.map((b) => (
                      <Bullet key={b} text={b} />
                    ))}
                  </div>
                  {col2.length > 0 && (
                    <div className="flex flex-col gap-4">
                      {col2.map((b) => (
                        <Bullet key={b} text={b} />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* mobile bullets + CTA inline */}
            {currentBullets.length > 0 && (
              <ul className="mt-8 flex flex-col gap-1.5 lg:hidden">
                {currentBullets.map((b) => (
                  <li key={b}>
                    <Bullet text={b} />
                  </li>
                ))}
              </ul>
            )}
            {showEnterpriseCta && (
              <div className="lg:hidden">
                <Button href={enterpriseCtaHref} variant="white" arrow="ink" className="w-full text-ink">
                  {enterpriseCtaLabel}
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Dealer card — desktop 460×510 (Figma 1:1951) · mobile 353×430 (Figma 1:5005) */}
        <div className="relative h-[430px] w-full overflow-clip rounded-[8px] bg-[linear-gradient(175.22deg,rgba(194,211,241,0.8)_21.28%,rgba(91,148,214,0.8)_151.97%)] lg:h-[510px] lg:w-auto lg:max-w-[460px] lg:flex-[460] lg:rounded-[24px] lg:bg-[linear-gradient(175.65deg,rgba(194,211,241,0.8)_21.28%,rgba(91,148,214,0.8)_151.97%)]">
          {dealerImage ? (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[240px] w-full overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_28%)] lg:h-[290px]"
            >
              <Image
                src={dealerPhotoSrc}
                alt="Euler dealership"
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover object-bottom"
              />
            </div>
          ) : (
            <>
              {/* mobile photo — window 312×249 at (50, 221.67), img h 125.24% (Figma 1:5006) */}
              <div className="absolute left-[50px] top-[221.67px] h-[249px] w-[312px] overflow-hidden lg:hidden">
                <Image
                  src={dealerPhotoSrc}
                  alt="Euler dealership"
                  width={467}
                  height={467}
                  className="absolute left-0 top-0 h-[125.24%] w-full object-cover"
                />
              </div>
              {/* desktop photo — Figma 1:1952 window 467×373 at (19.5, 200.27) of the
                  460px card, as % (4.24% / 101.52%) so it scales with the wider card */}
              <div aria-hidden className="absolute left-[4.24%] top-[200.27px] hidden h-[373px] w-[101.52%] overflow-hidden lg:block">
                <Image
                  src={dealerPhotoSrc}
                  alt="Euler dealership"
                  width={467}
                  height={467}
                  className="absolute left-0 top-0 h-[125.24%] w-full object-cover"
                />
              </div>
            </>
          )}

          {/* content — mobile (20, 19.67) w-313, gaps 12/16/12 (Figma 1:5007) ·
              desktop (24, 40.27) capped at the 412px Figma width (1:1953) and
              inset 24px both sides so it shrinks, not clips, on narrow cards */}
          <div className="absolute inset-x-5 top-[19.67px] flex flex-col lg:inset-x-[24px] lg:top-[40.27px] lg:max-w-[412px]">
            {dealerEyebrow && <Eyebrow label={dealerEyebrow} />}
            {/* mobile width breaks the heading after "become" (line 1 measures
                256.9px · "Want to become a" would need 286px, so 264 lands
                between them) — Figma 1:5007 two-line wrap */}
            <h2 className="mt-3 w-[264px] font-display text-[32px] font-semibold leading-[1.15] tracking-[-0.64px] text-ink lg:w-full">
              {dealerTitle}
            </h2>
            <p className="mt-4 w-[248px] text-[12px] leading-4 text-ink lg:mt-2.5 lg:w-full lg:text-[16px] lg:leading-[21.33px]">
              {dealerDesc.split("\n").map((line, idx) => (
                <span key={idx}>
                  {idx > 0 && <br />}
                  {line}
                </span>
              ))}
            </p>
            {(showDealerSecondaryCta || showDealerPrimaryCta) && (
              <div className="mt-3 flex gap-3 lg:mt-5">
                {showDealerSecondaryCta && (
                  <Link
                    href={dealerSecondaryCtaHref}
                    className="flex h-11 flex-1 items-center justify-center rounded-[4px] border border-ink/50 bg-surface px-5 font-display text-[12px] font-semibold leading-none text-ink lg:h-[42px] lg:border-white/50 lg:bg-surface/50 lg:px-6 lg:text-[14px] lg:backdrop-blur-[10px] hover:bg-white/80 transition-colors"
                  >
                    {dealerSecondaryCtaLabel}
                  </Link>
                )}
                {showDealerPrimaryCta && (
                  <Link
                    href={dealerPrimaryCtaHref}
                    className="flex h-11 flex-1 items-center justify-center gap-2 rounded-[4px] bg-ink px-5 font-display text-[12px] font-semibold leading-none text-white lg:h-[42px] lg:border-[0.5px] lg:border-solid lg:border-white lg:px-6 lg:text-[14px] hover:bg-black transition-colors"
                  >
                    {dealerPrimaryCtaLabel}
                    <Image src="/assets/enterprise/btn-arrow2.svg" alt="" width={22} height={14} aria-hidden className="h-3 w-[18.857px] lg:h-3.5 lg:w-[22px]" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <span className="flex items-center gap-1.5 lg:gap-2">
      <Image src="/assets/enterprise/icon-check.svg" alt="" width={10} height={10} aria-hidden className="size-[8px] shrink-0 lg:size-[10px]" />
      <span className="whitespace-nowrap font-display text-[12px] font-medium leading-[1.15] tracking-[-0.32px] text-[#f3f4f5] lg:text-[16px] lg:font-bold">
        {text}
      </span>
    </span>
  );
}
