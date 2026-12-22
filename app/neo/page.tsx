import type { Metadata } from "next";
import NeoHome from "./NeoHome";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "NEO by Euler | More trips. Less kharcha.",
  description:
    "Meet NEO by Euler. Electric three-wheelers designed around real drives, lower running costs and everyday work.",
  canonicalPath: "/neo",
  siteName: "NEO by Euler",
  fallbackImage: "/assets/neo/main-image/hero-bg-figma.png",
});

export default function NeoPage() {
  return <NeoHome />;
}
