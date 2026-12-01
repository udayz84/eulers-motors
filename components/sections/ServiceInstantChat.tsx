import Image from "next/image";
import Eyebrow from "../ui/Eyebrow";
import type { StrapiServiceSupportSection } from "@/types/strapi";

const ASSET = "/assets/service-page/";

/* Stacked-chevron arrow glyph — same source/slot as ServiceNextStep
   (mobile 18.857×12 · desktop 22×14). */
function ArrowIcon({ variant }: { variant: "dark" | "white" }) {
  return (
    <span className="relative h-3 w-[18.857px] shrink-0 lg:h-[14px] lg:w-[22px]">
      <Image
        src={`${ASSET}arrow-${variant}.svg`}
        alt=""
        width={23.1195}
        height={19.5}
        aria-hidden="true"
        className="absolute left-[-3.41%] top-[-19.64%] h-[16.7143px] w-[19.8167px] lg:h-[19.5px] lg:w-[23.1195px]"
      />
    </span>
  );
}

/**
 * Instant chat / helpline section — Figma desktop 3354:19621 · mobile 2828:11613.
 * Mobile: 393px frame, 32/20px vertical padding, 20px side padding.
 * Desktop: 1440×558.144 frame, 80px padding, 791px left column and a
 * 315.726px image column. Tablet (768–1279.98) renders the desktop layout
 * scaled to fit by the root zoom script, matching the rest of the site.
 */
export default function ServiceInstantChat({
  data,
}: {
  data?: StrapiServiceSupportSection;
}) {
  // CMS-driven copy with hardcoded fallbacks (careers page pattern)
  const eyebrowLabel = data?.eyebrow || "INSTANT CHAT HELP";
  const heading = data?.heading || "Need help? WhatsApp Euler.";
  const body =
    data?.body ||
    "Get immediate diagnostics support, check your active service booking status, and directly text our certified technical desk right from your phone.";
  const panelHeading = data?.panelHeading || "Need Emergency assistance right now?";
  const helplineLabelText = data?.helplineLabel || "Toll-Free Helpline";
  const primeCtaText = data?.primeCtaLabel || "See Euler Prime";
  const whatsappCtaText = data?.whatsappCtaLabel || "Start WhatsApp Chat";

  return (
    <section className="relative isolate w-full bg-gradient-to-b from-white via-[#eef2f9] to-[#dce4f3]">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-8 sm:py-12 lg:px-14 xl:px-[80px] lg:py-16">
        <div className="flex w-full flex-col items-center gap-7 lg:flex-row lg:items-stretch lg:gap-10 xl:gap-12">
          {/* Left column — mobile uses contents so QR card sits between Header and Banner */}
          <div className="contents lg:flex lg:min-w-0 lg:flex-1 lg:flex-col lg:justify-between lg:gap-8">
            {/* Header */}
            <div className="order-1 flex w-full flex-col items-center gap-3 text-center lg:order-none lg:items-start lg:gap-3.5 lg:text-left">
              <Eyebrow label={eyebrowLabel} />
              <h2 className="font-display text-[24px] sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.48px] text-[#121212] lg:text-[34px] xl:text-[38px] lg:tracking-[-0.72px]">
                {heading}
              </h2>
              <p className="max-w-[600px] font-sans text-[13px] sm:text-[14px] leading-[1.5] text-[#4a4f57] lg:text-[16px]">
                {body}
              </p>
            </div>

            {/* Customer support banner */}
            <div
              className="order-3 flex w-full flex-col items-center overflow-hidden rounded-[16px] px-6 py-7 shadow-[0_12px_32px_rgba(12,45,103,0.18)] lg:order-none lg:px-8 xl:px-10 lg:py-8"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #114399 0%, #103f90 25%, #0f3982 50%, #0d3375 75%, #0c2d67 100%)",
              }}
            >
              <div className="flex w-full flex-col items-center justify-between gap-6 lg:flex-row lg:items-center lg:gap-8">
                <div className="flex flex-col items-center gap-3 text-center lg:min-w-0 lg:flex-1 lg:items-start lg:gap-3.5 lg:text-left">
                  <Eyebrow dark label="Customer Support" />
                  <p className="max-w-[420px] font-display text-[20px] sm:text-[24px] font-semibold leading-[1.2] tracking-[-0.4px] text-white lg:text-[28px] xl:text-[30px] lg:tracking-[-0.6px]">
                    {panelHeading}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-center gap-3.5 lg:items-end">
                  <div className="hidden flex-col items-end gap-0.5 text-right text-white lg:flex">
                    <p className="font-sans text-[12px] leading-[16px] text-white/80">
                      {helplineLabelText}
                    </p>
                    <a
                      href="tel:180021282128"
                      className="font-display text-[22px] font-semibold leading-[26px] tracking-[-0.44px] text-white hover:underline"
                    >
                      1800-2128-2128
                    </a>
                  </div>

                  <a
                    href="tel:180021282128"
                    className="whitespace-nowrap font-display text-[26px] font-semibold leading-[32px] tracking-[-0.52px] text-white hover:underline lg:hidden"
                  >
                    1800-2128-2128
                  </a>

                  <button
                    type="button"
                    className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-white px-5 transition-colors hover:bg-[#f2f5fb] lg:h-[46px] lg:px-6"
                  >
                    <span className="whitespace-nowrap font-display text-[13px] font-bold leading-none text-[#0e2f6d] lg:text-[15px] lg:font-semibold">
                      <span className="lg:hidden">Dial Helpline</span>
                      <span className="hidden lg:inline">{primeCtaText}</span>
                    </span>
                    <ArrowIcon variant="dark" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right column — elevated QR card + WhatsApp CTA */}
          <div className="order-2 flex w-full max-w-[340px] shrink-0 flex-col items-center justify-between gap-5 rounded-[16px] border border-[#cfd8ea] bg-white p-5 sm:p-6 shadow-[0_12px_32px_rgba(14,47,109,0.08)] lg:order-none lg:w-[300px] xl:w-[330px]">
            <div className="flex w-full items-center justify-center rounded-[12px] border border-[#e3e9f5] bg-[#f4f7fc] p-3.5">
              <div className="relative aspect-square w-full max-w-[216px] overflow-hidden rounded-[8px] bg-white">
                <Image
                  src={`${ASSET}instant-chat/whatsapp-chat.png`}
                  alt="Scan QR code to chat with Euler Motors on WhatsApp"
                  width={512}
                  height={512}
                  className="size-full object-cover"
                />
              </div>
            </div>

            <button
              type="button"
              className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-[#121212] px-5 transition-colors hover:bg-[#262626] lg:h-[46px] lg:px-6"
            >
              <span className="whitespace-nowrap font-display text-[13px] font-bold leading-none text-white lg:text-[15px] lg:font-semibold">
                {whatsappCtaText}
              </span>
              <ArrowIcon variant="white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
