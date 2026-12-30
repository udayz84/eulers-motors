import { Metadata } from "next";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import DealerLocatorHero from "@/components/sections/DealerLocatorHero";
import ServiceNextStep from "@/components/sections/ServiceNextStep";
import ServicePreventiveAdvice from "@/components/sections/ServicePreventiveAdvice";
import PrimeBanner from "@/components/sections/PrimeBanner";
import ServiceInstantChat from "@/components/sections/ServiceInstantChat";
import ChargingStationFaq from "@/components/sections/ChargingStationFaq";
import ServiceGuidelines from "@/components/sections/ServiceGuidelines";
import SiteFooter from "@/components/sections/chrome/SiteFooter";
import {
  getServiceCenters,
  getServiceCentersPageData,
  mapDealerLocatorHeroProps,
  VERIFY_CMS,
} from "@/lib/strapi/client";
import { defaultServiceCentersPageData } from "@/lib/strapi/defaults/service-centers";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getServiceCentersPageData();
  return buildPageMetadata({
    title: data?.hero?.title || "EV Service Centres | Euler Motors",
    description:
      data?.hero?.subtitle ||
      "Find Euler Motors service centres for electric vehicle maintenance, repairs and support. Explore doorstep servicing with Euler Prime.",
    canonicalPath: "/service-centers",
    seo: data?.seo,
    keywords: "euler service center, commercial ev repairs, euler workshop, euler parts",
  });
}

export default async function ServiceCentersPage() {
  const [data, serviceCenters] = await Promise.all([
    getServiceCentersPageData(),
    getServiceCenters(),
  ]);

  const heroProps = mapDealerLocatorHeroProps(undefined, { serviceCenters }, data?.hero);
  const faqItems = (data.faqSection?.faqs?.length
    ? data.faqSection.faqs
    : data.faqs?.length
      ? data.faqs
      : data.faqSection?.items
  )?.map((item) => ({
    question: item.question,
    answer: item.answer,
    category: item.category,
  }));

  return (
    <>
      <SiteNavbar />
      <main className="overflow-clip">
        <DealerLocatorHero variant="service" {...heroProps} />
        <ServiceNextStep data={data.nextStep} />
        <ServicePreventiveAdvice data={data.preventiveAdvice} />
        <PrimeBanner
          isServicePage={true}
          eyebrow="EULER PRIME"
          title={data.primeBanner?.title || defaultServiceCentersPageData.primeBanner?.title}
          description={data.primeBanner?.body || defaultServiceCentersPageData.primeBanner?.body}
          ctaLabel={data.primeBanner?.ctaLabel || defaultServiceCentersPageData.primeBanner?.ctaLabel}
          ctaHref={data.primeBanner?.ctaHref || defaultServiceCentersPageData.primeBanner?.ctaHref}
          features={(data.primeBanner?.stats?.length
            ? data.primeBanner.stats
            : defaultServiceCentersPageData.primeBanner?.stats ?? []
          ).map((s) => ({ value: s.value, label: s.label ?? "" }))}
        />
        <ServiceInstantChat data={data.supportSection} />
        <ChargingStationFaq
          eyebrow={data.faqSection?.eyebrow}
          title={data.faqSection?.title}
          items={faqItems}
          image={data.faqSection?.image}
        />
        <ServiceGuidelines data={data.guidelines} />
      </main>
      <SiteFooter />
    </>
  );
}
