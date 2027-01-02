import { cache } from "react";
import {
  HomePageData,
  StrapiMedia,
  StrapiResponse,
  DealerLocatorPageData,
  ChargingStationsPageData,
  StrapiDealer,
  StrapiDealerLocation,
  StrapiChargingStation,
  StrapiServiceCenter,
  StrapiCareersPageData,
  StrapiTechnologyPageData,
  StrapiCareerPosition,
  StrapiAboutPageData,
  StrapiTimelineMilestone,
  StrapiLeadershipMember,
  StrapiAward,
  StrapiEsgReport,
  StrapiFaqPageData,
  StrapiInPressPageData,
  StrapiInsightsPageData,
  StrapiPrivacyPolicyPageData,
  StrapiRefundPolicyPageData,
  StrapiTermsConditionsPageData,
  StrapiProductDetail,
  StrapiNavbarData,
  StrapiFooterData,
  StrapiServiceCentersPageData,
  StrapiPageHero,
  StrapiNeoHomePageData,
  StrapiNeoTechnologyPageData,
  StrapiNeoAboutPageData,
} from "@/types/strapi";
import { DEFAULT_HOME_PAGE } from "./defaults/home";
import { DEFAULT_NEO_HOME_PAGE } from "./defaults/neo";
import { DEFAULT_NEO_TECHNOLOGY_PAGE } from "./defaults/neo-technology";
import { DEFAULT_NEO_ABOUT_PAGE } from "./defaults/neo-about";
import {
  DEFAULT_DEALER_LOCATOR_PAGE,
  DEFAULT_CHARGING_STATIONS_PAGE,
} from "./defaults/dealer-locator";
import {
  DEFAULT_ABOUT_PAGE,
  DEFAULT_AWARDS,
  DEFAULT_ESG_REPORTS,
  DEFAULT_LEADERSHIP_MEMBERS,
  DEFAULT_TIMELINE_MILESTONES,
} from "./defaults/about";
import { defaultFaqPageData } from "./defaults/faq";
import { defaultInPressPageData } from "./defaults/press";
import { defaultInsightsPageData } from "./defaults/insights";
import { defaultCareersPageData, defaultCareerPositions } from "./defaults/careers";
import { defaultNavbarData, defaultFooterData } from "./defaults/chrome";
import { defaultServiceCentersPageData } from "./defaults/service-centers";
import {
  buildDirectionsUrl,
  buildEmbedUrl,
  isSafeGoogleMapsEmbedUrl,
  isSafeGoogleMapsUrl,
} from "../maps";
import { DEFAULT_TECHNOLOGY_PAGE } from "./defaults/technology";
import {
  defaultPrivacyPolicyPageData,
  defaultRefundPolicyPageData,
  defaultTermsConditionsPageData,
} from "./defaults/legal";

const STRAPI_BASE_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  process.env.STRAPI_URL ||
  "http://localhost:1339";

const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

/**
 * Robust zero-dependency query-string serializer for Strapi v5 deep population.
 */
export function stringifyQuery(obj: Record<string, unknown>, prefix = ""): string {
  const parts: string[] = [];

  for (const key of Object.keys(obj)) {
    const value = obj[key];
    if (value === undefined || value === null) continue;

    const fullKey = prefix ? `${prefix}[${key}]` : key;

    if (typeof value === "object" && !Array.isArray(value)) {
      const nested = stringifyQuery(value as Record<string, unknown>, fullKey);
      if (nested) parts.push(nested);
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (typeof item === "object" && item !== null) {
          const nested = stringifyQuery(item as Record<string, unknown>, `${fullKey}[${index}]`);
          if (nested) parts.push(nested);
        } else {
          parts.push(`${encodeURIComponent(`${fullKey}[${index}]`)}=${encodeURIComponent(String(item))}`);
        }
      });
    } else {
      parts.push(`${encodeURIComponent(fullKey)}=${encodeURIComponent(String(value))}`);
    }
  }

  return parts.filter(Boolean).join("&");
}

/**
 * Builds a Strapi v5 population query string from a population specification object.
 */
export function buildPopulate(populateObj: Record<string, unknown>): string {
  return stringifyQuery({ populate: populateObj });
}

/**
 * Safely normalizes Strapi upload URLs or falls back to local / CDN assets.
 * 
 * In both local development and production deployments, all media files are
 * mirrored directly into Next.js `public/uploads/`.
 * Therefore, any Strapi upload path `/uploads/...` is served directly and statically
 * by Next.js from the same origin (HTTPS, no mixed content, no port 1337 firewall issues).
 */
export function mediaUrl(
  media: StrapiMedia | string | null | undefined,
  fallback = ""
): string {
  if (!media) return fallback;

  let rawUrl: string | undefined;

  if (typeof media === "string") {
    rawUrl = media;
  } else if (typeof media === "object" && media !== null) {
    if ("url" in media && typeof media.url === "string") {
      rawUrl = media.url;
    } else if ("data" in media && (media as any).data?.attributes?.url) {
      rawUrl = (media as any).data.attributes.url;
    }
  }

  if (!rawUrl || !rawUrl.trim()) return fallback;

  // If a full or partial URL contains /uploads/, always extract the relative
  // /uploads/... path so it is served statically by Next.js from public/uploads/.
  // This avoids issues with localhost, non-standard ports (e.g. :1337),
  // internal Docker hostnames, and HTTPS mixed-content blocks in production.
  if (rawUrl.includes("/uploads/")) {
    const uploadIdx = rawUrl.indexOf("/uploads/");
    return rawUrl.substring(uploadIdx);
  }

  // Fully-qualified external URLs (e.g. S3, Cloudinary, HTTPS CDNs) or data URIs
  if (rawUrl.startsWith("http://") || rawUrl.startsWith("https://") || rawUrl.startsWith("data:")) {
    return rawUrl;
  }

  // Next.js local static assets
  if (rawUrl.startsWith("/assets/") || rawUrl.startsWith("/images/")) {
    return rawUrl;
  }

  // Strapi uploads: served directly by Next.js from public/uploads/
  const cleanPath = rawUrl.startsWith("/") ? rawUrl : `/${rawUrl}`;
  return cleanPath;
}

