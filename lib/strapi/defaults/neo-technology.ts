import type { StrapiNeoTechnologyPageData } from "@/types/strapi";

export const DEFAULT_NEO_TECHNOLOGY_PAGE: StrapiNeoTechnologyPageData = {
  hero: {
    eyebrow: "Neo Technology",
    title: "Technology that works for your day.",
    subtitle: "Every part of Neo is built to help you drive, earn and worry less.",
    cta: {
      label: "Explore Vehicles",
      href: "/neo/product",
    },
    desktopImage: "/assets/neo/technology/hero-bg.png",
    mobileImage: "/assets/neo/technology/mobile-hero-bg.png",
  },
  whyMattersSection: {
    eyebrow: "Why it matters",
    title: "Built for real roads and real work.",
  },
  builtByEuler: {
    eyebrow: "Built by Euler",
    title: "Built with technology. Tested in the real world.",
    description:
      "From battery and software to final assembly, every part comes together to make one vehicle.",
    desktopImage: "/assets/neo/technology/built-by-euler/banner-bg.png",
    mobileImage: "/assets/neo/technology/built-by-euler/mobile-banner.png",
  },
  insideNeoSection: {
    eyebrow: "Inside Neo",
    title: "Every component engineered together.",
  },
  chargingSection: {
    eyebrow: "Charging",
    title: "Charge where your day takes you.",
  },
  testedProvenSection: {
    eyebrow: "Tested & Proven",
    title: "Tested, Certified, Proven.",
  },
  chargingNetwork: {
    eyebrow: "Charging network",
    title: "Need a charge on the way?",
    description: "Find a charging station near your route.",
    cta: {
      label: "Find Charging Stations",
      href: "/charging-stations",
    },
    desktopImage: "/assets/neo/technology/charging-network/bg.png",
    mobileImage: "/assets/neo/technology/charging-network/mobile.png",
  },
  shepherdSection: {
    eyebrow: "Shepherd App",
    title: "Your vehicle in your pocket.",
  },
  contactSection: {
    eyebrow: "GET IN TOUCH",
    title: "Talk to our team.",
    description:
      "Book a test drive, check pricing, or speak with our fleet specialists.",
  },
  seo: {
    metaTitle: "NEO Technology | Technology that works for your day",
    metaDescription:
      "Every part of Neo is built to help you drive, earn and worry less.",
    keywords: "neo technology, euler neo, electric three wheeler technology, shepherd app",
  },
};
