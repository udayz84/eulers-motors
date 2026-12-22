"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import DecorativeIcon from "@/components/ui/DecorativeIcon";
import { useProductVariant } from "./ProductVariantContext";

const ASSET = "/assets/products/";

/** Spec tabs — the card keeps the Features layout for every state. */
const TABS = ["Battery", "Dimensions", "Performance", "Features", "Safety", "Comfort"];

export type SpecRow = { icon: string; label: string; value: string };

export type SpecContent = Record<string, { rows: SpecRow[]; image: string; imageAlt: string }>;

/** Features tab rows — Storm EV LongRange 200 */
const FEATURES: SpecRow[] = [
  { icon: "spec-ic-target.svg", label: "ADAS", value: "Enabled" },
  { icon: "spec-ic-phone.svg", label: "Chimera Infotainment", value: "Enabled" },
  { icon: "spec-ic-doc.svg", label: "Dash Cam", value: "Enabled" },
  { icon: "spec-ic-location.svg", label: "Reverse Camera", value: "Enabled" },
  { icon: "spec-ic-bell.svg", label: "Night Vision", value: "Enabled" },
  { icon: "spec-ic-charge.svg", label: "Rear Hill Hold", value: "Enabled" },
  { icon: "spec-ic-clock.svg", label: "Digital Lock", value: "Enabled" },
  { icon: "spec-ic-analytics.svg", label: "Live Camera Feed", value: "Enabled" },
];

export const SPEC_CONTENT: SpecContent = {
  Battery: {
    rows: [
      { icon: "spec-ic-target.svg", label: "Thermal Management", value: "ArcReactor™ Liquid Cooled" },
      { icon: "spec-ic-charge.svg", label: "Certified Range", value: "210 Km (ARAI Certified)" },
      { icon: "spec-ic-target.svg", label: "Real Range", value: "140+ Km Full Payload" },
      { icon: "spec-ic-clock.svg", label: "DC Fast Charge", value: "15 Min (50 Km) | 30 Min (100 Km)" },
      { icon: "spec-ic-bell.svg", label: "Standard AC Charge", value: "3.3 KW (6 Hrs) | 6.6 KW (4 Hrs)" },
    ],
    image: `${ASSET}spec-battery.webp`,
    imageAlt: "Storm EV LR 200 battery and liquid cooling system",
  },
  Dimensions: {
    rows: [
      { icon: "spec-ic-doc.svg", label: "Loading deck", value: "2.9 m" },
      { icon: "spec-ic-target.svg", label: "Load capacity", value: "1,200 kg" },
      { icon: "spec-ic-location.svg", label: "Vehicle type", value: "Electric cargo" },
      { icon: "spec-ic-analytics.svg", label: "Fleet use", value: "10 vehicles and up" },
    ],
    image: `${ASSET}spec-dimensions-storm.webp`,
    imageAlt: "Storm EV LR 200 dimensions and payload",
  },
  Performance: {
    rows: [
      { icon: "spec-ic-bolt.png", label: "Telematics", value: "200+ km" },
      { icon: "spec-ic-steering.png", label: "RealRange™ on one charge", value: "Eco and Thunder" },
      { icon: "spec-ic-rocket.png", label: "Hill Assist", value: "Yes" },
      { icon: "spec-ic-speedometer.png", label: "Top speed", value: "to be confirmed" },
      { icon: "spec-ic-rocket.png", label: "Gradeability", value: "to be confirmed" },
    ],
    image: "/assets/technology-page/hero__imgRectangle42158.png",
    imageAlt: "Euler Motors vehicle on an Indian road",
  },
  Features: {
    rows: FEATURES,
    image: `${ASSET}spec-image.png`,
    imageAlt: "Storm EV LR 200 cabin and controls",
  },
  Safety: {
    rows: [
      { icon: "spec-ic-target.svg", label: "Hill Assist", value: "Yes" },
      { icon: "spec-ic-bell.svg", label: "Service alerts", value: "Predictive" },
      { icon: "spec-ic-location.svg", label: "Live location", value: "Yes" },
      { icon: "spec-ic-doc.svg", label: "Fleet API", value: "On request" },
    ],
    image: `${ASSET}spec-image.png`,
    imageAlt: "Storm EV LR 200 cabin and controls",
  },
  Comfort: {
    rows: [
      { icon: "spec-ic-phone.svg", label: "Shepherd app", value: "Included" },
      { icon: "spec-ic-clock.svg", label: "Trip history", value: "12 months" },
      { icon: "spec-ic-analytics.svg", label: "Driver score", value: "Yes" },
      { icon: "spec-ic-charge.svg", label: "State of charge on phone", value: "Yes" },
    ],
    image: `${ASSET}spec-image.png`,
    imageAlt: "Storm EV LR 200 cabin and controls",
  },
};