export interface StrapiFetchOptions {
  populate?: Record<string, unknown> | string;
  filters?: Record<string, unknown>;
  sort?: string | string[];
  pagination?: Record<string, unknown>;
  revalidate?: number;
  tags?: string[];
  headers?: Record<string, string>;
}

/**
 * VERIFICATION MODE — set NEXT_PUBLIC_VERIFY_CMS=1 to disable ALL hardcoded
 * fallback content. Anything not present in Strapi will render empty, so you
 * can visually confirm every section is genuinely served by Strapi.
 */
export const VERIFY_CMS = process.env.NEXT_PUBLIC_VERIFY_CMS === "1";

/**
 * Fail-safe HTTP fetch layer for Strapi v5.
 * Never throws fatal exceptions if Strapi is offline; returns null instead.
 */
export async function fetchStrapi<T>(
  endpoint: string,
  options: StrapiFetchOptions = {}
): Promise<StrapiResponse<T> | null> {
  const {
    populate,
    filters,
    sort,
    pagination,
    revalidate = 3600,
    tags = [],
    headers = {},
  } = options;

  const queryParams: Record<string, unknown> = {};

  if (populate) {
    queryParams.populate = populate;
  }

  if (filters) queryParams.filters = filters;
  if (sort) queryParams.sort = sort;
  if (pagination) queryParams.pagination = pagination;

  const queryString = stringifyQuery(queryParams);
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint.slice(1) : endpoint;
  const url = `${STRAPI_BASE_URL}/api/${cleanEndpoint}${queryString ? `?${queryString}` : ""}`;

  try {
    const reqHeaders: Record<string, string> = {
      "Content-Type": "application/json",
      ...headers,
    };
    if (STRAPI_API_TOKEN) {
      reqHeaders["Authorization"] = `Bearer ${STRAPI_API_TOKEN}`;
    }

    const res = await fetch(url, {
      method: "GET",
      headers: reqHeaders,
      signal: AbortSignal.timeout(15000),
      next: {
        revalidate,
        tags: [cleanEndpoint, ...tags],
      },
    });

    if (!res.ok) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(`[Strapi] ${res.status} ${res.statusText} for ${url}`);
      }
      return null;
    }

    const json = (await res.json()) as StrapiResponse<T>;
    return json;
  } catch (err) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`[Strapi Offline] Unable to connect to ${url}. Using local fallbacks.`, (err as Error).message);
    }
    return null;
  }
}

/**
 * Merges Strapi Single Type data with fallback defaults.
 * Respects intentional empty values while filling missing/unpopulated sections.
 */
export function mergeWithFallback<T>(strapiData: Partial<T> | null | undefined, fallback: T): T {
  if (!strapiData) return fallback;

  const result: Record<string, unknown> = { ...(fallback as Record<string, unknown>) };

  for (const key of Object.keys(strapiData)) {
    const val = (strapiData as Record<string, unknown>)[key];
    if (val !== undefined && val !== null) {
      // If it's an object (and not an array), do a shallow merge with the fallback section
      if (typeof val === "object" && !Array.isArray(val) && typeof result[key] === "object" && !Array.isArray(result[key])) {
        result[key] = {
          ...(result[key] as Record<string, unknown>),
          ...(val as Record<string, unknown>),
        };
      } else {
        result[key] = val;
      }
    }
  }

  return result as T;
}

/**
 * Fetch a Strapi Single Type with guaranteed fallback data.
 */
export async function getSingleType<T>(
  singularName: string,
  options: StrapiFetchOptions = {},
  fallback: T
): Promise<T> {
  const response = await fetchStrapi<T>(singularName, {
    tags: [`strapi:${singularName}`],
    ...options,
  });

  return mergeWithFallback<T>(response?.data, VERIFY_CMS ? ({} as T) : fallback);
}

/**
 * Fetch a Strapi Collection Type with guaranteed fallback data.
 */
export async function getCollection<T>(
  pluralName: string,
  options: StrapiFetchOptions = {},
  fallback: T[] = []
): Promise<T[]> {
  const response = await fetchStrapi<T[]>(pluralName, {
    tags: [`strapi:${pluralName}`],
    ...options,
  });

  if (!response) {
    return VERIFY_CMS ? [] : fallback;
  }

  if (Array.isArray(response.data)) {
    return response.data;
  }

  return VERIFY_CMS ? [] : fallback;
}

/**
 * High-level fetcher for the full Homepage with all sections deeply populated.
 */
