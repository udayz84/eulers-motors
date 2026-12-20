/**
 * Route existence & render smoke tests.
 *
 * Automatically discovers every static `app/.../page.{tsx,ts,jsx,js}` route
 * plus known dynamic routes, then verifies each one:
 *   - returns HTTP 200 (exists and does not 404/500)
 *   - renders non-empty HTML without Next.js error overlays
 *   - contains at least one <h1> heading (not a blank render)
 *
 * Usage:
 *   NEXT_URL=http://localhost:3000 npm run test:routes
 *   REQUIRE_SERVER=1 NEXT_URL=http://localhost:3000 npm run test:routes   # fail if server is down (for CI)
 */
import { test, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { isServerUp, fetchText } from "./helpers.mjs";

const TARGET_URL =
  process.env.NEXT_URL || "http://2ebhb5hqwmaqwrm9f5maqvlt.178.236.185.20.sslip.io";
const APP_DIR = path.resolve(process.cwd(), "app");
const PAGE_FILE_RE = /^page\.(tsx|ts|jsx|js)$/;
const REQUIRE_SERVER = process.env.REQUIRE_SERVER === "1";

/**
 * Recursively discovers static Next.js App Router routes under `app/`.
 * Skips dynamic segments (`[slug]`), catch-alls (`[...slug]`), and private folders (`_...`).
 * Strips route groups like `(marketing)` from the URL path.
 */
function discoverStaticRoutes(dir, segments = []) {
  const routes = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isFile() && PAGE_FILE_RE.test(entry.name)) {
      const urlPath = "/" + segments.join("/");
      routes.push(urlPath === "/" ? "/" : urlPath);
    } else if (entry.isDirectory()) {
      const name = entry.name;
      if (name.startsWith("_") || name.startsWith("[") || name === "api") {
        continue;
      }
      // Route groups "(group)" don't add to the URL path
      const nextSegments =
        name.startsWith("(") && name.endsWith(")") ? segments : [...segments, name];
      routes.push(...discoverStaticRoutes(path.join(dir, name), nextSegments));
    }
  }

  return routes;
}

const DYNAMIC_ROUTES = [
  "/products/storm-ev-lr200",
  "/products/hiload-ev",
  "/products/turbo-ev-1000",
  "/products/storm-ev-t1500",
  "/products/lr200",
  "/products/turbo",
  "/insights/charging-network",
];

const ALL_ROUTES = Array.from(
  new Set([...discoverStaticRoutes(APP_DIR), ...DYNAMIC_ROUTES])
).sort();

async function fetchRouteWithRetry(url, retries = 2) {
  let result = await fetchText(url);
  for (let attempt = 0; attempt < retries && result.status >= 502 && result.status <= 504; attempt++) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    result = await fetchText(url);
  }
  return result;
}

let nextUp = false;

before(async () => {
  nextUp = await isServerUp(TARGET_URL, { timeoutMs: 10000 });
  if (!nextUp && REQUIRE_SERVER) {
    throw new Error(
      `Next.js server is not reachable at ${TARGET_URL} (REQUIRE_SERVER=1)`
    );
  }
});

test("discovers routes in app/", () => {
  assert.ok(ALL_ROUTES.length > 0, "Expected at least one route in app/");
});

for (const route of ALL_ROUTES) {
  test(`route "${route}" exists and renders cleanly`, async (t) => {
    if (!nextUp) return t.skip(`Next.js not running at ${TARGET_URL}`);

    const { status, body } = await fetchRouteWithRetry(`${TARGET_URL}${route}`);

    assert.equal(status, 200, `${route} returned HTTP ${status}`);
    assert.ok(body.trim().length > 0, `${route} returned an empty response`);
    assert.ok(
      !body.includes("nextjs-portal"),
      `${route}: Next.js dev error overlay detected`
    );
    assert.ok(
      !body.includes("__next_error__"),
      `${route}: Next.js error boundary triggered`
    );
    assert.ok(
      !body.includes("Application error") &&
        !body.includes("Internal Server Error"),
      `${route}: server error text found in rendered HTML`
    );
    assert.ok(/<h1[^>]*>/.test(body), `${route}: no <h1> heading rendered`);
  });
}
