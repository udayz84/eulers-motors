import { StrapiTechnologyPageData } from "@/types/strapi";

/**
 * Offline fallback data for the Technology page (`/technology`) when Strapi CMS
 * is not reachable locally. Keeps `/technology` aligned with the rest of the site's
 * built-in offline fallbacks and matches `cms/scripts/seed-technology-content.js`.
 */
export const DEFAULT_TECHNOLOGY_PAGE: StrapiTechnologyPageData = {
  hero: {
    eyebrow: "EULER TECHNOLOGY",
    title: "Innovation Built for Every Delivery.",
    subtitle:
      "Powering every delivery through precision engineering and purposeful innovation.",
    cta: {
      label: "Book a Test Drive",
      href: "#book-test-drive",
      variant: "primary",
    },
    desktopImage: "/uploads/tech_hero_desktop_88d2a37665.webp",
    mobileImage: "/uploads/tech_hero_mobile_e8b196860a.webp",
    uptimeValue: "50+",
    uptimeUnit: "Patents Filed",
    uptimeDescription:
      "Engineering solutions designed to advance electric mobility in India.",
    philosophyEyebrow: "OUR PHILOSOPHY",
    philosophyTitle: "Technology That Helps You Earn More",
    philosophyDescription:
      "Every technology we build is designed to make your business more efficient, productive and profitable.",
    philosophyCards: [
      {
        title: "Load Optimisation",
        description: "Smart design for better space and load use.",
        icon: "/uploads/tech_philosophy_cost_87aaa2ee99.webp",
      },
      {
        title: "Reliable Every Day",
        description: "Reliable through demanding daily operations.",
        icon: "/uploads/tech_philosophy_downtime_577daaf3f0.webp",
      },
      {
        title: "Smarter Driving",
        description: "More visibility for safer, smarter driving.",
        icon: "/uploads/tech_philosophy_service_7078688082.webp",
      },
    ],
  },
  loadSection: {
    eyebrow: "CORE ENGINEERING",
    title: "Built to carry more, go further.",
    subtitle:
      "Purpose-built electric commercial architecture engineered for Indian roads and everyday payloads.",
    cards: [
      {
        eyebrow: "01 | CHASSIS DESIGN",
        title: "Strength at the Core.",
        description:
          "A strong, stable chassis engineered for optimised vehicle packaging.",
        image: "/uploads/02_TECHNOLOGY_306_u188px_20bd8cbfaa.webp",
      },
      {
        eyebrow: "02 | LIQUID COOLING",
        title: "Temperature. Under Control.",
        description:
          "Liquid cooling manages battery temperature through charge and discharge.",
        image: "/uploads/02_TECHNOLOGY_306_u188px_copy_61e1e4af72.webp",
      },
      {
        eyebrow: "03 | ADAS",
        title: "Added Awareness on Every Drive.",
        description:
          "Depending on the system, driver assistance supports awareness and safety.",
        image: "/uploads/02_TECHNOLOGY_306_u188px_copy_2_e9c09e9d10.webp",
      },
      {
        eyebrow: "04 | SHEPHERD APP",
        title: "See More. Save More.",
        description:
          "Track battery, live locations and service reminders across your fleet.",
        image: "/uploads/shepherd_dashboard_34ad02294a.webp",
      },
      {
        eyebrow: "05 | CHIMERA",
        title: "Connected Through Chimera.",
        description:
          "An integrated digital interface brings in-cabin features together.",
        image: "/uploads/02_TECHNOLOGY_306_u188px_20bd8cbfaa.webp",
      },
      {
        eyebrow: "06 | NIGHT VISION",
        title: "See Beyond the Darkness.",
        description:
          "Night vision improves low-light visibility and helps identify obstacles.",
        image: "/uploads/02_TECHNOLOGY_306_u188px_copy_61e1e4af72.webp",
      },
      {
        eyebrow: "07 | INCREASED TYRE SIZE",
        title: "Designed to Handle the Load.",
        description:
          "Larger tyres support load handling and stability in demanding conditions.",
        image: "/uploads/02_TECHNOLOGY_306_u188px_copy_2_e9c09e9d10.webp",
      },
      {
        eyebrow: "08 | BATTERY INTEGRATION",
        title: "Integrated by Design.",
        description:
          "Chassis-integrated battery design optimises packaging and weight balance.",
        image: "/uploads/02_TECHNOLOGY_306_u188px_20bd8cbfaa.webp",
      },
      {
        eyebrow: "09 | PAYLOAD PERFORMANCE",
        title: "Made for Demanding Loads.",
        description:
          "Engineered to increase load capacity for demanding commercial operations.",
        image: "/uploads/02_TECHNOLOGY_306_u188px_copy_61e1e4af72.webp",
      },
    ],
  },
  indianRoads: {
    eyebrow: "BUILT FOR INDIAN ROADS",
    title: "Built for Indian roads",
    subtitle:
      "From dusty roads to heavy loads, engineered for everyday business.",
    problemLabel: "The problem",
    solutionLabel: "What Euler does",
    cards: [
      {
        condition: "Dust",
        problem: "Dust can affect sensitive electrical components.",
        solution: "IP67-rated battery protection against dust and water.",
        icon: "/uploads/tech_road_dust_a3287efe33.webp",
      },
      {
        condition: "Rain",
        problem: "Waterlogged roads challenge everyday deliveries.",
        solution:
          "Water-wading capability of up to 420 mm on Storm EV LongRange 200.",
        icon: "/uploads/tech_road_rain_66478fb18b.webp",
      },
      {
        condition: "Heavy loads",
        problem: "Heavy cargo demands dependable load capacity.",
        solution:
          "Storm EV LongRange 200 and T1500 offer a 1,500 kg payload capacity.",
        icon: "/uploads/tech_road_load_f0c37bb92d.webp",
      },
      {
        condition: "Steep inclines",
        problem: "Steep gradients challenge loaded vehicles.",
        solution:
          "Euler EVs offer gradeability of up to 30%, depending on the model and variant.",
        icon: "/uploads/tech_road_heat_f9706b6d39.webp",
      },
      {
        condition: "Long routes",
        problem: "Limited range can interrupt daily deliveries.",
        solution:
          "Storm EV LongRange 200 delivers a real-world range of 200+ km.",
        icon: "/uploads/tech_road_daily_ec9bca394c.webp",
      },
      {
        condition: "Daily charging",
        problem: "Long charging times can reduce productive hours.",
        solution:
          "Euler EVs support convenient charging through a 3-pin plug with an onboard charger, along with model-specific fast-charging options.",
        icon: "/uploads/tech_road_daily_ec9bca394c.webp",
      },
    ],
  },
  manufacturing: {
    eyebrow: "MANUFACTURING",
    title: "Where Every Vehicle Begins.",
    description:
      "Built at Euler Motors' Palwal manufacturing facility with rigorous quality validation for Indian commercial duty cycles.",
    mainImage: "/assets/technology-page/mfg__imgRectangle1618873364.png",
    mobileImage: "/assets/factory/mobile-bg.png",
    videoBadgeLabel: "Palwal Factory",
    videoBadgeTag: "MANUFACTURING",
  },
  knowVehicle: {
    eyebrow: "KNOW YOUR VEHICLE",
    title: "Know Your Vehicle Better",
    subtitle:
      "Understand what each component does and how it supports your everyday operations.",
    vehicleImage: "/uploads/tech_kv_diagram_dbac8a298e.webp",
    whatIsItLabel: "WHAT IS IT",
    whyMatterLabel: "WHY DOES IT MATTER",
    businessMeaningLabel: "WHAT IT MEANS FOR YOUR BUSINESS",
    parts: [
      {
        partName: "Motor",
        title: "Power that moves every load.",
        whatIsIt:
          "The motor converts electrical energy into mechanical power to drive your vehicle.",
        whyDoesItMatter:
          "High torque helps deliver pulling power, even with a load onboard.",
        businessMeaning:
          "Reliable power delivery for demanding routes and everyday operations.",
      },
      {
        partName: "Battery",
        title: "Capacity built for longer operations",
        whatIsIt:
          "A lithium-ion battery that stores and supplies energy to your vehicle.",
        whyDoesItMatter:
          "Battery capacity and performance influence your vehicle’s driving range.",
        businessMeaning:
          "Plan deliveries with a range suited to your daily operations.",
      },
      {
        partName: "Charging",
        title: "Get charged. Get moving.",
        whatIsIt:
          "A charging system that powers up your vehicle’s battery.",
        whyDoesItMatter:
          "Charging time and connector compatibility influence how you plan your vehicle’s operating schedule.",
        businessMeaning:
          "Choose charging options that fit your routes and working hours.",
      },
      {
        partName: "Infotainment system",
        title: "Guidance and entertainment on every route.",
        whatIsIt:
          "A 10.2-inch Chimera screen with navigation, diagnostics and entertainment.",
        whyDoesItMatter:
          "Access navigation and connected features through an integrated infotainment system.",
        businessMeaning:
          "Stay informed on the route and connected on the go.",
      },
      {
        partName: "Night vision",
        title: "See more, even after sunset.",
        whatIsIt:
          "A night vision system with HD imaging and automatic adjustment.",
        whyDoesItMatter:
          "Helps drivers see and respond better in low-light conditions.",
        businessMeaning: "Support visibility during night-time operations.",
      },
      {
        partName: "ADAS",
        title: "Added awareness on every drive.",
        whatIsIt:
          "An advanced driver assistance system with five safety features.",
        whyDoesItMatter:
          "Real-time alerts and hazard detection help drivers stay alert.",
        businessMeaning:
          "Added assistance across busy roads and tight routes.",
      },
      {
        partName: "Shepherd App",
        title: "Your entire fleet, one screen.",
        whatIsIt:
          "A fleet management platform that connects you with your vehicles.",
        whyDoesItMatter:
          "Monitor battery levels, live location and service reminders.",
        businessMeaning:
          "Plan smarter and manage fleet operations with better visibility.",
      },
    ],
  },
  chargingSection: {
    eyebrow: "CHARGING",
    title: "Charge Right. Drive with Confidence.",
    subtitle:
      "Flexible home and public fast-charging options built to keep your fleet moving.",
    home: {
      label: "Home",
      image: "/uploads/tech_charging_showcase_fddc0bd107.webp",
      dos: [
        { text: "Use the onboard charging option specified for your Euler vehicle." },
        { text: "Check your vehicle's charging specifications before connecting." },
        { text: "Follow the recommended charging method for your model." },
      ],
      donts: [
        { text: "Don't use a charging setup incompatible with your vehicle." },
        { text: "Don't assume every Euler model has the same charging configuration." },
        { text: "Don't use a connector that isn't supported by your vehicle." },
      ],
    },
    public: {
      label: "Public",
      image: "/uploads/tech_charging_showcase_fddc0bd107.webp",
      dos: [
        { text: "Use CCS2 or GB/T, depending on your vehicle model." },
        { text: "Check connector compatibility before choosing a charging point." },
        { text: "Locate compatible charging points before planning your journey." },
      ],
      donts: [
        { text: "Don't use connectors unsupported by your vehicle." },
        { text: "Don't force an incompatible connector into the charging port." },
        { text: "Don't assume all public charging points support your vehicle." },
      ],
    },
    actionTiles: [
      {
        title: "Find a Charging Station",
        subtitle: "6,000+ compatible charging points PAN India",
        href: "/charging-stations",
        iconType: "station",
      },
      {
        title: "Use the Shepherd App",
        subtitle: "Locate stations and track charging live",
        href: "https://play.google.com/store/apps/details?id=com.euler.shepherdlite",
        iconType: "app",
      },
    ],
    dosTitle: "Do's",
    dontsTitle: "Don'ts",
  },
  faqSection: {
    eyebrow: "FAQ",
    title: "Technology questions, answered.",
    subtitle:
      "Everything you need to know about Euler Motors' battery, charging, and connected fleet technology.",
    allCategoryLabel: "All",
    image: "/uploads/tech_faq_support_444e4c7b86.webp",
    items: [
      {
        question: "How does liquid cooling help in Indian summers?",
        answer:
          "Active liquid cooling regulates cell temperatures during charging and high-load driving, helping maintain consistent range and battery life across extreme weather.",
        category: "Battery",
      },
      {
        question: "Are Euler EV batteries dust and water resistant?",
        answer:
          "Yes, Euler battery packs feature IP67-rated protection against dust and water ingress for reliable monsoon and everyday commercial operation.",
        category: "Battery",
      },
      {
        question: "What can I track with the Shepherd App?",
        answer:
          "You can track live vehicle location, trip history, charging status, vehicle health, service alerts, driver analytics, and digital lock controls from one dashboard.",
        category: "Shepherd App",
      },
    ],
  },
  shepherdSection: {
    eyebrow: "SHEPHERD APP",
    title: "Manage Your Entire Fleet in One Place.",
    subtitle:
      "Track vehicles, monitor battery levels, manage trips and stay updated on charging and service, all from one dashboard.",
    appImage: "/uploads/shepherd_dashboard_34ad02294a.webp",
    cta: {
      label: "Download the App",
      href: "https://play.google.com/store/apps/details?id=com.euler.shepherdlite",
      variant: "primary",
    },
    secondaryCta: {
      label: "See How It Works",
      href: "#book-test-drive",
      variant: "outline",
    },
    features: [
      {
        title: "Live Tracking",
        description:
          "Know where every vehicle is, updated every ten seconds.",
        icon: "/uploads/shep_live_tracking_04411d75a3.webp",
      },
      {
        title: "Trip History",
        description:
          "Review every trip, stop and time on site, per driver.",
        icon: "/uploads/shep_trip_history_e85e340b86.webp",
      },
      {
        title: "Charging Status",
        description:
          "Check what’s charging, how far along, and when it’s done.",
        icon: "/uploads/shep_charging_status_c74b128a18.webp",
      },
      {
        title: "Vehicle Health",
        description:
          "Stay informed with vehicle performance and maintenance alerts.",
        icon: "/uploads/shep_vehicle_health_15e5cb6e57.webp",
      },
      {
        title: "Performance Reports",
        description: "Access reports on vehicle usage and performance.",
        icon: "/uploads/shep_performance_reports_4da656048b.webp",
      },
      {
        title: "Driver Analytics",
        description:
          "Get insights into driver activity and fleet operations.",
        icon: "/uploads/shep_driver_analytics_fc74cc31bf.svg",
      },
      {
        title: "Digilock",
        description:
          "Secure your vehicle with digital locking and access control.",
        icon: "/uploads/shep_digilock_bc0d06cdcc.svg",
      },
      {
        title: "Service Alerts",
        description:
          "Receive timely updates on vehicle servicing and maintenance requirements.",
        icon: "/uploads/shep_service_alerts_0e610aed78.svg",
      },
      {
        title: "Euler Prime",
        description:
          "Access doorstep service and expert support to keep your vehicle running.",
        icon: "/uploads/shep_euler_prime_c8ab75fb42.svg",
      },
    ],
  },
  proofSection: {
    eyebrow: "PROOF",
    title: "Why businesses trust Euler.",
    stats: [
      { value: "10,000", unit: "+", label: "Units sold" },
      { value: "52", unit: "Crore+", label: "Kilometres driven" },
      { value: "20", unit: "Crore+", label: "CO₂ emissions saved" },
      { value: "6,000", unit: "+", label: "Compatible charging points" },
    ],
  },
  seo: {
    metaTitle: "EV Technology | Euler Motors",
    metaDescription:
      "Explore Euler Motors' EV technology, intelligent battery systems, connected features and advanced vehicle technologies.",
    keywords:
      "euler motors technology, commercial ev, liquid cooled battery, shepherd app",
  },
};
