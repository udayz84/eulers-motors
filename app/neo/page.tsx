import type { Metadata } from "next";
import NeoHome from "./NeoHome";
import { getNeoHomePageData, mediaUrl } from "@/lib/strapi/client";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getNeoHomePageData();
  const heroImage = data?.hero?.desktopImage
    ? mediaUrl(data.hero.desktopImage, "/assets/neo/main-image/hero-bg-figma.png")
    : "/assets/neo/main-image/hero-bg-figma.png";

  return buildPageMetadata({
    title: "NEO by Euler | More trips. Less kharcha.",
    description:
      "Meet NEO by Euler. Electric three-wheelers designed around real drives, lower running costs and everyday work.",
    canonicalPath: "/neo",
    seo: data?.seo,
    siteName: "NEO by Euler",
    fallbackImage: heroImage,
  });
}

export default async function NeoPage() {
  const data = await getNeoHomePageData();
  return <NeoHome data={data} />;
}