export const HILOAD_SPEC_CONTENT: Record<string, { rows: SpecRow[]; image: string; imageAlt: string }> = {
  Battery: {
    rows: [
      { icon: "spec-ic-charge.svg", label: "Battery Capacity", value: "13.44 kWh (XR) / 11.5 kWh (TR)" },
      { icon: "spec-ic-target.svg", label: "Thermal Management", value: "ArcReactor™ Liquid Cooled" },
      { icon: "spec-ic-target.svg", label: "Range per charge", value: "170 km (ARAI) | 150+ km Real" },
      { icon: "spec-ic-clock.svg", label: "Charging Time", value: "3.5 - 4 hours (AC)" },
      { icon: "spec-ic-bell.svg", label: "Battery Warranty", value: "5 years / 1.25 Lakh km" },
    ],
    image: `${ASSET}spec-battery.webp`,
    imageAlt: "Euler HiLoad EV battery and liquid cooling system",
  },
  Dimensions: {
    rows: [
      { icon: "spec-ic-target.svg", label: "Payload Capacity", value: "688 kg (768 kg certified)" },
      { icon: "spec-ic-doc.svg", label: "Container Size", value: "6.1 x 4.8 x 4.5 ft | 170 cu. ft." },
      { icon: "spec-ic-location.svg", label: "Ground Clearance", value: "300 mm unladen (240 mm laden)" },
      { icon: "spec-ic-analytics.svg", label: "Wheelbase & Radius", value: "2,200 mm | 3.5 m turning" },
      { icon: "spec-ic-location.svg", label: "Vehicle Category", value: "L5N Electric Cargo 3W" },
    ],
    image: `${ASSET}spec-dimensions-storm.webp`,
    imageAlt: "Euler HiLoad EV dimensions and container body",
  },
  Performance: {
    rows: [
      { icon: "spec-ic-bolt.png", label: "Peak Motor Power", value: "11.7 kW (PMSM motor)" },
      { icon: "spec-ic-rocket.png", label: "Peak Torque", value: "88.55 Nm" },
      { icon: "spec-ic-rocket.png", label: "Gradeability", value: "21% (Range) | 30% (Thunder)" },
      { icon: "spec-ic-speedometer.png", label: "Top Speed", value: "45 km/h (Range) | 55 km/h (Thunder)" },
      { icon: "spec-ic-steering.png", label: "Drive Modes", value: "RANGE & THUNDER modes" },
    ],
    image: "/assets/technology-page/hero__imgRectangle42158.png",
    imageAlt: "Euler HiLoad EV driving with heavy cargo",
  },
  Features: {
    rows: [
      { icon: "spec-ic-location.svg", label: "Drive Modes", value: "ECO / THUNDER" },
      { icon: "spec-ic-target.svg", label: "Regenerative Braking", value: "Yes" },
      { icon: "spec-ic-phone.svg", label: "Vehicle Tracking", value: "Yes" },
      { icon: "spec-ic-bell.svg", label: "Battery Protection (IP67)", value: "Yes" },
      { icon: "spec-ic-analytics.svg", label: "Battery Thermal Management", value: "No" },
      { icon: "spec-ic-charge.svg", label: "Emission Free", value: "Yes" },
      { icon: "spec-ic-clock.svg", label: "Water Wading Height", value: "250 mm" },
      { icon: "spec-ic-doc.svg", label: "Headlights", value: "LED" },
    ],
    image: `${ASSET}spec-image.png`,
    imageAlt: "Euler HiLoad EV telematics features",
  },
  Safety: {
    rows: [
      { icon: "spec-ic-target.svg", label: "Front Brakes", value: "200 mm Disc Brakes (Segment first)" },
      { icon: "spec-ic-target.svg", label: "Rear Brakes", value: "Hydraulic Drum Brakes" },
      { icon: "spec-ic-bell.svg", label: "Ingress Protection", value: "IP67 Dust & Water Proof Battery" },
      { icon: "spec-ic-doc.svg", label: "Cabin Construction", value: "Reinforced Sheet Metal Cabin" },
    ],
    image: `${ASSET}spec-image.png`,
    imageAlt: "Euler HiLoad EV front disc brake and safety chassis",
  },
  Comfort: {
    rows: [
      { icon: "spec-ic-phone.svg", label: "Cabin View", value: "Ergonomic wide-view windscreen" },
      { icon: "spec-ic-clock.svg", label: "Lighting", value: "Integrated Projector Headlamps" },
      { icon: "spec-ic-analytics.svg", label: "Seating", value: "Cushioned bucket seat (D + Cargo)" },
      { icon: "spec-ic-charge.svg", label: "On-Board Charger", value: "3.3 kWh Plug & Play gun" },
    ],
    image: `${ASSET}spec-image.png`,
    imageAlt: "Euler HiLoad EV cabin comfort",
  },
};

