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

  return (
    <section
      data-node-id="4859:10110"
      className="relative isolate w-full bg-gradient-to-b from-white via-[#eef2f9] to-[#dce4f3]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-8 sm:py-12 lg:px-[80px] lg:py-[72px]">
        <div
          data-node-id="4859:10111"
          className="grid w-full grid-cols-1 items-stretch gap-5 lg:grid-cols-2 lg:gap-[24px]"
        >
          {/* Left Card — Customer Support + Euler Care Contact Details */}
          <div
            data-node-id="4859:10112"
            className="flex flex-col justify-between gap-6 rounded-[16px] bg-white p-6 shadow-[0_8px_28px_rgba(14,47,109,0.06)] sm:p-[32px]"
          >
            <div
              data-node-id="4859:10113"
              className="flex flex-col items-start gap-[14px]"
            >
              <Eyebrow label={eyebrowLabel} />
              <h2 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.52px] text-[#121212] sm:text-[30px] lg:text-[32px] lg:tracking-[-0.64px]">
                {heading}
              </h2>
              <p className="max-w-[520px] font-sans text-[14px] font-normal leading-[22px] text-[#4a4f57] lg:text-[16px] lg:leading-[24px]">
                {body}
              </p>
            </div>

            <div
              data-node-id="4859:10120"
              className="mt-auto pt-2"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#e8edf5] pb-3">
                <span className="inline-flex items-center gap-2 font-display text-[13px] font-semibold uppercase tracking-[0.06em] text-[#0e2f6d] lg:text-[14px]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                  </svg>
                  Euler Care
                </span>
                <span className="font-sans text-[12px] font-normal uppercase tracking-[0.05em] text-[#4a4f57] lg:text-[13px]">
                  Centralised Customer Helpdesk
                </span>
              </div>

              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-5">
                <a
                  href="tel:180021282128"
                  className="group flex shrink-0 flex-col items-start gap-[6px]"
                >
                  <span className="font-sans text-[14px] font-normal leading-[22px] text-[#4a4f57] lg:text-[16px]">
                    {helplineLabelText}
                  </span>
                  <span className="font-display text-[20px] font-semibold leading-[24px] tracking-[-0.44px] text-[#121212] transition-colors group-hover:text-[#0e2f6d] group-hover:underline lg:text-[22px]">
                    1800-2128-2128
                  </span>
                </a>

                <div className="hidden h-10 w-px shrink-0 bg-[#dfe6f2] lg:block" />

                <a
                  href="mailto:customer.support@eulermotors.com"
                  className="group flex min-w-0 flex-col items-start gap-[6px]"
                >
                  <span className="font-sans text-[14px] font-normal leading-[22px] text-[#4a4f57] lg:text-[16px]">
                    Email Support
                  </span>
                  <span className="break-all font-display text-[16px] font-semibold leading-[24px] tracking-[-0.32px] text-[#121212] transition-colors group-hover:text-[#0e2f6d] group-hover:underline sm:break-normal lg:text-[17px]">
                    customer.support@eulermotors.com
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Card — Customer Support + Toll-Free Helpline + See Euler Prime CTA */}
          <div
            data-node-id="4859:10131"
            className="flex flex-col justify-between gap-8 rounded-[16px] bg-white p-6 shadow-[0_8px_28px_rgba(14,47,109,0.06)] sm:p-[32px]"
          >
            <div
              data-node-id="4859:10132"
              className="flex flex-col items-start gap-[14px]"
            >
              <Eyebrow label="Customer Support" />
              <h2 className="max-w-[460px] font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.52px] text-[#121212] sm:text-[30px] lg:text-[32px] lg:tracking-[-0.64px]">
                {panelHeading}
              </h2>
            </div>

            <div
              data-node-id="4859:10138"
              className="mt-auto flex flex-col items-start gap-5 pt-2 sm:flex-row sm:items-end sm:justify-between"
            >
              <div
                data-node-id="4859:10139"
                className="flex flex-col items-start gap-[6px]"
              >
                <p className="font-sans text-[14px] font-normal leading-[22px] text-[#4a4f57] lg:text-[16px]">
                  {helplineLabelText}
                </p>
                <a
                  href="tel:180021282128"
                  className="font-display text-[20px] font-semibold leading-[24px] tracking-[-0.44px] text-[#121212] hover:underline lg:text-[22px]"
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
