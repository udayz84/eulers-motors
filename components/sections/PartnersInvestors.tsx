import { PartnersSectionData } from "@/types/strapi";
import { mediaUrl } from "@/lib/strapi/client";

const DEFAULT_PARTNERS = [
  { src: "/assets/partners-investors/qrg.webp", alt: "QRG", width: 79.834, desktopWidth: 223.602 },
  { src: "/assets/partners-investors/moglix.webp", alt: "Moglix", width: 64.224, desktopWidth: 179.88 },
  { src: "/assets/partners-investors/jetty.webp", alt: "JETTY Ventures", width: 58.531, desktopWidth: 163.934 },
  { src: "/assets/partners-investors/blume.webp", alt: "BLUME", width: 58.531, desktopWidth: 163.934 },
  { src: "/assets/partners-investors/gic.webp", alt: "GIC", width: 58.531, desktopWidth: 163.934 },
];

function PartnerLogos({
  partners,
  duplicate = false,
}: {
  partners: { src: string; alt: string; width: number; desktopWidth: number }[];
  duplicate?: boolean;
}) {
  return (
    <div className="flex shrink-0 items-center gap-[88px] pr-[88px]" aria-hidden={duplicate}>
      {partners.map((partner, index) => (
        <img
          key={`${duplicate ? "loop-" : ""}${partner.alt}-${index}`}
          src={partner.src}
          alt={partner.alt || "Partner logo"}
          height={64}
          className="h-[64px] w-auto max-w-[200px] shrink-0 object-contain"
        />
      ))}
    </div>
  );
}

export interface PartnersInvestorsProps {
  title?: string;
  eyebrow?: string;
  data?: PartnersSectionData;
}