export const TURBO_SPEC_CONTENT: Record<string, { rows: SpecRow[]; image: string; imageAlt: string }> = {
  Battery: {
    rows: [
      { icon: "spec-ic-charge.svg", label: "Certified Range", value: "Up to 220 km (ARAI)" },
      { icon: "spec-ic-target.svg", label: "Real Range", value: "140 - 180 km real-world" },
      { icon: "spec-ic-clock.svg", label: "Fast Charging", value: "15 min quick top-up" },
      { icon: "spec-ic-bell.svg", label: "Battery Protection", value: "IP67 Dust & Water Ingress" },
      { icon: "spec-ic-doc.svg", label: "Battery Warranty", value: "5 years / 1.25 Lakh km" },
    ],
    image: `${ASSET}spec-battery.webp`,
    imageAlt: "Euler Turbo EV 1000 battery and powertrain",
  },
  Dimensions: {
    rows: [
      { icon: "spec-ic-target.svg", label: "Rated Payload", value: "1,000 kg across all variants" },
      { icon: "spec-ic-doc.svg", label: "Deck Type", value: "Heavy-duty commercial cargo deck" },
      { icon: "spec-ic-location.svg", label: "Vehicle Class", value: "4-Wheeler Commercial EV Truck" },
      { icon: "spec-ic-analytics.svg", label: "Category", value: "N1 Goods Carrier" },
      { icon: "spec-ic-location.svg", label: "Fleet Use", value: "Urban & intercity logistics" },
    ],
    image: `${ASSET}spec-dimensions-turbo.webp`,
    imageAlt: "Euler Turbo EV 1000 dimensions and cargo deck",
  },
  Performance: {
    rows: [
      { icon: "spec-ic-rocket.png", label: "Peak Torque", value: "140 Nm" },
      { icon: "spec-ic-speedometer.png", label: "Top Speed", value: "70 km/h (Thunder Mode)" },
      { icon: "spec-ic-steering.png", label: "Drive Modes", value: "Range & Thunder modes" },
      { icon: "spec-ic-bolt.png", label: "Steering", value: "Electronic Power Steering (EPS)" },
      { icon: "spec-ic-target.svg", label: "Gradeability", value: "High gradeability for flyovers" },
    ],
    image: "/assets/technology-page/hero__imgRectangle42158.png",
    imageAlt: "Euler Turbo EV 1000 driving on road",
  },
  Features: {
    rows: [
      { icon: "spec-ic-location.svg", label: "Drive Modes", value: "Range / Thunder" },
      { icon: "spec-ic-target.svg", label: "Hill Hold Assist", value: "Yes" },
      { icon: "spec-ic-phone.svg", label: "Vehicle Tracking", value: "Yes" },
      { icon: "spec-ic-charge.svg", label: "Regenerative Braking", value: "Yes" },
      { icon: "spec-ic-bell.svg", label: "Battery Protection (IP67)", value: "Yes" },
      { icon: "spec-ic-analytics.svg", label: "Battery Thermal Management", value: "No (City / Range Maxx) · Yes (Fast Charge)" },
      { icon: "spec-ic-clock.svg", label: "Water Wading Height", value: "1 Foot" },
      { icon: "spec-ic-doc.svg", label: "Headlights", value: "Integrated Projector Headlamps" },
    ],
    image: `${ASSET}spec-image.png`,
    imageAlt: "Euler Turbo EV 1000 telematics features",
  },
  Safety: {
    rows: [
      { icon: "spec-ic-target.svg", label: "Front Brakes", value: "Hydraulic Disc Brakes" },
      { icon: "spec-ic-target.svg", label: "Rear Brakes", value: "Heavy-Duty Drum Brakes" },
      { icon: "spec-ic-bell.svg", label: "Battery Safety", value: "IP67 dust & water proof" },
      { icon: "spec-ic-doc.svg", label: "Cabin", value: "Reinforced high-strength steel cabin" },
    ],
    image: `${ASSET}spec-image.png`,
    imageAlt: "Euler Turbo EV 1000 safety chassis",
  },
  Comfort: {
    rows: [
      { icon: "spec-ic-phone.svg", label: "Cabin Space", value: "Spacious ergonomic driver cabin" },
      { icon: "spec-ic-clock.svg", label: "Steering Comfort", value: "Effortless EPS power steering" },
      { icon: "spec-ic-analytics.svg", label: "Driver Seating", value: "Anti-fatigue cushioned seating" },
      { icon: "spec-ic-charge.svg", label: "Charging Gun", value: "Plug-and-play Type-2 charger" },
    ],
    image: `${ASSET}spec-image.png`,
    imageAlt: "Euler Turbo EV 1000 cabin comfort",
  },
};

