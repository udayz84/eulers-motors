/**
 * Server-side lead-capture endpoint.
 *
 * Receives `{ formType, ...fields }` from the website forms, validates it,
 * whitelists fields per collection type, and POSTs to Strapi with the
 * server-only API token. The token never reaches the browser.
 *
 * formType → Strapi collection:
 *   general-enquiry  → api::general-enquiry.general-enquiry  (contact form on home/about/faq/technology/products)
 *   neo-test-drive   → api::neo-test-drive.neo-test-drive    (Neo "Book a test drive" form)
 *   dealer-enquiry   → api::dealer-enquiry.dealer-enquiry    (dealer-locator form)
 *   charging-enquiry → api::charging-enquiry.charging-enquiry (charging-stations "Host a charging point" form)
 *   insights-enquiry → api::insights-enquiry.insights-enquiry (insights article "Book a test drive" card)
 */

const STRAPI_BASE_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  process.env.STRAPI_URL ||
  "http://localhost:1337";

// Lead token is separate from STRAPI_API_TOKEN (which lib/strapi/client.ts
// attaches to ALL CMS reads). The lead token is create-only, so mixing them
// would downgrade every public read to 403. Setup: cms/scripts/setup-lead-api.js
const STRAPI_API_TOKEN =
  process.env.STRAPI_LEAD_API_TOKEN || process.env.STRAPI_API_TOKEN;

const MAX_STRING_LENGTH = 255;

const ENQUIRY_TABS = ["test-drive", "price-enquiry", "fleet-solutions"] as const;
const DEVICE_VARIANTS = ["desktop", "mobile"] as const;

type LeadField =
  | string
  | boolean
  | undefined
  | null;

interface LeadFormConfig {
  collection: string;
  fields: readonly string[];
}

const LEAD_FORMS: Record<string, LeadFormConfig> = {
  "general-enquiry": {
    collection: "general-enquiries",
    fields: [
      "name", "mobile", "city", "vehicle",
      "customLabel", "customValue", "enquiryTab",
      "consent", "sourcePage",
    ],
  },
  "neo-test-drive": {
    collection: "neo-test-drives",
    fields: [
      "name", "mobile", "city", "vehicle", "kilometresPerDay", "enquiryTab",
      "consent", "sourcePage",
    ],
  },
  "dealer-enquiry": {
    collection: "dealer-enquiries",
    fields: [
      "name", "mobile", "city", "vehicle",
      "customLabel", "customValue", "enquiryTab",
      "consent", "sourcePage",
    ],
  },
  "charging-enquiry": {
    collection: "charging-enquiries",
    fields: [
      "name", "mobile", "city", "whatYouHave",
      "consent", "sourcePage",
    ],
  },
  "insights-enquiry": {
    collection: "insights-enquiries",
    fields: [
      "name", "mobile", "city", "state", "pincode", "vehicle", "product",
      "kilometresPerDay", "enquiryTab", "deviceVariant",
      "consent", "sourcePage",
    ],
  },
};

function cleanString(value: LeadField): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, MAX_STRING_LENGTH);
}

function cleanEnum(value: LeadField, allowed: readonly string[]): string | undefined {
  const cleaned = cleanString(value);
  return cleaned && (allowed as readonly string[]).includes(cleaned) ? cleaned : undefined;
}

/** Validate common required fields; returns an error message or null. */
function validate(payload: Record<string, LeadField>): string | null {
  if (!cleanString(payload.name)) return "Name is required.";
  if (!/^\d{10}$/.test(cleanString(payload.mobile) ?? "")) {
    return "Please enter a valid 10-digit mobile number.";
  }
  return null;
}

/** Pick only the whitelisted fields and coerce them into a Strapi payload. */
function buildStrapiPayload(
  body: Record<string, LeadField>,
  config: LeadFormConfig
): Record<string, string | boolean> {
  const data: Record<string, string | boolean> = {};

  for (const field of config.fields) {
    const value = body[field];
    if (field === "consent") {
      data.consent = value === true || value === "true" || value === "on";
      continue;
    }
    if (field === "enquiryTab") {
      const tab = cleanEnum(value, ENQUIRY_TABS);
      if (tab) data.enquiryTab = tab;
      continue;
    }
    if (field === "deviceVariant") {
      const variant = cleanEnum(value, DEVICE_VARIANTS);
      if (variant) data.deviceVariant = variant;
      continue;
    }
    const cleaned = cleanString(value);
    if (cleaned) data[field] = cleaned;
  }

  return data;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const formType = typeof body.formType === "string" ? body.formType : "";
  const config = LEAD_FORMS[formType];
  if (!config) {
    return Response.json({ ok: false, error: "Unknown form type." }, { status: 400 });
  }

  if (!STRAPI_API_TOKEN) {
    console.error("[leads] STRAPI_API_TOKEN is not set — run cms/scripts/setup-lead-api.js and add the key to .env.local");
    return Response.json(
      { ok: false, error: "Lead capture is not configured. Please try again later." },
      { status: 503 }
    );
  }

  const payload = body as Record<string, LeadField>;
  const validationError = validate(payload);
  if (validationError) {
    return Response.json({ ok: false, error: validationError }, { status: 422 });
  }

  const data = buildStrapiPayload(payload, config);

  try {
    const res = await fetch(`${STRAPI_BASE_URL}/api/${config.collection}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify({ data }),
    });

    if (!res.ok) {
      const detail = (await res.json().catch(() => null)) as {
        error?: { message?: string };
      } | null;
      const message = detail?.error?.message || `Strapi responded with ${res.status}`;
      console.error(`[leads] Strapi error for ${formType}: ${message}`);
      return Response.json(
        { ok: false, error: "Could not submit your enquiry. Please try again." },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error(`[leads] Could not reach Strapi for ${formType}:`, err);
    return Response.json(
      { ok: false, error: "Could not submit your enquiry. Please try again." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
