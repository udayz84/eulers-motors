import type { Metadata } from "next";
import localFont from "next/font/local";
import FloatingWidget from "@/components/FloatingWidget";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";
import "./globals.css";

const manrope = localFont({
  src: "../public/fonts/Manrope-Variable.ttf",
  variable: "--font-manrope",
  display: "swap",
  weight: "200 800",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Electric Commercial Vehicles | Euler Motors",
  description:
    "Explore Euler Motors' electric commercial vehicles in India. Discover electric cargo vehicles built for performance, range and business needs.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Euler Motors",
    title: "Electric Commercial Vehicles | Euler Motors",
    description:
      "Explore Euler Motors' electric commercial vehicles in India. Discover electric cargo vehicles built for performance, range and business needs.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Electric Commercial Vehicles | Euler Motors",
    description:
      "Explore Euler Motors' electric commercial vehicles in India. Discover electric cargo vehicles built for performance, range and business needs.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="font-sans antialiased">
        {/* Tablet scale-to-fit — set BEFORE first paint (no flash): in the
            768–1279.98px band, render the desktop design at its native 1440px
            canvas, scaled to the exact viewport width (below 1280 the Neo card's
            Figma-cropped photo squeezes under its text column — native desktop
            needs the ≥1280 viewport that gives the design's 1280px card).
            Must be a JS-assigned number: Chrome silently drops calc() inside
            the zoom property, so the CSS calc version never applied.
            innerWidth is unaffected by root zoom (verified) and the band guard
            stays stable — no oscillation. Phones (<768) and desktops
            (≥1280): zoom removed. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){function z(){var m=matchMedia("(min-width:768px) and (max-width:1279.98px)");document.documentElement.style.zoom=m.matches?window.innerWidth/1440:""}z();addEventListener("resize",z)})();`,
          }}
        />
        {children}
        <FloatingWidget sticky />
      </body>
    </html>
  );
}
