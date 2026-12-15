import { Metadata } from "next";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import AboutHero from "@/components/sections/AboutHero";
import AboutEuler from "@/components/sections/AboutEuler";
import AboutBelief from "@/components/sections/AboutBelief";
import Timeline from "@/components/sections/Timeline";
import Factory from "@/components/sections/Factory";
import Leadership from "@/components/sections/Leadership";
import PartnersInvestors from "@/components/sections/PartnersInvestors";
import Recognition from "@/components/sections/Recognition";
import AboutEsG from "@/components/sections/AboutEsG";
import AboutReports from "@/components/sections/AboutReports";
import Hiring from "@/components/sections/Hiring";
import ContactSection from "@/components/sections/ContactSection";
import ChargingStationFaq from "@/components/sections/ChargingStationFaq";
import SiteFooter from "@/components/sections/chrome/SiteFooter";
import {
  getAboutPageData,
  getAwards,
  getEsgReports,
  getLeadershipMembers,
  getTimelineMilestones,
  mediaUrl,
} from "@/lib/strapi/client";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getAboutPageData();
  const seo = data?.seo;
  const title = seo?.metaTitle || "About Euler Motors | Our Story";
  const description =
    seo?.metaDescription ||
    "Discover Euler Motors and its vision for transforming commercial mobility through electric vehicles, innovation and technology.";
  const shareImageUrl = seo?.shareImage ? mediaUrl(seo.shareImage) : "";

  return {
    title,
    description,
    keywords: seo?.keywords || "",
    openGraph: {
      title,
      description,
      ...(shareImageUrl
        ? {
          images: [
            {
              url: shareImageUrl,
              ...(seo?.shareImage?.alternativeText ? { alt: seo.shareImage.alternativeText } : {}),
              ...(seo?.shareImage?.width ? { width: seo.shareImage.width } : {}),
              ...(seo?.shareImage?.height ? { height: seo.shareImage.height } : {}),
            },
          ],
        }
        : {}),
    },
    ...(shareImageUrl
      ? {
        twitter: {
          card: "summary_large_image",
          title,
          description,
          images: [shareImageUrl],
        },
      }
      : {}),
    ...(seo?.preventIndexing
      ? {
        robots: {
          index: false,
          follow: false,
        },
      }
      : {}),
  };
}

export default async function AboutPage() {
  const [data, milestones, members, awards, reports] = await Promise.all([
    getAboutPageData(),
    getTimelineMilestones(),
    getLeadershipMembers(),
    getAwards(),
    getEsgReports(),
  ]);

  const faqItems = (data?.faqSection?.faqs?.length
    ? data.faqSection.faqs
    : data?.faqs?.length
      ? data.faqs
      : data?.faqSection?.items
  )?.map((item) => ({
    question: item.question,
    answer: item.answer,
    category: item.category,
  }));

  const timelineMilestones = [...(data?.timelineSection?.milestones?.length
    ? data.timelineSection.milestones
    : milestones
  )].sort((a, b) => (a.year ?? 0) - (b.year ?? 0));

  const recognitionAwards = data?.recognitionSection?.awards?.length
    ? data.recognitionSection.awards
    : awards;

  // Leadership members come from the About page relation; fall back to the
  // collection fetch when the relation is empty or Strapi is unavailable.
  const leadershipMembers = data?.leadershipMembers?.length
    ? data.leadershipMembers
    : members;

  return (
    <>
      <SiteNavbar />
      <main className="overflow-clip">
        <AboutHero data={data?.hero} />
        <AboutEuler data={data?.eulerSection} />
        <AboutBelief data={data?.beliefSection} />
        <Timeline sectionData={data?.timelineSection} milestones={timelineMilestones} />
        <Factory data={data?.factorySection} />
        <Leadership sectionData={data?.leadershipSection} members={leadershipMembers} />
        <PartnersInvestors data={data?.partnersSection} />
        <Recognition sectionData={data?.recognitionSection} awards={recognitionAwards} />
        <AboutEsG data={data?.esgSection} />
        {/* <AboutReports sectionData={data?.reportsSection} reports={reports} /> */}
        <Hiring data={data?.hiringSection} />
        <ContactSection
          eyebrow={data?.contactSection?.eyebrow}
          title={data?.contactSection?.title}
          description={data?.contactSection?.description}
          phone={data?.contactSection?.phone}
          email={data?.contactSection?.email}
          image={data?.contactSection?.image ? mediaUrl(data.contactSection.image) : undefined}
          form={data?.contactSection?.form}
        />
        <ChargingStationFaq
          eyebrow={data?.faqSection?.eyebrow}
          title={data?.faqSection?.title}
          items={faqItems}
          image={data?.faqSection?.image}
        />
      </main>
      <SiteFooter />
    </>
  );
}
