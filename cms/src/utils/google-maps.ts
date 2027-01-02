/**
 * Backend Google Maps URL resolver for Strapi.
 *
 * Editors simply paste any Google Maps link (short `maps.app.goo.gl/...`,
 * `goo.gl/maps/...`, full `google.com/maps/place/...`, `?q=lat,lng`, etc.)
 * and Strapi automatically expands redirects, extracts the exact pin
 * coordinates & place name, and generates a ready-to-render keyless
 * Google Maps Embed iframe URL + canonical directions URL.
 *
 * Security: strict SSRF allowlist enforced on initial URL AND every redirect
 * hop; response body reads are byte-capped and time-bounded.
 */

export type MapsSyncStatus = 'resolved' | 'address_fallback' | 'failed' | 'pending';

export interface ResolvedGoogleMapsLocation {
  latitude: number | null;
  longitude: number | null;
  resolvedMapsUrl: string | null;
  embedUrl: string | null;
  placeName: string | null;
  status: Exclude<MapsSyncStatus, 'pending'>;
  error: string | null;
}

const MAX_REDIRECT_HOPS = 6;
const REQUEST_TIMEOUT_MS = 4500;
const MAX_HTML_BYTES = 512 * 1024;
const USER_AGENT =
  'Mozilla/5.0 (compatible; EulerMotorsStrapiMapsBot/1.0; +https://eulermotors.com)';

const GOOGLE_HOST_REGEX = /^(maps\.|www\.)?google\.(com|[a-z]{2}|com?\.[a-z]{2})$/i;
const CONSENT_HOST_REGEX = /^consent\.google\.(com|[a-z]{2}|com?\.[a-z]{2})$/i;
const COORD_PAIR_REGEX = /^\s*(-?\d+(?:\.\d+)?)\s*[,+\s]\s*(-?\d+(?:\.\d+)?)\s*$/;

function roundCoord(value: number): number {
  return Number(value.toFixed(6));
}

export function isValidCoords(lat: number, lng: number): boolean {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return false;
  if (lat === 0 && lng === 0) return false;
  return true;
}

function upgradeToHttps(raw: string | null): string | null {
  if (!raw) return null;
  return raw.replace(/^http:\/\//i, 'https://');
}

function normalizeCandidateUrl(raw: string): URL | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const withScheme = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : /^(maps\.app\.goo\.gl|goo\.gl|g\.co|share\.google|(maps\.|www\.)?google\.)/i.test(trimmed)
      ? `https://${trimmed}`
      : trimmed;
  try {
    return new URL(withScheme);
  } catch {
    return null;
  }
}

/**
 * Validates that a URL points strictly to an allowlisted Google Maps host.
 * Rejects private IPs, arbitrary domains, non-standard ports, and credentials.
 */
