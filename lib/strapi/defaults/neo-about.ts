import type { StrapiNeoAboutPageData } from "@/types/strapi";

export const DEFAULT_NEO_ABOUT_PAGE: StrapiNeoAboutPageData = {
  hero: {
    eyebrow: "About Neo",
    title: "Built around the people who keep India moving.",
    subtitle:
      "We build electric vehicles around the needs of the people who drive them every day.",
    cta: {
      label: "Explore Vehicles",
      href: "/neo/product",
    },
    desktopImage: "/assets/neo/about/hero-bg.png",
    mobileImage: "/assets/neo/about/mobile-hero-bg.png",
  },
  numbersSection: {
    eyebrow: "NEO IN NUMBERS",
    title: "Already moving with India.",
    stats: [
      { value: "6,200+", label: "Vehicles on the road" },
      { value: "11 Cr+", label: "Kilometres driven" },
      { value: "1.5 Cr+", label: "Kg CO₂ saved" },
      { value: "31", label: "Touchpoints across India" },
    ],
  },
  drivesSection: {
    eyebrow: "WHAT DRIVES US",
    title: "Built for real routes, real loads and real earnings.",
  },
  beliefSection: {
    eyebrow: "Our belief",
    title: "Technology should work for the people who keep cities moving.",
    desktopImage: "/assets/neo/about/belief-bg.png",
  },
  journeySection: {
    eyebrow: "OUR JOURNEY",
    title: "From the first prototype to Neo.",
  },
  peopleSection: {
    eyebrow: "THE PEOPLE",
    title: "Meet the people building Neo.",
  },
  lifeSection: {
    eyebrow: "Life at Neo",
    title: "Good work needs good people.",
    description:
      "From the engineering floor to the test track, people here work on problems that matter.",
    cta: {
      label: "View Job Openings",
      href: "/careers",
    },
  },
  partnersSection: {
    eyebrow: "PARTNERS & INVESTORS",
    title: "Backed by partners who believe in electric mobility.",
  },
  esgSection: {
    eyebrow: "OUR IMPACT",
    title: "Built for sustainable impact.",
  },
  reportsSection: {
    eyebrow: "REPORTS AND DISCLOSURES",
    title: "ESG Reports & Policies",
    description:
      "Browse reports and policies that highlight our environmental, social and governance initiatives.",
  },
  contactSection: {
    eyebrow: "GET IN TOUCH",
    title: "Talk to our team.",
    description:
      "Book a test drive, check pricing, or speak with our fleet specialists.",
  },
  seo: {
    metaTitle: "About NEO | Built around the people who keep India moving",
    metaDescription:
      "We build electric vehicles around the needs of the people who drive them every day. Learn about NEO by Euler.",
    keywords: "about neo, euler neo, electric three wheeler india, euler motors",
  },
};
