import type {
  StrapiAboutPageData,
  StrapiAward,
  StrapiEsgReport,
  StrapiLeadershipMember,
  StrapiTimelineMilestone,
} from "@/types/strapi";

export const DEFAULT_TIMELINE_MILESTONES: StrapiTimelineMilestone[] = [
  {
    year: 2018,
    title: "India's first Li-ion-powered electric cargo 3W.",
    description:
      "Founded and launched India's first commercial L3 electric cargo 3W with a Li-ion battery. Established an in-house R&D centre for battery, mechanical, electronics and electrical systems.",
    badges: ["L3 Electric Cargo 3W", "Li-ion Battery", "In-house R&D"],
    desktopImage: "/assets/timeline/timeline-1.png",
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    isActive: true,
    order: 1,
  },
  {
    year: 2019,
    title: "Building the foundation for nationwide expansion.",
    description:
      "Began production, set up over 100 charging points and the first showroom. Expanded the fleet to over 170 L3 cargo EVs.",
    badges: ["100+ Charging Points", "First Showroom", "170+ L3 Cargo EVs"],
    desktopImage: "/assets/timeline/timeline-3.png",
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    isActive: true,
    order: 2,
  },
  {
    year: 2020,
    title: "India's first liquid-cooled fast-charging battery for L5 cargo EVs.",
    description:
      "Deployed over 200 L3 vehicles and developed India's first liquid-cooled battery for L5 cargo EVs with fast charging. Gained the trust of leading clients like BigBasket and Flipkart.",
    badges: ["200+ L3 Vehicles", "Liquid-cooled Battery", "Fast Charging"],
    desktopImage: "/assets/timeline/timeline-1.png",
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    isActive: true,
    order: 3,
  },
  {
    year: 2021,
    title: "Introducing India's highest-payload 3W.",
    description:
      "Launched HiLoad with a 688 kg payload, introduced India's first DC fast-charging system for commercial EVs and won EV of the Year at the Apollo CV Awards.",
    badges: ["688 kg Payload", "DC Fast Charging", "Apollo CV Awards"],
    desktopImage: "/assets/timeline/timeline-3.png",
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    isActive: true,
    order: 4,
  },
  {
    year: 2022,
    title: "Taking electric mobility to more cities.",
    description:
      "Started 4W cargo EV development, expanded to 10 cities with the COCO model and launched India's first 3W EV with a 5-year battery warranty. HiLoad's fleet surpassed 1 lakh km in real-world operations.",
    badges: ["10 Cities", "4W Cargo EV Development", "1 Lakh km"],
    desktopImage: "/assets/timeline/timeline-1.png",
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    isActive: true,
    order: 5,
  },
  {
    year: 2023,
    title: "Expanding products, production and reach.",
    description:
      "Launched HiLoad+, started the Palwal factory with a capacity of 25,000–30,000 units and expanded to 32 showrooms across 20 COCO and 12 DODO locations. Became Delhi's market leader by June 2023.",
    badges: ["HiLoad+", "25,000–30,000 Units", "32 Showrooms"],
    desktopImage: "/assets/timeline/timeline-3.png",
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    isActive: true,
    order: 6,
  },
  {
    year: 2024,
    title: "Entering the four-wheeler commercial EV market.",
    description:
      "Entered the 4W commercial EV market with Storm T1500 and LongRange 200, expanded the DODO network to 32 cities and started prototype trials for HiCity, an urban passenger 3W.",
    badges: ["Storm T1500", "LongRange 200", "HiCity Prototype"],
    desktopImage: "/assets/timeline/timeline-1.png",
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    isActive: true,
    order: 7,
  },
  {
    year: 2025,
    title: "Expanding the commercial EV portfolio.",
    description:
      "Launched Turbo EV 1000, described as the world's first affordable 1-tonne EV mini truck, and NEO HiRange. Crossed 20 crore green kilometres across commercial platforms.",
    badges: ["Turbo EV 1000", "NEO HiRange", "20 Crore Green Kilometres"],
    desktopImage: "/assets/timeline/timeline-3.png",
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    isActive: true,
    order: 8,
  },
  {
    year: 2026,
    title: "Strengthening manufacturing and market leadership.",
    description:
      "Inaugurated a dedicated manufacturing facility to expand the 4-wheeler portfolio and achieved a 28% share in the LCV market.",
    badges: ["Manufacturing Facility", "Series E Funding", "28% LCV Market Share"],
    desktopImage: "/assets/timeline/timeline-1.png",
    mobileImage: "/assets/timeline/mobile-timeline-1.png",
    isActive: true,
    order: 9,
  },
];

