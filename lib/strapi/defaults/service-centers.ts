import type { StrapiServiceCentersPageData } from "@/types/strapi";
import { DEFAULT_CHARGING_STATIONS_PAGE } from "./dealer-locator";

export const defaultServiceCentersPageData: StrapiServiceCentersPageData = {
  hero: {
    supportBadge: "Support",
    tabDealerLabel: "Dealer Locator",
    tabChargingLabel: "Charging Stations",
    tabServiceLabel: "Service Centers",
    title: "Expert care for every kilometre ahead",
    subtitle:
      "Locate an Euler Motors service centre near you.",
    searchPlaceholder: "Search service centers by city",
    resultsLabel: "service centers near you",
    defaultCity: "New Delhi",
    locationButtonLabel: "Use my current location",
    directionsButtonLabel: "Get Directions",
    distanceUnit: "km",
    emptyStateText: "No service centers found. Try another city.",
    helplineLabel: "Toll-Free Helpline",
    helplineNumber: "1800-2128-2128",
  },
  primeBanner: {
    title: "Get expert on-site assistance with Euler Prime",
    body: "Get on-the-spot assistance from trained technicians and mobile service teams to help minimise vehicle downtime.",
    ctaLabel: "Explore Euler Prime",
    ctaHref: "/#prime-banner",
    stats: [
      { value: "90 mins*", label: "Urban service response" },
      { value: "On-the-spot", label: "Service at your location" },
      { value: "Mobile teams", label: "Technicians, bikes and vans" },
    ],
  },
  supportSection: {
    eyebrow: "Customer Support",
    heading: "Need support? Connect with Euler.",
    body: "Get help with service requests, vehicle-related queries and maintenance support through Euler Motors’ customer care team.",
    helplineLabel: "Toll-Free Helpline",
    helplineNumber: "1800-2128-2128",
    emailLabel: "Email Support",
    emailAddress: "customer.support@eulermotors.com",
    primeCtaLabel: "Explore Euler Prime",
    primeCtaHref: "/#prime-banner",
  },
  faqSection: DEFAULT_CHARGING_STATIONS_PAGE.faqSection,
  seo: {
    metaTitle: "EV Service Centres | Euler Motors",
    metaDescription:
      "Find Euler Motors service centres for electric vehicle maintenance, repairs and support. Explore doorstep servicing with Euler Prime.",
  },
};