export const STORM_T1500_SPEC_CONTENT: Record<string, { rows: SpecRow[]; image: string; imageAlt: string }> = {
  Battery: {
    rows: [
      { icon: "spec-ic-target.svg", label: "Thermal Management", value: "ArcReactor™ Liquid Cooled" },
      { icon: "spec-ic-charge.svg", label: "Certified Range", value: "210 km (ARAI certified)" },
      { icon: "spec-ic-target.svg", label: "Real Range", value: "140+ km full payload" },
      { icon: "spec-ic-clock.svg", label: "DC Fast Charge", value: "15 min (50 km) | 30 min (100 km)" },
      { icon: "spec-ic-bell.svg", label: "Standard AC Charge", value: "3.3 kW (6 hrs) | 6.6 kW (4 hrs)" },
    ],
    image: `${ASSET}spec-battery.webp`,
    imageAlt: "Euler Storm EV T1500 liquid cooling and battery",
  },
  Dimensions: {
    rows: [
      { icon: "spec-ic-target.svg", label: "Rated Payload", value: "1,500 kg (1,250 kg recommended)" },
      { icon: "spec-ic-doc.svg", label: "Container Size", value: "8.35 x 5.04 x 6.23 ft | 260 cu. ft." },
      { icon: "spec-ic-location.svg", label: "Deck Length", value: "8-Foot commercial loading deck" },
      { icon: "spec-ic-analytics.svg", label: "Wheelbase & Radius", value: "2,170 mm | 4.7 m turning" },
      { icon: "spec-ic-location.svg", label: "Gross Vehicle Weight", value: "2,600 kg (Kerb 1,350 kg)" },
    ],
    image: `${ASSET}spec-dimensions-storm.webp`,
    imageAlt: "Euler Storm EV T1500 dimensions and 8ft deck",
  },
  Performance: {
    rows: [
      { icon: "spec-ic-bolt.png", label: "Peak Motor Power", value: "30 kW IPM Motor" },
      { icon: "spec-ic-rocket.png", label: "Peak Torque", value: "140 Nm with E-Axle" },
      { icon: "spec-ic-speedometer.png", label: "Maximum Speed", value: "70 km/h" },
      { icon: "spec-ic-target.svg", label: "Water Wading", value: "420 mm wading depth" },
      { icon: "spec-ic-steering.png", label: "Regenerative Braking", value: "Yes, multi-level" },
    ],
    image: "/assets/technology-page/hero__imgRectangle42158.png",
    imageAlt: "Euler Storm EV T1500 heavy payload performance",
  },
  Features: {
    rows: [
      { icon: "spec-ic-target.svg", label: "ADAS", value: "Enabled" },
      { icon: "spec-ic-phone.svg", label: "Chimera Infotainment", value: "Enabled" },
      { icon: "spec-ic-doc.svg", label: "Dash Cam", value: "Enabled" },
      { icon: "spec-ic-location.svg", label: "Reverse Camera", value: "Enabled" },
      { icon: "spec-ic-bell.svg", label: "Night Vision", value: "Enabled" },
      { icon: "spec-ic-charge.svg", label: "Hill Hold", value: "Enabled" },
      { icon: "spec-ic-clock.svg", label: "Digital Lock", value: "Enabled" },
      { icon: "spec-ic-analytics.svg", label: "Live Camera Feed", value: "Enabled" },
    ],
    image: `${ASSET}spec-image.png`,
    imageAlt: "Euler Storm EV T1500 telematics features",
  },
  Safety: {
    rows: [
      { icon: "spec-ic-target.svg", label: "Brake System", value: "Vacuum Assisted Power Brakes" },
      { icon: "spec-ic-target.svg", label: "Front Brakes", value: "High-Performance Disc Brakes" },
      { icon: "spec-ic-target.svg", label: "Rear Brakes", value: "Heavy-Duty Drum Brakes" },
      { icon: "spec-ic-bell.svg", label: "Battery Protection", value: "IP67 Dust & Water Proof" },
      { icon: "spec-ic-doc.svg", label: "Cabin", value: "Reinforced sheet metal cabin" },
    ],
    image: `${ASSET}spec-image.png`,
    imageAlt: "Euler Storm EV T1500 vacuum power brakes and safety",
  },
  Comfort: {
    rows: [
      { icon: "spec-ic-phone.svg", label: "Cabin Space", value: "Wide ergonomic 2-seater cabin" },
      { icon: "spec-ic-clock.svg", label: "Instrument Cluster", value: "Digital LCD multi-info display" },
      { icon: "spec-ic-analytics.svg", label: "Driver Ergonomics", value: "Designed for all-day comfort" },
      { icon: "spec-ic-charge.svg", label: "Charger Gun", value: "Dual AC (3.3 / 6.6 kW) + DC Fast" },
    ],
    image: `${ASSET}spec-image.png`,
    imageAlt: "Euler Storm EV T1500 cabin comfort",
  },
};