export const DEFAULT_LEADERSHIP_MEMBERS: StrapiLeadershipMember[] = [
  {
    name: "Tarun",
    slug: "tarun",
    desktopPhoto: "/assets/about-euler/leader-desktop-1.png",
    mobilePhoto: "/assets/about-euler/leader-1-new.png",
    isActive: true,
    order: 1,
  },
  {
    name: "Ravneet",
    slug: "ravneet",
    desktopPhoto: "/assets/about-euler/leader-desktop-2.png",
    mobilePhoto: "/assets/about-euler/leader-3-new.png",
    isActive: true,
    order: 2,
  },
  {
    name: "Swapnil",
    slug: "swapnil",
    desktopPhoto: "/assets/about-euler/leader-desktop-3.png",
    mobilePhoto: "/assets/about-euler/leader-2-new.png",
    isActive: true,
    order: 3,
  },
  {
    name: "Sohil",
    slug: "sohil",
    desktopPhoto: "/assets/about-euler/leader-desktop-4.png",
    mobilePhoto: "/assets/about-euler/leader-4-new.png",
    isActive: true,
    order: 4,
  },
  {
    name: "Milind",
    slug: "milind",
    desktopPhoto: "/assets/about-euler/leader-desktop-5.png",
    mobilePhoto: "/assets/about-euler/leader-3-new.png",
    isActive: true,
    order: 5,
  },
  {
    name: "Sanjeev K.",
    slug: "sanjeev-k",
    desktopPhoto: "/assets/about-euler/leader-desktop-6.png",
    mobilePhoto: "/assets/about-euler/leader-1-new.png",
    isActive: true,
    order: 6,
  },
  {
    name: "Harendra",
    slug: "harendra",
    desktopPhoto: "/assets/about-euler/leader-desktop-7.png",
    mobilePhoto: "/assets/about-euler/leader-5-new.png",
    isActive: true,
    order: 7,
  },
];

export const DEFAULT_AWARDS: StrapiAward[] = [
  {
    year: "2024",
    title: "Commercial EV of the year",
    description: "For moving from one product to a network of dealers and service centres.",
    image: "/assets/awards/desktop-bg-2.png",
    isActive: true,
    order: 1,
  },
  {
    year: "2024",
    title: "Design award, commercial vehicles",
    description: "For moving from one product to a network of dealers and service centres.",
    image: "/assets/awards/desktop-bg-2.png",
    isActive: true,
    order: 2,
  },
  {
    year: "2023",
    title: "Startup of the year, mobility",
    description: "For moving from one product to a network of dealers and service centres.",
    image: "/assets/awards/desktop-bg-2.png",
    isActive: true,
    order: 3,
  },
  {
    year: "2022",
    title: "Innovation in battery engineering",
    description: "For moving from one product to a network of dealers and service centres.",
    image: "/assets/awards/desktop-bg-2.png",
    isActive: true,
    order: 4,
  },
  {
    year: "2021",
    title: "Best last mile vehicle",
    description: "For moving from one product to a network of dealers and service centres.",
    image: "/assets/awards/desktop-bg-2.png",
    isActive: true,
    order: 5,
  },
];

