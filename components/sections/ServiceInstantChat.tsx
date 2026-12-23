import Link from "next/link";
import DecorativeIcon from "../ui/DecorativeIcon";
import Eyebrow from "../ui/Eyebrow";
import type { StrapiServiceSupportSection } from "@/types/strapi";

const ASSET = "/assets/service-page/";

/* Stacked-chevron arrow glyph — same source/slot as ServiceNextStep
   (mobile 18.857×12 · desktop 22×14). */
function ArrowIcon({ variant }: { variant: "dark" | "white" }) {
  return (
    <span className="relative h-3 w-[18.857px] shrink-0 lg:h-[14px] lg:w-[22px]">
      <DecorativeIcon
        src={`${ASSET}arrow-${variant}.svg`}
        className="absolute left-[-3.41%] top-[-19.64%] h-[16.7143px] w-[19.8167px] lg:h-[19.5px] lg:w-[23.1195px]"
      />
    </span>
  );
}

/**
 * Customer support / helpline section — Figma node 4859:10110.
 * Single unified card combining Customer Support copy, Euler Care contact
 * details (Toll-Free Helpline + Email Support), and the Euler Prime CTA.
 */
export default function ServiceInstantChat({
  data,
}: {
  data?: StrapiServiceSupportSection;
}) {
  const eyebrowLabel = data?.eyebrow || "CUSTOMER SUPPORT";
  const heading = data?.heading || "Need support? Connect with Euler.";
  const body =
    data?.body ||
    "Get help with service requests, vehicle-related queries and maintenance support through Euler Motors' customer care team.";
  const helplineLabelText = data?.helplineLabel || "Toll-Free Helpline";
  const helplineNumber = data?.helplineNumber || "1800-2128-2128";
  const helplineHref = `tel:${helplineNumber.replace(/[^+\d]/g, "")}`;
  const emailLabelText = data?.emailLabel || "Email Support";
  const emailAddress = data?.emailAddress || "customer.support@eulermotors.com";
  const primeCtaText = data?.primeCtaLabel || "Explore Euler Prime";
  const primeCtaHref = data?.primeCtaHref || "/#prime-banner";

  return (
    <section
      data-node-id="4859:10110"
      className="relative isolate w-full bg-gradient-to-b from-white via-[#eef2f9] to-[#dce4f3]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-8 sm:py-12 lg:px-[80px] lg:py-14">
        <div
          data-node-id="4859:10112"
          className="mx-auto grid w-full max-w-[960px] grid-cols-1 overflow-hidden rounded-[16px] border border-[#e2e8f3] bg-white shadow-[0_14px_36px_rgba(14,47,109,0.08)] lg:grid-cols-[1.15fr_0.85fr]"
        >
          {/* Left — Support Intro & Euler Prime CTA */}
          <div
            data-node-id="4859:10113"
            className="flex flex-col items-start justify-between gap-6 p-6 sm:p-8"
          >
            <div className="flex flex-col items-start gap-3">
              <Eyebrow label={eyebrowLabel} />
              <h2 className="font-display text-[24px] font-semibold leading-[1.15] tracking-[-0.48px] text-[#121212] sm:text-[28px] lg:text-[30px] lg:tracking-[-0.6px]">
                {heading}
              </h2>
              <p className="max-w-[460px] font-sans text-[14px] font-normal leading-[22px] text-[#4a4f57] lg:text-[15px]">
                {body}
              </p>
            </div>

            <Link
              href={primeCtaHref}
              data-node-id="4859:10142"
              className="inline-flex h-[46px] w-full shrink-0 items-center justify-center gap-[8px] rounded-[6px] bg-[#121212] px-5 transition-colors hover:bg-[#262626] sm:w-auto"
            >
              <span className="whitespace-nowrap font-display text-[14px] font-semibold leading-none text-white lg:text-[15px]">
                {primeCtaText}
              </span>
              <ArrowIcon variant="white" />
            </Link>
          </div>

          {/* Right — Euler Care Dark Navy Contact Panel */}
          <div
            data-node-id="4859:10120"
            className="flex flex-col justify-between gap-5 bg-gradient-to-br from-[#0e2f6d] to-[#081d46] p-6 text-white sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3">
              <span className="inline-flex items-center gap-2 font-display text-[12px] font-semibold uppercase tracking-[0.06em] text-white lg:text-[13px]">
                <svg
                  width="15"
                  height="15"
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
              <span className="font-sans text-[11px] font-normal uppercase tracking-[0.05em] text-[#b9c8e6]">
                Centralised Helpdesk
              </span>
            </div>

            <div className="flex flex-col gap-4">
              <a
                href={helplineHref}
                className="group flex items-start gap-3 rounded-[10px] border border-white/10 bg-white/[0.06] px-4 py-3 transition-colors hover:bg-white/[0.12]"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 shrink-0 text-[#9fc0ff]"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <div className="flex flex-col gap-0.5">
                  <span className="font-sans text-[12px] font-normal text-[#c5d4f0]">
                    {helplineLabelText}
                  </span>
                  <span className="font-display text-[19px] font-semibold leading-[24px] tracking-[-0.38px] text-white group-hover:underline">
                    {helplineNumber}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${emailAddress}`}
                className="group flex items-start gap-3 rounded-[10px] border border-white/10 bg-white/[0.06] px-4 py-3 transition-colors hover:bg-white/[0.12]"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 shrink-0 text-[#9fc0ff]"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-sans text-[12px] font-normal text-[#c5d4f0]">
                    {emailLabelText}
                  </span>
                  <span className="break-all font-display text-[14px] font-semibold leading-[20px] tracking-[-0.2px] text-white group-hover:underline sm:break-normal sm:text-[15px]">
                    {emailAddress}
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
