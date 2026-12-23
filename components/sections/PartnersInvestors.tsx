import { PartnersSectionData } from "@/types/strapi";
import { mediaUrl } from "@/lib/strapi/client";
import Eyebrow from "@/components/ui/Eyebrow";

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
      className="relative h-[300px] overflow-hidden bg-[#F5F8FD] text-[#121212] px-5 py-[42px] sm:px-8 lg:h-[370px] lg:p-0"
      style={{
        background:
          "radial-gradient(65% 60% at 50% 100%, rgba(29, 111, 255, 0.12) 0%, rgba(29, 111, 255, 0) 100%), linear-gradient(180deg, #F8FAFE 0%, #EEF4FD 52%, #F6F9FE 100%)",
      }}
    >
      {/* Subtle light-mode decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-[220px] h-[360px] w-[1400px] -translate-x-1/2 rounded-full opacity-60 blur-[80px]"
          style={{
            background:
              "radial-gradient(circle, rgba(29, 111, 255, 0.14) 0%, rgba(14, 47, 109, 0) 70%)",
          }}
        />
      </div>

      {/* Edge gradient masks to fade logos cleanly into the light background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-[130px] bottom-0 z-10 w-[80px] lg:inset-y-0 lg:w-[260px]"
        style={{
          background: "linear-gradient(90deg, #F6F9FE 0%, rgba(246, 249, 254, 0) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-[130px] bottom-0 z-10 w-[80px] lg:inset-y-0 lg:w-[260px]"
        style={{
          background: "linear-gradient(270deg, #F6F9FE 0%, rgba(246, 249, 254, 0) 100%)",
        }}
      />

      {/* Desktop Layout */}
      <header className="absolute left-1/2 top-[60px] hidden w-max -translate-x-1/2 flex-col items-center gap-4 lg:flex">
        <Eyebrow label={sectionEyebrow} dark={false} icons="navy" />
        <h2
          id="partners-investors-title"
          className="whitespace-nowrap font-display text-[42px] font-semibold not-italic leading-normal tracking-[-0.84px] text-[#121212]"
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

      {/* Mobile Layout */}
      <div className="lg:hidden absolute flex flex-col gap-[14px] items-start left-5 sm:left-8 top-[42.33px] w-[calc(100%-40px)] sm:w-[calc(100%-64px)] max-w-[500px]">
        <Eyebrow label={sectionEyebrow} dark={false} icons="navy" />
        <p className="font-display text-[28px] sm:text-[34px] font-semibold leading-[1.15] not-italic relative shrink-0 text-[#121212] tracking-[-0.56px] whitespace-nowrap">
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
