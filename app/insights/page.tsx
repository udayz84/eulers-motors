import type { Metadata } from "next";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import SiteFooter from "@/components/sections/chrome/SiteFooter";
import InsightsClientView from "@/components/sections/insights/InsightsClientView";
import { getInsightsPageData, mediaUrl } from "@/lib/strapi/client";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getInsightsPageData();
  const fallbackImage = data?.hero?.image ? mediaUrl(data.hero.image) : undefined;

  return buildPageMetadata({
    title: "Insights | Euler Motors",
    description:
      "Practical thinking about electric commercial mobility, from technology and operations to the business of running a fleet.",
    canonicalPath: "/insights",
    seo: data?.seo,
    fallbackImage,
  });
}

export default async function InsightsPage() {
  const data = await getInsightsPageData();

  return (
    <>
      <SiteNavbar />
      <InsightsClientView data={data} />
      <SiteFooter />
    </>
  );
}