export function isAllowedGoogleMapsUrl(
  raw: string,
  options: { allowConsent?: boolean } = {}
): boolean {
  const url = normalizeCandidateUrl(raw);
  if (!url) return false;
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return false;
  if (url.username || url.password) return false;
  if (url.port && url.port !== '80' && url.port !== '443') return false;

  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  if (!host) return false;

  if (options.allowConsent && CONSENT_HOST_REGEX.test(host)) {
    return true;
  }

  if (host === 'maps.app.goo.gl') {
    return url.pathname.length > 1;
  }

  if (host === 'goo.gl') {
    return /^\/maps(\/|$)/i.test(url.pathname);
  }

  if (host === 'g.co') {
    return /^\/(maps|kgs)(\/|$)/i.test(url.pathname);
  }

  if (host === 'share.google') {
    return url.pathname.length > 1;
  }

  if (GOOGLE_HOST_REGEX.test(host)) {
    if (host.startsWith('maps.')) return true;
    return /^\/(maps|url|search|share\.google)(\/|$)/i.test(url.pathname);
  }

  return false;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function parseCoordPair(raw: string | null | undefined): { lat: number; lng: number } | null {
  if (!raw) return null;
  const cleaned = safeDecode(raw).replace(/^loc:/i, '').trim();
  const match = cleaned.match(COORD_PAIR_REGEX);
  if (!match) return null;
  const lat = parseFloat(match[1]);
  const lng = parseFloat(match[2]);
  if (!isValidCoords(lat, lng)) return null;
  return { lat: roundCoord(lat), lng: roundCoord(lng) };
}

/**
 * Extracts the most accurate coordinates available from a Google Maps URL.
 * Priority: exact pin (`!8m2!3d!4d`, `!3d!4d`) > explicit query params >
 * path coordinates > map viewport center (`@lat,lng`).
 */
export function extractCoordinatesFromUrl(
  rawUrl: string
): { lat: number; lng: number } | null {
  const url = normalizeCandidateUrl(rawUrl);
  if (!url) return null;

  // Fully decode the href once for `!3d...!4d...` matching (handles `%213d`).
  const decodedHref = safeDecode(safeDecode(url.href));

  // 1. Exact place marker coordinates (`!8m2!3d<lat>!4d<lng>`)
  const placePinMatches = [
    ...decodedHref.matchAll(/!8m2!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/g),
  ];
  if (placePinMatches.length > 0) {
    const last = placePinMatches[placePinMatches.length - 1];
    const lat = parseFloat(last[1]);
    const lng = parseFloat(last[2]);
    if (isValidCoords(lat, lng)) {
      return { lat: roundCoord(lat), lng: roundCoord(lng) };
    }
  }

  // 2. General data pin coordinates (`!3d<lat>!4d<lng>`)
  const pinMatches = [...decodedHref.matchAll(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/g)];
  if (pinMatches.length > 0) {
    const last = pinMatches[pinMatches.length - 1];
    const lat = parseFloat(last[1]);
    const lng = parseFloat(last[2]);
    if (isValidCoords(lat, lng)) {
      return { lat: roundCoord(lat), lng: roundCoord(lng) };
    }
  }

  // 3. Explicit query params (`q`, `query`, `ll`, `sll`, `center`, `destination`, `daddr`)
  const paramNames = ['q', 'query', 'll', 'sll', 'center', 'destination', 'daddr'];
  for (const name of paramNames) {
    const value = url.searchParams.get(name);
    const parsed = parseCoordPair(value);
    if (parsed) return parsed;
  }

  // 4. Path coordinates (`/maps/search/lat,lng`, `/maps/place/lat,lng`, `/maps/dir//lat,lng`)
  const pathCoordMatch = safeDecode(url.pathname).match(
    /\/(?:search|place|dir\/[^/]*)\/(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)(?:\/|$)/i
  );
  if (pathCoordMatch) {
    const lat = parseFloat(pathCoordMatch[1]);
    const lng = parseFloat(pathCoordMatch[2]);
    if (isValidCoords(lat, lng)) {
      return { lat: roundCoord(lat), lng: roundCoord(lng) };
    }
  }

  // 5. Viewport center (`/@lat,lng,zoom`)
  const viewportMatch = decodedHref.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)(?:[,/?#]|$)/);
  if (viewportMatch) {
    const lat = parseFloat(viewportMatch[1]);
    const lng = parseFloat(viewportMatch[2]);
    if (isValidCoords(lat, lng)) {
      return { lat: roundCoord(lat), lng: roundCoord(lng) };
    }
  }

  return null;
}

function cleanPlaceLabel(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const cleaned = safeDecode(raw)
    .replace(/\+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s*[·|-]\s*Google Maps\s*$/i, '')
    .trim();
  if (!cleaned) return null;
  if (/^(google maps|before you continue to google maps|maps)$/i.test(cleaned)) {
    return null;
  }
  if (parseCoordPair(cleaned)) return null;
  return cleaned.slice(0, 200);
}

export function extractPlaceQueryFromUrl(rawUrl: string): string | null {
  const url = normalizeCandidateUrl(rawUrl);
  if (!url) return null;

  const placePathMatch = url.pathname.match(/\/maps\/place\/([^/]+)/i);
  if (placePathMatch && placePathMatch[1]) {
    const label = cleanPlaceLabel(placePathMatch[1]);
    if (label) return label;
  }

  const searchPathMatch = url.pathname.match(/\/maps\/search\/([^/]+)/i);
  if (searchPathMatch && searchPathMatch[1]) {
    const label = cleanPlaceLabel(searchPathMatch[1]);
    if (label) return label;
  }

  for (const param of ['q', 'query', 'destination', 'daddr']) {
    const value = url.searchParams.get(param);
    if (value && !/^https?:\/\//i.test(value)) {
      const label = cleanPlaceLabel(value);
      if (label) return label;
    }
  }

  return null;
}

function decodeHtmlEscapes(input: string): string {
  return input
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'")
    .replace(/\\u003d/gi, '=')
    .replace(/\\u0026/gi, '&')
    .replace(/\\x26/gi, '&')
    .replace(/\\x3d/gi, '=');
}

/**
 * Fallback coordinate & place extraction from Google Maps HTML response.
 */
export function extractFromGoogleMapsHtml(html: string): {
  coords: { lat: number; lng: number } | null;
  placeName: string | null;
  canonicalUrl: string | null;
} {
  const normalized = decodeHtmlEscapes(html);

  let placeName: string | null = null;
  const ogTitleMatch =
    normalized.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i) ||
    normalized.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i);
  if (ogTitleMatch?.[1]) {
    placeName = cleanPlaceLabel(ogTitleMatch[1]);
  }

  let canonicalUrl: string | null = null;
  const urlCandidates = [
    ...normalized.matchAll(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/gi),
    ...normalized.matchAll(/<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']+)["']/gi),
    ...normalized.matchAll(/<meta[^>]+itemprop=["']url["'][^>]+content=["']([^"']+)["']/gi),
  ].map((m) => m[1]);

  for (const candidate of urlCandidates) {
    if (isAllowedGoogleMapsUrl(candidate)) {
      canonicalUrl = candidate;
      const coords = extractCoordinatesFromUrl(candidate);
      if (coords) {
        return { coords, placeName, canonicalUrl };
      }
    }
  }

  // `staticmap?center=lat,lng` in `og:image` / `itemprop="image"`
  const staticMapMatch = normalized.match(
    /maps\.google\.com\/maps\/api\/staticmap\?[^"'<>]*?center=(-?\d+\.\d+)(?:,|%2C)(-?\d+\.\d+)/i
  );
  if (staticMapMatch) {
    const lat = parseFloat(staticMapMatch[1]);
    const lng = parseFloat(staticMapMatch[2]);
    if (isValidCoords(lat, lng)) {
      return {
        coords: { lat: roundCoord(lat), lng: roundCoord(lng) },
        placeName,
        canonicalUrl,
      };
    }
  }

  // `!8m2!3dLAT!4dLNG` or `!3dLAT!4dLNG` embedded inside HTML scripts
  const embeddedPin =
    normalized.match(/!8m2!3d(-?\d+\.\d{3,})!4d(-?\d+\.\d{3,})/) ||
    normalized.match(/!3d(-?\d+\.\d{3,})!4d(-?\d+\.\d{3,})/);
  if (embeddedPin) {
    const lat = parseFloat(embeddedPin[1]);
    const lng = parseFloat(embeddedPin[2]);
    if (isValidCoords(lat, lng)) {
      return {
        coords: { lat: roundCoord(lat), lng: roundCoord(lng) },
        placeName,
        canonicalUrl,
      };
    }
  }

  // `APP_INITIALIZATION_STATE` pattern `[null,null,lat,lng]` (require >=4 decimals)
  const stateCoord = normalized.match(/\[null,null,(-?\d{1,3}\.\d{4,}),(-?\d{1,3}\.\d{4,})\]/);
  if (stateCoord) {
    const lat = parseFloat(stateCoord[1]);
    const lng = parseFloat(stateCoord[2]);
    if (isValidCoords(lat, lng)) {
      return {
        coords: { lat: roundCoord(lat), lng: roundCoord(lng) },
        placeName,
        canonicalUrl,
      };
    }
  }

  return { coords: null, placeName, canonicalUrl };
}

export function buildGoogleMapsEmbedUrlFromCoords(lat: number, lng: number, zoom = 15): string {
  return `https://maps.google.com/maps?q=${roundCoord(lat)},${roundCoord(lng)}&hl=en&z=${zoom}&output=embed`;
}

export function buildGoogleMapsEmbedUrlFromQuery(query: string, zoom = 15): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query.trim())}&hl=en&z=${zoom}&output=embed`;
}

export function buildGoogleMapsDirectionsUrlFromCoords(lat: number, lng: number): string {
  return `https://www.google.com/maps/search/?api=1&query=${roundCoord(lat)},${roundCoord(lng)}`;
}

