import { Metadata } from "next";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import DealerLocatorHero from "@/components/sections/DealerLocatorHero";
import PartnersInvestors from "@/components/sections/PartnersInvestors";
import ChargingStationFaq from "@/components/sections/ChargingStationFaq";
import ChargingStationNextStep from "@/components/sections/ChargingStationNextStep";
import SiteFooter from "@/components/sections/chrome/SiteFooter";
import {
  getChargingStations,
  getChargingStationsPageData,
  mapDealerLocatorHeroProps,
} from "@/lib/strapi/client";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getChargingStationsPageData();
  const hero = data?.hero;
  const seo = data?.seo;
  return buildPageMetadata({
    title: hero?.chargingTabTitle || "EV Charging Stations | Euler Motors",
    description:
      hero?.chargingTabSubtitle ||
      "Explore Euler Motors' charging network and find electric vehicle charging stations for convenient and accessible charging.",
    canonicalPath: "/charging-stations",
    seo,
    keywords: "ev charging station, euler fast charge, commercial ev charger, ccs2 charging india",
  });
}

export default async function ChargingStationsPage() {
  const [data, chargingStations] = await Promise.all([
    getChargingStationsPageData(),
    getChargingStations(),
  ]);

  const faqSection = data?.faqSection;
  const heroProps = mapDealerLocatorHeroProps(data?.hero, { chargingStations }, data?.pageHero);
  const faqItems = (faqSection?.faqs?.length
    ? faqSection.faqs
    : data.faqs?.length
      ? data.faqs
      : faqSection?.items
  )?.map((item) => ({
    question: item.question,
    answer: item.answer,
    category: item.category,
  }));

  return (
    <>
      <SiteNavbar />
      <main className="overflow-clip">
        <DealerLocatorHero variant="charging" {...heroProps} />
        <PartnersInvestors
          data={data?.partnersSection}
          title={data?.partnersSection?.title || "Trusted network partners"}
        />
        <ChargingStationFaq
          eyebrow={faqSection?.eyebrow}
          title={faqSection?.title}
          items={faqItems}
          image={faqSection?.image}
        />
        <ChargingStationNextStep data={data?.chargingContactSection} />
      </main>
      <SiteFooter />
    </>
  );
}
