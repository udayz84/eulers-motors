"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import DecorativeIcon from "@/components/ui/DecorativeIcon";

const ACTIONS: {
  icon: string;
  label: string;
  size: number;
  href?: string;
}[] = [
  { icon: "/assets/widget/icon-calculator.svg", label: "Savings Calculator", size: 18, href: "/#savings-calculator" },
  { icon: "/assets/widget/icon-download.svg", label: "Download Brochure", size: 20 },
  { icon: "/assets/widget/icon-call.svg", label: "1800-1238-1238", size: 16, href: "tel:180012381238" },
  { icon: "/assets/widget/icon-test-drive.svg", label: "Book a Test Drive", size: 20, href: "/#book-test-drive" },
];

/**
 * Floating quick-action rail (Figma "Component 31" 1:2258 — five 50px rows:
 * calculator · download · call · test drive · WhatsApp, uniform 4px gaps).
 * WhatsApp = green logo (image 686) in a white ring, on every breakpoint.
 * Mobile: collapsed by default — chevron toggle + WhatsApp only (rail 1:5427,
 * scaled down to 36px buttons / ~83px tall, hanging 20px off the right edge);
 * expanding reveals just the four icon buttons — no text labels, no blurred
 * backdrop (per request).
 * Desktop keeps the full rail open (278px) with no toggle or labels.
 * Rendered inside the Hero section, so it only exists while the hero is on
 * screen (Figma places it in the hero frame).
 */
