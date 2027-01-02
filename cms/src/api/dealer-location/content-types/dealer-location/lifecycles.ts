import {
  buildGoogleMapsDirectionsUrlFromCoords,
  buildGoogleMapsEmbedUrlFromCoords,
  buildGoogleMapsEmbedUrlFromQuery,
  isValidCoords,
  resolveGoogleMapsLocation,
  type MapsSyncStatus,
  type ResolvedGoogleMapsLocation,
} from '../../../../utils/google-maps';

const UID = 'api::dealer-location.dealer-location';

type DealerLocationRecord = {
  dealer_name?: string | null;
  dealer_city?: string | null;
  dealer_address?: string | null;
  service_center_address?: string | null;
  dealer_google_location?: string | null;
  service_center_google_location?: string | null;
  dealer_latitude?: number | null;
  dealer_longitude?: number | null;
  dealer_resolved_maps_url?: string | null;
  dealer_embed_url?: string | null;
  service_center_latitude?: number | null;
  service_center_longitude?: number | null;
  service_center_resolved_maps_url?: string | null;
  service_center_embed_url?: string | null;
  maps_place_name?: string | null;
  maps_sync_status?: MapsSyncStatus | null;
  maps_sync_error?: string | null;
  maps_synced_at?: string | null;
};

function norm(val: string | null | undefined): string {
  return (val || '').trim();
}

function hasFieldChanged(
  data: DealerLocationRecord,
  existing: DealerLocationRecord | null,
  field: keyof DealerLocationRecord
): boolean {
  if (!(field in data)) return false;
  if (!existing) return true;
  return norm(data[field] as string) !== norm(existing[field] as string);
}

function composeFallbackAddress(
  primaryAddress: string | null | undefined,
  dealerName?: string | null,
  dealerCity?: string | null
): string {
  const addr = norm(primaryAddress);
  const city = norm(dealerCity);
  const name = norm(dealerName);
  if (addr) {
    if (city && !addr.toLowerCase().includes(city.toLowerCase())) {
      return `${addr}, ${city}`;
    }
    return addr;
  }
  return [name, city].filter(Boolean).join(', ');
}

function resolveManualCoords(
  lat: number | null | undefined,
  lng: number | null | undefined
): { lat: number; lng: number } | null {
  if (typeof lat !== 'number' || typeof lng !== 'number') return null;
  if (!isValidCoords(lat, lng)) return null;
  return { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) };
}

