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
 * Instant chat / helpline section — Figma node 4859:10110.
 * Two equal white cards side by side on desktop (630×399.355 each, 20px gap),
 * stacked cleanly on mobile. Tablet (768–1279.98) scales desktop via root zoom.
 */
export default function ServiceInstantChat({
  data,
}: {
  data?: StrapiServiceSupportSection;
}) {
  const eyebrowLabel = data?.eyebrow || "INSTANT CHAT HELP";
  const heading = data?.heading || "Need help? WhatsApp Euler.";
  const body =
    data?.body ||
    "Get immediate diagnostics support, check your active service booking status, and directly text our certified technical desk right from your phone.";
  const panelHeading =
    data?.panelHeading || "Need Emergency assistance right now?";
  const helplineLabelText = data?.helplineLabel || "Toll-Free Helpline";
  const primeCtaText = data?.primeCtaLabel || "See Euler Prime";
  const whatsappCtaText = data?.whatsappCtaLabel || "Start WhatsApp Chat";

  return (
    <section
      data-node-id="4859:10110"
      className="relative isolate w-full bg-gradient-to-b from-white via-[#eef2f9] to-[#dce4f3]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-8 sm:py-12 lg:px-[80px] lg:py-[80px]">
        <div
          data-node-id="4859:10111"
          className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-[20px]"
        >
          {/* Left Card — Instant Chat Help + QR + WhatsApp CTA */}
          <div
            data-node-id="4859:10112"
            className="flex flex-col justify-between gap-8 rounded-[16px] bg-white p-6 shadow-[0_8px_28px_rgba(14,47,109,0.06)] sm:p-[32px] lg:min-h-[399.355px]"
          >
            <div
              data-node-id="4859:10113"
              className="flex flex-col items-start gap-[16px]"
            >
              <Eyebrow label={eyebrowLabel} />
              <h2 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.52px] text-[#121212] sm:text-[30px] lg:text-[32px] lg:tracking-[-0.64px]">
                {heading}
              </h2>
              <p className="font-sans text-[14px] font-normal leading-[22px] text-[#4a4f57] lg:text-[16px]">
                {body}
              </p>
            </div>

            <div
              data-node-id="4859:10120"
              className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between"
            >
              <div
                data-node-id="4859:10121"
                className="flex size-[150px] shrink-0 items-center justify-center overflow-hidden rounded-[16px] border-[4px] border-[#d7dfed] bg-white p-[10px] sm:size-[170px]"
              >
                <Image
                  src={`${ASSET}instant-chat/whatsapp-chat.png`}
                  alt="Scan QR code to chat with Euler Motors on WhatsApp"
                  width={512}
                  height={512}
                  className="size-full rounded-[6px] object-cover"
                />
              </div>

              <button
                type="button"
                data-node-id="4859:10123"
                className="flex h-[50px] w-full shrink-0 cursor-pointer items-center justify-center gap-[8px] rounded-[6px] bg-[#121212] px-[24px] transition-colors hover:bg-[#262626] sm:w-auto"
              >
                <span className="whitespace-nowrap font-display text-[15px] font-semibold leading-none text-white lg:text-[16px]">
                  {whatsappCtaText}
                </span>
                <ArrowIcon variant="white" />
              </button>
            </div>
          </div>

          {/* Right Card — Customer Support + Toll-Free Helpline + See Euler Prime CTA */}
          <div
            data-node-id="4859:10131"
            className="flex flex-col justify-between gap-8 rounded-[16px] bg-white p-6 shadow-[0_8px_28px_rgba(14,47,109,0.06)] sm:p-[32px] lg:min-h-[399.355px]"
          >
            <div
              data-node-id="4859:10132"
              className="flex flex-col items-start gap-[16px]"
            >
              <Eyebrow label="Customer Support" />
              <h2 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.52px] text-[#121212] sm:text-[30px] lg:text-[32px] lg:tracking-[-0.64px]">
                {panelHeading}
              </h2>
            </div>

            <div
              data-node-id="4859:10138"
              className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between"
            >
              <div
                data-node-id="4859:10139"
                className="flex flex-col items-start gap-[8px]"
              >
                <p className="font-sans text-[14px] font-normal leading-[22px] text-[#4a4f57] lg:text-[16px]">
                  {helplineLabelText}
                </p>
                <a
                  href="tel:180021282128"
                  className="font-display text-[20px] font-semibold leading-[22px] tracking-[-0.44px] text-[#121212] hover:underline lg:text-[22px]"
                >
                  1800-2128-2128
                </a>
              </div>

              <button
                type="button"
                data-node-id="4859:10142"
                className="flex h-[50px] w-full shrink-0 cursor-pointer items-center justify-center gap-[8px] rounded-[6px] bg-[#121212] px-[24px] transition-colors hover:bg-[#262626] sm:w-auto"
              >
                <span className="whitespace-nowrap font-display text-[15px] font-semibold leading-none text-white lg:text-[16px]">
                  {primeCtaText}
                </span>
                <ArrowIcon variant="white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
