import type { StrapiNeoHomePageData } from "@/types/strapi";

export const DEFAULT_NEO_HOME_PAGE: StrapiNeoHomePageData = {
  hero: {
    eyebrow: "NEO BY EULER",
    title: "More trips. Less kharcha.",
    subtitle:
      "Meet NEO by Euler. Electric three-wheelers designed around real drives, lower running costs and everyday work.",
    proofValue: "200+ km",
    proofLabel: "RealRange™ on a single charge",
    cta: {
      label: "Book a test drive",
      href: "#contact",
    },
    desktopImage: "/assets/neo/main-image/hero-bg-figma.png",
    mobileImage: "/assets/neo/main-image/hero-bg-figma.png",
    stats: [
      { value: "200+ Km", label: "RealRange™" },
      { value: "3.5 Hrs", label: "0 to full charge" },
      { value: "5 Yrs", label: "Vehicle warranty" },
      { value: "D+3", label: "Seating" },
      { value: "13% more", label: "Thick Metal Body" },
    ],
  },
  aboutSection: {
    eyebrow: "ABOUT NEO",
    title: "Built for drivers on the road.",
    description:
      "Neo is Euler Motors' EV brand for drivers on the road. Each vehicle is designed for their routes and work to help them earn more.",
    cta: {
      label: "Explore Neo",
      href: "/neo/about",
    },
  },
  technologySection: {
    eyebrow: "TECHNOLOGY",
    title: "Your vehicle tells you what's happening.",
    description:
      "No manuals, no guessing. Everything you need to know sits on your phone and on your dashboard.",
    cards: [
      {
        tag: "SHEPHERD APP",
        title: "Track your vehicle from your phone",
        description: "Live location, battery, trip history and anti-theft alerts.",
        image: "/assets/technology-page/know-your-vehicle/vehicle-shepherd-desktop.png",
      },
      {
        tag: "XAVIER™ CLUSTER",
        title: "See speed, charge and distance at a glance",
        description: "See speed, charge and distance at a glance",
        image: "/assets/technology-page/know-your-vehicle/vehicle-cluster.png",
      },
      {
        tag: "BUILT FOR OUR ROADS",
        title: "0.8mm metal body. 13% thicker.",
        description: "Hill assist for smoother climbs with heavy loads.",
        image: "/assets/technology-page/know-your-vehicle/vehicle-body.png",
      },
      {
        tag: "BATTERY & CHARGING",
        title: "Charge with a 16-amp socket.",
        description: "Charge from zero to full in about 3.5 hours.",
        image: "/assets/technology-page/know-your-vehicle/vehicle-charging-desktop.png",
      },
    ],
  },
  savingsCalculator: {
    eyebrow: "Savings calculator",
    title: "Calculate your savings",
    defaultDailyKm: 80,
    defaultYears: 3,
  },
  howItWorksSection: {
    eyebrow: "HOW IT WORKS",
    title: "A day with Neo.",
    steps: [
      {
        title: "Choose your Neo",
        description:
          "Choose the vehicle for your route: HiRANGE for long days, HiCITY for city trips.",
        image: "/assets/neo/how-it-works/step-1.png",
      },
      {
        title: "Charge and go",
        description: "Charge at home or while out. Full in about 3.5 hours.",
        image: "/assets/neo/how-it-works/step-2.png",
      },
      {
        title: "Track your day",
        description:
          "View your vehicle, trips, and battery on your phone. Stay informed before anyone else.",
        image: "/assets/neo/how-it-works/step-3.png",
      },
      {
        title: "Keep earning",
        description:
          "Worry less about your vehicle. Doorstep servicing takes 30 minutes to 2 hours.",
        image: "/assets/neo/how-it-works/step-4.png",
      },
    ],
  },
  primeBanner: {
    eyebrow: "EULER PRIME",
    title: "Your vehicle stays on the road.",
    description:
      "Doorstep service, battery warranty and roadside support built for drivers who cannot afford downtime.",
    cta: {
      label: "Explore service",
      href: "/service-centers",
    },
  },
  roadStoriesSection: {
    eyebrow: "ROAD STORIES",
    title: "Hear from drivers on the road.",
  },
  enterpriseSection: {
    fleetCard: {
      eyebrow: "FOR FLEETS",
      title: "Power your fleet with Neo",
      cta: { label: "Talk to fleet team", href: "#contact" },
    },
    dealerCard: {
      eyebrow: "DEALERSHIP",
      title: "Partner with Euler Motors",
      cta: { label: "Become a dealer", href: "/dealer-locator" },
    },
  },
  insightsSection: {
    eyebrow: "INSIGHTS",
    title: "Guides and stories for EV owners.",
    ctaLabel: "All stories",
    ctaHref: "/insights",
  },
  contactSection: {
    eyebrow: "GET IN TOUCH",
    title: "Talk to our team.",
    description:
      "Book a test drive, check pricing, or speak with our fleet specialists.",
    phone: "1800 000 0000",
    phoneHours: "9 am to 8 pm Monday to Saturday",
    email: "fleet@eulermotors.com",
    emailSubtitle: "For fleets over 50 vehicles",
    dealerTitle: "Find your nearest dealer",
    dealerSubtitle: "112 locations, 24 states",
  },
  seo: {
    metaTitle: "NEO by Euler | More trips. Less kharcha.",
    metaDescription:
      "Meet NEO by Euler. Electric three-wheelers designed around real drives, lower running costs and everyday work.",
    keywords: "neo by euler, electric three wheeler, euler neo, commercial ev",
  },
};
