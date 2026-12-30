import { Metadata } from "next";
import SiteNavbar from "@/components/sections/chrome/SiteNavbar";
import SiteFooter from "@/components/sections/chrome/SiteFooter";
import CareersClientView from "@/components/sections/careers/CareersClientView";
import { getCareersPageData, getCareerPositions, mediaUrl } from "@/lib/strapi/client";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getCareersPageData();
  const fallbackImage = data?.hero?.desktopImage ? mediaUrl(data.hero.desktopImage) : undefined;

  return buildPageMetadata({
    title: "Euler Motors Careers",
    description:
      "Explore career opportunities at Euler Motors and help shape the future of electric commercial mobility in India.",
    canonicalPath: "/careers",
    seo: data?.seo,
    fallbackImage,
  });
}

export default async function CareersPage() {
  const [data, positions] = await Promise.all([
    getCareersPageData(),
    getCareerPositions(),
  ]);

  return (
    <>
      <SiteNavbar />
      <main className="overflow-clip">
        <CareersClientView data={data} positions={positions} />
      </main>
      <SiteFooter />
    </>
  );
}
