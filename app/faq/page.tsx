import type { Metadata } from "next";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import FaqHero from "@/components/sections/faq/FaqHero";
import FaqContent from "@/components/sections/faq/FaqContent";
import FaqQuickHelp from "@/components/sections/faq/FaqQuickHelp";
import ContactSection from "@/components/sections/ContactSection";
import SiteFooter from "@/components/sections/chrome/SiteFooter";
import { getFaqPageData, mediaUrl } from "@/lib/strapi/client";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getFaqPageData();
  const fallbackImage = data?.hero?.image ? mediaUrl(data.hero.image) : undefined;

  return buildPageMetadata({
    title: "Frequently Asked Questions | Euler Motors",
    description:
      "Find answers to the most common questions about Euler Motors electric vehicles, charging, service, warranty, and privacy policies.",
    canonicalPath: "/faq",
    seo: data?.seo,
    fallbackImage,
  });
}

export default async function FaqPage() {
  const data = await getFaqPageData();

  return (
    <>
      <SiteNavbar />
      <main className="overflow-clip">
        <FaqHero data={data?.hero} />
        <FaqContent data={data?.faqsSection} />
        <FaqQuickHelp data={data?.quickHelpSection} />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