export const getHomePageData = cache(async function getHomePageData(): Promise<HomePageData> {
  const populate = {
    seo: { populate: "*" },
    hero: {
      populate: {
        slides: {
          populate: {
            primaryCta: { populate: "*" },
            secondaryCta: { populate: "*" },
            desktopImage: { populate: "*" },
            mobileImage: { populate: "*" },
          },
        },
      },
    },
    statsBanner: {
      populate: {
        stats: { populate: "*" },
      },
    },
    productShowcase: {
      populate: {
        products: {
          populate: "*",
        },
      },
    },
    neoPromo: {
      populate: {
        image: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    savingsCalculator: { populate: "*" },
    talkPromo: {
      populate: {
        image: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    compareSection: {
      populate: {
        quizCta: { populate: "*" },
        withoutEulerPoints: {
          populate: {
            iconMedia: { populate: "*" },
            image: { populate: "*" },
          },
        },
        withEulerPoints: {
          populate: {
            iconMedia: { populate: "*" },
            image: { populate: "*" },
          },
        },
      },
    },
    technology: {
      populate: {
        cta: { populate: "*" },
        cards: {
          populate: {
            image: { populate: "*" },
            mobileImage: { populate: "*" },
          },
        },
      },
    },
    reviewsSection: {
      populate: {
        reviews: {
          populate: "*",
        },
      },
    },
    primeBanner: {
      populate: {
        backgroundImage: { populate: "*" },
        mobileBackgroundImage: { populate: "*" },
        cta: { populate: "*" },
      },
    },
    insightsSection: {
      populate: {
        articles: {
          populate: "*",
        },
        viewAllCta: { populate: "*" },
      },
    },
    enterpriseDealer: { populate: "*" },
    contactSection: {
      populate: {
        image: { populate: "*" },
        form: {
          populate: {
            tabs: { populate: "*" },
          },
        },
      },
    },
    socialWall: {
      populate: {
        posts: { populate: "*" },
      },
    },
  };

  return getSingleType<HomePageData>(
    "home-page",
    {
      populate,
      revalidate: 3600,
    },
    DEFAULT_HOME_PAGE
  );
});

/**
 * Fetch all active Dealer Locations from Strapi collection (`dealer-locations`),
 * including uploaded photos and backend-resolved Google Maps coordinates/embed URLs.
 */
export async function getDealerLocations(): Promise<StrapiDealerLocation[]> {
  const fallbackLocations: StrapiDealerLocation[] = (
    DEFAULT_DEALER_LOCATOR_PAGE.hero?.dealers || []
  ).map((d) => {
    const query = [d.name, d.address, d.city].filter(Boolean).join(", ");
    return {
      id: d.id,
      dealer_name: d.name,
      slug: d.slug,
      dealer_city: d.city || "",
      state: d.state,
      dealer_address: d.address,
      contact: d.phone,
      active: true,
      hours: d.hours,
      operating_days: d.operatingDays,
      badges: d.badges,
      order: d.order,
      dealer_embed_url: buildEmbedUrl({ query }),
      dealer_resolved_maps_url: buildDirectionsUrl({ query }),
    };
  });

  return getCollection<StrapiDealerLocation>(
    "dealer-locations",
    {
      populate: { photo: true },
      filters: { active: { $eq: true } },
      sort: ["order:asc", "dealer_name:asc"],
      pagination: { pageSize: 500 },
      revalidate: 3600,
    },
    fallbackLocations
  );
}

/**
 * Fetch all authorized Dealers from Strapi collection.
 */
export async function getDealers(): Promise<StrapiDealer[]> {
  return getCollection<StrapiDealer>(
    "dealers",
    {
      sort: "order:asc",
      pagination: { pageSize: 500 },
      revalidate: 3600,
    },
    DEFAULT_DEALER_LOCATOR_PAGE.hero?.dealers || []
  );
}

/**
 * Fetch all Charging Stations from Strapi collection.
 */
export async function getChargingStations(): Promise<StrapiChargingStation[]> {
  return getCollection<StrapiChargingStation>(
    "charging-stations",
    {
      sort: "order:asc",
      pagination: { pageSize: 500 },
      revalidate: 3600,
    },
    DEFAULT_DEALER_LOCATOR_PAGE.hero?.chargingStations || []
  );
}

/**
 * Fetch all Service Centers from Strapi collection.
 */
export async function getServiceCenters(): Promise<StrapiServiceCenter[]> {
  return getCollection<StrapiServiceCenter>(
    "service-centers",
    {
      sort: "order:asc",
      pagination: { pageSize: 500 },
      revalidate: 3600,
    },
    DEFAULT_DEALER_LOCATOR_PAGE.hero?.serviceCenters || []
  );
}

const DEALER_HERO_POPULATE = {
  mapImage: { populate: "*" },
  dealers: { populate: "*" },
  chargingStations: { populate: "*" },
  serviceCenters: { populate: "*" },
};

const CONTACT_CARDS_POPULATE = {
  populate: {
    iconMedia: { populate: "*" },
    mobileIconMedia: { populate: "*" },
  },
};

/**
 * Maps Strapi dealer hero content & live collections into DealerLocatorHero props.
 */
const mapChargingStation = (s: StrapiChargingStation) => ({
  id: s.slug || String(s.id),
  name: s.name,
  badges: s.badges || ["CCS2"],
  address: s.address,
  city: s.city,
  hours: s.hours || "Open 24 hours",
  operatingDays: s.operatingDays,
  distance: s.distance || "13",
  phone: s.phone || "1800 000 0000",
});

const mapServiceCenter = (sc: StrapiServiceCenter) => ({
  id: sc.slug || String(sc.id),
  name: sc.name,
  badges: sc.badges || ["Service"],
  address: sc.address,
  city: sc.city,
  hours: sc.hours || "Open until 8 pm",
  operatingDays: sc.operatingDays,
  distance: sc.distance || "2.1",
  phone: sc.phone || "1800 000 0000",
});

const mapDealerLocation = (dl: StrapiDealerLocation) => {
  const hasServiceInfo = Boolean(
    (dl.service_center_address || "").trim() ||
      (dl.service_center_google_location || "").trim() ||
      (dl.service_center_embed_url || "").trim()
  );
  const dealerQuery =
    [dl.dealer_address, dl.dealer_city].filter(Boolean).join(", ") ||
    [dl.dealer_name, dl.dealer_city].filter(Boolean).join(", ");
  const serviceQuery = [dl.service_center_address, dl.dealer_city]
    .filter(Boolean)
    .join(", ");

  const dealerEmbedUrl = isSafeGoogleMapsEmbedUrl(dl.dealer_embed_url)
    ? dl.dealer_embed_url!
    : buildEmbedUrl({
        lat: dl.dealer_latitude,
        lng: dl.dealer_longitude,
        query: dealerQuery,
      });

  const serviceEmbedUrl = isSafeGoogleMapsEmbedUrl(dl.service_center_embed_url)
    ? dl.service_center_embed_url!
    : hasServiceInfo
      ? buildEmbedUrl({
          lat: dl.service_center_latitude,
          lng: dl.service_center_longitude,
          query: serviceQuery,
        })
      : null;

  const dealerDirectionsUrl = buildDirectionsUrl({
    preferredUrl:
      dl.dealer_resolved_maps_url ||
      (isSafeGoogleMapsUrl(dl.dealer_google_location)
        ? dl.dealer_google_location
        : null),
    lat: dl.dealer_latitude,
    lng: dl.dealer_longitude,
    query: dealerQuery || dl.dealer_name,
  });

  const serviceDirectionsUrl = hasServiceInfo
    ? buildDirectionsUrl({
        preferredUrl:
          dl.service_center_resolved_maps_url ||
          (isSafeGoogleMapsUrl(dl.service_center_google_location)
            ? dl.service_center_google_location
            : null),
        lat: dl.service_center_latitude,
        lng: dl.service_center_longitude,
        query: serviceQuery || dealerQuery || dl.dealer_name,
      })
    : null;

  const photoUrl = dl.photo ? mediaUrl(dl.photo, "") : "";
  const badges =
    Array.isArray(dl.badges) && dl.badges.length > 0
      ? dl.badges
      : hasServiceInfo
        ? ["Dealer", "Service"]
        : ["Dealer"];

  return {
    id: dl.slug || String(dl.id ?? dl.dealer_name),
    name: dl.dealer_name,
    badges,
    address: (
      dl.dealer_address ||
      dl.service_center_address ||
      dl.dealer_city ||
      ""
    ).trim(),
    serviceCenterAddress: (dl.service_center_address || "").trim() || undefined,
    city: dl.dealer_city,
    state: dl.state || undefined,
    hours: dl.hours || "Open until 7 pm",
    operatingDays: dl.operating_days || undefined,
    distance: "",
    phone: (dl.contact || "").trim() || "1800 000 0000",
    email: (dl.email || "").trim() || undefined,
    photoUrl: photoUrl || undefined,
    latitude:
      typeof dl.dealer_latitude === "number" ? dl.dealer_latitude : undefined,
    longitude:
      typeof dl.dealer_longitude === "number" ? dl.dealer_longitude : undefined,
    serviceLatitude:
      typeof dl.service_center_latitude === "number"
        ? dl.service_center_latitude
        : undefined,
    serviceLongitude:
      typeof dl.service_center_longitude === "number"
        ? dl.service_center_longitude
        : undefined,
    embedUrl: dealerEmbedUrl || undefined,
    serviceEmbedUrl: serviceEmbedUrl || undefined,
    directionsUrl: dealerDirectionsUrl,
    serviceDirectionsUrl: serviceDirectionsUrl || undefined,
    preferServiceByDefault:
      !(dl.dealer_google_location || "").trim() &&
      typeof dl.dealer_latitude !== "number" &&
      (Boolean((dl.service_center_google_location || "").trim()) ||
        typeof dl.service_center_latitude === "number"),
  };
};

export function mapDealerLocatorHeroProps(
  hero?: DealerLocatorPageData["hero"],
  collections?: {
    dealers?: StrapiDealer[];
    dealerLocations?: StrapiDealerLocation[];
    chargingStations?: StrapiChargingStation[];
    serviceCenters?: StrapiServiceCenter[];
  },
  pageHero?: StrapiPageHero
) {
  const dealerLocationSource = collections?.dealerLocations;
  const dealerSource = collections?.dealers ?? hero?.dealers;
  const stationSource = collections?.chargingStations ?? hero?.chargingStations;
  const serviceSource = collections?.serviceCenters ?? hero?.serviceCenters;

  const mappedDealers = dealerLocationSource
    ? dealerLocationSource.map(mapDealerLocation)
    : dealerSource?.map((d) => ({
        id: d.slug || String(d.id),
        name: d.name,
        badges: d.badges || ["Dealer"],
        address: d.address,
        city: d.city,
        state: d.state,
        hours: d.hours || "Open until 7 pm",
        operatingDays: d.operatingDays,
        distance: d.distance || "1.3",
        phone: d.phone || "1800 000 0000",
      }));

  // Isolated per-page hero takes precedence; falls back to the shared
  // all-tabs hero for pages that have not filled pageHero yet.
  if (pageHero) {
    // Normalize: strip nulls so downstream "!== undefined" guards keep working
    const ph: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(pageHero)) {
      if (v !== null && v !== undefined && v !== "") ph[k] = v;
    }
    return {
      supportBadgeText: (ph.supportBadge as string) ?? undefined,
      tabContent: {
        dealer: { tabLabel: (ph.tabDealerLabel as string) ?? undefined },
        charging: { tabLabel: (ph.tabChargingLabel as string) ?? undefined },
        service: { tabLabel: (ph.tabServiceLabel as string) ?? undefined },
      },
      pageContent: {
        title: (ph.title as string) ?? undefined,
        subtitle: (ph.subtitle as string) ?? undefined,
        searchLabel: (ph.searchPlaceholder as string) ?? undefined,
        resultsLabel: (ph.resultsLabel as string) ?? undefined,
      },
      cities: (ph.cities as string) ?? undefined,
      defaultCity: (ph.defaultCity as string) ?? undefined,
      locationButtonLabel: (ph.locationButtonLabel as string) ?? undefined,
      directionsButtonLabel: (ph.directionsButtonLabel as string) ?? undefined,
      distanceUnit: (ph.distanceUnit as string) ?? undefined,
      emptyStateText: (ph.emptyStateText as string) ?? undefined,
      mapImage: (ph.mapImage as any) ?? undefined,
      helplineLabel: pageHero.helplineLabel,
      helplineNumber: pageHero.helplineNumber,
      dealers: mappedDealers,
      chargingStations: stationSource?.map(mapChargingStation),
      serviceCenters: serviceSource?.map(mapServiceCenter),
    };
  }

  return {
    supportBadgeText: hero?.supportBadge,
    tabContent: hero
      ? {
          dealer: {
            tabLabel: hero.dealerTabLabel,
            title: hero.dealerTabTitle,
            subtitle: hero.dealerTabSubtitle,
            searchLabel: hero.dealerSearchPlaceholder,
            resultsLabel: hero.dealerResultsLabel,
          },
          charging: {
            tabLabel: hero.chargingTabLabel,
            title: hero.chargingTabTitle,
            subtitle: hero.chargingTabSubtitle,
            searchLabel: hero.chargingSearchPlaceholder,
            resultsLabel: hero.chargingResultsLabel,
          },
          service: {
            tabLabel: hero.serviceTabLabel,
            title: hero.serviceTabTitle,
            subtitle: hero.serviceTabSubtitle,
            searchLabel: hero.serviceSearchPlaceholder,
            resultsLabel: hero.serviceResultsLabel,
          },
        }
      : undefined,
    cities: hero?.cities,
    defaultCity: hero?.defaultCity,
    locationButtonLabel: hero?.locationButtonLabel,
    directionsButtonLabel: hero?.directionsButtonLabel,
    distanceUnit: hero?.distanceUnit,
    emptyStateText: hero?.emptyStateText,
    mapImage: hero?.mapImage,
    dealers: mappedDealers,
    chargingStations: stationSource?.map((s) => ({
      id: s.slug || String(s.id),
      name: s.name,
      badges: s.badges || ["CCS2"],
      address: s.address,
      city: s.city,
      hours: s.hours || "Open 24 hours",
      operatingDays: s.operatingDays,
      distance: s.distance || "13",
      phone: s.phone || "1800 000 0000",
    })),
    serviceCenters: serviceSource?.map((sc) => ({
      id: sc.slug || String(sc.id),
      name: sc.name,
      badges: sc.badges || ["Service"],
      address: sc.address,
      city: sc.city,
      hours: sc.hours || "Open until 8 pm",
      operatingDays: sc.operatingDays,
      distance: sc.distance || "1.3",
      phone: sc.phone || "1800 000 0000",
    })),
  };
}

/**
 * High-level fetcher for the full Dealer Locator page with all components and relations deeply populated.
 */
export async function getDealerLocatorPageData(): Promise<DealerLocatorPageData> {
  const populate = {
    seo: { populate: "*" },
    pageHero: {
      populate: {
        mapImage: { populate: "*" },
      },
    },
    contactSection: {
      populate: {
        cards: CONTACT_CARDS_POPULATE,
        backgroundImage: { populate: "*" },
        form: {
          populate: {
            tabs: { populate: "*" },
          },
        },
      },
    },
  };

  return getSingleType<DealerLocatorPageData>(
    "dealer-locator-page",
    {
      populate,
      revalidate: 3600,
    },
    DEFAULT_DEALER_LOCATOR_PAGE
  );
}

/**
 * Fetch Charging Stations Page Single Type
 */
export async function getChargingStationsPageData(): Promise<ChargingStationsPageData> {
  const populate = {
    seo: { populate: "*" },
    pageHero: {
      populate: {
        mapImage: { populate: "*" },
      },
    },
    chargingContactSection: {
      populate: {
        cards: CONTACT_CARDS_POPULATE,
        backgroundImage: { populate: "*" },
        form: { populate: "*" },
      },
    },
    partnersSection: {
      populate: {
        logos: { populate: "*" },
      },
    },
    faqSection: {
      populate: {
        faqs: { populate: "*" },
        image: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
  };

  return getSingleType<ChargingStationsPageData>(
    "charging-stations-page",
    {
      populate,
      revalidate: 3600,
    },
    DEFAULT_CHARGING_STATIONS_PAGE
  );
}

/**
 * Fetch Careers Page Single Type
 */
export async function getCareersPageData(): Promise<StrapiCareersPageData> {
  const populate = {
    hero: {
      populate: {
        cta: { populate: "*" },
        desktopImage: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    benefitsSection: {
      populate: {
        benefits: { populate: "*" },
      },
    },
    supportSection: {
      populate: {
        items: {
          populate: {
            icon: { populate: "*" },
          },
        },
      },
    },
    positionsSection: {
      populate: {
        positions: { populate: "*" },
      },
    },
    gallerySection: {
      populate: {
        images: { populate: "*" },
      },
    },
    testimonialsSection: {
      populate: {
        testimonials: {
          populate: {
            image: { populate: "*" },
          },
        },
      },
    },
    seo: { populate: "*" },
  };

  return getSingleType<StrapiCareersPageData>(
    "careers-page",
    {
      populate,
      revalidate: 3600,
    },
    defaultCareersPageData
  );
}

/**
 * Fetch all Career Positions from Strapi collection.
 */
export async function getCareerPositions(): Promise<StrapiCareerPosition[]> {
  return getCollection<StrapiCareerPosition>(
    "career-positions",
    {
      sort: ["order:asc", "id:asc"],
      revalidate: 3600,
    },
    defaultCareerPositions
  );
}

/**
 * Fetch Service Centers Page Single Type (isolated hero + SEO)
 */
export async function getServiceCentersPageData(): Promise<StrapiServiceCentersPageData> {
  const populate = {
    hero: {
      populate: {
        mapImage: { populate: "*" },
      },
    },
    nextStep: { populate: "*" },
    preventiveAdvice: {
      populate: {
        tips: { populate: "*" },
      },
    },
    primeBanner: {
      populate: {
        stats: { populate: "*" },
      },
    },
    supportSection: { populate: "*" },
    guidelines: {
      populate: {
        dos: { populate: "*" },
        donts: { populate: "*" },
      },
    },
    faqSection: {
      populate: {
        faqs: { populate: "*" },
        image: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    seo: { populate: "*" },
  };

  return getSingleType<StrapiServiceCentersPageData>(
    "service-centers-page",
    {
      populate,
      revalidate: 3600,
    },
    defaultServiceCentersPageData
  );
}

/**
 * Fetch FAQ Page Single Type
 */
export async function getFaqPageData(): Promise<StrapiFaqPageData> {
  const populate = {
    hero: {
      populate: {
        image: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    faqsSection: {
      populate: {
        categories: { populate: "*" },
        items: { populate: "*" },
      },
    },
    quickHelpSection: {
      populate: {
        items: {
          populate: {
            icon: { populate: "*" },
          },
        },
      },
    },
    seo: { populate: "*" },
  };

  return getSingleType<StrapiFaqPageData>(
    "faq-page",
    {
      populate,
      revalidate: 3600,
    },
    defaultFaqPageData
  );
}

/**
 * Fetch In-Press (Newsroom) Page Single Type
 */
export async function getInPressPageData(): Promise<StrapiInPressPageData> {
  const populate = {
    hero: {
      populate: {
        image: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    featuredSection: {
      populate: {
        stories: {
          populate: {
            image: { populate: "*" },
          },
        },
      },
    },
    coverageSection: {
      populate: {
        categories: { populate: "*" },
        articles: { populate: "*" },
      },
    },
    mediaKitSection: {
      populate: {
        items: { populate: "*" },
      },
    },
    contactSection: { populate: "*" },
    seo: { populate: "*" },
  };

  return getSingleType<StrapiInPressPageData>(
    "in-press-page",
    {
      populate,
      revalidate: 3600,
    },
    defaultInPressPageData
  );
}

/**
 * Fetch Insights (Blog) Page Single Type
 */
export async function getInsightsPageData(): Promise<StrapiInsightsPageData> {
  const articlePopulate = {
    image: { populate: "*" },
    authorImage: { populate: "*" },
  };

  const populate = {
    hero: {
      populate: {
        image: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    featuredSection: {
      populate: {
        articles: { populate: articlePopulate },
      },
    },
    listingSection: {
      populate: {
        categories: { populate: "*" },
        articles: { populate: articlePopulate },
      },
    },
    seo: { populate: "*" },
  };

  return getSingleType<StrapiInsightsPageData>(
    "insights-page",
    {
      populate,
      revalidate: 3600,
    },
    defaultInsightsPageData
  );
}

/**
 * Fetch Privacy Policy Page Single Type
 */
export async function getPrivacyPolicyPageData(): Promise<StrapiPrivacyPolicyPageData> {
  const populate = {
    hero: {
      populate: {
        image: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    intro: { populate: "*" },
    sections: { populate: "*" },
    seo: { populate: "*" },
  };

  return getSingleType<StrapiPrivacyPolicyPageData>(
    "privacy-policy",
    {
      populate,
      revalidate: 3600,
    },
    defaultPrivacyPolicyPageData
  );
}

/**
 * Fetch Refund Policy Page Single Type
 */
export async function getRefundPolicyPageData(): Promise<StrapiRefundPolicyPageData> {
  const populate = {
    hero: {
      populate: {
        image: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    intro: { populate: "*" },
    callouts: {
      populate: {
        items: { populate: "*" },
      },
    },
    seo: { populate: "*" },
  };

  return getSingleType<StrapiRefundPolicyPageData>(
    "refund-policy",
    {
      populate,
      revalidate: 3600,
    },
    defaultRefundPolicyPageData
  );
}

/**
 * Fetch Terms & Conditions Page Single Type
 */
export async function getTermsConditionsPageData(): Promise<StrapiTermsConditionsPageData> {
  const populate = {
    hero: {
      populate: {
        image: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    intro: { populate: "*" },
    sections: { populate: "*" },
    seo: { populate: "*" },
  };

  return getSingleType<StrapiTermsConditionsPageData>(
    "terms-conditions",
    {
      populate,
      revalidate: 3600,
    },
    defaultTermsConditionsPageData
  );
}

/**
 * Fetch a single Product with its detail sections (specs + variants comparison)
 * deeply populated. Returns null when Strapi is offline or the slug is unknown;
 * per-product hardcoded fallbacks cover both cases in the product pages.
 */
/**
 * Lightweight product list for navbar menus and "other vehicles" cards.
 * Avoids deep-populating specs, variants, reviews, and full homepage payloads.
 */
export interface StrapiProductSummary {
  slug: string;
  title?: string;
  productUrl?: string;
  image?: StrapiMedia | string | null;
  hero?: { mainImage?: StrapiMedia | string | null };
}

export const getProductSummaryList = cache(async function getProductSummaryList(): Promise<StrapiProductSummary[]> {
  const response = await fetchStrapi<StrapiProductSummary[]>("products", {
    populate: {
      image: { populate: "*" },
      hero: {
        populate: {
          mainImage: { populate: "*" },
        },
      },
    },
    sort: ["order:asc"],
    pagination: { pageSize: 50 },
    revalidate: 3600,
    tags: ["products"],
  });

  return response?.data ?? [];
});

export const getProductDetail = cache(async function getProductDetail(slug: string): Promise<StrapiProductDetail | null> {
  const response = await fetchStrapi<StrapiProductDetail[]>("products", {
    filters: { slug: { $eq: slug } },
    populate: {
      image: { populate: "*" },
      specs: {
        populate: {
          categories: {
            populate: {
              rows: { populate: "*" },
              image: { populate: "*" },
            },
          },
        },
      },
      variantsCompare: {
        populate: {
          truckImage: { populate: "*" },
          variants: {
            populate: {
              image: { populate: "*" },
              specRows: { populate: "*" },
            },
          },
        },
      },
      hero: {
        populate: {
          stats: { populate: "*" },
          primaryCta: { populate: "*" },
          secondaryCta: { populate: "*" },
          variants: {
            populate: {
              image: { populate: "*" },
              stats: { populate: "*" },
              specCategories: {
                populate: {
                  rows: { populate: "*" },
                  image: { populate: "*" },
                },
              },
              overviewCards: {
                populate: {
                  image: { populate: "*" },
                },
              },
            },
          },
          mainImage: { populate: "*" },
          gallery: { populate: "*" },
          brochureFile: { populate: "*" },
        },
      },
      overview: {
        populate: {
          cards: {
            populate: {
              image: { populate: "*" },
            },
          },
        },
      },
      loanCalculator: {
        populate: {
          partners: { populate: "*" },
          cta: { populate: "*" },
        },
      },
      otherVehicles: {
        populate: {
          items: {
            populate: {
              image: { populate: "*" },
            },
          },
        },
      },
      reviews: { populate: "*" },
      variants: {
        sort: ["order:asc"],
        populate: {
          image: { populate: "*" },
          stats: { populate: "*" },
          specCategories: {
            populate: {
              rows: { populate: "*" },
              image: { populate: "*" },
            },
          },
          overviewCards: {
            populate: {
              image: { populate: "*" },
            },
          },
          compareRows: { populate: "*" },
        },
      },
    },
    revalidate: 3600,
  });

  return response?.data?.[0] ?? null;
});

/**
 * Fetch Navbar Single Type (site chrome)
 */
export const getNavbarData = cache(async function getNavbarData(): Promise<StrapiNavbarData> {
  const populate = {
    links: { populate: "*" },
    companyLinks: { populate: "*" },
    supportLinks: { populate: "*" },
    productLinks: { populate: "*" },
    megaVehicles: {
      populate: {
        image: { populate: "*" },
      },
    },
  };

  return getSingleType<StrapiNavbarData>(
    "navbar",
    {
      populate,
      revalidate: 3600,
    },
    defaultNavbarData
  );
});

/**
 * Fetch Footer Single Type (site chrome)
 */
export const getFooterData = cache(async function getFooterData(): Promise<StrapiFooterData> {
  const populate = {
    columns: {
      populate: {
        links: { populate: "*" },
      },
    },
    socials: { populate: "*" },
  };

  return getSingleType<StrapiFooterData>(
    "footer",
    {
      populate,
      revalidate: 3600,
    },
    defaultFooterData
  );
});

/**
 * Fetch Technology Page Single Type with deeply populated components & relations.
 */
export async function getTechnologyPageData(): Promise<StrapiTechnologyPageData> {
  const populate = {
    hero: {
      populate: {
        cta: { populate: "*" },
        desktopImage: { populate: "*" },
        mobileImage: { populate: "*" },
        philosophyCards: {
          populate: {
            icon: { populate: "*" },
          },
        },
      },
    },
    loadSection: {
      populate: {
        cards: {
          populate: {
            image: { populate: "*" },
          },
        },
      },
    },
    indianRoads: {
      populate: {
        cards: {
          populate: {
            icon: { populate: "*" },
          },
        },
      },
    },
    manufacturing: {
      populate: {
        mainImage: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    knowVehicle: {
      populate: {
        vehicleImage: { populate: "*" },
        parts: {
          populate: {
            icon: { populate: "*" },
          },
        },
      },
    },
    chargingSection: {
      populate: {
        home: {
          populate: {
            image: { populate: "*" },
            dos: { populate: "*" },
            donts: { populate: "*" },
          },
        },
        public: {
          populate: {
            image: { populate: "*" },
            dos: { populate: "*" },
            donts: { populate: "*" },
          },
        },
        actionTiles: { populate: "*" },
      },
    },
    faqSection: {
      populate: {
        image: { populate: "*" },
        faqs: { populate: "*" },
      },
    },
    shepherdSection: {
      populate: {
        appImage: { populate: "*" },
        cta: { populate: "*" },
        secondaryCta: { populate: "*" },
        features: {
          populate: {
            icon: { populate: "*" },
          },
        },
      },
    },
    proofSection: {
      populate: {
        stats: { populate: "*" },
      },
    },
    reviewsSection: {
      populate: {
        reviews: {
          populate: "*",
        },
      },
    },
    contactSection: {
      populate: {
        image: { populate: "*" },
        form: {
          populate: {
            tabs: { populate: "*" },
          },
        },
      },
    },
    seo: { populate: "*" },
  };

  return getSingleType<StrapiTechnologyPageData>(
    "technology-page",
    {
      populate,
      revalidate: 3600,
    },
    DEFAULT_TECHNOLOGY_PAGE
  );
}

/**
 * Fetch About Page Single Type with deeply populated components and shared sections.
 */
export async function getAboutPageData(): Promise<StrapiAboutPageData> {
  const populate = {
    hero: {
      populate: {
        desktopImage: { populate: "*" },
        mobileImage: { populate: "*" },
        mobileOverlayImage: { populate: "*" },
      },
    },
    eulerSection: {
      populate: {
        cards: {
          populate: {
            desktopImage: { populate: "*" },
            mobileImage: { populate: "*" },
          },
        },
      },
    },
    beliefSection: {
      populate: {
        cards: {
          populate: {
            image: { populate: "*" },
            mobileImage: { populate: "*" },
          },
        },
      },
    },
    timelineSection: {
      populate: {
        milestones: {
          populate: {
            desktopImage: { populate: "*" },
            mobileImage: { populate: "*" },
          },
        },
      },
    },
    factorySection: {
      populate: {
        cta: { populate: "*" },
        desktopImage: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    leadershipSection: { populate: "*" },
    leadershipMembers: {
      populate: {
        desktopPhoto: { populate: "*" },
        mobilePhoto: { populate: "*" },
      },
    },
    partnersSection: {
      populate: {
        logos: { populate: "*" },
      },
    },
    recognitionSection: {
      populate: {
        image: { populate: "*" },
        mobileImage: { populate: "*" },
        awards: {
          populate: {
            image: { populate: "*" },
          },
        },
      },
    },
    esgSection: {
      populate: {
        tabs: {
          populate: {
            image: { populate: "*" },
            stats: { populate: "*" },
            cards: { populate: "*" },
          },
        },
      },
    },
    reportsSection: {
      populate: {
        image: { populate: "*" },
        mobileImage: { populate: "*" },
        viewAllCta: { populate: "*" },
      },
    },
    hiringSection: {
      populate: {
        cta: { populate: "*" },
        desktopImage: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    contactSection: {
      populate: {
        image: { populate: "*" },
        form: {
          populate: {
            tabs: { populate: "*" },
          },
        },
      },
    },
    faqSection: {
      populate: {
        faqs: { populate: "*" },
        image: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    seo: { populate: "*" },
  };

  return getSingleType<StrapiAboutPageData>(
    "about-page",
    {
      populate,
      revalidate: 3600,
    },
    DEFAULT_ABOUT_PAGE
  );
}

/**
 * Fetch active Timeline Milestones sorted chronologically/by order.
 */
export async function getTimelineMilestones(): Promise<StrapiTimelineMilestone[]> {
  return getCollection<StrapiTimelineMilestone>(
    "timeline-milestones",
    {
      filters: { isActive: { $eq: true } },
      sort: ["order:asc", "year:asc", "id:asc"],
      pagination: { pageSize: 100 },
      populate: {
        desktopImage: { populate: "*" },
        mobileImage: { populate: "*" },
      },
      revalidate: 3600,
    },
    DEFAULT_TIMELINE_MILESTONES
  );
}

/**
 * Fetch active Leadership Members ordered for display.
 */
export async function getLeadershipMembers(): Promise<StrapiLeadershipMember[]> {
  return getCollection<StrapiLeadershipMember>(
    "leadership-members",
    {
      filters: { isActive: { $eq: true } },
      sort: ["order:asc", "id:asc"],
      pagination: { pageSize: 100 },
      populate: {
        desktopPhoto: { populate: "*" },
        mobilePhoto: { populate: "*" },
      },
      revalidate: 3600,
    },
    DEFAULT_LEADERSHIP_MEMBERS
  );
}

/**
 * Fetch active Recognition Awards ordered for display.
 */
export async function getAwards(): Promise<StrapiAward[]> {
  return getCollection<StrapiAward>(
    "awards",
    {
      filters: { isActive: { $eq: true } },
      sort: ["order:asc", "id:asc"],
      pagination: { pageSize: 100 },
      populate: {
        image: { populate: "*" },
      },
      revalidate: 3600,
    },
    DEFAULT_AWARDS
  );
}

/**
 * Fetch active ESG Reports & Disclosures ordered for display.
 */
export async function getEsgReports(): Promise<StrapiEsgReport[]> {
  return getCollection<StrapiEsgReport>(
    "esg-reports",
    {
      filters: { isActive: { $eq: true } },
      sort: ["order:asc", "id:asc"],
      pagination: { pageSize: 100 },
      populate: {
        file: { populate: "*" },
      },
      revalidate: 3600,
    },
    DEFAULT_ESG_REPORTS
  );
}

/**
 * Fetch the Neo Homepage data from Strapi with full section population.
 */
export async function getNeoHomePageData(): Promise<StrapiNeoHomePageData> {
  const populate = {
    seo: { populate: "*" },
    hero: {
      populate: {
        cta: { populate: "*" },
        desktopImage: { populate: "*" },
        mobileImage: { populate: "*" },
        stats: { populate: "*" },
      },
    },
    aboutSection: {
      populate: {
        cta: { populate: "*" },
        vehicleImage: { populate: "*" },
        mobileVehicleImage: { populate: "*" },
      },
    },
    technologySection: {
      populate: {
        cards: {
          populate: {
            image: { populate: "*" },
            mobileImage: { populate: "*" },
          },
        },
      },
    },
    savingsCalculator: { populate: "*" },
    howItWorksSection: {
      populate: {
        steps: {
          populate: {
            image: { populate: "*" },
          },
        },
      },
    },
    primeBanner: {
      populate: {
        cta: { populate: "*" },
        facts: { populate: "*" },
        backgroundImage: { populate: "*" },
        vehicleImage: { populate: "*" },
      },
    },
    roadStoriesSection: {
      populate: {
        cta: { populate: "*" },
        stories: {
          populate: {
            image: { populate: "*" },
          },
        },
      },
    },
    enterpriseSection: {
      populate: {
        fleetCard: {
          populate: {
            cta: { populate: "*" },
            backgroundImage: { populate: "*" },
          },
        },
        dealerCard: {
          populate: {
            cta: { populate: "*" },
            backgroundImage: { populate: "*" },
          },
        },
      },
    },
    insightsSection: {
      populate: {
        articles: { populate: "*" },
      },
    },
    contactSection: { populate: "*" },
  };

  return getSingleType<StrapiNeoHomePageData>(
    "neo-home-page",
    { populate, revalidate: 3600 },
    DEFAULT_NEO_HOME_PAGE
  );
}

/**
 * Fetch the Neo Technology Page data from Strapi with full section population.
 */
export async function getNeoTechnologyPageData(): Promise<StrapiNeoTechnologyPageData> {
  const populate = {
    seo: { populate: "*" },
    hero: {
      populate: {
        cta: { populate: "*" },
        desktopImage: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    whyMattersSection: {
      populate: {
        cards: {
          populate: {
            image: { populate: "*" },
          },
        },
      },
    },
    builtByEuler: {
      populate: {
        desktopImage: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    insideNeoSection: {
      populate: {
        subsystems: {
          populate: {
            image: { populate: "*" },
          },
        },
      },
    },
    chargingSection: {
      populate: {
        cards: {
          populate: {
            image: { populate: "*" },
          },
        },
      },
    },
    testedProvenSection: {
      populate: {
        items: {
          populate: {
            icon: { populate: "*" },
          },
        },
      },
    },
    chargingNetwork: {
      populate: {
        cta: { populate: "*" },
        desktopImage: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    shepherdSection: {
      populate: {
        cards: {
          populate: {
            image: { populate: "*" },
          },
        },
      },
    },
    contactSection: { populate: "*" },
  };

  return getSingleType<StrapiNeoTechnologyPageData>(
    "neo-technology-page",
    { populate, revalidate: 3600 },
    DEFAULT_NEO_TECHNOLOGY_PAGE
  );
}

/**
 * Fetch the Neo About Page data from Strapi with full section population.
 */
export async function getNeoAboutPageData(): Promise<StrapiNeoAboutPageData> {
  const populate = {
    seo: { populate: "*" },
    hero: {
      populate: {
        cta: { populate: "*" },
        desktopImage: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    numbersSection: {
      populate: {
        stats: { populate: "*" },
      },
    },
    drivesSection: {
      populate: {
        cards: {
          populate: {
            image: { populate: "*" },
          },
        },
      },
    },
    beliefSection: {
      populate: {
        desktopImage: { populate: "*" },
        mobileImage: { populate: "*" },
      },
    },
    journeySection: {
      populate: {
        milestones: { populate: "*" },
      },
    },
    peopleSection: {
      populate: {
        members: {
          populate: {
            desktopPhoto: { populate: "*" },
            mobilePhoto: { populate: "*" },
          },
        },
      },
    },
    lifeSection: {
      populate: {
        cta: { populate: "*" },
        images: { populate: "*" },
      },
    },
    partnersSection: {
      populate: {
        logos: { populate: "*" },
      },
    },
    esgSection: {
      populate: {
        tabs: {
          populate: {
            image: { populate: "*" },
            stats: { populate: "*" },
            cards: { populate: "*" },
          },
        },
      },
    },
    reportsSection: {
      populate: {
        image: { populate: "*" },
        reports: {
          populate: {
            file: { populate: "*" },
          },
        },
      },
    },
    contactSection: { populate: "*" },
  };

  return getSingleType<StrapiNeoAboutPageData>(
    "neo-about-page",
    { populate, revalidate: 3600 },
    DEFAULT_NEO_ABOUT_PAGE
  );
}
