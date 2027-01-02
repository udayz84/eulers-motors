/**
 * Pure Google Maps URL validation and distance helpers for the frontend.
 *
 * Security: strictly allowlists Google Maps hosts so untrusted strings can
 * never be embedded as an iframe src or opened as an arbitrary URL.
 */

const GOOGLE_MAPS_HOST_REGEX =
  /^(maps\.|www\.)?google\.(com|[a-z]{2}|com?\.[a-z]{2})$/i;

export function isSafeGoogleMapsEmbedUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== "https:") return false;
    if (parsed.username || parsed.password) return false;
    if (parsed.port && parsed.port !== "443") return false;
    const host = parsed.hostname.toLowerCase().replace(/\.$/, "");
    if (!GOOGLE_MAPS_HOST_REGEX.test(host)) return false;

    // Keyless embed form: https://maps.google.com/maps?...&output=embed
    if (
      /^\/maps\/?$/i.test(parsed.pathname) &&
      parsed.searchParams.get("output") === "embed" &&
      Boolean(parsed.searchParams.get("q")?.trim())
    ) {
      return true;
    }

    // Standard embed path: https://www.google.com/maps/embed...
    if (/^\/maps\/embed(\/|$)/i.test(parsed.pathname)) {
      return true;
    }

    return false;
  } catch {
    return false;
  }
}

export function isSafeGoogleMapsUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== "https:") return false;
    if (parsed.username || parsed.password) return false;
    if (parsed.port && parsed.port !== "443") return false;
    const host = parsed.hostname.toLowerCase().replace(/\.$/, "");

    if (host === "maps.app.goo.gl") return parsed.pathname.length > 1;
    if (host === "goo.gl") return /^\/maps(\/|$)/i.test(parsed.pathname);
    if (host === "g.co") return /^\/(maps|kgs)(\/|$)/i.test(parsed.pathname);
    if (host === "share.google") return parsed.pathname.length > 1;
    if (GOOGLE_MAPS_HOST_REGEX.test(host)) {
      if (host.startsWith("maps.")) return true;
      return /^\/maps(\/|$)/i.test(parsed.pathname);
    }
    return false;
  } catch {
    return false;
  }
}

export function buildEmbedUrl({
  lat,
  lng,
  query,
  zoom = 15,
}: {
  lat?: number | null;
  lng?: number | null;
  query?: string | null;
  zoom?: number;
}): string | null {
  if (
    typeof lat === "number" &&
    typeof lng === "number" &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180 &&
    !(lat === 0 && lng === 0)
  ) {
    return `https://maps.google.com/maps?q=${Number(lat.toFixed(6))},${Number(lng.toFixed(6))}&hl=en&z=${zoom}&output=embed`;
  }

  const trimmed = (query || "").trim();
  if (!trimmed) return null;
  return `https://maps.google.com/maps?q=${encodeURIComponent(trimmed)}&hl=en&z=${zoom}&output=embed`;
}

export function buildDirectionsUrl({
  preferredUrl,
  lat,
  lng,
  query,
}: {
  preferredUrl?: string | null;
  lat?: number | null;
  lng?: number | null;
  query?: string | null;
}): string {
  if (isSafeGoogleMapsUrl(preferredUrl)) {
    return preferredUrl!.trim();
  }
  if (
    typeof lat === "number" &&
    typeof lng === "number" &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    !(lat === 0 && lng === 0)
  ) {
    return `https://www.google.com/maps/search/?api=1&query=${Number(lat.toFixed(6))},${Number(lng.toFixed(6))}`;
  }
  const trimmed = (query || "").trim();
  if (trimmed) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(trimmed)}`;
  }
  return "https://www.google.com/maps";
}

export function haversineDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function formatDistanceKm(km: number): string {
  if (!Number.isFinite(km) || km < 0) return "";
  if (km < 10) return km.toFixed(1);
  if (km < 100) return km.toFixed(1).replace(/\.0$/, "");
  return Math.round(km).toLocaleString("en-IN");
}
