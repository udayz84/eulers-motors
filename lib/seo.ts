import type { Metadata } from "next";
import type { StrapiSEO } from "@/types/strapi";
import { mediaUrl } from "@/lib/strapi/client";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  "https://www.eulermotors.com";

export const DEFAULT_OG_IMAGE = {
  url: "/images/hero_desktop_clean.webp",
  width: 2880,
  height: 1598,
  alt: "Euler Motors electric commercial vehicles",
};

export interface PageMetadataOptions {
  title: string;
  description: string;
  canonicalPath: string;
  seo?: StrapiSEO;
  keywords?: string;
  fallbackImage?: string | { url: string; alt?: string; width?: number; height?: number };
  siteName?: string;
  type?: "website" | "article";
  publishedTime?: string;
}

/**
 * Builds consistent Next.js Metadata including canonical URL, Open Graph,
 * Twitter card, keywords, and optional robots directives from Strapi SEO.
 */
export function buildPageMetadata({
  title,
  description,
  canonicalPath,
  seo,
  keywords,
  fallbackImage,
  siteName = "Euler Motors",
  type = "website",
  publishedTime,
}: PageMetadataOptions): Metadata {
  const resolvedTitle = seo?.metaTitle || title;
  const resolvedDescription = seo?.metaDescription || description;
  const resolvedKeywords = seo?.keywords || keywords || "";

  const shareImageUrl = seo?.shareImage ? mediaUrl(seo.shareImage) : "";
  const resolvedFallback =
    typeof fallbackImage === "string"
      ? { url: fallbackImage, alt: resolvedTitle }
      : fallbackImage;

  const ogImage = shareImageUrl
    ? {
        url: shareImageUrl,
        alt: seo?.shareImage?.alternativeText || resolvedTitle,
        ...(seo?.shareImage?.width ? { width: seo.shareImage.width } : {}),
        ...(seo?.shareImage?.height ? { height: seo.shareImage.height } : {}),
      }
    : resolvedFallback?.url
      ? {
          url: resolvedFallback.url,
          alt: resolvedFallback.alt || resolvedTitle,
          ...(resolvedFallback.width ? { width: resolvedFallback.width } : {}),
          ...(resolvedFallback.height ? { height: resolvedFallback.height } : {}),
        }
      : {
          ...DEFAULT_OG_IMAGE,
          alt: resolvedTitle,
        };

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    ...(resolvedKeywords ? { keywords: resolvedKeywords } : {}),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type,
      locale: "en_IN",
      siteName,
      url: canonicalPath,
      title: resolvedTitle,
      description: resolvedDescription,
      images: [ogImage],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [ogImage.url],
    },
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
