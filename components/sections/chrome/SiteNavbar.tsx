import Navbar from "@/components/Navbar";
import { getNavbarData, getProductSummaryList, mediaUrl } from "@/lib/strapi/client";

/**
 * Server wrapper for the site navbar — fetches the Strapi `navbar` single type
 * and lightweight product thumbnails (never the full home-page payload).
 */
export default async function SiteNavbar() {
  const [data, products] = await Promise.all([getNavbarData(), getProductSummaryList()]);
  const productImages = Object.fromEntries(
    products
      .map((p) => {
        const href =
          p.slug === "storm-ev-lr200"
            ? "/products/lr200"
            : p.slug === "storm-ev-t1500"
              ? "/products/storm-ev-t1500"
              : p.slug === "turbo-ev-1000"
                ? "/products/turbo-ev-1000"
                : p.slug === "hiload-ev"
                  ? "/products/hiload-ev"
                  : p.productUrl;
        const img = p.image ? mediaUrl(p.image) : "";
        return href && img ? [href, img] : null;
      })
      .filter((entry): entry is [string, string] => Boolean(entry))
  );
  return <Navbar data={data} productImages={productImages} />;
}
