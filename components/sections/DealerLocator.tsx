"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import DecorativeIcon from "@/components/ui/DecorativeIcon";
import { StrapiMedia } from "@/types/strapi";
import { mediaUrl } from "@/lib/strapi/client";
import {
  buildDirectionsUrl,
  buildEmbedUrl,
  formatDistanceKm,
  haversineDistanceKm,
  isSafeGoogleMapsEmbedUrl,
} from "@/lib/maps";

export interface Dealer {
  id: string;
  name: string;
  badges: string[];
  address: string;
  serviceCenterAddress?: string;
  city?: string;
  state?: string;
  hours: string;
  operatingDays?: string;
  distance: string;
  phone: string;
  email?: string;
  photoUrl?: string;
  latitude?: number;
  longitude?: number;
  serviceLatitude?: number;
  serviceLongitude?: number;
  embedUrl?: string;
  serviceEmbedUrl?: string;
  directionsUrl?: string;
  serviceDirectionsUrl?: string;
  preferServiceByDefault?: boolean;
}

export interface ChargingStation {
  id: string;
  name: string;
  address: string;
  city?: string;
  hours: string;
  operatingDays?: string;
  distance: string;
  badges: string[];
  phone: string;
}

const DEALERS: Dealer[] = [
  {
    id: "kandivali",
    name: "Euler Motors — Kandivali",
    badges: ["Dealer", "Service"],
    address: "Akurli Metro Station, Kandivali East",
    hours: "Open until 7 pm",
    distance: "1.3",
    phone: "1800 000 0000",
  },
  {
    id: "thane",
    name: "Euler Motors — Thane",
    badges: ["Dealer"],
    address: "Arun Arcade, Chitalsar, Manpada",
    hours: "Open until 7 pm",
    distance: "52.5",
    phone: "1800 000 0000",
  },
  {
    id: "vasai",
    name: "Euler Motors — Vasai",
    badges: ["Dealer"],
    address: "Johnson's Compound, Golani Naka, Vasai East",
    hours: "Open until 7 pm",
    distance: "150",
    phone: "1800 000 0000",
  },
  {
    id: "ambattur",
    name: "Euler Motors, Ambattur",
    badges: ["Dealer", "Service"],
    address: "Ambattur Industrial Estate, Chennai 600058",
    hours: "Open until 7 pm",
    distance: "1,338",
    phone: "1800 000 0000",
  },
];

const CHARGING_STATIONS: ChargingStation[] = [
  {
    id: "fast-charge-andheri",
    name: "Euler Fast Charge, Andheri MIDC",
    address: "Marol MIDC, opposite Gate 2, Andheri East",
    hours: "Open 24 hours",
    badges: ["CCS2", "60 kW", "4 of 6 free"],
    distance: "13",
    phone: "1800 000 0000",
  },
  {
    id: "partner-hub-bhiwandi",
    name: "Partner Hub, Bhiwandi",
    address: "Marol MIDC, opposite Gate 2, Andheri East",
    hours: "Open 24 hours",
    badges: ["CCS2", "11 of 14 free"],
    distance: "18.9",
    phone: "1800 000 0000",
  },
  {
    id: "depot-charge-vashi",
    name: "Euler Depot Charge, Vashi",
    address: "Marol MIDC, opposite Gate 2, Andheri East",
    hours: "Open 24 hours",
    badges: ["CCS2", "Depot", "6 of 8 free"],
    distance: "22.5",
    phone: "1800 000 0000",
  },
  {
    id: "fast-charge-andheri-east",
    name: "Euler Fast Charge, Andheri MIDC",
    address: "Marol MIDC, opposite Gate 2, Andheri East",
    hours: "Open 24 hours",
    badges: ["CCS2", "60 kW", "4 of 6 free"],
    distance: "13",
    phone: "1800 000 0000",
  },
];

export interface ServiceCenter {
  id: string;
  name: string;
  address: string;
  city?: string;
  hours: string;
  operatingDays?: string;
  distance: string;
  badges: string[];
  phone: string;
}

const SERVICE_CENTERS: ServiceCenter[] = [
  {
    id: "kandivali-service",
    name: "Euler Motors — Kandivali Service Hub",
    address: "Akurli Metro Station, Kandivali East, Mumbai",
    hours: "Open until 8 pm",
    badges: ["Service", "Spares", "Express Bay"],
    distance: "1.3",
    phone: "1800 000 0000",
  },
  {
    id: "andheri-service",
    name: "Euler Authorized Service Center, Andheri",
    address: "Saki Vihar Road, Marol MIDC, Andheri East, Mumbai",
    hours: "Open 8 am to 8 pm",
    badges: ["Service", "Battery Check", "Body Shop"],
    distance: "5.8",
    phone: "1800 000 0000",
  },
  {
    id: "turbhe-service",
    name: "Euler Service Point, Navi Mumbai",
    address: "MIDC Industrial Area, Turbhe, Navi Mumbai",
    hours: "Open until 7 pm",
    badges: ["Service", "Fleet Repair"],
    distance: "21.4",
    phone: "1800 000 0000",
  },
  {
    id: "thane-service",
    name: "Euler Central Workshop, Thane",
    address: "Arun Arcade, Chitalsar, Manpada, Thane West",
    hours: "Open 24 hours",
    badges: ["Service", "Spares", "Major Repairs"],
    distance: "32.0",
    phone: "1800 000 0000",
  },
  {
    id: "ambattur-service",
    name: "Euler Motors Service, Ambattur",
    address: "Ambattur Industrial Estate, Chennai 600058",
    hours: "Open until 7 pm",
    badges: ["Service", "Authorized"],
    distance: "1,338",
    phone: "1800 000 0000",
  },
];

const CITIES = ["Hyderabad", "Delhi NCR", "Bengaluru", "Mumbai", "Ahmedabad", "Kolkata"];

const ASSET = "/assets/dealer-locator/";

/**
 * The map is the background of the locator. It is a 1400x815 artwork that is
 * scaled with `object-cover`, so the size the browser has to download is driven
 * by the *height* of the frame, not by its width:
 *
 * - mobile  (< 768px): the frame is 794px tall, so the artwork is scaled to
 *   815 -> 794px and the visible image is 1400 * 794/815 = ~1364px wide.
 * - desktop (>= 768px): the frame is 815px tall and the artwork is 1400x815, so
 *   the visible image is 1400px wide (or the frame width, whichever is bigger).
 *
 * `sizes` therefore has to describe that scaled width. Using the frame width
 * instead made the browser download a ~400px wide image which it then had to
 * stretch, which is what made the map look blurry.
 */
const MAP_SIZES =
  "(min-width: 1640px) 1600px, (min-width: 1440px) calc(100vw - 40px), (min-width: 768px) 1400px, 1364px";

