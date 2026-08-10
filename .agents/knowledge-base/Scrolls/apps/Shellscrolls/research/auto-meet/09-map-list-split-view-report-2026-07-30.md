# Auto-Meet Feature Research 09 - Map and List Split View

Parent checklist: [AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md](../../checklists/AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md)  
Strategy: [auto-meet-feature-completion-strategy-2026-07-30.md](../../strategies/auto-meet-feature-completion-strategy-2026-07-30.md)  
Implementation checklist: [09-map-list-split-view-checklist-2026-07-30.md](../../checklists/tools/auto-meet/09-map-list-split-view-checklist-2026-07-30.md)

## Current Baseline

Auto-Meet is currently list-first. It shows the active route source, CRM location load status, candidate cards, selected prospect details, route notes, appointment holds, and provider boundaries. CRM rows can be labeled "Geocode pending."

There is no map surface yet, which is appropriate while geocoding is incomplete. A map without real coordinates would imply accuracy the system does not have.

## Research Notes

A field-sales map should not become a decorative canvas. It needs to support scanning, selection, route order, filters, failure states, and accessibility. Map markers also require stable coordinates and clear data provenance. Provider map SDKs can be expensive and operationally sensitive, so provider choice should sit behind a contract and env policy.

The UI should keep the list as the command surface. The map should add spatial context and route confidence, not hide business criteria.

## Recommendation

Add the split view after geocoding and route matrix contracts land. Use a dense list beside a map on desktop and tabs or a drawer on mobile. Filters should cover status, owner, priority, appointment readiness, consent state, and geocode state. Marker state should reflect readiness: ready, review, blocked, and selected.

## Proof Gates

- Data proof: markers render only for geocoded rows with valid coordinates.
- UI proof: list selection and map marker selection stay synchronized.
- Accessibility proof: every map action has a keyboard/list equivalent.
- Browser proof: desktop and mobile screenshots show non-overlapping controls and readable cards.

## Sources

- Google Routes API overview: https://developers.google.com/maps/documentation/routes
- Google Geocoding API request/response docs: https://developers.google.com/maps/documentation/geocoding/guides-v3/requests-geocoding

