/**
 * Unit tests for backend Google Maps link resolver (cms/dist/src/utils/google-maps.js)
 * and frontend URL validation / distance helpers (lib/maps.ts).
 *
 * Run after `cd cms && npm run build` so compiled JS exists (falls back cleanly if not).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const compiledMapsPath = path.join(rootDir, "cms", "dist", "src", "utils", "google-maps.js");
const require = createRequire(import.meta.url);

let mapsUtils = null;
if (fs.existsSync(compiledMapsPath)) {
  mapsUtils = require(compiledMapsPath);
}

test("backend google-maps resolver: SSRF allowlist accepts Google Maps links and blocks unsafe URLs", (t) => {
  if (!mapsUtils) return t.skip("Run `cd cms && npm run build` first");
  const { isAllowedGoogleMapsUrl } = mapsUtils;

  // Allowed
  assert.equal(isAllowedGoogleMapsUrl("https://maps.app.goo.gl/hK2DVGtbt3FEdcZG6"), true);
  assert.equal(isAllowedGoogleMapsUrl("maps.app.goo.gl/hK2DVGtbt3FEdcZG6"), true);
  assert.equal(isAllowedGoogleMapsUrl("https://goo.gl/maps/abc123"), true);
  assert.equal(isAllowedGoogleMapsUrl("https://www.google.com/maps/place/Srinagar/@34.0837,74.7973,15z"), true);
  assert.equal(isAllowedGoogleMapsUrl("https://www.google.co.in/maps?q=34.0321,74.8234"), true);
  assert.equal(isAllowedGoogleMapsUrl("https://maps.google.com/?q=Euler+Motors"), true);
  assert.equal(isAllowedGoogleMapsUrl("https://share.google/Bv7WCjgNRaSdkTRNW"), true);

  // Blocked
  assert.equal(isAllowedGoogleMapsUrl("http://localhost:1339/admin"), false);
  assert.equal(isAllowedGoogleMapsUrl("http://127.0.0.1/secret"), false);
  assert.equal(isAllowedGoogleMapsUrl("http://169.254.169.254/latest/meta-data/"), false);
  assert.equal(isAllowedGoogleMapsUrl("https://evil.com/maps/place/x"), false);
  assert.equal(isAllowedGoogleMapsUrl("https://google.com.evil.com/maps"), false);
  assert.equal(isAllowedGoogleMapsUrl("https://user:pass@maps.google.com/?q=1,2"), false);
  assert.equal(isAllowedGoogleMapsUrl("https://maps.google.com:8443/?q=1,2"), false);
  assert.equal(isAllowedGoogleMapsUrl("javascript:alert(1)"), false);
  assert.equal(isAllowedGoogleMapsUrl("https://goo.gl/notmaps"), false);
});

test("backend google-maps resolver: extracts exact pin coords over viewport center", (t) => {
  if (!mapsUtils) return t.skip("Run `cd cms && npm run build` first");
  const { extractCoordinatesFromUrl } = mapsUtils;

  // Exact pin (!8m2!3d!4d) takes priority over viewport (@...)
  const placeUrl =
    "https://www.google.com/maps/place/A2+Wings+Automobiles/@34.040000,74.810000,17z/data=!3m1!4b1!4m6!3m5!1s0x38e18!8m2!3d34.032123!4d74.823456!16s%2Fg%2F11x";
  assert.deepEqual(extractCoordinatesFromUrl(placeUrl), { lat: 34.032123, lng: 74.823456 });

  // Double-encoded !3d!4d
  const encodedUrl =
    "https://www.google.com/maps/place/Test/data=%213d28.6139%214d77.209";
  assert.deepEqual(extractCoordinatesFromUrl(encodedUrl), { lat: 28.6139, lng: 77.209 });

  // Query param formats
  assert.deepEqual(
    extractCoordinatesFromUrl("https://maps.google.com/?q=19.2089,72.8744"),
    { lat: 19.2089, lng: 72.8744 }
  );
  assert.deepEqual(
    extractCoordinatesFromUrl("https://maps.google.com/?q=loc:12.9716+77.5946"),
    { lat: 12.9716, lng: 77.5946 }
  );
  assert.deepEqual(
    extractCoordinatesFromUrl("https://www.google.com/maps/search/17.3850,78.4867"),
    { lat: 17.385, lng: 78.4867 }
  );

  // Viewport fallback
  assert.deepEqual(
    extractCoordinatesFromUrl("https://www.google.com/maps/@28.5355,77.3910,15z"),
    { lat: 28.5355, lng: 77.391 }
  );

  // Reject Null Island and invalid ranges
  assert.equal(extractCoordinatesFromUrl("https://maps.google.com/?q=0,0"), null);
  assert.equal(extractCoordinatesFromUrl("https://maps.google.com/?q=95,72"), null);
});

test("backend google-maps resolver: expands short links, handles consent wall, and blocks SSRF redirects", async (t) => {
  if (!mapsUtils) return t.skip("Run `cd cms && npm run build` first");
  const { resolveGoogleMapsLocation } = mapsUtils;

  // 1. Short link -> consent redirect -> full Google Maps place URL
  const mockFetchRedirect = async (url) => {
    if (url === "https://maps.app.goo.gl/hK2DVGtbt3FEdcZG6") {
      return new Response(null, {
        status: 302,
        headers: {
          location:
            "https://consent.google.com/m?continue=https%3A%2F%2Fwww.google.com%2Fmaps%2Fplace%2FA2%2BWings%2BAutomobiles%2F%4034.03%2C74.82%2C17z%2Fdata%3D!8m2!3d34.032123!4d74.823456",
        },
      });
    }
    throw new Error(`Unexpected fetch: ${url}`);
  };
  const resolved = await resolveGoogleMapsLocation({
    mapsUrl: "https://maps.app.goo.gl/hK2DVGtbt3FEdcZG6",
    fallbackAddress: "Nowgam, Srinagar 190015",
    fetchImpl: mockFetchRedirect,
  });
  assert.equal(resolved.status, "resolved");
  assert.equal(resolved.latitude, 34.032123);
  assert.equal(resolved.longitude, 74.823456);
  assert.equal(resolved.placeName, "A2 Wings Automobiles");
  assert.equal(
    resolved.embedUrl,
    "https://maps.google.com/maps?q=34.032123,74.823456&hl=en&z=15&output=embed"
  );

  // 2. Fast path: URL already has coords -> zero fetch calls
  let fetchCalled = false;
  const fast = await resolveGoogleMapsLocation({
    mapsUrl: "http://www.google.com/maps/place/Euler/@19.076,72.8777,15z",
    fetchImpl: async () => {
      fetchCalled = true;
      throw new Error("Should not fetch");
    },
  });
  assert.equal(fetchCalled, false);
  assert.equal(fast.status, "resolved");
  assert.ok(fast.resolvedMapsUrl.startsWith("https://"));

  // 3. SSRF redirect blocked -> falls back safely to address embed
  const ssrfBlocked = await resolveGoogleMapsLocation({
    mapsUrl: "https://maps.app.goo.gl/ssrfTest",
    fallbackAddress: "Srinagar 190015",
    fetchImpl: async () =>
      new Response(null, {
        status: 302,
        headers: { location: "http://169.254.169.254/latest/meta-data/" },
      }),
  });
  assert.equal(ssrfBlocked.status, "address_fallback");
  assert.match(ssrfBlocked.error, /Blocked redirect/i);
  assert.ok(ssrfBlocked.embedUrl.includes("Srinagar"));

  // 4. HTML staticmap extraction fallback
  const htmlResolved = await resolveGoogleMapsLocation({
    mapsUrl: "https://maps.app.goo.gl/htmlCase",
    fallbackAddress: "Srinagar",
    fetchImpl: async () =>
      new Response(
        `<html><head><meta property="og:title" content="A2 Wings EV · Google Maps"><meta property="og:image" content="https://maps.google.com/maps/api/staticmap?center=34.032123%2C74.823456&amp;zoom=15"></head></html>`,
        { status: 200, headers: { "content-type": "text/html; charset=utf-8" } }
      ),
  });
  assert.equal(htmlResolved.status, "resolved");
  assert.equal(htmlResolved.latitude, 34.032123);
  assert.equal(htmlResolved.longitude, 74.823456);
  assert.equal(htmlResolved.placeName, "A2 Wings EV");

  // 5. Invalid non-Google URL with no fallback address -> failed
  const failed = await resolveGoogleMapsLocation({
    mapsUrl: "https://not-google.example/place",
    fallbackAddress: "",
  });
  assert.equal(failed.status, "failed");
  assert.equal(failed.embedUrl, null);
});

test("frontend lib/maps.ts validates embed URLs and computes real distances", async () => {
  // Type-strip import works natively in Node >= 22.6; load dynamically so test stays portable.
  const mapsModulePath = path.join(rootDir, "lib", "maps.ts");
  const mod = await import(`file://${mapsModulePath}`);

  assert.equal(
    mod.isSafeGoogleMapsEmbedUrl("https://maps.google.com/maps?q=34.0321,74.8234&hl=en&z=15&output=embed"),
    true
  );
  assert.equal(mod.isSafeGoogleMapsEmbedUrl("https://evil.com/maps?q=1,2&output=embed"), false);
  assert.equal(mod.isSafeGoogleMapsEmbedUrl("http://maps.google.com/maps?q=1,2&output=embed"), false);
  assert.equal(mod.isSafeGoogleMapsEmbedUrl("https://maps.google.com/maps?q=1,2"), false);

  assert.equal(mod.isSafeGoogleMapsUrl("https://maps.app.goo.gl/hK2DVGtbt3FEdcZG6"), true);
  assert.equal(mod.isSafeGoogleMapsUrl("javascript:alert(1)"), false);

  // Mumbai (19.076, 72.8777) -> Thane (~23-24 km)
  const km = mod.haversineDistanceKm(19.076, 72.8777, 19.2183, 72.9781);
  assert.ok(km > 15 && km < 25, `unexpected Mumbai-Thane distance: ${km}`);
  assert.equal(mod.formatDistanceKm(1.34), "1.3");
  assert.equal(mod.formatDistanceKm(1338.2), "1,338");
});