function MapPin({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute flex size-[37.43px] items-center justify-center rounded-full border border-white bg-[rgba(0,0,0,0.12)] p-1 backdrop-blur-[10.4px] ${className}`}
    >
      <div className="relative flex size-[27.429px] shrink-0 flex-col items-center justify-center gap-[22.857px] rounded-full bg-black p-[9.143px]">
        <DecorativeIcon
          src={`${ASSET}pin-logo-desktop.svg`}
          className="absolute left-1/2 top-1/2 hidden h-[9.1435px] w-[13.1806px] -translate-x-1/2 -translate-y-1/2 lg:block"
        />
        <DecorativeIcon
          src={`${ASSET}pin-logo-mobile.svg`}
          className="absolute left-1/2 top-1/2 h-[9.1435px] w-[13.1806px] -translate-x-1/2 -translate-y-1/2 lg:hidden"
        />
      </div>
    </div>
  );
}

function DealerCard({
  dealer,
  directionsButtonLabel = "Get Directions",
  distanceUnit = "km",
  selected = false,
  activePinKind = "dealer",
  onSelect,
}: {
  dealer: Dealer;
  directionsButtonLabel?: string;
  distanceUnit?: string;
  selected?: boolean;
  activePinKind?: "dealer" | "service";
  onSelect?: () => void;
}) {
  const showServiceInfo =
    selected && activePinKind === "service" && Boolean(dealer.serviceDirectionsUrl || dealer.serviceCenterAddress);
  const displayAddress =
    showServiceInfo && dealer.serviceCenterAddress
      ? dealer.serviceCenterAddress
      : dealer.address;
  const directionsUrl = showServiceInfo
    ? dealer.serviceDirectionsUrl ||
      buildDirectionsUrl({
        lat: dealer.serviceLatitude,
        lng: dealer.serviceLongitude,
        query: [dealer.name, dealer.serviceCenterAddress, dealer.city].filter(Boolean).join(", "),
      })
    : dealer.directionsUrl ||
      buildDirectionsUrl({
        lat: dealer.latitude,
        lng: dealer.longitude,
        query: [dealer.name, dealer.address, dealer.city].filter(Boolean).join(", "),
      });
  const telHref = `tel:${dealer.phone.replace(/[^\d+]/g, "")}`;

  return (
    <article
      onClick={onSelect}
      onKeyDown={(e) => {
        if (!onSelect) return;
        if (e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      tabIndex={onSelect ? 0 : undefined}
      aria-current={selected ? "true" : undefined}
      className={`flex h-[180px] w-[300px] shrink-0 flex-col justify-between rounded-[12px] bg-white p-[14px] transition-all lg:h-[204px] lg:w-[400px] lg:p-5 ${
        onSelect ? "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#1363DF]" : ""
      } ${
        selected
          ? "border-2 border-[#1363DF] shadow-[0_8px_24px_rgba(19,99,223,0.18)]"
          : "border border-black/10 hover:border-[#1363DF]/50"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-2 lg:gap-2.5">
          <div className="flex h-6 flex-wrap items-center gap-[6px] overflow-hidden lg:gap-2">
            {dealer.badges.slice(0, 3).map((badge) => (
              <span
                key={badge}
                className="rounded-[50px] bg-[#d4dbec] px-[10px] py-1 font-sans text-[11px] font-bold leading-4 text-black lg:text-[12px]"
              >
                {badge}
              </span>
            ))}
          </div>
          <h3 className="w-full font-display text-[15px] font-semibold leading-snug tracking-[-0.16px] text-[#121212] lg:text-[18px] line-clamp-1">
            {dealer.name}
          </h3>
          <p className="w-full font-sans text-[12px] font-medium leading-[1.3] text-[#121212] line-clamp-2">
            {displayAddress}
          </p>
          <div className="flex items-center gap-[8px] font-sans text-[11px] font-medium leading-none text-[rgba(18,18,18,0.6)] lg:gap-[10px] lg:text-[12px]">
            <span className="truncate">{dealer.hours}</span>
            {dealer.operatingDays && (
              <>
                <span className="hidden h-1 w-1 shrink-0 rounded-full bg-[rgba(18,18,18,0.3)] lg:inline-block" />
                <span className="hidden shrink-0 lg:inline">{dealer.operatingDays}</span>
              </>
            )}
          </div>
        </div>
        {dealer.photoUrl && (
          <img
            src={dealer.photoUrl}
            alt={dealer.name}
            loading="lazy"
            decoding="async"
            className="size-[64px] shrink-0 rounded-[8px] border border-black/5 bg-[#eef2f8] object-cover lg:size-[84px]"
          />
        )}
      </div>

      <div className="flex h-8 items-center justify-between gap-2 lg:h-[42px]">
        {dealer.distance ? (
          <p className="whitespace-nowrap font-sans text-[20px] font-bold leading-none tracking-[-0.4px] text-[#121212] lg:text-[22px] lg:tracking-[-0.44px]">
            {dealer.distance}{" "}
            <span className="font-normal text-[16px] tracking-[-0.32px] lg:text-[18px] lg:tracking-[-0.36px]">
              {distanceUnit}
            </span>
          </p>
        ) : dealer.email ? (
          <a
            href={`mailto:${dealer.email}`}
            onClick={(e) => e.stopPropagation()}
            title={dealer.email}
            className="min-w-0 truncate font-sans text-[11px] font-medium text-[#1363DF] hover:underline lg:text-[12px]"
          >
            {dealer.email}
          </a>
        ) : (
          <span className="min-w-0 truncate font-sans text-[12px] font-semibold text-[#5c6675]">
            {dealer.city || ""}
          </span>
        )}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex h-8 items-center justify-center gap-[8px] rounded-[4px] bg-[#121212] pl-3.5 pr-2.5 font-display text-[12px] font-semibold leading-none text-white transition-opacity hover:opacity-90 lg:h-[42px] lg:gap-[10px] lg:pl-5 lg:pr-3 lg:text-[14px]"
          >
            {directionsButtonLabel}
            <span className="hidden size-5 shrink-0 items-center justify-center lg:flex">
              <DecorativeIcon src={`${ASSET}directions-desktop.svg`} className="h-[16.7851px] w-[14.3438px]" />
            </span>
            <span className="flex size-[14px] shrink-0 items-center justify-center lg:hidden">
              <DecorativeIcon src={`${ASSET}directions-mobile.svg`} className="h-[11.8496px] w-[10.0938px]" />
            </span>
          </a>
          <a
            href={telHref}
            onClick={(e) => e.stopPropagation()}
            aria-label={`Call ${dealer.name}`}
            className="flex size-8 items-center justify-center rounded-[4px] border border-[rgba(18,18,18,0.5)] bg-[#f3f4f5] transition-colors hover:bg-[#e5e7eb] lg:size-[42px]"
          >
            <span className="hidden size-5 items-center justify-center lg:flex">
              <DecorativeIcon src={`${ASSET}call-desktop.svg`} className="size-[18.6677px]" />
            </span>
            <span className="flex size-[14px] items-center justify-center lg:hidden">
              <DecorativeIcon src={`${ASSET}call-mobile.svg`} className="size-[13.1674px]" />
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

function ChargingStationCard({
  station,
  directionsButtonLabel = "Get Directions",
  distanceUnit = "km",
}: {
  station: ChargingStation;
  directionsButtonLabel?: string;
  distanceUnit?: string;
}) {
  const directionsUrl = `https://maps.google.com/?q=${encodeURIComponent(`${station.name} ${station.address}`)}`;

  return (
    <article className="flex h-[180px] w-[300px] shrink-0 flex-col justify-between rounded-[12px] bg-white p-[14px] lg:h-[204px] lg:w-[400px] lg:p-5">
      <div className="flex flex-col items-start gap-3">
        <div className="flex h-6 items-center gap-[10px]">
          {station.badges.map((badge) => (
            <span
              key={badge}
              className="rounded-[50px] bg-[#d4dbec] px-[10px] py-1 font-sans text-[12px] font-bold leading-4 text-black"
            >
              {badge}
            </span>
          ))}
        </div>
        <h3 className="font-display text-[16px] font-semibold leading-none tracking-[-0.16px] text-[#121212] lg:text-[18px] line-clamp-1">
          {station.name}
        </h3>
        <p className="font-sans text-[12px] font-medium leading-none text-[#121212] line-clamp-1">
          {station.address}
        </p>
        <div className="flex items-center gap-[10px] font-sans text-[12px] font-medium leading-none text-[rgba(18,18,18,0.6)]">
          <span>{station.hours}</span>
          {station.operatingDays && (
            <>
              <span className="hidden h-1 w-1 rounded-full bg-[rgba(18,18,18,0.3)] lg:inline-block" />
              <span className="hidden lg:inline">{station.operatingDays}</span>
            </>
          )}
        </div>
      </div>

      <div className="flex h-8 items-center justify-between lg:h-[42px]">
        <p className="whitespace-nowrap font-sans text-[0px] font-semibold leading-[0] tracking-[-0.4px] text-[#121212]">
          <span className="font-bold text-[22px] leading-none tracking-[-0.44px]">{station.distance}</span>
          <span className="text-[22px] leading-none tracking-[-0.44px]">{" "}</span>
          <span className="text-[18px] font-normal leading-none tracking-[-0.36px]">{distanceUnit}</span>
        </p>
        <div className="flex items-center gap-2">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 items-center justify-center gap-[10px] rounded-[4px] bg-[#121212] pl-5 pr-3 font-display text-[12px] font-semibold leading-none text-white lg:h-[42px] lg:text-[14px]"
          >
            {directionsButtonLabel}
            <span className="hidden size-5 shrink-0 items-center justify-center lg:flex">
              <DecorativeIcon src={`${ASSET}directions-desktop.svg`} className="h-[16.7851px] w-[14.3438px]" />
            </span>
            <span className="flex size-[14px] shrink-0 items-center justify-center lg:hidden">
              <DecorativeIcon src={`${ASSET}directions-mobile.svg`} className="h-[11.8496px] w-[10.0938px]" />
            </span>
          </a>
          <a
            href={`tel:${station.phone.replaceAll(" ", "")}`}
            aria-label={`Call ${station.name}`}
            className="flex size-8 items-center justify-center rounded-[4px] border border-[rgba(18,18,18,0.5)] bg-[#f3f4f5] lg:size-[42px]"
          >
            <span className="hidden size-5 items-center justify-center lg:flex">
              <DecorativeIcon src={`${ASSET}call-desktop.svg`} className="size-[18.6677px]" />
            </span>
            <span className="flex size-[14px] items-center justify-center lg:hidden">
              <DecorativeIcon src={`${ASSET}call-mobile.svg`} className="size-[13.1674px]" />
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

function ServiceCenterCard({
  serviceCenter,
  directionsButtonLabel = "Get Directions",
  distanceUnit = "km",
}: {
  serviceCenter: ServiceCenter;
  directionsButtonLabel?: string;
  distanceUnit?: string;
}) {
  const directionsUrl = `https://maps.google.com/?q=${encodeURIComponent(`${serviceCenter.name} ${serviceCenter.address}`)}`;

  return (
    <article className="flex h-[180px] w-[300px] shrink-0 flex-col justify-between rounded-[12px] bg-white p-[14px] lg:h-[204px] lg:w-[400px] lg:p-5">
      <div className="flex flex-col items-start gap-3">
        <div className="flex h-6 items-center gap-[10px]">
          {serviceCenter.badges.map((badge) => (
            <span
              key={badge}
              className="rounded-[50px] bg-[#d4dbec] px-[10px] py-1 font-sans text-[12px] font-bold leading-4 text-black"
            >
              {badge}
            </span>
          ))}
        </div>
        <h3 className="font-display text-[16px] font-semibold leading-none tracking-[-0.16px] text-[#121212] lg:text-[18px] line-clamp-1">
          {serviceCenter.name}
        </h3>
        <p className="font-sans text-[12px] font-medium leading-none text-[#121212] line-clamp-1">
          {serviceCenter.address}
        </p>
        <div className="flex items-center gap-[10px] font-sans text-[12px] font-medium leading-none text-[rgba(18,18,18,0.6)]">
          <span>{serviceCenter.hours}</span>
          {serviceCenter.operatingDays && (
            <>
              <span className="hidden h-1 w-1 rounded-full bg-[rgba(18,18,18,0.3)] lg:inline-block" />
              <span className="hidden lg:inline">{serviceCenter.operatingDays}</span>
            </>
          )}
        </div>
      </div>

      <div className="flex h-8 items-center justify-between lg:h-[42px]">
        <p className="whitespace-nowrap font-sans text-[20px] font-bold leading-none tracking-[-0.4px] text-[#121212] lg:text-[22px] lg:tracking-[-0.44px]">
          {serviceCenter.distance}{" "}
          <span className="font-normal text-[16px] tracking-[-0.32px] lg:text-[18px] lg:tracking-[-0.36px]">
            {distanceUnit}
          </span>
        </p>
        <div className="flex items-center gap-2">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 items-center justify-center gap-[10px] rounded-[4px] bg-[#121212] pl-5 pr-3 font-display text-[12px] font-semibold leading-none text-white lg:h-[42px] lg:text-[14px]"
          >
            {directionsButtonLabel}
            <span className="hidden size-5 shrink-0 items-center justify-center lg:flex">
              <DecorativeIcon src={`${ASSET}directions-desktop.svg`} className="h-[16.7851px] w-[14.3438px]" />
            </span>
            <span className="flex size-[14px] shrink-0 items-center justify-center lg:hidden">
              <DecorativeIcon src={`${ASSET}directions-mobile.svg`} className="h-[11.8496px] w-[10.0938px]" />
            </span>
          </a>
          <a
            href={`tel:${serviceCenter.phone.replaceAll(" ", "")}`}
            aria-label={`Call ${serviceCenter.name}`}
            className="flex size-8 items-center justify-center rounded-[4px] border border-[rgba(18,18,18,0.5)] bg-[#f3f4f5] lg:size-[42px]"
          >
            <span className="hidden size-5 items-center justify-center lg:flex">
              <DecorativeIcon src={`${ASSET}call-desktop.svg`} className="size-[18.6677px]" />
            </span>
            <span className="flex size-[14px] items-center justify-center lg:hidden">
              <DecorativeIcon src={`${ASSET}call-mobile.svg`} className="size-[13.1674px]" />
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

const CITY_COORDS: Record<string, [number, number]> = {
  mumbai: [19.076, 72.8777],
  "delhi ncr": [28.6139, 77.209],
  delhi: [28.6139, 77.209],
  "new delhi": [28.6139, 77.209],
  bengaluru: [12.9716, 77.5946],
  bangalore: [12.9716, 77.5946],
  hyderabad: [17.385, 78.4867],
  ahmedabad: [23.0225, 72.5714],
  kolkata: [22.5726, 88.3639],
  chennai: [13.0827, 80.2707],
  pune: [18.5204, 73.8567],
};

function matchesCity(itemCity: string | undefined, itemAddress: string, selectedCity: string): boolean {
  if (!selectedCity) return false;
  const target = selectedCity.toLowerCase().trim();
  const baseToken = target.replace(/\s+ncr$/, "").trim();
  const haystack = `${itemCity ?? ""} ${itemAddress}`.toLowerCase();
  if (haystack.includes(target) || (baseToken && haystack.includes(baseToken))) return true;
  if (baseToken === "bengaluru" && haystack.includes("bangalore")) return true;
  if (baseToken === "mumbai" && (haystack.includes("thane") || haystack.includes("navi mumbai"))) return true;
  if (
    target === "delhi ncr" &&
    (haystack.includes("gurgaon") ||
      haystack.includes("gurugram") ||
      haystack.includes("noida") ||
      haystack.includes("faridabad") ||
      haystack.includes("ghaziabad"))
  ) {
    return true;
  }
  return false;
}

function filterAndPrioritizeLocations<
  T extends { name: string; address: string; city?: string; state?: string; badges: string[] }
>(items: T[], query: string, selectedCity: string): T[] {
  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter((item) =>
        `${item.name} ${item.address} ${item.city ?? ""} ${item.state ?? ""} ${item.badges.join(" ")}`
          .toLowerCase()
          .includes(q)
      )
    : items;

  if (!selectedCity) return filtered;

  return filtered
    .map((item, idx) => ({ item, idx, match: matchesCity(item.city, item.address, selectedCity) }))
    .sort((a, b) => (a.match === b.match ? a.idx - b.idx : a.match ? -1 : 1))
    .map((entry) => entry.item);
}

export interface DealerLocatorProps {
  variant?: "dealer" | "charging" | "service";
  searchLabel?: string;
  locationButtonLabel?: string;
  resultsLabel?: string;
  directionsButtonLabel?: string;
  distanceUnit?: string;
  emptyStateText?: string;
  defaultCity?: string;
  mapImage?: StrapiMedia | string;
  dealers?: Dealer[];
  chargingStations?: ChargingStation[];
  serviceCenters?: ServiceCenter[];
  cities?: string[];
}

export default function DealerLocator({
  variant = "dealer",
  searchLabel = "Search dealers by area",
  locationButtonLabel = "Use my current location",
  resultsLabel,
  directionsButtonLabel = "Get Directions",
  distanceUnit = "km",
  emptyStateText = "No matching locations found.",
  defaultCity,
  mapImage,
  dealers,
  chargingStations,
  serviceCenters,
  cities,
}: DealerLocatorProps) {
  const charging = variant === "charging";
  const isService = variant === "service";
  const useLiveGoogleMap = variant === "dealer";

  const activeDealers = dealers ?? DEALERS;
  const activeStations = chargingStations ?? CHARGING_STATIONS;
  const activeServiceCenters = serviceCenters ?? SERVICE_CENTERS;
  const baseCities = cities != null && cities.length > 0 ? cities : CITIES;

  // Keep the curated city chips concise (e.g., 6 major cities) when there are many
  // cities across India; only append live dealer cities when total stays compact (<= 8).
  const activeCities = useMemo(() => {
    if (!useLiveGoogleMap) return baseCities;
    const seen = new Set(baseCities.map((c) => c.trim().toLowerCase()));
    const extraCities: string[] = [];
    for (const d of activeDealers) {
      const city = d.city?.trim();
      if (!city) continue;
      const key = city.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        extraCities.push(city);
      }
    }
    if (baseCities.length + extraCities.length <= 8) {
      return [...baseCities, ...extraCities];
    }
    return baseCities;
  }, [useLiveGoogleMap, baseCities, activeDealers]);

  const initialCity = useMemo(() => {
    if (useLiveGoogleMap && activeDealers.length > 0) {
      if (
        defaultCity &&
        activeCities.includes(defaultCity) &&
        activeDealers.some((d) => matchesCity(d.city, d.address, defaultCity))
      ) {
        return defaultCity;
      }
      if (
        activeCities.includes("Mumbai") &&
        activeDealers.some((d) => matchesCity(d.city, d.address, "Mumbai"))
      ) {
        return "Mumbai";
      }
      return activeDealers[0]?.city?.trim() || "";
    }
    if (defaultCity && activeCities.includes(defaultCity)) return defaultCity;
    if (activeCities.includes("Mumbai")) return "Mumbai";
    return activeCities[0] || defaultCity || "";
  }, [useLiveGoogleMap, activeDealers, activeCities, defaultCity]);

  /**
   * Figma frames the charging locator's map higher than the dealer one: on
   * mobile the artwork is lifted ~150px so the "MUMBAI" label (source y
   * 375-402 on the 1400x815 art -> y 365-392 in the 794px-tall frame) sits at
   * y 215-242, level with the top half of the floating quick-action rail,
   * whose collapsed height sits at y 211-294 of the frame. The cropped top edge
   * is clipped by the frame's `overflow-hidden`; the 150px this leaves free at
   * the bottom sits under the bottom blur ellipse, so it is not visible.
   */
  const mobileMapShift = charging ? "max-lg:-translate-y-[150px]" : "";
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"map" | "list">("map");
  const [selectedDealerId, setSelectedDealerId] = useState<string | null>(null);
  const [activePinKind, setActivePinKind] = useState<"dealer" | "service">("dealer");
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const cityRowScrollRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSelectedCity((prev) =>
      prev === "" && useLiveGoogleMap
        ? ""
        : activeCities.includes(prev)
          ? prev
          : initialCity
    );
  }, [activeCities, initialCity, useLiveGoogleMap]);

  const dealersWithDistance = useMemo(() => {
    if (!useLiveGoogleMap || !userCoords) return activeDealers;
    return activeDealers.map((dealer) => {
      const lat =
        typeof dealer.latitude === "number"
          ? dealer.latitude
          : typeof dealer.serviceLatitude === "number"
            ? dealer.serviceLatitude
            : undefined;
      const lng =
        typeof dealer.longitude === "number"
          ? dealer.longitude
          : typeof dealer.serviceLongitude === "number"
            ? dealer.serviceLongitude
            : undefined;
      if (typeof lat !== "number" || typeof lng !== "number") {
        return { dealer, km: Infinity };
      }
      const km = haversineDistanceKm(userCoords.lat, userCoords.lng, lat, lng);
      return {
        dealer: { ...dealer, distance: formatDistanceKm(km) },
        km,
      };
    })
      .sort((a, b) => a.km - b.km)
      .map((entry) => entry.dealer);
  }, [useLiveGoogleMap, userCoords, activeDealers]);

  const filteredDealers = useMemo(() => {
    if (useLiveGoogleMap && userCoords) {
      // Preserve nearest-first order when user shared geolocation; only apply text filter.
      const q = searchQuery.trim().toLowerCase();
      if (!q) return dealersWithDistance;
      return dealersWithDistance.filter((item) =>
        `${item.name} ${item.address} ${item.serviceCenterAddress ?? ""} ${item.city ?? ""} ${item.state ?? ""} ${item.badges.join(" ")}`
          .toLowerCase()
          .includes(q)
      );
    }
    return filterAndPrioritizeLocations(dealersWithDistance, searchQuery, selectedCity);
  }, [useLiveGoogleMap, userCoords, dealersWithDistance, searchQuery, selectedCity]);
  const filteredStations = useMemo(
    () => filterAndPrioritizeLocations(activeStations, searchQuery, selectedCity),
    [activeStations, searchQuery, selectedCity]
  );
  const filteredServiceCenters = useMemo(
    () => filterAndPrioritizeLocations(activeServiceCenters, searchQuery, selectedCity),
    [activeServiceCenters, searchQuery, selectedCity]
  );
  const resultCount = charging
    ? filteredStations.length
    : isService
    ? filteredServiceCenters.length
    : filteredDealers.length;

  // Keep a valid dealer selected for the live Google Maps iframe.
  const selectedDealer = useMemo(() => {
    if (!useLiveGoogleMap || filteredDealers.length === 0) return null;
    if (selectedDealerId) {
      const match = filteredDealers.find((d) => d.id === selectedDealerId);
      if (match) return match;
    }
    return filteredDealers[0];
  }, [useLiveGoogleMap, filteredDealers, selectedDealerId]);

  useEffect(() => {
    if (!selectedDealer) {
      setSelectedDealerId(null);
      return;
    }
    if (selectedDealer.id !== selectedDealerId) {
      setSelectedDealerId(selectedDealer.id);
      setActivePinKind(selectedDealer.preferServiceByDefault ? "service" : "dealer");
    }
  }, [selectedDealer, selectedDealerId]);

  const hasDualLocations = Boolean(
    selectedDealer?.embedUrl &&
      selectedDealer?.serviceEmbedUrl &&
      selectedDealer.embedUrl !== selectedDealer.serviceEmbedUrl
  );

  const activeEmbedUrl = useMemo(() => {
    if (!useLiveGoogleMap) return null;
    if (selectedDealer) {
      const candidate =
        activePinKind === "service" && selectedDealer.serviceEmbedUrl
          ? selectedDealer.serviceEmbedUrl
          : selectedDealer.embedUrl || selectedDealer.serviceEmbedUrl || null;
      if (isSafeGoogleMapsEmbedUrl(candidate)) return candidate;
    }
    // Keep the live Google Map interactive even when 0 dealers exist or match a search.
    const fallbackQuery = searchQuery.trim() || selectedCity.trim();
    if (fallbackQuery) {
      const query = /india/i.test(fallbackQuery) ? fallbackQuery : `${fallbackQuery}, India`;
      return buildEmbedUrl({ query, zoom: 11 });
    }
    return buildEmbedUrl({ query: "India", zoom: 5 });
  }, [useLiveGoogleMap, selectedDealer, activePinKind, searchQuery, selectedCity]);

  const handleSelectDealer = (dealer: Dealer) => {
    setSelectedDealerId(dealer.id);
    setActivePinKind(dealer.preferServiceByDefault ? "service" : "dealer");
    if (viewMode === "list") {
      setViewMode("map");
    }
  };

  const fallbackResultsLabel = charging
    ? "Charging Points"
    : isService
    ? "Service Centers Found"
    : "Dealers Found";
  const countHeadingText = `${String(resultCount).padStart(2, "0")} ${resultsLabel || fallbackResultsLabel}`;
  const mapSrc = mediaUrl(mapImage, `${ASSET}map-hq.webp`);

  const handleUseCurrentLocation = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      searchInputRef.current?.focus();
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        setUserCoords({ lat: coords.latitude, lng: coords.longitude });
        setSearchQuery("");
        setSelectedDealerId(null);

        // Highlight closest matching city chip as visual feedback.
        let closestCity = selectedCity;
        let minDist = Infinity;
        for (const city of activeCities) {
          const ref = CITY_COORDS[city.toLowerCase().trim()];
          if (!ref) continue;
          const dist = haversineDistanceKm(coords.latitude, coords.longitude, ref[0], ref[1]);
          if (dist < minDist) {
            minDist = dist;
            closestCity = city;
          }
        }
        if (closestCity) {
          setSelectedCity(closestCity);
        }
      },
      () => {
        setLocating(false);
        searchInputRef.current?.focus();
      },
      { timeout: 6000, enableHighAccuracy: false, maximumAge: 60000 }
    );
  };

  useEffect(() => {
    // Start city row scroll cleanly at 0 so first item is never cut off
    if (cityRowScrollRef.current) {
      cityRowScrollRef.current.scrollLeft = 0;
    }
  }, []);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = 0;
      setActiveCardIndex(0);
    }
  }, [variant, selectedCity, searchQuery]);

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const maxScroll = container.scrollWidth - container.clientWidth;
    if (maxScroll > 0) {
      const lastIndex = Math.max(0, resultCount - 1);
      setActiveCardIndex(Math.min(lastIndex, Math.max(0, Math.round((container.scrollLeft / maxScroll) * lastIndex))));
    }
  };

  const scrollByCard = (direction: -1 | 1) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const firstCard = container.querySelector<HTMLElement>("article");
    const cardWidth = firstCard?.offsetWidth ?? (window.innerWidth >= 1024 ? 400 : 300);
    const gap = window.innerWidth >= 1024 ? 20 : 12;
    const step = cardWidth + gap;
    container.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
    const nextIdx = Math.max(0, Math.min(resultCount - 1, activeCardIndex + direction));
    setActiveCardIndex(nextIdx);
    if (useLiveGoogleMap && filteredDealers[nextIdx]) {
      handleSelectDealer(filteredDealers[nextIdx]);
    }
  };

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByCard(event.key === "ArrowRight" ? 1 : -1);
    }
  };

  return (
    <section
      aria-label={charging ? "Charging station locator" : "Dealer locator"}
      className="relative mx-auto h-[794px] w-[calc(100%-16px)] sm:w-[calc(100%-24px)] lg:w-[calc(100%-40px)] max-w-[1600px] overflow-hidden rounded-[12px] border border-[rgba(0,0,0,0.1)] bg-white lg:h-[815px] lg:rounded-[20px]"
    >
      {useLiveGoogleMap ? (
        <>
          <div className="absolute inset-x-0 top-0 h-[526px] overflow-hidden bg-[#eef2f8] lg:h-[545px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 size-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url("${mapSrc}")` }}
            />
            {activeEmbedUrl && (
              <iframe
                key={activeEmbedUrl}
                title={
                  selectedDealer
                    ? `${selectedDealer.name} — ${
                        activePinKind === "service" ? "Service Center" : "Showroom"
                      } on Google Maps`
                    : `${searchQuery.trim() || selectedCity.trim() || "India"} on Google Maps`
                }
                src={activeEmbedUrl}
                loading="eager"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className={`relative z-[1] size-full border-0 ${
                  viewMode === "list" ? "hidden" : ""
                }`}
              />
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-[145px] bg-gradient-to-b from-white/80 via-white/35 to-transparent lg:h-[175px]"
            />
          </div>
          {viewMode === "map" && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 top-[526px] border-t border-black/10 bg-gradient-to-b from-[#eef2f8] to-[#dfe6f2] lg:top-[545px]"
            />
          )}
        </>
      ) : (
        <>
          <div className="absolute inset-0 size-full overflow-hidden">
            <div
              aria-hidden="true"
              className={`pointer-events-none size-full bg-cover bg-center bg-no-repeat ${mobileMapShift}`}
              style={{ backgroundImage: `url("${mapSrc}")` }}
            />
          </div>
          <div className="pointer-events-none absolute bottom-[-151px] left-[-593px] h-[491px] w-[1551px] rounded-full bg-[#d4dbec] blur-[81px] lg:hidden" />
          <div className="pointer-events-none absolute bottom-[-191px] left-[-112px] hidden h-[349px] w-[1662px] rounded-full bg-[#d4dbec] blur-[81px] lg:block" />
          <div className="pointer-events-none absolute left-[-131px] top-[-128px] hidden h-[407px] w-[1710px] lg:block">
            <div className="absolute inset-[-39.84%_-9.48%]">
              <DecorativeIcon src={`${ASSET}glow-desktop.svg`} className="absolute inset-0 size-full" />
            </div>
          </div>
          <div className="pointer-events-none absolute left-[-557px] top-[-224px] h-[355px] w-[1490px] lg:hidden">
            <div className="absolute inset-[-45.74%_-10.89%]">
              <DecorativeIcon src={`${ASSET}glow-mobile.svg`} className="absolute inset-0 size-full" />
            </div>
          </div>
        </>
      )}

      <div className="absolute left-1/2 top-[14px] z-10 flex w-[calc(100%-24px)] max-w-[353px] sm:w-[calc(100%-32px)] sm:max-w-[692px] -translate-x-1/2 flex-col items-center sm:top-[24px] lg:top-[30px]">
        <div className="relative flex w-full flex-col items-center gap-1 sm:gap-[10px]">
          {/* Mobile trapezoid (<640px) */}
          <div className="absolute bottom-[-3.42px] left-1/2 h-[60px] w-full max-w-[348.409px] -translate-x-1/2 sm:hidden pointer-events-none">
            <DecorativeIcon src={`${ASSET}search-swoosh-mobile.svg`} className="size-full" />
          </div>
          {/* Desktop/tablet trapezoid (>=640px) */}
          <div className="absolute bottom-[-12.42px] left-1/2 hidden h-[69px] w-full max-w-[691.148px] -translate-x-1/2 sm:block pointer-events-none">
            <DecorativeIcon src={`${ASSET}search-swoosh-desktop.svg`} className="size-full" />
          </div>

          <div className="relative flex h-9 sm:h-10 lg:h-[46px] w-full items-center justify-between gap-2 rounded-full border border-[rgba(0,0,0,0.06)] bg-white py-0.5 pl-3 pr-1 sm:py-[3px] sm:pl-4 lg:pl-5 sm:pr-[4px] shadow-[0px_2px_12px_rgba(0,0,0,0.08)]">
            <label className="flex flex-1 min-w-0 items-center gap-2 sm:gap-2.5 lg:gap-3">
              <span className="flex size-3.5 shrink-0 items-center justify-center sm:size-4 lg:size-5">
                <DecorativeIcon src={`${ASSET}search-icon-desktop.svg`} className="size-[18.1667px]" />
              </span>
              <input
                ref={searchInputRef}
                aria-label={searchLabel}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={searchLabel}
                className="w-full min-w-0 bg-transparent font-sans text-[12px] sm:text-[14px] lg:text-[16px] font-normal leading-none text-[#121212] outline-none placeholder:text-[rgba(18,18,18,0.65)]"
              />
            </label>
            <button
              type="button"
              onClick={handleUseCurrentLocation}
              disabled={locating}
              className="flex h-[28px] sm:h-[34px] lg:h-[38px] shrink-0 items-center gap-1 sm:gap-1.5 rounded-full bg-white px-2.5 sm:px-3.5 lg:px-4 border border-[rgba(0,0,0,0.08)] shadow-sm text-center font-sans text-[10px] sm:text-[11px] lg:text-[12px] font-semibold leading-[1.2] text-[#4a4f57] hover:bg-[#f8f9fa] transition-colors cursor-pointer disabled:opacity-60"
            >
              <DecorativeIcon
                src={`${ASSET}location-icon-desktop.svg`}
                className="size-3 sm:size-3.5 lg:size-[14px]"
              />
              <span className="whitespace-nowrap">{locating ? "Locating…" : locationButtonLabel}</span>
            </button>
          </div>

          <div
            ref={cityRowScrollRef}
            className={`no-scrollbar relative h-8 sm:h-9 lg:h-[42px] w-[290px] max-w-full overflow-x-auto ${
              activeCities.length <= 6 ? "sm:overflow-visible" : "sm:overflow-x-auto"
            } overflow-y-hidden rounded-b-[24px] sm:w-full sm:max-w-[560px] lg:max-w-[600px] snap-x snap-mandatory`}
          >
            <div
              className={`flex h-8 sm:h-9 lg:h-[42px] w-max items-center px-1 sm:px-2 lg:px-3 ${
                activeCities.length <= 6 ? "sm:w-full sm:justify-between" : "gap-1"
              }`}
            >
              {activeCities.map((city) => {
                const selected = city === selectedCity;
                return (
                  <button
                    key={city}
                    type="button"
                    onClick={() => {
                      setUserCoords(null);
                      setSelectedCity((prev) => (useLiveGoogleMap && prev === city ? "" : city));
                    }}
                    className={`flex h-7 sm:h-8 lg:h-[38px] shrink-0 snap-start items-center justify-center whitespace-nowrap rounded-full font-sans text-[11px] sm:text-[13px] lg:text-[15px] font-semibold leading-none transition-all cursor-pointer ${
                      selected
                        ? "bg-[#1363DF] text-white px-3 sm:px-3.5 lg:px-5 shadow-sm"
                        : "text-[#121212] px-2 sm:px-2.5 lg:px-3 hover:text-[#1363DF]"
                    }`}
                  >
                    {city}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Map / Cards toggle directly under Cities matching Figma */}
        <div className="mt-2.5 sm:mt-3 flex items-center gap-[6px] rounded-[6px] bg-[#f3f4f5] p-1 shadow-sm border border-black/5">
          <button
            type="button"
            aria-label="Map view"
            title="Map view"
            onClick={() => setViewMode("map")}
            className={`flex h-8 w-[42px] cursor-pointer items-center justify-center rounded-[4px] px-3 transition-colors ${
              viewMode === "map"
                ? "bg-[#121212] text-white shadow-sm"
                : "text-[#121212] hover:bg-black/5"
            }`}
          >
            <svg
              width="17"
              height="16"
              viewBox="0 0 16.5 16.125"
              fill="none"
              className="stroke-current max-w-none"
              aria-hidden="true"
            >
              <path
                d="M15.75 6.75V6.16311C15.75 4.7084 15.75 3.98105 15.3107 3.52913C14.8713 3.07721 14.1642 3.07721 12.75 3.07721H11.191C10.503 3.07721 10.4973 3.07587 9.87862 2.76625L7.37991 1.51585C6.33663 0.99378 5.81499 0.732743 5.25929 0.750884C4.70358 0.769025 4.19908 1.06356 3.19009 1.65263L2.26919 2.19027C1.52804 2.62297 1.15747 2.83932 0.953736 3.19923C0.750002 3.55915 0.750002 3.99745 0.750002 4.87405V11.0368C0.750002 12.1886 0.750002 12.7645 1.0067 13.085C1.17751 13.2983 1.41687 13.4416 1.6815 13.4892C2.0792 13.5606 2.5661 13.2763 3.53988 12.7078L3.53991 12.7078C4.20117 12.3217 4.83758 11.9208 5.62865 12.0295C6.29152 12.1206 6.9075 12.5389 7.5 12.8354"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M5.25 0.749999L5.25 12" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M10.5 3V6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path
                d="M12.375 7.875C10.5485 7.875 9 9.38737 9 11.2222C9 13.0926 10.5765 14.3856 12.0274 15.2838C12.1333 15.3436 12.2531 15.375 12.375 15.375C12.4969 15.375 12.6167 15.3436 12.7226 15.2838C14.1762 14.3943 15.75 13.0862 15.75 11.2222C15.75 9.38737 14.2015 7.875 12.375 7.875Z"
                strokeWidth="1.5"
              />
              <path d="M12.375 11.25H12.3817" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Cards view"
            title="Cards view"
            onClick={() => setViewMode("list")}
            className={`flex h-8 w-[42px] cursor-pointer items-center justify-center rounded-[4px] px-3 transition-colors ${
              viewMode === "list"
                ? "bg-[#121212] text-white shadow-sm"
                : "text-[#121212] hover:bg-black/5"
            }`}
          >
            <svg
              width="14"
              height="12"
              viewBox="0 0 13.5 12"
              fill="none"
              className="stroke-current max-w-none"
              aria-hidden="true"
            >
              <path d="M0.75 0.75L8.25 0.750001" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M0.75 6L12.75 6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M0.75 11.25L12.75 11.25" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Static decorative map pins - only for non-live-map tabs */}
      {viewMode === "map" && !useLiveGoogleMap && (
        <>
          <MapPin className="left-[calc(50%+115px)] top-[220px] hidden lg:flex" />
          <MapPin className="left-[calc(50%-210px)] top-[324px] hidden lg:flex" />
          <MapPin className="left-[calc(50%+56px)] top-[489px] hidden lg:flex" />

          <MapPin className="left-[50px] top-[306.67px] lg:hidden" />
          <MapPin className="left-[calc(66.67%+49px)] top-[165.67px] lg:hidden" />
          <MapPin className="left-[calc(66.67%+43.76px)] top-[471.67px] lg:hidden" />
          <div className="absolute left-[calc(33.33%+24.68px)] top-[331.36px] h-[65.31px] w-[88.25px] lg:left-[calc(50%-88px)] lg:top-[348.69px]">
            <DecorativeIcon
              src={`${ASSET}pin-detail-desktop.svg`}
              className="absolute left-0 top-[-25.89px] hidden h-[91.194px] w-[88.2466px] lg:block"
            />
            <DecorativeIcon
              src={`${ASSET}pin-detail-mobile.svg`}
              className="absolute left-0 top-[-25.89px] h-[91.194px] w-[88.2466px] lg:hidden"
            />
          </div>
          <span className="absolute left-[calc(33.33%+69.3px)] top-[381px] size-4 rounded-full border-2 border-white bg-[#1d6fff] lg:left-[calc(50%-42px)] lg:top-[399px]" aria-hidden="true" />
        </>
      )}

      {/* Map View: Horizontal cards at bottom */}
      {viewMode === "map" && (
        <>
          {!useLiveGoogleMap && (
            <DecorativeIcon
              src={`${ASSET}divider-mobile.svg`}
              className="absolute left-1/2 top-[520px] h-px w-[353px] max-w-[calc(100%-24px)] sm:w-[500px] -translate-x-1/2 lg:hidden"
            />
          )}

          <div
            className={`absolute inset-x-0 z-10 flex w-full flex-col ${
              useLiveGoogleMap
                ? "top-[538px] gap-2.5 lg:bottom-[20px] lg:top-auto lg:gap-2.5"
                : "top-[536px] gap-3 lg:bottom-[36px] lg:top-auto lg:gap-[18px]"
            }`}
          >
            <div className="flex items-center justify-between gap-2 px-3 lg:px-[39px]">
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <h2 className="whitespace-nowrap font-display text-[16px] sm:text-[20px] font-semibold leading-[1.15] tracking-[-0.32px] text-[#121212] lg:text-[24px] lg:tracking-[-0.48px]">
                  {countHeadingText}
                </h2>
                {useLiveGoogleMap && hasDualLocations && (
                  <div
                    role="group"
                    aria-label="Map pin location type"
                    className="flex items-center rounded-full border border-black/10 bg-white p-0.5 shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setActivePinKind("dealer")}
                      className={`cursor-pointer rounded-full px-2.5 py-1 font-sans text-[10px] font-semibold leading-none transition-colors sm:text-[11px] ${
                        activePinKind === "dealer"
                          ? "bg-[#1363DF] text-white"
                          : "text-[#121212] hover:bg-black/5"
                      }`}
                    >
                      Showroom
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePinKind("service")}
                      className={`cursor-pointer rounded-full px-2.5 py-1 font-sans text-[10px] font-semibold leading-none transition-colors sm:text-[11px] ${
                        activePinKind === "service"
                          ? "bg-[#1363DF] text-white"
                          : "text-[#121212] hover:bg-black/5"
                      }`}
                    >
                      Service
                    </button>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous locations"
                  onClick={() => scrollByCard(-1)}
                  disabled={activeCardIndex === 0}
                  className="flex size-7 sm:size-8 items-center justify-center rounded-full border border-[rgba(18,18,18,0.2)] bg-white text-[#121212] shadow-sm transition-all hover:bg-[#f3f4f5] disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next locations"
                  onClick={() => scrollByCard(1)}
                  disabled={activeCardIndex >= resultCount - 1}
                  className="flex size-7 sm:size-8 items-center justify-center rounded-full border border-[rgba(18,18,18,0.2)] bg-white text-[#121212] shadow-sm transition-all hover:bg-[#f3f4f5] disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
            <div
              ref={scrollContainerRef}
              onScroll={handleScroll}
              onKeyDown={handleCardKeyDown}
              tabIndex={0}
              role="region"
              aria-label={charging ? "Charging station locations" : "Dealer locations"}
              className="no-scrollbar flex w-full snap-x snap-mandatory scroll-pl-3 items-center gap-3 overflow-x-auto overscroll-x-contain px-3 lg:scroll-pl-[39px] lg:gap-5 lg:px-[39px]"
            >
              {resultCount === 0 ? (
                <div className="flex h-[180px] w-full items-center justify-center rounded-[12px] bg-white/90 px-6 text-center font-sans text-sm font-medium text-[#121212] lg:h-[204px]">
                  {emptyStateText}
                </div>
              ) : charging ? (
                filteredStations.map((station) => (
                  <div key={station.id} className="shrink-0 snap-start">
                    <ChargingStationCard
                      station={station}
                      directionsButtonLabel={directionsButtonLabel}
                      distanceUnit={distanceUnit}
                    />
                  </div>
                ))
              ) : isService ? (
                filteredServiceCenters.map((serviceCenter) => (
                  <div key={serviceCenter.id} className="shrink-0 snap-start">
                    <ServiceCenterCard
                      serviceCenter={serviceCenter}
                      directionsButtonLabel={directionsButtonLabel}
                      distanceUnit={distanceUnit}
                    />
                  </div>
                ))
              ) : (
                filteredDealers.map((dealer) => (
                  <div key={dealer.id} className="shrink-0 snap-start">
                    <DealerCard
                      dealer={dealer}
                      directionsButtonLabel={directionsButtonLabel}
                      distanceUnit={distanceUnit}
                      selected={useLiveGoogleMap && selectedDealer?.id === dealer.id}
                      activePinKind={activePinKind}
                      onSelect={
                        useLiveGoogleMap ? () => handleSelectDealer(dealer) : undefined
                      }
                    />
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Bottom handle bar indicator matching Figma and screenshot */}
          <div
            className="absolute bottom-2.5 sm:bottom-3 left-1/2 -translate-x-1/2 h-1.5 w-10 sm:w-12 rounded-full bg-[#121212]/35 pointer-events-none"
            aria-hidden="true"
          />
        </>
      )}

      {/* List / Cards View: Cards appear instead of the map */}
      {viewMode === "list" && (
        <div className="absolute inset-x-0 bottom-0 top-[140px] sm:top-[150px] lg:top-[180px] z-20 flex flex-col overflow-y-auto bg-[#eef2f8]/95 px-4 pb-8 backdrop-blur-md lg:px-10">
          <div className="mb-4 flex items-center justify-between pt-2">
            <h2 className="font-display text-[16px] font-semibold leading-[1.15] tracking-[-0.32px] text-[#121212] sm:text-[20px] lg:text-[24px] lg:tracking-[-0.48px]">
              {countHeadingText}
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4 pb-6 lg:gap-5">
            {resultCount === 0 ? (
              <div className="flex w-full max-w-[420px] items-center justify-center rounded-[12px] bg-white px-6 py-10 text-center font-sans text-sm font-medium text-[#121212]">
                {emptyStateText}
              </div>
            ) : charging ? (
              filteredStations.map((station) => (
                <div key={station.id} className="w-[300px] shrink-0 lg:w-[400px]">
                  <ChargingStationCard
                    station={station}
                    directionsButtonLabel={directionsButtonLabel}
                    distanceUnit={distanceUnit}
                  />
                </div>
              ))
            ) : isService ? (
              filteredServiceCenters.map((serviceCenter) => (
                <div key={serviceCenter.id} className="w-[300px] shrink-0 lg:w-[400px]">
                  <ServiceCenterCard
                    serviceCenter={serviceCenter}
                    directionsButtonLabel={directionsButtonLabel}
                    distanceUnit={distanceUnit}
                  />
                </div>
              ))
            ) : (
              filteredDealers.map((dealer) => (
                <div key={dealer.id} className="w-[300px] shrink-0 lg:w-[400px]">
                  <DealerCard
                    dealer={dealer}
                    directionsButtonLabel={directionsButtonLabel}
                    distanceUnit={distanceUnit}
                    selected={useLiveGoogleMap && selectedDealer?.id === dealer.id}
                    activePinKind={activePinKind}
                    onSelect={
                      useLiveGoogleMap ? () => handleSelectDealer(dealer) : undefined
                    }
                  />
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </section>
  );
}