async function readBoundedText(response: Response, maxBytes: number): Promise<string> {
  if (!response.body) {
    const text = await response.text();
    return text.slice(0, maxBytes);
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let bytesRead = 0;
  let result = '';

  try {
    while (bytesRead < maxBytes) {
      const { done, value } = await reader.read();
      if (done || !value) break;
      bytesRead += value.byteLength;
      result += decoder.decode(value, { stream: true });
    }
    result += decoder.decode();
  } finally {
    await reader.cancel().catch(() => {});
  }
  return result;
}

async function fetchWithTimeout(
  url: string,
  timeoutMs: number,
  fetchImpl: typeof fetch
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetchImpl(url, {
      method: 'GET',
      redirect: 'manual',
      signal: controller.signal,
      headers: {
        'User-Agent': USER_AGENT,
        'Accept-Language': 'en-US,en;q=0.9',
        Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

export interface ResolveLocationOptions {
  mapsUrl?: string | null;
  fallbackAddress?: string | null;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}

/**
 * Resolves a pasted Google Maps link (and/or fallback address) into exact
 * coordinates, canonical URL, place name, and a ready-to-render embed URL.
 *
 * Never throws: always degrades gracefully to `address_fallback` or `failed`.
 */
export async function resolveGoogleMapsLocation(
  options: ResolveLocationOptions
): Promise<ResolvedGoogleMapsLocation> {
  const rawMapsUrl = (options.mapsUrl || '').trim();
  const fallbackAddress = (options.fallbackAddress || '').trim();
  const fetchImpl = options.fetchImpl ?? fetch;
  const timeoutMs = options.timeoutMs ?? REQUEST_TIMEOUT_MS;

  const addressFallback = (
    error: string | null,
    preferredUrl: string | null = null,
    placeName: string | null = null
  ): ResolvedGoogleMapsLocation => {
    const query = placeName || fallbackAddress;
    if (query) {
      return {
        latitude: null,
        longitude: null,
        resolvedMapsUrl: upgradeToHttps(preferredUrl),
        embedUrl: buildGoogleMapsEmbedUrlFromQuery(query),
        placeName,
        status: 'address_fallback',
        error,
      };
    }
    return {
      latitude: null,
      longitude: null,
      resolvedMapsUrl: upgradeToHttps(preferredUrl),
      embedUrl: null,
      placeName,
      status: 'failed',
      error: error || 'No valid Google Maps URL or address provided.',
    };
  };

  if (!rawMapsUrl) {
    return addressFallback(null);
  }

  const normalizedInput = normalizeCandidateUrl(rawMapsUrl);
  if (!normalizedInput || !isAllowedGoogleMapsUrl(normalizedInput.href)) {
    return addressFallback(
      'Invalid or unsupported Google Maps URL. Paste a link from maps.app.goo.gl or google.com/maps.'
    );
  }

  const initialHref = normalizedInput.href;

  // Fast path: full Google Maps URL already contains coordinates — zero network calls.
  const directCoords = extractCoordinatesFromUrl(initialHref);
  const directPlaceName = extractPlaceQueryFromUrl(initialHref);
  if (directCoords) {
    return {
      latitude: directCoords.lat,
      longitude: directCoords.lng,
      resolvedMapsUrl: upgradeToHttps(initialHref),
      embedUrl: buildGoogleMapsEmbedUrlFromCoords(directCoords.lat, directCoords.lng),
      placeName: directPlaceName,
      status: 'resolved',
      error: null,
    };
  }

  // Follow redirects manually with SSRF allowlist validation on every hop.
  let currentUrl = initialHref;
  let lastValidMapsUrl = initialHref;
  let placeName = directPlaceName;
  let lastError: string | null = null;

  try {
    for (let hop = 0; hop <= MAX_REDIRECT_HOPS; hop++) {
      const response = await fetchWithTimeout(currentUrl, timeoutMs, fetchImpl);

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get('location');
        await response.body?.cancel?.().catch(() => {});
        if (!location) {
          lastError = `Redirect (${response.status}) missing Location header.`;
          break;
        }

        const nextUrlObj = new URL(location, currentUrl);
        if (!isAllowedGoogleMapsUrl(nextUrlObj.href, { allowConsent: true })) {
          lastError = `Blocked redirect to non-Google host: ${nextUrlObj.hostname}`;
          break;
        }

        // Unwrap Google consent wall redirect via `?continue=...`
        if (CONSENT_HOST_REGEX.test(nextUrlObj.hostname)) {
          const cont = nextUrlObj.searchParams.get('continue');
          if (cont && isAllowedGoogleMapsUrl(cont)) {
            currentUrl = cont;
            lastValidMapsUrl = cont;
          } else {
            lastError = 'Google consent redirect did not include a valid Maps URL.';
            break;
          }
        } else {
          currentUrl = nextUrlObj.href;
          lastValidMapsUrl = nextUrlObj.href;
        }

        const hopCoords = extractCoordinatesFromUrl(currentUrl);
        const hopPlaceName = extractPlaceQueryFromUrl(currentUrl);
        if (hopPlaceName && !placeName) placeName = hopPlaceName;
        if (hopCoords) {
          return {
            latitude: hopCoords.lat,
            longitude: hopCoords.lng,
            resolvedMapsUrl: upgradeToHttps(lastValidMapsUrl),
            embedUrl: buildGoogleMapsEmbedUrlFromCoords(hopCoords.lat, hopCoords.lng),
            placeName,
            status: 'resolved',
            error: null,
          };
        }

        // Unwrap `/url?q=...` style Google redirect wrapper
        if (/^\/url$/i.test(nextUrlObj.pathname)) {
          const inner = nextUrlObj.searchParams.get('q') || nextUrlObj.searchParams.get('url');
          if (inner && isAllowedGoogleMapsUrl(inner)) {
            currentUrl = inner;
            lastValidMapsUrl = inner;
          }
        }

        continue;
      }

      if (response.ok) {
        const contentType = (response.headers.get('content-type') || '').toLowerCase();
        if (contentType.includes('text/html') || !contentType) {
          const html = await readBoundedText(response, MAX_HTML_BYTES);
          const extracted = extractFromGoogleMapsHtml(html);
          if (extracted.placeName && !placeName) placeName = extracted.placeName;
          if (extracted.canonicalUrl) lastValidMapsUrl = extracted.canonicalUrl;
          if (extracted.coords) {
            return {
              latitude: extracted.coords.lat,
              longitude: extracted.coords.lng,
              resolvedMapsUrl: upgradeToHttps(lastValidMapsUrl),
              embedUrl: buildGoogleMapsEmbedUrlFromCoords(
                extracted.coords.lat,
                extracted.coords.lng
              ),
              placeName,
              status: 'resolved',
              error: null,
            };
          }
          lastError = 'Could not extract coordinates from the Google Maps page.';
        } else {
          await response.body?.cancel?.().catch(() => {});
          lastError = `Unexpected content type from Google Maps: ${contentType}`;
        }
        break;
      }

      await response.body?.cancel?.().catch(() => {});
      lastError = `Google Maps returned HTTP ${response.status}.`;
      break;
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    lastError = `Could not expand Google Maps link: ${message}`;
  }

  return addressFallback(lastError, lastValidMapsUrl, placeName);
}
