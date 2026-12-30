import { Metadata } from "next";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import DealerLocatorHero from "@/components/sections/DealerLocatorHero";
import DealerOpportunityBanner from "@/components/sections/DealerOpportunityBanner";
import SiteFooter from "@/components/sections/chrome/SiteFooter";
import DealerContactSection from "@/components/sections/DealerContactSection";
import {
  getDealerLocatorPageData,
  getDealers,
  mapDealerLocatorHeroProps,
} from "@/lib/strapi/client";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getDealerLocatorPageData();
  return buildPageMetadata({
    title: "Find an Euler Motors Dealer",
    description:
      "Find an Euler Motors showroom or authorised dealer near you. Explore electric vehicles and connect with our sales team.",
    canonicalPath: "/dealer-locator",
    seo: data?.seo,
    keywords: "euler dealer locator, euler service center, ev charging station, euler motors showroom",
  });
}

export default async function DealerLocatorPage() {
  const [data, dealers] = await Promise.all([getDealerLocatorPageData(), getDealers()]);

  const heroProps = mapDealerLocatorHeroProps(data?.hero, { dealers }, data?.pageHero);

  return (
    <>
      <SiteNavbar />
      <main className="overflow-clip">
        <DealerLocatorHero variant="dealer" {...heroProps} />
        <DealerOpportunityBanner />
        <DealerContactSection {...data?.contactSection} />
      </main>
      <SiteFooter />
    </>
  );
}
