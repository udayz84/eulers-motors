"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Arrow from "./ui/Arrow";
import Button from "./ui/Button";
import DecorativeIcon from "./ui/DecorativeIcon";
import type { StrapiNavbarData } from "@/types/strapi";
import { mediaUrl, VERIFY_CMS } from "@/lib/strapi/client";
import NeoNavbar from "@/components/sections/NeoNavbar";

/**
 * Dropdown content — Figma "Component 20" Company-open state (panel 1:2826)
 * and the parked Support column draft. Items are label + description pairs
 * laid out in a horizontal row with white/40 hairline dividers.
 */
type DropdownItem = {
  label: string;
  desc: string;
  href?: string;
  icon?: string;
};

const COMPANY_ICONS: Record<string, string> = {
  "about us": "/assets/nav/company-about.png",
  "/about": "/assets/nav/company-about.png",
  leadership: "/assets/nav/company-leadership.png",
  "/about#leadership": "/assets/nav/company-leadership.png",
  careers: "/assets/nav/company-careers.png",
  "/careers": "/assets/nav/company-careers.png",
  "in press": "/assets/nav/company-press.png",
  "/in-press": "/assets/nav/company-press.png",
};

const SUPPORT_ICONS: Record<string, string> = {
  "find a dealer": "/assets/nav/company-about.png",
  "/dealer-locator": "/assets/nav/company-about.png",
  "service centres": "/assets/nav/company-leadership.png",
  "service centers": "/assets/nav/company-leadership.png",
  "service centre": "/assets/nav/company-leadership.png",
  "service center": "/assets/nav/company-leadership.png",
  "/service-centers": "/assets/nav/company-leadership.png",
  "charging stations": "/assets/nav/company-careers.png",
  "charging station": "/assets/nav/company-careers.png",
  "/charging-stations": "/assets/nav/company-careers.png",
  "media kit": "/assets/nav/company-press.png",
  "/in-press#media-kit": "/assets/nav/company-press.png",
  faq: "/assets/nav/company-press.png",
  faqs: "/assets/nav/company-press.png",
  "/faq": "/assets/nav/company-press.png",
};

const DROPDOWNS: Record<
  "Product" | "Company" | "Support",
  { heading: string; items: readonly DropdownItem[] }
> = {
  Product: {
    heading: "EULER MOTORS",
    items: [],
  },
  Company: {
    heading: "EULER MOTORS",
    items: [
      {
        label: "About us",
        desc: "EV Revolution for India",
        href: "/about",
        icon: "/assets/nav/company-about.png",
      },
      {
        label: "Leadership",
        desc: "Founders and board",
        href: "/about#leadership",
        icon: "/assets/nav/company-leadership.png",
      },
      {
        label: "Careers",
        desc: "Find the right role for you.",
        href: "/careers",
        icon: "/assets/nav/company-careers.png",
      },
      {
        label: "In press",
        desc: "News and media kit",
        href: "/in-press",
        icon: "/assets/nav/company-press.png",
      },
    ],
  },
  Support: {
    heading: "HELP AND SERVICE",
    items: [
      {
        label: "Find a dealer",
        desc: "112 dealers, 24 states",
        href: "/dealer-locator",
        icon: "/assets/nav/company-about.png",
      },
      {
        label: "Service centres",
        desc: "On the spot repair",
        href: "/service-centers",
        icon: "/assets/nav/company-leadership.png",
      },
      {
        label: "Charging stations",
        desc: "1,412 points on the app",
        href: "/charging-stations",
        icon: "/assets/nav/company-careers.png",
      },
      {
        label: "Media Kit",
        desc: "Brochure and manuals",
        href: "/in-press#media-kit",
        icon: "/assets/nav/company-press.png",
      },
      {
        label: "FAQs",
        desc: "Common questions",
        href: "/faq",
        icon: "/assets/nav/company-press.png",
      },
    ],
  },
};

type DropdownKey = keyof typeof DROPDOWNS;

/** Main nav link row fallback (label + href per position) */
const NAV_LINKS: readonly { label: string; href: string }[] = [
  { label: "Product", href: "/products" },
  { label: "Company", href: "#" },
  { label: "Technology", href: "/technology" },
  { label: "Support", href: "#" },
];

/** Mobile Products menu cards — payloads from the Figma mega-menu data */
const PRODUCT_MOBILE: readonly {
  label: string;
  desc?: string;
  href?: string;
}[] = [
  { label: "Turbo EV 1000", desc: "1,000 kg", href: "/products/turbo-ev-1000" },
  {
    label: "Storm EV T1500",
    desc: "1,500 kg",
    href: "/products/storm-ev-t1500",
  },
  {
    label: "Storm EV LongRange 200",
    desc: "1,500 kg",
    href: "/products/lr200",
  },
  { label: "HiLoad EV", desc: "688 kg", href: "/products/hiload-ev" },
];

