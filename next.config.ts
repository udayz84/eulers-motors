import type { NextConfig } from "next";
import path from "node:path";

const LIVE_LOCALES = "(en|hi|bn|kn|ta|te)";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  outputFileTracingRoot: path.join(__dirname),
  async redirects() {
    return [
      // Live site language roots (/en/, /hi/, /bn/, /kn/, /ta/, /te/) -> /
      {
        source: `/:lang${LIVE_LOCALES}`,
        destination: "/",
        statusCode: 301,
      },
      // Live primary pages -> staging/new routes
      {
        source: `/:lang${LIVE_LOCALES}/about-us`,
        destination: "/about",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/blogs`,
        destination: "/insights",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/blogs/:slug*`,
        destination: "/insights/:slug*",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/charging-network`,
        destination: "/charging-stations",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/contact-us`,
        destination: "/#book-test-drive",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/dealership`,
        destination: "/dealer-locator",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/hiload`,
        destination: "/products/hiload-ev",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/kaam-junction`,
        destination: "/careers",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/policy`,
        destination: "/privacy-policy",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/refund`,
        destination: "/refund-policy",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/service-network`,
        destination: "/service-centers",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/showroom-locator`,
        destination: "/dealer-locator",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/storm-ev-lr200`,
        destination: "/products/lr200",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/storm-ev-t1500`,
        destination: "/products/storm-ev-t1500",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/terms`,
        destination: "/terms-conditions",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/test-ride`,
        destination: "/#book-test-drive",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/turbo`,
        destination: "/products/turbo-ev-1000",
        statusCode: 301,
      },
      {
        source: `/:lang${LIVE_LOCALES}/vehicle-intelligence`,
        destination: "/technology",
        statusCode: 301,
      },
      // Catch-all for any other legacy localized URLs
      {
        source: `/:lang${LIVE_LOCALES}/:path*`,
        destination: "/",
        statusCode: 301,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