export default function PartnersInvestors({
  title,
  eyebrow,
  data,
}: PartnersInvestorsProps) {
  const sectionEyebrow = data?.eyebrow || eyebrow || "Partners and investors";
  const sectionTitle = data?.title || title || "Trusted by investors.";

  const partnersList =
    data?.logos && data.logos.length > 0
      ? data.logos.map((logo) => {
          const ratio =
            logo.width && logo.height ? logo.width / logo.height : 1.64;
          return {
            src: mediaUrl(logo, ""),
            alt: logo.alternativeText || "Partner logo",
            width: Math.round(ratio * 35.704),
            desktopWidth: Math.round(ratio * 100),
          };
        })
      : data?.partners && data.partners.length > 0
      ? data.partners.map((p) => {
          const matchedDefault = DEFAULT_PARTNERS.find(
            (d) => d.alt.toLowerCase() === (p.name || "").toLowerCase()
          );
          return {
            src: p.logo
              ? mediaUrl(p.logo, matchedDefault?.src || "")
              : p.logoUrl || matchedDefault?.src || "",
            alt: p.name || matchedDefault?.alt || "Partner logo",
            width: p.width || matchedDefault?.width || 60,
            desktopWidth: p.desktopWidth || matchedDefault?.desktopWidth || 164,
          };
        })
      : DEFAULT_PARTNERS;

  const desktopDurationSec = Math.max(40, partnersList.length * 6);
  const mobileDurationSec = Math.max(30, partnersList.length * 4);

  return (
    <section
      aria-labelledby="partners-investors-title"
      className="relative h-[300px] overflow-hidden text-white px-5 py-[42px] sm:px-8 lg:h-[370px] lg:p-0"
      style={{
        background:
          "linear-gradient(180deg, #041231 0%, #041231 45%, rgba(4, 18, 49, 0) 100%), linear-gradient(0deg, rgba(29, 111, 255, 0.55) -20%, rgba(14, 47, 109, 0) 55%), linear-gradient(0deg, rgba(0, 0, 0, 0.40) 0%, rgba(0, 0, 0, 0.40) 100%), linear-gradient(272deg, #0E2F6D -63.51%, #1D6FFF 87.23%)",
      }}
    >
      {/* Decorative orbit ring + blue glow from Figma, layered above the background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-[-423.63px] top-[-484.38px] size-[1335.635px]">
          <div
            className="absolute inset-[-1.73%] bg-no-repeat"
            style={{ backgroundImage: "url('/assets/partners-investors/orbit.svg')", backgroundSize: "100% 100%" }}
          />
        </div>
        <div className="absolute left-1/2 top-[255px] h-[482.379px] w-[2475.52px] -translate-x-1/2 opacity-75">
          <div
            className="absolute inset-y-[-43.95%] inset-x-[-8.56%] bg-no-repeat"
            style={{ backgroundImage: "url('/assets/partners-investors/blue-glow.svg')", backgroundSize: "100% 100%" }}
          />
        </div>
      </div>

      {/* Edge gradient masks to fade logos cleanly into the #041231 background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-[130px] bottom-0 z-10 w-[80px] lg:inset-y-0 lg:w-[260px]"
        style={{
          background: "linear-gradient(90deg, #041231 0%, rgba(4, 18, 49, 0) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-[130px] bottom-0 z-10 w-[80px] lg:inset-y-0 lg:w-[260px]"
        style={{
          background: "linear-gradient(270deg, #041231 0%, rgba(4, 18, 49, 0) 100%)",
        }}
      />

      {/* Desktop Layout */}
      <header className="absolute left-1/2 top-[60px] hidden w-max -translate-x-1/2 flex-col items-center gap-4 lg:flex">
        <div className="relative flex h-[20.355px] items-center gap-[6px] whitespace-nowrap">
          <span
            aria-hidden="true"
            className="absolute left-[3px] top-0 h-[20.355px] w-[148.8px] bg-no-repeat"
            style={{ backgroundImage: "url('/assets/partners-investors/underline.svg')", backgroundSize: "100% 100%" }}
          />
          <span
            aria-hidden="true"
            className="relative h-[20.355px] w-[18.8px] shrink-0 bg-no-repeat"
            style={{ backgroundImage: "url('/assets/partners-investors/badge-mark.svg')", backgroundSize: "100% 100%" }}
          />
          <p className="relative font-sans text-[14px] font-bold uppercase tracking-[0.7px]">
            {sectionEyebrow}
          </p>
        </div>
        <h2
          id="partners-investors-title"
          className="whitespace-nowrap font-display text-[42px] font-semibold not-italic leading-normal tracking-[-0.84px] text-white"
        >
          {sectionTitle}
        </h2>
      </header>

      <div
        aria-label="Our partners and investors"
        className="partners-logo-loop absolute left-[-548px] top-[227px] hidden w-max items-center lg:flex"
        style={{ animationDuration: `${desktopDurationSec}s` }}
      >
        <PartnerLogos partners={partnersList} />
        <PartnerLogos partners={partnersList} duplicate />
        <PartnerLogos partners={partnersList} duplicate />
      </div>

      {/* Mobile Layout - Figma Design */}
      <div className="lg:hidden absolute flex flex-col gap-[14px] items-start left-5 sm:left-8 top-[42.33px] w-[calc(100%-40px)] sm:w-[calc(100%-64px)] max-w-[500px]">
        <div className="flex gap-[4px] items-center relative shrink-0 w-full">
          <div
            aria-hidden="true"
            className="absolute h-[16px] left-[3.43px] top-[0.33px] w-[116.978px] bg-cover bg-no-repeat"
            style={{ backgroundImage: "url('/assets/partners-investors/underline.svg')" }}
          />
          <div
            aria-hidden="true"
            className="h-[16px] relative shrink-0 w-[14.794px] bg-cover bg-no-repeat"
            style={{ backgroundImage: "url('/assets/partners-investors/badge-mark.svg')" }}
          />
          <p className="font-sans font-bold leading-normal relative shrink-0 text-[12px] text-white tracking-[0.6px] uppercase whitespace-nowrap">
            {sectionEyebrow}
          </p>
        </div>
        <p className="font-display text-[28px] sm:text-[34px] font-semibold leading-[1.15] not-italic relative shrink-0 text-white tracking-[-0.56px] whitespace-nowrap">
          {sectionTitle}
        </p>
      </div>

      <div
        className="lg:hidden absolute content-stretch flex gap-[48px] pr-[48px] items-center left-0 top-[138.15px] animate-logo-scroll-right w-max"
        style={{ animationDuration: `${mobileDurationSec}s` }}
      >
        {partnersList.map((partner, i) => (
          <img
            key={`${partner.alt}-${i}`}
            src={partner.src}
            alt={partner.alt || "Partner logo"}
            height={38}
            className="h-[38px] w-auto max-w-[136px] relative shrink-0 object-contain"
          />
        ))}
        <div className="contents" aria-hidden="true">
          {partnersList.map((partner, i) => (
            <img
              key={`${partner.alt}-duplicate-${i}`}
              src={partner.src}
              alt={partner.alt || "Partner logo"}
              height={38}
              className="h-[38px] w-auto max-w-[136px] relative shrink-0 object-contain"
            />
          ))}
          {partnersList.map((partner, i) => (
            <img
              key={`${partner.alt}-triplicate-${i}`}
              src={partner.src}
              alt={partner.alt || "Partner logo"}
              height={38}
              className="h-[38px] w-auto max-w-[136px] relative shrink-0 object-contain"
            />
          ))}
          {partnersList.map((partner, i) => (
            <img
              key={`${partner.alt}-quad-${i}`}
              src={partner.src}
              alt={partner.alt || "Partner logo"}
              height={38}
              className="h-[38px] w-auto max-w-[136px] relative shrink-0 object-contain"
            />
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="lg:hidden absolute content-stretch flex gap-[48px] pr-[48px] items-center left-0 top-[198.15px] animate-logo-scroll-left w-max"
        style={{ animationDuration: `${mobileDurationSec}s` }}
      >
        {partnersList.map((partner, i) => (
          <img
            key={`${partner.alt}-row2-${i}`}
            src={partner.src}
            alt={partner.alt || "Partner logo"}
            height={38}
            className="h-[38px] w-auto max-w-[136px] relative shrink-0 object-contain"
          />
        ))}
        {partnersList.map((partner, i) => (
          <img
            key={`${partner.alt}-row2-duplicate-${i}`}
            src={partner.src}
            alt={partner.alt || "Partner logo"}
            height={38}
            className="h-[38px] w-auto max-w-[136px] relative shrink-0 object-contain"
          />
        ))}
        {partnersList.map((partner, i) => (
          <img
            key={`${partner.alt}-row2-triplicate-${i}`}
            src={partner.src}
            alt={partner.alt || "Partner logo"}
            height={38}
            className="h-[38px] w-auto max-w-[136px] relative shrink-0 object-contain"
          />
        ))}
        {partnersList.map((partner, i) => (
          <img
            key={`${partner.alt}-row2-quad-${i}`}
            src={partner.src}
            alt={partner.alt || "Partner logo"}
            height={38}
            className="h-[38px] w-auto max-w-[136px] relative shrink-0 object-contain"
          />
        ))}
      </div>
    </section>
  );
}