/** Product mega-menu data (Figma "Property 1=Component 4" variant of Component 20) */
const MEGA_4W = [
  {
    name: "Turbo EV 1000",
    payload: "1,000 kg",
    img: "/uploads/Copy_of_Web_Banners_1440_862px_copy_3_421fc1a1c6.png",
    href: "/products/turbo-ev-1000",
  },
  {
    name: "Storm EV T1500",
    payload: "1,500 kg",
    img: "/uploads/Copy_of_STORM_T1500_1440_862px_8617cc8191.png",
    href: "/products/storm-ev-t1500",
  },
  {
    name: "Storm EV LR 200",
    payload: "1,500 kg",
    img: "/uploads/Copy_of_STORM_LR_1440_84px_copy_272b259acf.png",
    href: "/products/lr200",
  },
];
const MEGA_3W = [
  {
    name: "HiLoad EV",
    payload: "688 kg",
    img: "/uploads/Copy_of_Web_Banners_1440_862px_copy_2_0f412a5115.png",
    href: "/products/hiload-ev",
  },
];

/** Figma card: 200×267, #F3F4F5, radius 16; image 180×180 white/radius 12; ink arrow FAB */
function ProductCard({
  name,
  payload,
  img,
  href = "/products",
  onNavigate,
}: {
  name: string;
  payload: string;
  img: string;
  href?: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="group relative block h-[267px] w-[200px] cursor-pointer rounded-2xl bg-[#F3F4F5] p-[10px] pb-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex h-[180px] w-[180px] items-center justify-center overflow-hidden rounded-xl bg-white">
        <Image
          src={img}
          alt={name}
          width={180}
          height={180}
          className="h-[180px] w-[180px] rounded-lg object-contain scale-[1.55] transition-transform duration-200 group-hover:scale-[1.65]"
        />
      </div>
      <div className="mt-[15px] pl-[14px]">
        <p className="text-[16px] font-bold leading-[18px] text-ink">{name}</p>
        <p className="mt-[6px] text-[12px] font-medium leading-[14px] text-ink">
          {payload}
        </p>
      </div>
    </Link>
  );
}

/**
 * Full-width glass dropdown panel (Figma 1:2602/1:2606): bg-black/40 + blur
 * 15px, border-b white/32, px-80/py-32; uppercase Manrope Bold 16 heading
 * (tracking 0.8px), then a row of white #F3F4F5 cards (radius 16, p-24,
 * 20px apart) — label/desc in ink #121212 (Manrope Bold 16 / Medium 12) with
 * a 48px ink circle holding the white arrow icon (Figma transform: -rotate-90
 * -scale-x-100).
 */