const ALL_SPEC_ICONS = [
  "spec-ic-bolt.png",
  "spec-ic-rocket.png",
  "spec-ic-speedometer.png",
  "spec-ic-steering.png",
  "spec-ic-target.svg",
  "spec-ic-charge.svg",
  "spec-ic-clock.svg",
  "spec-ic-bell.svg",
  "spec-ic-doc.svg",
  "spec-ic-location.svg",
  "spec-ic-analytics.svg",
  "spec-ic-phone.svg",
];

/**
 * Ensures every row within a single spec tab renders a distinct icon,
 * shuffling duplicates across the 12-icon spec pool.
 */
function withDistinctTabIcons(rows: SpecRow[], tabIndex: number): SpecRow[] {
  const used = new Set<string>();
  const startOffset = Math.max(0, tabIndex) * 3;

  return rows.map((row, rowIndex) => {
    let icon = row.icon || ALL_SPEC_ICONS[(startOffset + rowIndex) % ALL_SPEC_ICONS.length];
    if (used.has(icon)) {
      for (let offset = 0; offset < ALL_SPEC_ICONS.length; offset++) {
        const candidate = ALL_SPEC_ICONS[(startOffset + rowIndex + offset) % ALL_SPEC_ICONS.length];
        if (!used.has(candidate)) {
          icon = candidate;
          break;
        }
      }
    }
    used.add(icon);
    return icon === row.icon ? row : { ...row, icon };
  });
}

/**
 * /products specifications — Figma 3245:17543. Section px-79/py-48, header row
 * (badge + h2 / spec-sheet CTA), then a rounded-12 #e5ebf3/60 panel with the
 * centered tab pill row overlapping its top edge (pt-89 clears it), the
 * spec list and the 557×424 photo split by a hairline.
 */
