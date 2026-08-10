# Auto-Meet Feature Research 01 - CRM Location Geocoding

Parent checklist: [AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md](../../checklists/AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md)  
Strategy: [auto-meet-feature-completion-strategy-2026-07-30.md](../../strategies/auto-meet-feature-completion-strategy-2026-07-30.md)  
Implementation checklist: [01-geocoding-crm-locations-checklist-2026-07-30.md](../../checklists/tools/auto-meet/01-geocoding-crm-locations-checklist-2026-07-30.md)

## Current Baseline

Auto-Meet already reads CRM locations from `/backend/crm/locations` through the CRM contract path in `apps/app-shell-app/src/sandbox/src/pages/tools/AutoMeetPage.tsx`. The mapper in `AutoMeet.logic.ts` converts those rows into prospect candidates and marks them `requiresGeocoding: true`. The current CRM `FrontendLocation` contract exposes `id`, `name`, `type`, `status`, `enhancedStatus`, `address`, relationship refs, relationship totals, and `url`, but it does not expose latitude, longitude, place id, geocode confidence, or geocode status.

The current UI is honest about this gap: CRM rows are "read only" and distance uses route placement until geocoding is promoted.

## Research Notes

Google's Geocoding API accepts postal addresses and returns geometry, a `location_type`, `place_id`, formatted address, status, and status-specific failure reasons. The docs explicitly distinguish successful `OK`, empty `ZERO_RESULTS`, quota/billing failures, denied requests, invalid requests, and retryable `UNKNOWN_ERROR`. The docs also warn not to parse formatted addresses as the durable source of truth; address components should be selected by type.

The browser Geolocation API remains a separate consented user-position primitive. It should locate the rep, not enrich CRM customer addresses. Server-side geocoding is a better fit for CRM addresses because provider keys, quota, retry, cache, and audit state belong behind the backend/provider boundary.

## Recommendation

Add a backend-owned geocode enrichment path for CRM locations before improving the UI map. Extend the CRM location contract with nullable `latitude`, `longitude`, `geocodeStatus`, `geocodeConfidence`, `geocodeProvider`, `geocodeProviderPlaceId`, `geocodedAt`, and `geocodeErrorCode`. Keep raw provider payloads in backend-owned metadata, not the App Shell page.

The first UI milestone should display three states: ready geocode, needs review, and not geocoded. Auto-Meet should rank route distance only for ready geocodes and keep address-only rows visible in a review queue.

## Proof Gates

- Contract proof: generated CRM contract exposes geocode fields without importing service code into App Shell.
- Backend/API proof: geocode job handles `OK`, `ZERO_RESULTS`, quota, denied, invalid, and retryable errors.
- Database proof: CRM locations persist coordinates and geocode status without overwriting raw address provenance.
- Browser proof: Auto-Meet shows ready/review/missing geocode states and does not imply distance accuracy for un-geocoded rows.

## Sources

- Google Geocoding API request/response docs: https://developers.google.com/maps/documentation/geocoding/guides-v3/requests-geocoding
- MDN Geolocation API: https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API

