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

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getChargingStationsPageData();
  const hero = data?.hero;
  const seo = data?.seo;
  return {
    title: seo?.metaTitle || hero?.chargingTabTitle || "Find an EV Charging Point Across India",
    description:
      seo?.metaDescription ||
      hero?.chargingTabSubtitle ||
      "1,412 fast charging points across India, with live status on each one.",
    keywords: seo?.keywords || "ev charging station, euler fast charge, commercial ev charger, ccs2 charging india",
  };
}

export default async function ChargingStationsPage() {
  const [data, chargingStations] = await Promise.all([
    getChargingStationsPageData(),
    getChargingStations(),
  ]);

  const faqSection = data?.faqSection;
  const heroProps = mapDealerLocatorHeroProps(data?.hero, { chargingStations }, data?.pageHero);
  const faqItems = (data.faqs?.length ? data.faqs : faqSection?.items)?.map((item) => ({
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