export default function ProductSpecs({
  specContent = SPEC_CONTENT,
  variantSpecContent,
  eyebrow = "Specifications",
  title = "Know Your Vehicle Better",
}: {
  specContent?: SpecContent;
  variantSpecContent?: Record<string, SpecContent>;
  eyebrow?: string;
  title?: string;
} = {}) {
  const variantCtx = useProductVariant();
  const selectedVariantName = variantCtx?.selectedVariantName;
  const variantOverride = selectedVariantName ? variantSpecContent?.[selectedVariantName] : undefined;
  const content: SpecContent = {
    ...(specContent || SPEC_CONTENT),
    ...(variantOverride || {}),
  };
  const tabs = Object.keys(content).length ? Object.keys(content) : TABS;
  const [activeTab, setActiveTab] = useState(tabs[0] || "Battery");
  const currentSpec = content[activeTab] || SPEC_CONTENT[activeTab];
  const activeTabIndex = TABS.indexOf(activeTab);
  const currentImage = currentSpec?.image || (activeTabIndex % 2 === 0
    ? `${ASSET}spec-battery.webp`
    : "/assets/technology-page/hero__imgRectangle42158.png");
  const currentImageAlt = currentSpec?.imageAlt || "Euler Motors specifications";

  return (
    <section aria-label="Specifications" className="flex w-full flex-col items-center gap-5 bg-surface px-5 sm:px-8 py-[42px] sm:py-12 lg:bg-white lg:px-0 lg:py-12">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-5 lg:gap-[42px] lg:px-[79px]">
        <div className="flex w-full flex-col items-start gap-5 lg:items-center lg:text-center">
          <div className="flex flex-col items-start justify-center gap-[14px] self-stretch lg:items-center lg:gap-4 lg:self-auto">
            <div className="relative flex h-4 items-center gap-1 lg:h-6 lg:gap-1.5 lg:py-1">
              <DecorativeIcon src={`${ASSET}spec-badge-left.svg`} className="absolute left-[3px] top-1/2 h-4 w-[117px] -translate-y-1/2 lg:h-5 lg:w-[149px]" />
              <DecorativeIcon src={`${ASSET}spec-badge-icon.svg`} className="relative h-4 w-[14.8px] lg:h-[20.355px] lg:w-[18.821px]" />
              <p className="relative whitespace-nowrap font-sans text-[12px] font-bold uppercase leading-none tracking-[0.6px] text-navy lg:text-[14px] lg:tracking-[0.7px]">{eyebrow}</p>
            </div>
            <h2 className="w-full font-display text-[28px] sm:text-[38px] font-semibold not-italic leading-[115%] tracking-[-0.56px] text-ink lg:whitespace-nowrap lg:text-[52px] lg:tracking-[-1.04px]">
              {title}
            </h2>
          </div>
          <Button href="#book-test-drive" className="max-lg:hidden">Download Spec sheet</Button>
        </div>

        {/* Tab pills + spec content — mobile: scrolling pill row on the surface,
            desktop: pills tucked into the card's top notch */}
        <div className="relative isolate flex w-full max-w-[680px] lg:max-w-[1282px] flex-col items-center gap-5 lg:block">
          <div className="relative z-10 mt-2.5 flex w-full flex-row flex-nowrap items-center gap-2 overflow-x-auto scrollbar-none lg:absolute lg:left-1/2 lg:top-[11.54px] lg:mt-0 lg:w-auto lg:-translate-x-1/2 lg:gap-0 lg:overflow-visible">
            {tabs.map((tab) => {
              const active = tab === activeTab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  aria-pressed={active}
                  className={
                    active
                      ? "flex h-[34px] shrink-0 items-center justify-center gap-2 rounded-[400px] border-[0.4px] border-solid border-white px-3 font-sans text-[12px] font-semibold leading-none text-white lg:h-[42px] lg:border-[0.5px] lg:px-3.5 xl:px-4 lg:text-[16px]"
                      : "flex h-[34px] shrink-0 items-center justify-center gap-2 rounded-[400px] bg-[rgba(204,204,204,0.32)] px-3 font-sans text-[12px] font-semibold leading-none text-ink lg:h-[42px] lg:bg-transparent lg:px-3.5 xl:px-4 lg:text-[16px]"
                  }
                  style={
                    active
                      ? {
                          background:
                            "linear-gradient(258deg, #0E2F6D -138.16%, #1D6FFF 87.02%), linear-gradient(258deg, #0E2F6D -138.16%, #1D6FFF 87.02%), #121212",
                        }
                      : undefined
                  }
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative isolate flex w-full items-center gap-[42px] overflow-clip rounded-[12px] bg-[rgba(229,235,243,0.6)] px-[42px] pb-[42px] pt-[89px] max-lg:flex-col max-lg:items-stretch max-lg:gap-0 max-lg:rounded-none max-lg:bg-transparent max-lg:px-0 max-lg:pb-0 max-lg:pt-0">
          {/* solid-white inner card art with cutout for tabs — desktop */}
          <div className="pointer-events-none absolute inset-x-[12.5px] top-[11.54px] bottom-[10.3px] -z-10 hidden lg:block">
            <svg
              preserveAspectRatio="none"
              viewBox="0 0 1257 533.156"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full"
            >
              <path
                id="Subtract"
                d="M1257 521.156C1257 527.784 1251.63 533.156 1245 533.156H12C5.37256 533.156 0 527.784 0 521.156V12C0 5.37259 5.37258 0 12 0H247.905C252.885 0 257.347 3.07546 259.12 7.72905L272.286 42.3002C274.058 46.9538 278.521 50.0293 283.5 50.0293H973.5C978.479 50.0293 982.942 46.9538 984.714 42.3002L997.88 7.72905C999.653 3.07546 1004.115 0 1009.095 0H1245C1251.63 0 1257 5.37258 1257 12V521.156Z"
                fill="white"
              />
            </svg>
          </div>

          <div className="flex min-w-px flex-1 flex-col gap-1.5 max-lg:relative max-lg:z-10 max-lg:order-2 max-lg:-mt-16 lg:h-[424px] lg:gap-3 lg:pt-3">
            {withDistinctTabIcons(currentSpec.rows, activeTabIndex).map((f, i) => (
              <div
                key={f.label}
                className={
                  i > 0
                    ? "flex min-h-8 w-full items-center justify-between overflow-visible border-t border-solid border-[#ccc]/60 py-1 lg:min-h-8 lg:h-auto lg:pt-3"
                    : "flex min-h-8 w-full items-center justify-between overflow-visible py-1 lg:min-h-8 lg:h-auto lg:pt-3"
                }
              >
                <div className="flex min-w-0 flex-1 items-center gap-2 pr-3">
                  <span className="flex size-[26px] shrink-0 items-center justify-center overflow-hidden rounded-[3.25px] bg-[#eff3f8] lg:size-8 lg:rounded-[4px]">
                    <DecorativeIcon
                      src={`${ASSET}${f.icon}`}
                      className={f.icon.endsWith(".png") ? "size-full" : "size-5"}
                    />
                  </span>
                  <p className="min-w-0 whitespace-normal break-words text-left font-sans text-[12px] font-bold capitalize leading-normal text-ink lg:text-[16px]">{f.label}</p>
                </div>
                <p className="w-[45%] shrink-0 whitespace-normal break-words text-left font-sans text-[12px] font-bold capitalize leading-normal text-ink lg:text-[16px]">{f.value}</p>
              </div>
            ))}
          </div>

          <div aria-hidden className="w-px shrink-0 self-stretch bg-[#ccc]/60 max-lg:hidden" />

          <div className="w-[557px] shrink-0 self-stretch max-lg:order-1 max-lg:w-full lg:h-[424px]">
            <div className="relative aspect-[353/320.99] w-full overflow-hidden rounded-[12px] lg:aspect-auto lg:h-full">
                <Image
                src={currentImage}
                alt={currentImageAlt}
                width={557}
                height={424}
                className="h-full w-full object-cover max-lg:[mask-image:linear-gradient(180deg,black_35%,rgba(0,0,0,0.65)_60%,transparent_82%)] lg:absolute lg:inset-0"
              />
            </div>
          </div>
          </div>
        </div>

        <Button href="#book-test-drive" className="lg:hidden max-lg:h-11 max-lg:w-auto max-lg:px-5">Download Spec sheet</Button>
      </div>
    </section>
  );
}