async function applyGoogleMapsResolution(
  data: DealerLocationRecord | undefined,
  existing: DealerLocationRecord | null
): Promise<void> {
  if (!data) return;

  const merged: DealerLocationRecord = { ...(existing || {}), ...data };

  const dealerLinkChanged = hasFieldChanged(data, existing, 'dealer_google_location');
  const dealerAddressChanged =
    hasFieldChanged(data, existing, 'dealer_address') ||
    hasFieldChanged(data, existing, 'dealer_city') ||
    hasFieldChanged(data, existing, 'dealer_name');
  const serviceLinkChanged = hasFieldChanged(data, existing, 'service_center_google_location');
  const serviceAddressChanged =
    hasFieldChanged(data, existing, 'service_center_address') ||
    hasFieldChanged(data, existing, 'dealer_city');

  const dealerManualCoordsChanged =
    !dealerLinkChanged &&
    !norm(merged.dealer_google_location) &&
    ('dealer_latitude' in data || 'dealer_longitude' in data);
  const serviceManualCoordsChanged =
    !serviceLinkChanged &&
    !norm(merged.service_center_google_location) &&
    ('service_center_latitude' in data || 'service_center_longitude' in data);

  const shouldResolveDealer =
    dealerLinkChanged ||
    (dealerAddressChanged && !norm(merged.dealer_google_location)) ||
    (Boolean(norm(merged.dealer_google_location)) && !norm(merged.dealer_embed_url)) ||
    (!norm(merged.dealer_embed_url) &&
      Boolean(composeFallbackAddress(merged.dealer_address, merged.dealer_name, merged.dealer_city))) ||
    (Boolean(norm(merged.dealer_google_location)) &&
      (!norm(merged.dealer_embed_url) ||
        existing?.maps_sync_status === 'pending' ||
        existing?.maps_sync_status === 'failed'));

  const hasServiceInput = Boolean(
    norm(merged.service_center_google_location) || norm(merged.service_center_address)
  );
  const shouldResolveService =
    hasServiceInput &&
    (serviceLinkChanged ||
      (serviceAddressChanged && !norm(merged.service_center_google_location)) ||
      (Boolean(norm(merged.service_center_google_location)) && !norm(merged.service_center_embed_url)) ||
      (!norm(merged.service_center_embed_url) &&
        Boolean(composeFallbackAddress(merged.service_center_address, undefined, merged.dealer_city))) ||
      (Boolean(norm(merged.service_center_google_location)) &&
        (!norm(merged.service_center_embed_url) ||
          existing?.maps_sync_status === 'pending' ||
          existing?.maps_sync_status === 'failed')));

  const clearingService =
    (serviceLinkChanged || serviceAddressChanged) &&
    !hasServiceInput &&
    Boolean(
      existing?.service_center_embed_url ||
        existing?.service_center_latitude != null ||
        existing?.service_center_resolved_maps_url
    );

  if (
    !shouldResolveDealer &&
    !shouldResolveService &&
    !dealerManualCoordsChanged &&
    !serviceManualCoordsChanged &&
    !clearingService
  ) {
    return;
  }

  let dealerResult: ResolvedGoogleMapsLocation | null = null;
  let serviceResult: ResolvedGoogleMapsLocation | null = null;

  const tasks: Promise<void>[] = [];

  if (shouldResolveDealer) {
    tasks.push(
      (async () => {
        const manualCoords = !norm(merged.dealer_google_location)
          ? resolveManualCoords(merged.dealer_latitude, merged.dealer_longitude)
          : null;
        if (manualCoords) {
          dealerResult = {
            latitude: manualCoords.lat,
            longitude: manualCoords.lng,
            resolvedMapsUrl: buildGoogleMapsDirectionsUrlFromCoords(manualCoords.lat, manualCoords.lng),
            embedUrl: buildGoogleMapsEmbedUrlFromCoords(manualCoords.lat, manualCoords.lng),
            placeName: merged.maps_place_name || null,
            status: 'resolved',
            error: null,
          };
          return;
        }
        dealerResult = await resolveGoogleMapsLocation({
          mapsUrl: merged.dealer_google_location,
          fallbackAddress: composeFallbackAddress(
            merged.dealer_address,
            merged.dealer_name,
            merged.dealer_city
          ),
        });
      })()
    );
  } else if (dealerManualCoordsChanged) {
    const manualCoords = resolveManualCoords(merged.dealer_latitude, merged.dealer_longitude);
    if (manualCoords) {
      data.dealer_latitude = manualCoords.lat;
      data.dealer_longitude = manualCoords.lng;
      data.dealer_resolved_maps_url = buildGoogleMapsDirectionsUrlFromCoords(
        manualCoords.lat,
        manualCoords.lng
      );
      data.dealer_embed_url = buildGoogleMapsEmbedUrlFromCoords(manualCoords.lat, manualCoords.lng);
    } else {
      const addr = composeFallbackAddress(
        merged.dealer_address,
        merged.dealer_name,
        merged.dealer_city
      );
      data.dealer_resolved_maps_url = null;
      data.dealer_embed_url = addr ? buildGoogleMapsEmbedUrlFromQuery(addr) : null;
    }
  }

  if (shouldResolveService) {
    tasks.push(
      (async () => {
        const manualCoords = !norm(merged.service_center_google_location)
          ? resolveManualCoords(merged.service_center_latitude, merged.service_center_longitude)
          : null;
        if (manualCoords) {
          serviceResult = {
            latitude: manualCoords.lat,
            longitude: manualCoords.lng,
            resolvedMapsUrl: buildGoogleMapsDirectionsUrlFromCoords(manualCoords.lat, manualCoords.lng),
            embedUrl: buildGoogleMapsEmbedUrlFromCoords(manualCoords.lat, manualCoords.lng),
            placeName: merged.maps_place_name || null,
            status: 'resolved',
            error: null,
          };
          return;
        }
        serviceResult = await resolveGoogleMapsLocation({
          mapsUrl: merged.service_center_google_location,
          fallbackAddress: composeFallbackAddress(
            merged.service_center_address,
            undefined,
            merged.dealer_city
          ),
        });
      })()
    );
  } else if (serviceManualCoordsChanged) {
    const manualCoords = resolveManualCoords(
      merged.service_center_latitude,
      merged.service_center_longitude
    );
    if (manualCoords) {
      data.service_center_latitude = manualCoords.lat;
      data.service_center_longitude = manualCoords.lng;
      data.service_center_resolved_maps_url = buildGoogleMapsDirectionsUrlFromCoords(
        manualCoords.lat,
        manualCoords.lng
      );
      data.service_center_embed_url = buildGoogleMapsEmbedUrlFromCoords(
        manualCoords.lat,
        manualCoords.lng
      );
    } else {
      const addr = composeFallbackAddress(
        merged.service_center_address,
        undefined,
        merged.dealer_city
      );
      data.service_center_resolved_maps_url = null;
      data.service_center_embed_url = addr ? buildGoogleMapsEmbedUrlFromQuery(addr) : null;
    }
  } else if (clearingService) {
    data.service_center_latitude = null;
    data.service_center_longitude = null;
    data.service_center_resolved_maps_url = null;
    data.service_center_embed_url = null;
  }

  await Promise.all(tasks);

  if (dealerResult) {
    const r = dealerResult as ResolvedGoogleMapsLocation;
    data.dealer_latitude = r.latitude;
    data.dealer_longitude = r.longitude;
    data.dealer_resolved_maps_url = r.resolvedMapsUrl;
    data.dealer_embed_url = r.embedUrl;
    if (r.placeName) {
      data.maps_place_name = r.placeName;
    }
  }

  if (serviceResult) {
    const r = serviceResult as ResolvedGoogleMapsLocation;
    data.service_center_latitude = r.latitude;
    data.service_center_longitude = r.longitude;
    data.service_center_resolved_maps_url = r.resolvedMapsUrl;
    data.service_center_embed_url = r.embedUrl;
    if (r.placeName && !data.maps_place_name && !merged.maps_place_name) {
      data.maps_place_name = r.placeName;
    }
  }

  // Determine overall sync status & combined error message
  const finalDealerLat = 'dealer_latitude' in data ? data.dealer_latitude : merged.dealer_latitude;
  const finalServiceLat =
    'service_center_latitude' in data ? data.service_center_latitude : merged.service_center_latitude;
  const finalDealerEmbed =
    'dealer_embed_url' in data ? data.dealer_embed_url : merged.dealer_embed_url;
  const finalServiceEmbed =
    'service_center_embed_url' in data ? data.service_center_embed_url : merged.service_center_embed_url;

  const errors: string[] = [];
  if (dealerResult && (dealerResult as ResolvedGoogleMapsLocation).error) {
    errors.push(`Showroom: ${(dealerResult as ResolvedGoogleMapsLocation).error}`);
  }
  if (serviceResult && (serviceResult as ResolvedGoogleMapsLocation).error) {
    errors.push(`Service Center: ${(serviceResult as ResolvedGoogleMapsLocation).error}`);
  }

  const hasDealerLink = Boolean(norm(merged.dealer_google_location));
  const hasServiceLink = Boolean(norm(merged.service_center_google_location));
  const dealerLinkResolved = !hasDealerLink || typeof finalDealerLat === 'number';
  const serviceLinkResolved = !hasServiceLink || typeof finalServiceLat === 'number';

  if (
    (hasDealerLink || hasServiceLink) &&
    dealerLinkResolved &&
    serviceLinkResolved &&
    (typeof finalDealerLat === 'number' || typeof finalServiceLat === 'number')
  ) {
    data.maps_sync_status = 'resolved';
  } else if (finalDealerEmbed || finalServiceEmbed) {
    data.maps_sync_status = 'address_fallback';
  } else {
    data.maps_sync_status = 'failed';
  }

  data.maps_sync_error = errors.length > 0 ? errors.join(' | ') : null;
  data.maps_synced_at = new Date().toISOString();

  const strapiGlobal = (globalThis as { strapi?: any }).strapi;
  if (errors.length > 0 && strapiGlobal?.log?.warn) {
    strapiGlobal.log.warn(`[dealer-location] Maps sync warning: ${data.maps_sync_error}`);
  }
}

export default {
  async beforeCreate(event: any) {
    const data = event?.params?.data;
    if (!data) return;
    // Fast path when Strapi v5 publishes an already-resolved draft row.
    if (
      data.publishedAt &&
      data.maps_sync_status === 'resolved' &&
      (norm(data.dealer_embed_url) || norm(data.service_center_embed_url))
    ) {
      return;
    }
    await applyGoogleMapsResolution(data, null);
  },

  async beforeUpdate(event: any) {
    const data = event?.params?.data;
    const where = event?.params?.where;
    if (!data) return;

    let existing: DealerLocationRecord | null = null;
    const strapiGlobal = (globalThis as { strapi?: any }).strapi;
    if (where && strapiGlobal?.db?.query) {
      existing = (await strapiGlobal.db.query(UID).findOne({ where })) as DealerLocationRecord | null;
    }

    await applyGoogleMapsResolution(data, existing);
  },
};
