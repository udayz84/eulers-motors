import type { Metadata } from "next";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import SiteFooter from "@/components/sections/chrome/SiteFooter";
import InPressClientView from "@/components/sections/press/InPressClientView";
import { getInPressPageData, mediaUrl } from "@/lib/strapi/client";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getInPressPageData();
  const fallbackImage = data?.hero?.image ? mediaUrl(data.hero.image) : undefined;

  return buildPageMetadata({
    title: "In the News | Euler Motors",
    description:
      "See the latest media coverage, company announcements and industry updates from Euler Motors.",
    canonicalPath: "/in-press",
    seo: data?.seo,
    fallbackImage,
  });
}

export default async function InPressPage() {
  const data = await getInPressPageData();

  return (
    <>
      <SiteNavbar />
      <InPressClientView data={data} />
      <SiteFooter />
    </>
  );
}