function MenuPanel({
  heading,
  items,
  isHome,
  onNavigate,
}: {
  heading: string;
  items: readonly DropdownItem[];
  isHome: boolean;
  onNavigate: () => void;
}) {
  return (
    <div
      className={
        isHome
          ? "pointer-events-auto hidden border-b border-white/[0.32] bg-black/40 px-20 py-8 backdrop-blur-[15px] lg:block"
          : "pointer-events-auto hidden border-b border-[#EAECEF] bg-white px-20 py-8 backdrop-blur-[15px] lg:block"
      }
    >
      <div className="flex gap-[60px] xl:gap-[100px]">
        {/* First Section */}
        <div className="flex flex-col items-start gap-[26px]">
          <p
            className={
              isHome
                ? "text-[16px] font-bold uppercase leading-[22px] tracking-[0.8px] text-white"
                : "text-[16px] font-bold uppercase leading-[22px] tracking-[0.8px] text-ink"
            }
          >
            {heading}
          </p>
          <div className="flex items-center gap-5">
            {items.map((item) =>
              heading === "HELP AND SERVICE" ? (
                <SupportMenuCard
                  key={item.label}
                  item={item}
                  onNavigate={onNavigate}
                />
              ) : (
                <MenuCard
                  key={item.label}
                  item={item}
                  onNavigate={onNavigate}
                />
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SupportMenuCard({
  item,
  onNavigate,
}: {
  item: DropdownItem;
  onNavigate: () => void;
}) {
  const href = item.href || "#";
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="group flex h-[160px] w-[220px] flex-col justify-between rounded-[24px] bg-[#F3F4F5] p-6 transition-all duration-200 hover:bg-[#EAECEF]"
    >
      <div className="flex w-full items-center justify-between">
        {item.icon ? (
          <img
            src={item.icon}
            alt=""
            aria-hidden="true"
            className="size-12 shrink-0 rounded-full object-contain"
          />
        ) : (
          <span className="size-12 shrink-0 rounded-full bg-ink" />
        )}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-6 shrink-0 text-ink transition-transform duration-200 group-hover:translate-x-1"
        >
          <path
            d="M4 12h16m0 0-6-6m6 6-6 6"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span className="flex flex-col gap-[4px] whitespace-nowrap leading-[1.15] text-ink">
        <span className="text-[18px] font-bold tracking-[-0.32px]">
          {item.label}
        </span>
        <span className="text-[13px] font-medium tracking-[-0.24px] text-ink/80">
          {item.desc}
        </span>
      </span>
    </Link>
  );
}

function MenuCard({
  item,
  onNavigate,
}: {
  item: DropdownItem;
  onNavigate: () => void;
}) {
  const href = item.href || "#";
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="group flex h-[160px] w-[220px] flex-col justify-between rounded-[24px] bg-[#F3F4F5] p-6 transition-all duration-200 hover:bg-[#EAECEF]"
    >
      <div className="flex w-full items-center justify-between">
        {item.icon ? (
          <img
            src={item.icon}
            alt=""
            aria-hidden="true"
            className="size-12 shrink-0 rounded-full object-contain"
          />
        ) : (
          <span className="size-12 shrink-0 rounded-full bg-ink" />
        )}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-6 shrink-0 text-ink transition-transform duration-200 group-hover:translate-x-1"
        >
          <path
            d="M4 12h16m0 0-6-6m6 6-6 6"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span className="flex flex-col gap-[4px] whitespace-nowrap leading-[1.15] text-ink">
        <span className="text-[16px] font-bold tracking-[-0.32px]">
          {item.label}
        </span>
        <span className="text-[12px] font-medium tracking-[-0.24px]">
          {item.desc}
        </span>
      </span>
    </Link>
  );
}

/** Mobile menu accordion row — uppercase heading, 1px white/25 hairline below,
    thin plus/minus toggle (vertical bar collapses when open) */
function MenuRow({
  label,
  open,
  onToggle,
  children,
  isHome,
  href,
  onNavigate,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  children?: React.ReactNode;
  isHome: boolean;
  href?: string;
  onNavigate?: () => void;
}) {
  return (
    <div>
      <div
        className={
          isHome
            ? "flex h-[52px] w-full items-center justify-between border-b border-white/25"
            : "flex h-[52px] w-full items-center justify-between border-b border-[#EAECEF]"
        }
      >
        {href ? (
          <Link
            href={href}
            onClick={onNavigate}
            className={`flex-1 text-[18px] font-bold uppercase tracking-[0.5px] ${isHome ? "text-white" : "text-ink"}`}
          >
            {label}
          </Link>
        ) : (
          <button
            type="button"
            aria-expanded={open}
            onClick={onToggle}
            className={`flex-1 text-left text-[18px] font-bold uppercase tracking-[0.5px] ${isHome ? "text-white" : "text-ink"}`}
          >
            {label}
          </button>
        )}
        <button
          type="button"
          aria-expanded={open}
          onClick={onToggle}
          aria-label={`Toggle ${label} section`}
          className="flex h-full items-center px-2"
        >
          <span aria-hidden className="relative block h-[20px] w-[20px]">
            <span
              className={`absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 ${isHome ? "bg-white" : "bg-ink"}`}
            />
            <span
              className={`absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 transition-transform duration-200 ${isHome ? "bg-white" : "bg-ink"} ${open ? "scale-y-0" : ""}`}
            />
          </span>
        </button>
      </div>
      {open && <div className="pt-4">{children}</div>}
    </div>
  );
}

/** Mobile menu card — white, r10, 15px semibold title + 13px gray subtitle */
function MenuCardLink({
  item,
  isHome,
  href: propHref,
  className,
  onNavigate,
}: {
  item: { label: string; desc?: string; href?: string };
  isHome: boolean;
  href?: string;
  className?: string;
  onNavigate?: () => void;
}) {
  const href =
    propHref ||
    item.href ||
    (PRODUCT_MOBILE.some((p) => p.label === item.label) ? "/products" : "#");
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={`${
        isHome
          ? "flex h-full flex-col justify-center gap-1 rounded-[10px] bg-white px-3.5 py-3 transition-colors hover:bg-white/90"
          : "flex h-full flex-col justify-center gap-1 rounded-[10px] border border-[#EAECEF] bg-white px-3.5 py-3 transition-colors hover:bg-[#F3F4F5]"
      }${className ? ` ${className}` : ""}`}
    >
      <span className="text-[15px] font-semibold leading-[1.2] text-ink">
        {item.label}
      </span>
      {item.desc && (
        <span className="text-[13px] leading-[1.3] text-ink-3">
          {item.desc}
        </span>
      )}
    </Link>
  );
}

/**
 * Sticky glass navbar (Figma "Component 20" / mobile "Component 26").
 * Top gradient strip: linear 90deg #1D6FFF → #4A8CFF 50% → #347EFF 75% → #4A8CFF.
 */
export default function Navbar({
  data,
  productImages,
}: {
  data?: StrapiNavbarData;
  productImages?: Record<string, string>;
}) {
  // CMS-driven chrome with hardcoded fallbacks (careers page pattern)
  const navLinks = VERIFY_CMS
    ? (data?.links ?? [])
    : data?.links?.length
      ? data.links
      : NAV_LINKS;
  const link = (i: number) => navLinks[i] ?? NAV_LINKS[i];
  const dropdowns: typeof DROPDOWNS = {
    Product: DROPDOWNS.Product,
    Company: {
      ...DROPDOWNS.Company,
      items: data?.companyLinks?.length
        ? data.companyLinks.map((i) => ({
            label: i.label,
            desc: i.desc ?? "",
            href: i.href,
            icon:
              COMPANY_ICONS[i.label.toLowerCase()] ||
              (i.href ? COMPANY_ICONS[i.href.toLowerCase()] : undefined),
          }))
        : DROPDOWNS.Company.items,
    },
    Support: {
      ...DROPDOWNS.Support,
      items: data?.supportLinks?.length
        ? data.supportLinks.map((i) => ({
            label: i.label,
            desc: i.desc ?? "",
            href: i.href,
            icon:
              SUPPORT_ICONS[i.label.toLowerCase()] ||
              (i.href ? SUPPORT_ICONS[i.href.toLowerCase()] : undefined),
          }))
        : DROPDOWNS.Support.items,
    },
  };
  const rawProductMobile = VERIFY_CMS
    ? (data?.productLinks ?? [])
    : data?.productLinks?.length
      ? data.productLinks
      : PRODUCT_MOBILE;
  const productMobile = rawProductMobile.filter(
    (item) => !/neo\s*(hirange|hicity)/i.test(item.label),
  );
  const mapMega = (category: "4-Wheelers" | "3-Wheelers") =>
    (data?.megaVehicles ?? [])
      .filter((v) => (v.category ?? "4-Wheelers") === category)
      .map((v) => ({
        name: v.name,
        payload: v.payload || "",
        href: v.href,
        img:
          (v.href && productImages?.[v.href]) ||
          (v.image
            ? mediaUrl(v.image)
            : "/uploads/Copy_of_STORM_LR_1440_84px_copy_272b259acf.png"),
      }));
  const mega4w = VERIFY_CMS
    ? mapMega("4-Wheelers")
    : data?.megaVehicles?.length
      ? mapMega("4-Wheelers")
      : MEGA_4W;
  const mega3w = VERIFY_CMS
    ? mapMega("3-Wheelers")
    : data?.megaVehicles?.length
      ? mapMega("3-Wheelers")
      : MEGA_3W;
  const logoSrc = data?.logo || "/assets/nav/logo-white.svg";
  const ctaLabel = data?.ctaLabel || "Book a Test Drive";
  const ctaHref = data?.ctaHref || "#book-test-drive";
  const searchPlaceholder = data?.searchPlaceholder || "Search here...";
  const pathname = usePathname();
  if (pathname?.startsWith("/neo")) {
    return <NeoNavbar />;
  }

  const isHome = pathname === "/" || pathname === "/about";
  const [bannerOpen, setBannerOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  // Below lg the bar is translucent (bg-black/20 + blur), so in-page controls
  // that scroll beneath it (FAQ filter pills, section CTAs) stay visible and
  // kept getting taps meant for them — the bar's own logo/links won. Once the
  // page scrolls, switch the bar to opaque so nothing appears (or taps)
  // through it. Home keeps its glass-over-hero look at every scroll position.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const navRef = useRef<HTMLDivElement>(null);

  /* close dropdown on Escape and on outside click */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const toggleDropdown = (key: DropdownKey) =>
    setOpenDropdown((cur) => (cur === key ? null : key));

  const chevron = (open: boolean, isHomeNav: boolean) => (
    <DecorativeIcon
      src="/assets/nav/chevron-down.svg"
      className={`h-[4px] w-[9.333px] transition-transform duration-200 ${open ? "" : "rotate-180"} ${isHomeNav ? "" : "brightness-0"}`}
    />
  );

  return (
    /* Click-through header: the fixed bar overlays the top ~72px of the page, so
       in-page controls that scroll under it (e.g. FAQ filter pills) were getting
       taps meant for them — clicks landed on the bar's logo/links instead and
       navigated away. The header container and the nav's empty background are now
       pointer-events-none; only the actual controls (banner, logo, links, search,
       CTA) and the dropdown/mobile panels capture events. While any menu is open
       the nav band becomes solid again so hover can travel from a link down into
       its panel without firing navRef's mouseleave. */
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[100]">
      {bannerOpen && (
        <div
          className="pointer-events-auto relative flex h-6 items-center justify-center lg:h-[22px]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #1D6FFF 0%, #4A8CFF 50%, #347EFF 75%, #4A8CFF 100%)",
          }}
        >
          <Link
            href="/neo"
            className="inline-flex items-center gap-1.5 font-bold text-white text-[10px] leading-none tracking-[0.1px] hover:underline lg:gap-2 lg:text-[14px]"
          >
            <Image
              src="/assets/neo/main-image/logo.svg"
              alt="NEO"
              width={14}
              height={14}
              className="size-[11px] shrink-0 brightness-0 invert lg:size-[13px]"
            />
            <span>Neo by Euler - Explore our electric 3 wheeler range</span>
          </Link>
          <button
            type="button"
            aria-label="Dismiss announcement"
            onClick={() => setBannerOpen(false)}
            className="absolute right-[12px] top-1/2 -translate-y-1/2 lg:right-[49px]"
          >
            <DecorativeIcon
              src="/assets/nav/close.svg"
              className="h-[7px] w-[7px]"
            />
          </button>
        </div>
      )}

      <div
        ref={navRef}
        onMouseLeave={() => {
          if (!menuOpen) setOpenDropdown(null);
        }}
      >
        <nav
          className={`relative flex items-center justify-between border-b py-0.5 pl-5 pr-0.5 lg:py-0 lg:pl-20 lg:pr-0 ${openDropdown || menuOpen ? "pointer-events-auto" : "pointer-events-none"} ${
            isHome
              ? "border-white/[0.32] bg-black/20 backdrop-blur-[15px] lg:bg-black/40 lg:backdrop-blur-[30px]"
              : `border-white/[0.32] backdrop-blur-[15px] lg:border-[#EAECEF] lg:bg-white lg:shadow-[0_2px_16px_rgba(15,23,42,0.06)] lg:backdrop-blur-[30px] ${scrolled ? "bg-black/90" : "bg-black/20"}`
          }`}
          aria-label="Main navigation"
        >
          {/* mobile: hamburger — Figma "menu-01" icon (1:5204): 13.6×12.1
              white bars, 1.64 stroke, round caps, inset in an 18×18 button */}
          <div className="pointer-events-auto flex items-center py-[13px] lg:hidden">
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-[18px] w-[18px] items-center justify-center text-white"
            >
              {menuOpen ? (
                /* X state — two thin white bars crossing (same 1.64 stroke
                   as the menu-01 icon) */
                <span aria-hidden className="relative block h-[14px] w-[14px]">
                  <span className="absolute left-0 top-1/2 h-[1.64px] w-full -translate-y-1/2 rotate-45 bg-white" />
                  <span className="absolute left-0 top-1/2 h-[1.64px] w-full -translate-y-1/2 -rotate-45 bg-white" />
                </span>
              ) : (
                <DecorativeIcon
                  src="/assets/nav/menu.svg"
                  className="h-[12.136px] w-[13.636px]"
                />
              )}
            </button>
          </div>

          {/* mobile: logo (flex-centered in available space to avoid collision) */}
          <div className="pointer-events-auto flex flex-1 items-center justify-center pr-2 lg:hidden">
            <Link href="/" aria-label="Euler Motors home">
              <Image
                src={logoSrc}
                alt="Euler Motors"
                width={121}
                height={20}
                className="h-5 w-[120.7px]"
              />
            </Link>
          </div>

          {/* desktop: logo + links */}
          <div className="hidden items-center lg:contents">
            <Link
              href="/"
              aria-label="Euler Motors home"
              className="pointer-events-auto flex items-center"
            >
              <Image
                src={logoSrc}
                alt="Euler Motors"
                width={145}
                height={24}
                className={`h-6 w-[144.889px] ${isHome ? "" : "brightness-0"}`}
                priority
              />
            </Link>
            <div className="pointer-events-auto flex items-center">
              <ul className="flex items-center gap-12 px-2.5">
                {/* Figma 1:2259 link order: Product · Company · Technology ·
                    Support — Support carries the Iconex/Light/Call phone icon */}
                {/* Product link + chevron dropdown trigger */}
                <li
                  className="relative flex items-center"
                  onMouseEnter={() => setOpenDropdown("Product")}
                >
                  <Link
                    href={link(0).href}
                    onClick={() => setOpenDropdown(null)}
                    className={`flex items-center text-[14px] font-semibold transition-colors ${
                      isHome
                        ? "text-white hover:text-white/80"
                        : "text-ink hover:text-ink/80"
                    }`}
                  >
                    {link(0).label}
                  </Link>
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={openDropdown === "Product"}
                    aria-label="Toggle Product dropdown"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleDropdown("Product");
                    }}
                    className={`ml-1 flex items-center p-1 ${isHome ? "text-white" : "text-ink"}`}
                  >
                    {chevron(openDropdown === "Product", isHome)}
                  </button>
                </li>
                {/* Company dropdown */}
                <li
                  className="relative"
                  onMouseEnter={() => setOpenDropdown("Company")}
                >
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={openDropdown === "Company"}
                    onClick={() => toggleDropdown("Company")}
                    className={`flex items-center gap-2.5 text-[14px] font-semibold ${isHome ? "text-white" : "text-ink"}`}
                  >
                    {link(1).label}
                    {chevron(openDropdown === "Company", isHome)}
                  </button>
                </li>
                <li>
                  <Link
                    href={link(2).href}
                    className={`text-[14px] font-semibold ${isHome ? "text-white hover:text-white/80" : "text-ink hover:text-ink/80"}`}
                  >
                    {link(2).label}
                  </Link>
                </li>
                <li
                  className="relative"
                  onMouseEnter={() => setOpenDropdown("Support")}
                >
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={openDropdown === "Support"}
                    onClick={() => toggleDropdown("Support")}
                    className={`flex items-center gap-2.5 text-[14px] font-semibold ${isHome ? "text-white" : "text-ink"}`}
                  >
                    {/* Iconex/Light/Call — 17.46×17.31 in a 23×23.28 box (Figma) */}
                    <DecorativeIcon
                      src="/assets/nav/phone-white.svg"
                      className={`h-[17.31px] w-[17.46px] ${isHome ? "" : "brightness-0"}`}
                    />
                    {link(3).label}
                    {chevron(openDropdown === "Support", isHome)}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* right cluster — desktop search + CTA / mobile CTA */}
          <div className="pointer-events-auto flex items-center lg:h-12 lg:gap-12 lg:pr-[3px]">
            <form
              role="search"
              action="/"
              className={`hidden items-center gap-1 border-b pb-1.5 pr-10 lg:flex ${isHome ? "border-white/80" : "border-ink/40"}`}
            >
              <DecorativeIcon
                src="/assets/nav/search.svg"
                className={`h-3.5 w-3.5 scale-x-[-1] ${isHome ? "" : "brightness-0"}`}
              />
              <label htmlFor="nav-search" className="sr-only">
                Search
              </label>
              <input
                id="nav-search"
                type="search"
                name="q"
                placeholder={searchPlaceholder}
                className={`w-[110px] bg-transparent text-[14px] font-semibold focus:outline-none ${isHome ? "text-white placeholder:text-white/80" : "text-ink placeholder:text-ink/60"}`}
              />
            </form>
            <Link
              href={ctaHref}
              className={`flex h-[42px] items-center justify-center gap-[5.3px] rounded-[2px] max-lg:rounded-r-none px-3 lg:gap-2 lg:px-8 ${isHome ? "bg-white text-ink" : "bg-white text-ink lg:bg-ink lg:text-white"}`}
            >
              <span
                className={`font-display text-[12px] font-semibold leading-none lg:text-[16px] ${isHome ? "text-ink" : "text-ink lg:text-white"}`}
              >
                {ctaLabel}
              </span>
              {isHome ? (
                <Arrow color="ink" />
              ) : (
                <>
                  <Arrow color="ink" className="lg:hidden" />
                  <Arrow color="white" className="hidden lg:block" />
                </>
              )}
            </Link>
          </div>
        </nav>

        {/* Company / Support dropdown panels (Figma 1:2826) */}
        {openDropdown && openDropdown !== "Product" && (
          <MenuPanel
            heading={dropdowns[openDropdown].heading}
            items={dropdowns[openDropdown].items}
            isHome={isHome}
            onNavigate={() => setOpenDropdown(null)}
          />
        )}

        {/* Product mega-menu (Figma "Property 1=Component 4"): full-width glass
            panel, 420px tall, 80px side padding, vehicle cards + Neo promo */}
        {openDropdown === "Product" && (
          <div
            className={`pointer-events-auto ${isHome ? "hidden bg-black/40 backdrop-blur-[30px] lg:block" : "hidden bg-white backdrop-blur-[30px] lg:block"}`}
          >
            <div className="flex items-start px-20 py-8">
              <div className="flex w-[632px] flex-col gap-[26px]">
                <Link
                  href="/products"
                  onClick={() => setOpenDropdown(null)}
                  className={`transition-opacity hover:opacity-80 ${isHome ? "text-[16px] font-bold leading-[22px] text-white" : "text-[16px] font-bold leading-[22px] text-ink"}`}
                >
                  4 WHEELER GOODS VEHICLES
                </Link>
                <div className="flex gap-4">
                  {mega4w.map((p) => (
                    <ProductCard
                      key={p.name}
                      {...p}
                      onNavigate={() => setOpenDropdown(null)}
                    />
                  ))}
                </div>
              </div>

              <div
                aria-hidden
                className="ml-[29px] mr-[30px] w-px self-stretch bg-[#CCC]/20"
              />

              <div className="flex w-[226px] flex-col gap-[26px]">
                <Link
                  href="/products"
                  onClick={() => setOpenDropdown(null)}
                  className={`whitespace-nowrap transition-opacity hover:opacity-80 ${isHome ? "text-[16px] font-bold leading-[22px] text-white" : "text-[16px] font-bold leading-[22px] text-ink"}`}
                >
                  3 WHEELER GOODS VEHICLES
                </Link>
                {mega3w.map((p) => (
                  <ProductCard
                    key={p.name}
                    {...p}
                    onNavigate={() => setOpenDropdown(null)}
                  />
                ))}
              </div>

              <div
                aria-hidden
                className="ml-[28px] mr-[29px] w-px self-stretch bg-[#CCC]/20"
              />

              {/* Neo promo card — using the new image as full background */}
              <Link
                href="/neo"
                onClick={() => setOpenDropdown(null)}
                className="group relative block h-[355px] w-[305px] cursor-pointer overflow-hidden rounded-2xl px-5 pt-6 bg-[#1b62cd] transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <Image
                  src="/assets/neo/neo-card-image.png"
                  alt="Neo by Euler"
                  fill
                  sizes="305px"
                  className="absolute inset-0 object-cover object-bottom transition-transform duration-300 group-hover:scale-105"
                  priority
                />
                <div className="relative z-10 flex h-5 items-center">
                  <span
                    aria-hidden
                    className="absolute inset-y-0 left-[-3px] w-[130px] bg-gradient-to-r from-white/0 to-white/20"
                  />
                  {/* white Neo mark icon — Figma "Rectangle 42110" (1:1604) */}
                  <DecorativeIcon
                    src="/assets/nav/neo-mark-white.svg"
                    className="h-5 w-[18px]"
                  />
                  <span className="ml-[6px] text-[14px] font-bold leading-none text-white">
                    Neo by Euler
                  </span>
                </div>
                <p className="relative z-10 mt-[10px] max-w-[200px] font-display text-[28px] font-semibold leading-[32px] text-white">
                  HiRange and HiCity
                </p>
                <p className="relative z-10 mt-3 w-[263px] text-[12px] font-medium leading-[17px] text-white">
                  Smaller vehicles for city delivery. Built for owner drivers
                  and delivery partners.
                </p>
              </Link>
            </div>
          </div>
        )}

        {/* mobile menu overlay — per design screenshot: full-screen blurred
            backdrop under the navbar, uppercase 18px heading rows (~52px)
            split by 1px white/25 hairlines, +/− accordion toggles on the
            three dropdown sections, expanded content as a 2-col grid of
            white cards (title + subtitle), and the Neo promo card at the
            bottom (same lockup/headline/trucks as the Product mega-menu) */}
        {menuOpen && (
          <div
            id="mobile-menu"
            className={`pointer-events-auto flex flex-col overflow-hidden ${isHome ? "bg-black/40" : "bg-white"} backdrop-blur-[24px] lg:hidden`}
            style={{ height: `calc(100dvh - ${bannerOpen ? 71 : 47}px)` }}
          >
            <div className="no-scrollbar flex flex-1 flex-col overflow-y-auto">
              <div
                className={`flex flex-col border-t px-5 pb-6 ${isHome ? "border-white/25" : "border-[#EAECEF]"}`}
              >
                {/* PRODUCTS */}
                <MenuRow
                  label="Products"
                  open={openDropdown === "Product"}
                  onToggle={() => toggleDropdown("Product")}
                  isHome={isHome}
                  href="/products"
                  onNavigate={() => {
                    setMenuOpen(false);
                    setOpenDropdown(null);
                  }}
                >
                  <div className="grid auto-rows-fr grid-cols-2 gap-2.5 pb-4">
                    {productMobile.map((item) => (
                      <MenuCardLink
                        key={item.label}
                        item={item}
                        isHome={isHome}
                        href={item.href || "/products"}
                        onNavigate={() => {
                          setMenuOpen(false);
                          setOpenDropdown(null);
                        }}
                      />
                    ))}
                  </div>
                  {/* Neo promo card — now properly inside the Products accordion */}
                  <Link
                    href="/neo"
                    onClick={() => {
                      setMenuOpen(false);
                      setOpenDropdown(null);
                    }}
                    className="group relative mb-5 block shrink-0 overflow-hidden rounded-2xl px-5 py-5 min-h-[360px] bg-[#1b62cd] cursor-pointer"
                  >
                    <Image
                      src="/assets/neo/neo-card-image.png"
                      alt="Neo by Euler"
                      width={400}
                      height={400}
                      className="absolute -bottom-2 -right-4 w-[90%] max-w-[340px] object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="relative z-10 flex h-5 items-center">
                      {/* white Neo mark icon — Figma "Rectangle 42110" (1:1604), same as the desktop mega-menu card */}
                      <DecorativeIcon
                        src="/assets/nav/neo-mark-white.svg"
                        className="h-5 w-[18px]"
                      />
                      <span className="ml-[6px] text-[14px] font-bold leading-none text-white">
                        Neo by Euler
                      </span>
                    </div>
                    <p className="relative z-10 mt-[10px] max-w-[200px] font-display text-[26px] font-semibold leading-[30px] text-white">
                      HiRange and HiCity
                    </p>
                    <p className="relative z-10 mt-2 max-w-[220px] text-[13px] font-medium leading-[1.4] text-white">
                      Smaller vehicles for city delivery. Built for owner
                      drivers and delivery partners.
                    </p>
                    <span className="relative z-10 mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-white">
                      Explore Neo
                      <Arrow color="white" />
                    </span>
                  </Link>
                </MenuRow>
                {/* TECHNOLOGY — plain link row */}
                <Link
                  href={link(2).href}
                  className={`flex h-[52px] items-center border-b text-[18px] font-bold uppercase tracking-[0.5px] ${isHome ? "border-white/25 text-white" : "border-[#EAECEF] text-ink"}`}
                >
                  {link(2).label}
                </Link>
                {/* RESOURCES — plain link row */}
                <Link
                  href="#"
                  className={`flex h-[52px] items-center border-b text-[18px] font-bold uppercase tracking-[0.5px] ${isHome ? "border-white/25 text-white" : "border-[#EAECEF] text-ink"}`}
                >
                  Resources
                </Link>
                {/* COMPANY */}
                <MenuRow
                  label={link(1).label}
                  open={openDropdown === "Company"}
                  onToggle={() => toggleDropdown("Company")}
                  isHome={isHome}
                >
                  <div
                    className={
                      isHome
                        ? "grid auto-rows-fr grid-cols-2 gap-2.5 border-b border-white/25 pb-4"
                        : "grid auto-rows-fr grid-cols-2 gap-2.5 border-b border-[#EAECEF] pb-4"
                    }
                  >
                    {dropdowns.Company.items.map((item) => (
                      <MenuCardLink
                        key={item.label}
                        item={item}
                        isHome={isHome}
                        onNavigate={() => {
                          setMenuOpen(false);
                          setOpenDropdown(null);
                        }}
                      />
                    ))}
                  </div>
                </MenuRow>
                {/* SUPPORT */}
                <MenuRow
                  label={link(3).label}
                  open={openDropdown === "Support"}
                  onToggle={() => toggleDropdown("Support")}
                  isHome={isHome}
                >
                  <div
                    className={
                      isHome
                        ? "grid auto-rows-fr grid-cols-2 gap-2.5 border-b border-white/25 pb-4"
                        : "grid auto-rows-fr grid-cols-2 gap-2.5 border-b border-[#EAECEF] pb-4"
                    }
                  >
                    {dropdowns.Support.items.map((item, i, arr) => (
                      <MenuCardLink
                        key={item.label}
                        item={item}
                        isHome={isHome}
                        className={
                          arr.length % 2 === 1 && i === arr.length - 1
                            ? "col-span-2"
                            : undefined
                        }
                        onNavigate={() => {
                          setMenuOpen(false);
                          setOpenDropdown(null);
                        }}
                      />
                    ))}
                  </div>
                </MenuRow>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