export default function FloatingWidget({
  sticky = false,
  mobileOnly = false,
  boundary = false,
  mobileClassName,
  desktopClassName,
}: {
  sticky?: boolean;
  mobileOnly?: boolean;
  boundary?: boolean;
  /** Mobile-only vertical placement override; desktop keeps the lg: position. */
  mobileClassName?: string;
  /** Desktop-only placement override for page-specific hero alignment. */
  desktopClassName?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (pathname?.startsWith("/neo")) {
    return null;
  }

  // desktop: rail hangs 30px off the right edge so its black right pad is
  // cropped (Figma 1:2258 — rail spans x 1372–1470 in the 1440px frame);
  // vertically at 50% — Figma's y=400 of the 800px hero frame — so it stays
  // proportional when the hero scales with viewport width.
  // Mobile: collapsed — the mobile hero frame (Figma 1:4524) has no rail.
  // boundary: on mobile the rail is centred on the bottom edge of its relative
  // parent (the hero/next-section seam) instead of the vertical middle.
  // sticky: stays fixed in the viewport (centered at top-1/2) while the page scrolls.
  const positionClass = sticky ? "fixed" : "absolute";
  const mobilePos =
    mobileClassName ??
    (sticky
      ? "top-1/2 -translate-y-1/2"
      : boundary
      ? "bottom-0 translate-y-1/2"
      : "top-1/2 -translate-y-1/2");
  const desktopPos =
    desktopClassName ??
    (sticky
      ? "lg:top-1/2 lg:-translate-y-1/2"
      : "lg:top-[400px] lg:translate-y-0");

  return (
    <div
      className={`group/floating-widget pointer-events-none ${positionClass} right-[-20px] lg:right-[-30px] z-40 ${mobilePos} lg:bottom-auto ${desktopPos} ${
        mobileOnly ? "block lg:hidden" : "block"
      }`}
    >
      <div className="relative flex items-end gap-[19px]">
        {/* Figma desktop detail labels: show only the hovered/focused action's label with high-contrast pill. */}
        <div
          aria-hidden
          className="pointer-events-none hidden h-[278px] shrink-0 flex-col items-end justify-between pb-[74px] pt-[18px] text-right text-[13px] font-medium leading-none text-white lg:flex"
        >
          {ACTIONS.map((action, idx) => (
            <span
              key={action.label}
              className={`whitespace-nowrap rounded-full border border-white/15 bg-[#121212]/92 px-3 py-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.28)] backdrop-blur-md transition-opacity duration-200 ${
                activeIndex === idx ? "opacity-100" : "opacity-0"
              }`}
            >
              {action.label}
            </span>
          ))}
        </div>

        {/* rail — dark glass, rounded on the left only (Figma 1:5427) */}
        <aside
          aria-label="Quick actions"
          className="pointer-events-auto flex w-[70px] flex-col overflow-clip rounded-l-[22px] bg-[#121212]/95 py-[4px] pl-[4px] pr-[30px] shadow-[0_8px_28px_rgba(0,0,0,0.32)] ring-1 ring-white/15 backdrop-blur-md lg:w-[98px] lg:rounded-l-[32px] lg:py-[6px] lg:pl-[6px] lg:pr-[42px]"
        >
          {/* expand/collapse toggle — mobile only; chevron flips when open */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="floating-actions"
            aria-label={open ? "Hide quick actions" : "Show quick actions"}
            className="group mb-[3px] lg:mb-[4px] lg:hidden"
          >
            <DecorativeIcon
              src="/assets/widget/icon-chevron.svg"
              className={`size-[36px] transition-transform duration-300 group-hover:scale-[1.04] group-focus-visible:scale-[1.04] ${open ? "rotate-180" : ""} lg:size-[50px]`}
            />
          </button>

          {/* calculator / brochure / call / test drive — collapsed on mobile, open on desktop */}
          <div
            id="floating-actions"
            className={`flex flex-col gap-[4px] overflow-hidden pb-0 transition-[max-height,padding-bottom,opacity] duration-300 lg:max-h-none lg:overflow-visible lg:pb-[4px] lg:opacity-100 ${open ? "max-h-[220px] pb-[4px] opacity-100" : "max-h-0 pb-0 opacity-0"
              }`}
          >
            {ACTIONS.map((a, idx) => {
              const sharedClass =
                "glass-shine flex size-[36px] items-center justify-center rounded-full bg-white/[0.14] ring-1 ring-white/15 backdrop-blur-[20px] transition-[transform,background-color] duration-200 hover:scale-[1.04] hover:bg-white/[0.22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 active:scale-[0.96] lg:size-[50px]";
              const icon = (
                <DecorativeIcon
                  src={a.icon}
                  fit="contain"
                  style={{ width: a.size, height: a.size }}
                  className="scale-[0.86] lg:scale-100"
                />
              );

              if (a.href?.startsWith("tel:")) {
                return (
                  <a
                    key={a.label}
                    href={a.href}
                    aria-label={a.label}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onMouseLeave={() => setActiveIndex((prev) => (prev === idx ? null : prev))}
                    onFocus={() => setActiveIndex(idx)}
                    onBlur={() => setActiveIndex((prev) => (prev === idx ? null : prev))}
                    className={sharedClass}
                  >
                    {icon}
                  </a>
                );
              }

              if (a.href) {
                return (
                  <Link
                    key={a.label}
                    href={a.href}
                    aria-label={a.label}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onMouseLeave={() => setActiveIndex((prev) => (prev === idx ? null : prev))}
                    onFocus={() => setActiveIndex(idx)}
                    onBlur={() => setActiveIndex((prev) => (prev === idx ? null : prev))}
                    className={sharedClass}
                  >
                    {icon}
                  </Link>
                );
              }

              return (
                <button
                  key={a.label}
                  type="button"
                  aria-label={a.label}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex((prev) => (prev === idx ? null : prev))}
                  onFocus={() => setActiveIndex(idx)}
                  onBlur={() => setActiveIndex((prev) => (prev === idx ? null : prev))}
                  className={sharedClass}
                >
                  {icon}
                </button>
              );
            })}
          </div>

          {/* WhatsApp — persistent bottom CTA; green logo in a white ring on all
              breakpoints (Figma 1:2511–12 — image 686 zoomed 123.61%, clipped) */}
          <a
            href="https://wa.me/917065028642"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="group flex size-[36px] shrink-0 items-center justify-center rounded-full bg-white p-[1.5px] transition-transform duration-200 hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 active:scale-[0.96] lg:size-[50px] lg:p-[2px]"
          >
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full">
              <Image
                src="/assets/widget/whatsapp.png"
                alt="WhatsApp"
                width={46}
                height={46}
                className="h-full w-full scale-[1.24] object-cover transition-transform duration-200 group-hover:scale-[1.3]"
              />
            </div>
          </a>
        </aside>
      </div>
    </div>
  );
}
