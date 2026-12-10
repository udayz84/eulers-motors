/**
 * Client-side helper for submitting lead-gen forms.
 *
 * Posts to the /api/leads route which validates and forwards to Strapi.
 * Never imports server-only code (no STRAPI_API_TOKEN here).
 */

export const LEAD_FORM_TYPES = [
  "general-enquiry",
  "neo-test-drive",
  "dealer-enquiry",
  "charging-enquiry",
  "insights-enquiry",
] as const;

export type LeadFormType = (typeof LEAD_FORM_TYPES)[number];

export type LeadData = Record<string, string | boolean | undefined>;

export type LeadResult = { ok: true } | { ok: false; error: string };

export async function submitLead(
  formType: LeadFormType,
  data: LeadData
): Promise<LeadResult> {
  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ formType, ...data }),
    });

    if (res.ok) return { ok: true };

    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    return { ok: false, error: body?.error || "Could not submit your enquiry. Please try again." };
  } catch {
    return { ok: false, error: "Network error. Please check your connection and try again." };
  }
}

/** Flatten a submitted <form>'s fields into a plain LeadData object. */
export function leadDataFromForm(form: HTMLFormElement): LeadData {
  const fd = new FormData(form);
  const data: LeadData = {};
  fd.forEach((value, key) => {
    data[key] = typeof value === "string" ? value : value instanceof File && value.size > 0 ? value.name : undefined;
  });
  return data;
}

/** Map the enquiry tab index/state to the stored enum value. */
export function enquiryTabValue(tab: string | number): string {
  const byIndex = ["test-drive", "price-enquiry", "fleet-solutions"];
  if (typeof tab === "number") return byIndex[tab] ?? "test-drive";
  switch (tab) {
    case "Test drive":
      return "test-drive";
    case "Price Enquiry":
    case "Price enquiry":
      return "price-enquiry";
    case "Fleet":
    case "Fleet solutions":
      return "fleet-solutions";
    default:
      return "test-drive";
  }
}

/** Current page path, safe for SSR (returns "" during prerender). */
export function currentPagePath(): string {
  return typeof window !== "undefined" ? window.location.pathname : "";
}