export const DEFAULT_ESG_REPORTS: StrapiEsgReport[] = [
  {
    title: "Annual report.pdf",
    fileSize: "2.4",
    externalUrl: "/products",
    iconVariant: "default",
    isActive: true,
    order: 1,
  },
  {
    title: "Sustainability profile.pdf",
    fileSize: "2.4",
    externalUrl: "/products",
    iconVariant: "default",
    isActive: true,
    order: 2,
  },
  {
    title: "ESG Report.pdf",
    fileSize: "5.4",
    externalUrl: "/products",
    iconVariant: "highlight",
    isActive: true,
    order: 3,
  },
  {
    title: "CSR Report.pdf",
    fileSize: "8.4",
    externalUrl: "/products",
    iconVariant: "default",
    isActive: true,
    order: 4,
  },
];

export const DEFAULT_ABOUT_PAGE: StrapiAboutPageData = {
  hero: {
    eyebrow: "ABOUT EULER MOTORS",
    title: "Driving India’s Electric Future Forward",
    description:
      "Euler Motors is shaping the future of commercial mobility and passenger mobility in India through electric vehicles engineered for performance, reliability and the evolving needs of businesses and commuters.",
    desktopImage: "/assets/about-euler/desktop-bg-new.png",
    mobileImage: "/assets/about-euler/mobile-bg-new.png",
    mobileOverlayImage: "/assets/about-euler/mobile-overlay-new.png",
  },
  eulerSection: {
    eyebrow: "About Euler",
    title: "Engineering electric mobility for Indian businesses.",
    description:
      "Euler Motors designs and builds electric commercial vehicles for India’s cargo and logistics needs, with a focus on performance, reliability and the realities of everyday business operations.",
    cards: [
      {
        badge: "OUR PURPOSE",
        title: "Accelerating electric mobility",
        description:
          "We believe that the future is electric. We build commercial EVs to help accelerate this transition across India.",
        stat: "",
        mobileImage: "/assets/about-euler/card-1-mobile.png",
        desktopImage: "/assets/about-euler/card-1-desktop.png",
      },
      {
        badge: "ENGINEERING & INNOVATION",
        title: "Ideas engineered into action",
        description:
          "Our focus on engineering and innovation is reflected in more than 50 patents filed.",
        stat: "",
        mobileImage: "/assets/about-euler/card-2-mobile.png",
        desktopImage: "/assets/about-euler/card-2-desktop.png",
      },
      {
        badge: "OUR APPROACH",
        title: "Made for India, from India",
        description:
          "We are focused on advancing electric commercial mobility with vehicles developed for the Indian market.",
        stat: "",
        mobileImage: "/assets/about-euler/card-3-mobile.png",
        desktopImage: "/assets/about-euler/card-3-desktop.png",
      },
      {
        badge: "OUR PEOPLE",
        title: "Driven by the people behind the progress",
        description:
          "A team of 100+ members works towards advancing Euler Motors' electric mobility vision.",
        stat: "",
        mobileImage: "/assets/about-euler/card-1-mobile.png",
        desktopImage: "/assets/about-euler/card-1-desktop.png",
      },
      {
        badge: "OUR PROGRESS",
        title: "From belief to vehicles on the road",
        description:
          "With 1,000+ EVs on the road, Euler's electric mobility vision is taking shape in the real world.",
        stat: "",
        mobileImage: "/assets/about-euler/card-2-mobile.png",
        desktopImage: "/assets/about-euler/card-2-desktop.png",
      },
      {
        badge: "OUR BACKING",
        title: "A vision backed by conviction",
        description:
          "Leading global investors back Euler Motors' vision for electric mobility and its ambition to accelerate adoption.",
        stat: "",
        mobileImage: "/assets/about-euler/card-3-mobile.png",
        desktopImage: "/assets/about-euler/card-3-desktop.png",
      },
    ],
  },
  beliefSection: {
    eyebrow: "Customers",
    mobileEyebrow: "Our Belief",
    title: "Commercial mobility, shaped by real-world needs",
    description:
      "Every delivery business faces different demands. From navigating Indian roads to managing operating costs, Euler Motors focuses on the challenges that matter to the people who depend on their vehicles every day.",
    cards: [
      {
        title: "Built around the demands of daily business",
        image: "/assets/about-euler/belief-card-1.png",
      },
      {
        title: "Ready for India's road conditions",
        image: "/assets/about-euler/belief-card-2.png",
      },
      {
        title: "Customer insights shape what comes next",
        image: "/assets/about-euler/belief-card-3.png",
      },
      {
        title: "Performance that meets the demands of the job",
        image: "/assets/about-euler/belief-card-4.png",
      },
    ],
  },
  timelineSection: {
    eyebrow: "Timeline",
    title: "Milestones that shaped Euler",
    description:
      "Since 2018, Euler Motors has been shaping the future of Indian commercial mobility through product innovation, technological breakthroughs and expansion.",
  },
  factorySection: {
    eyebrow: "How we build",
    title: "Inside Our Factory",
    description:
      "Take a closer look at how Euler vehicles are engineered, built and tested to meet the demands of everyday business operations.",
    cta: {
      label: "Learn about our technology",
      href: "/technology",
      variant: "primary",
    },
    desktopImage: "/assets/factory/desktop-bg.png",
    mobileImage: "/assets/factory/mobile-bg.png",
  },
  leadershipSection: {
    eyebrow: "OUR LEADERSHIP",
    title: "Meet the Leaders Shaping Euler",
  },
  partnersSection: {
    eyebrow: "Partners and investors",
    title: "Building the Future, Together",
    partners: [
      { name: "QRG", logoUrl: "/assets/partners-investors/qrg.webp", width: 80, desktopWidth: 224 },
      { name: "Moglix", logoUrl: "/assets/partners-investors/moglix.webp", width: 64, desktopWidth: 180 },
      { name: "JETTY Ventures", logoUrl: "/assets/partners-investors/jetty.webp", width: 59, desktopWidth: 164 },
      { name: "BLUME", logoUrl: "/assets/partners-investors/blume.webp", width: 59, desktopWidth: 164 },
      { name: "GIC", logoUrl: "/assets/partners-investors/gic.webp", width: 59, desktopWidth: 164 },
    ],
  },
  recognitionSection: {
    eyebrow: "Recognition",
    title: "Milestones Worth Celebrating",
    image: "/assets/awards/desktop-bg.png",
  },
  esgSection: {
    eyebrow: "Esg in Action",
    title: "Building a Better Tomorrow",
    description:
      "See how we're creating a positive impact through sustainability, people and responsible business practices.",
    tabs: [
      {
        tabTitle: "Environment",
        headline: "Changing the Way India Moves.",
        summary:
          "Every kilometre driven by Euler Motors contributes to reducing diesel consumption and the environmental impact of commercial transportation.",
        image: "/assets/about-euler/esg-photo.png",
        stats: [
          { value: "625M+", unit: "km", label: "Driven electric" },
          { value: "24,000+", unit: "", label: "EVs on road" },
          { value: "84M+", unit: "", label: "Carbon emissions impact*" },
        ],
        cards: [
          {
            number: "01",
            title: "Emissions cut at the source",
            description:
              "Every Euler on a route takes a diesel vehicle off it. Four hundred and eighty million kilometres so far, none of them burning fuel.",
          },
          {
            number: "02",
            title: "A second life for every pack",
            description:
              "Packs come back to us at the end of their vehicle life. Cells that still hold charge go to stationary storage, the rest go to a licensed recycler.",
          },
          {
            number: "03",
            title: "A plant that uses less to build more",
            description:
              "Rooftop solar, LED retrofits and a rebuilt compressed-air system cut the energy used for every vehicle we assemble.",
          },
        ],
      },
      {
        tabTitle: "People",
        headline: "Safer workdays on the factory floor and out on the road.",
        summary:
          "We design commercial EVs for driver ergonomics, lower cabin heat and vibration, and invest in continuous training across every plant and service depot.",
        image: "/assets/about-euler/esg-photo.png",
        stats: [
          { value: "625M+", unit: "km", label: "Driven electric" },
          { value: "24,000+", unit: "", label: "EVs on road" },
          { value: "84M+", unit: "", label: "Carbon emissions impact*" },
        ],
        cards: [
          {
            number: "01",
            title: "Built for all-day driver comfort",
            description:
              "Zero engine vibration, reduced cabin noise and intuitive controls help commercial drivers finish long shifts with less fatigue.",
          },
          {
            number: "02",
            title: "Skilling EV technicians across India",
            description:
              "Hands-on high-voltage safety and diagnostics certification programs prepare service teams across every region.",
          },
          {
            number: "03",
            title: "Safe, inclusive manufacturing hubs",
            description:
              "Ergonomic assembly stations, air quality monitoring and workplace health support keep our teams protected.",
          },
        ],
      },
      {
        tabTitle: "Governance",
        headline: "Accountability across engineering, sourcing and compliance.",
        summary:
          "From AIS-156 certified battery packs to transparent supplier audits, every Euler vehicle is backed by measurable quality and safety standards.",
        image: "/assets/about-euler/esg-photo.png",
        stats: [
          { value: "625M+", unit: "km", label: "Driven electric" },
          { value: "24,000+", unit: "", label: "EVs on road" },
          { value: "84M+", unit: "", label: "Carbon emissions impact*" },
        ],
        cards: [
          {
            number: "01",
            title: "Certified battery safety",
            description:
              "Multi-layer thermal management and cell-level telemetry exceed mandatory safety norms on every production pack.",
          },
          {
            number: "02",
            title: "Responsible supply chain",
            description:
              "Vendor compliance reviews track material traceability, ethical labour standards and local component sourcing.",
          },
          {
            number: "03",
            title: "Transparent fleet reporting",
            description:
              "Annual ESG disclosures and telematics-backed sustainability metrics keep customers and investors informed.",
          },
        ],
      },
    ],
  },
  reportsSection: {
    eyebrow: "Reports and disclosures",
    title: "ESG Reports & Policies",
    image: "/uploads/Futuristic_Eco_City_Progress_Panorama_23c85a9b68.png",
    viewAllCta: {
      label: "View All",
      href: "/products",
      variant: "secondary",
    },
  },
  hiringSection: {
    eyebrow: "Join the journey",
    title: "Build the Future of Mobility with Us.",
    description:
      "Be part of a team that's rethinking electric mobility and building solutions for India's evolving transportation needs.",
    cta: {
      label: "Explore Career Opportunities",
      href: "/careers",
      variant: "primary",
    },
    desktopImage: "/assets/hiring/desktop-bg-new.png",
    mobileImage: "/assets/hiring/mobile-bg-new.png",
  },
  contactSection: {
    eyebrow: "NEXT STEP",
    title: "Ready to make the switch?",
    description:
      "Tell us about your business. We’ll help you find the right Euler vehicle for your daily runs.",
    form: {
      heading: "What are you looking for?",
      tabs: [
        { tabTitle: "Test drive", ctaLabel: "Submit enquiry" },
        { tabTitle: "Price enquiry", ctaLabel: "Submit enquiry" },
        { tabTitle: "Fleet solutions", ctaLabel: "Submit enquiry" },
      ],
    },
  },
  seo: {
    metaTitle: "About Euler Motors | Our Story",
    metaDescription:
      "Discover Euler Motors and its vision for transforming commercial mobility through electric vehicles, innovation and technology.",
    keywords:
      "about euler motors, euler motors leadership, commercial ev india, euler factory, euler esg",
  },
};

