import { Metadata } from "next";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import SiteFooter from "@/components/sections/chrome/SiteFooter";
import CustomerReviews, { ReviewItem } from "@/components/sections/CustomerReviews";
import ContactSection from "@/components/sections/ContactSection";
import TechFaq from "@/components/sections/technology/TechFaq";
import TechHero from "@/components/sections/technology/TechHero";
import TechLoad from "@/components/sections/technology/TechLoad";
import TechIndianRoads from "@/components/sections/technology/TechIndianRoads";
import TechManufacturing from "@/components/sections/technology/TechManufacturing";
import TechKnowVehicle from "@/components/sections/technology/TechKnowVehicle";
import TechCharging from "@/components/sections/technology/TechCharging";
import TechShepherd from "@/components/sections/technology/TechShepherd";
import TechProof from "@/components/sections/technology/TechProof";
import { getTechnologyPageData, mediaUrl } from "@/lib/strapi/client";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getTechnologyPageData();
  const fallbackImage = data?.hero?.desktopImage ? mediaUrl(data.hero.desktopImage) : undefined;

  return buildPageMetadata({
    title: "EV Technology | Euler Motors",
    description:
      "Explore Euler Motors' EV technology, intelligent battery systems, connected features and advanced vehicle technologies.",
    canonicalPath: "/technology",
    seo: data?.seo,
    keywords: "euler motors technology, commercial ev, liquid cooled battery, shepherd app",
    fallbackImage,
  });
}

/**
 * TECHNOLOGY page (Figma 2968:6642) — Single Type powered by Strapi `technology-page`.
 * Sections: hero + philosophy · load · built for Indian roads · manufacturing ·
 * know your vehicle · charging · FAQ · Shepherd app · proof · reviews · contact.
 */
export default async function TechnologyPage() {
  const data = await getTechnologyPageData();

  const reviews: ReviewItem[] | undefined = data.reviewsSection?.reviews?.map((r) => ({
    id: r.id,
    documentId: r.documentId,
    youtubeUrl: r.youtubeUrl || r.videoUrl || undefined,
    customerName: r.customerName,
    roleOrCompany: r.roleOrCompany,
    location: r.location,
    quote: r.quote,
    rating: r.rating,
    savingsMonthly: r.savingsMonthly,
    videoDuration: r.videoDuration,
    storyImage: r.storyImage ? mediaUrl(r.storyImage as any) : undefined,
    overlayImage: r.overlayImage ? mediaUrl(r.overlayImage as any) : undefined,
    avatarImage: r.avatarImage ? mediaUrl(r.avatarImage as any) : undefined,
    video: r.video ? mediaUrl(r.video as any) : undefined,
    videoUrl: r.videoUrl || r.youtubeUrl || undefined,
  }));

  return (
    <>
      <SiteNavbar />
      <main className="overflow-clip">
        <TechHero data={data.hero} />
        <TechLoad data={data.loadSection} />
        <TechIndianRoads data={data.indianRoads} />
        <TechManufacturing data={data.manufacturing} />
        <TechKnowVehicle data={data.knowVehicle} />
        <TechCharging data={data.chargingSection} />
        <TechFaq
          data={{
            ...data.faqSection,
            items: data.faqSection?.faqs?.length
              ? data.faqSection.faqs
              : data.faqs?.length
                ? data.faqs
                : data.faqSection?.items,
          }}
        />
        <TechShepherd data={data.shepherdSection} />
        <TechProof data={data.proofSection} />
        <CustomerReviews
          autoScrollOnMobile={false}
          eyebrow={data.reviewsSection?.eyebrow}
          title={data.reviewsSection?.title}
          description={data.reviewsSection?.description}
          reviews={reviews}
        />
        <ContactSection
          eyebrow={data.contactSection?.eyebrow}
          title={data.contactSection?.title}
          description={data.contactSection?.description}
          phone={data.contactSection?.phone}
          email={data.contactSection?.email}
          image={data.contactSection?.image ? mediaUrl(data.contactSection.image) : undefined}
          form={data.contactSection?.form}
        />
      </main>
      <SiteFooter />
    </>
  );
}
