# Auto-Meet Feature Research 06 - Route Day Builder

Parent checklist: [AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md](../../checklists/AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md)  
Strategy: [auto-meet-feature-completion-strategy-2026-07-30.md](../../strategies/auto-meet-feature-completion-strategy-2026-07-30.md)  
Implementation checklist: [06-route-day-builder-checklist-2026-07-30.md](../../checklists/tools/auto-meet/06-route-day-builder-checklist-2026-07-30.md)

## Current Baseline

Auto-Meet has a travel mode, radius, demo route, route scan button, route notes, ranked prospect list, and local appointment holds. The CRM in-person planner already groups meeting candidates by location key and builds sequential meetings inside one calendar day using duration and buffer settings.

The missing feature is an operator-grade route day builder: start point, end point, max stops, break rules, preferred windows, and optimized stop ordering.

## Research Notes

Google's Routes API Compute Route Matrix can return distance and duration for multiple origins and destinations. The docs define element limits and per-element errors, so Auto-Meet must handle partial route failures and cap batch sizes. The old Distance Matrix API is legacy; new work should target Routes API primitives or an internal provider abstraction with equivalent matrix output.

Route optimization does not need a perfect vehicle-routing solver for the first milestone. A pragmatic nearest-neighbor plus priority score pass can support a small field-sales route, then later swap in stronger optimization behind the same contract.

## Recommendation

Add a `RouteDayPlan` model with inputs: start location, optional end location, travel mode, date, working window, break window, max stops, max travel time, meeting duration, buffer, and candidate filters. The backend/provider layer should compute a route matrix for geocoded candidates. The planner should return selected stops, rejected candidates with reasons, travel estimates, and schedule slots.

## Proof Gates

- Contract proof: route-day inputs/outputs are typed and independent from provider-specific payloads.
- Provider proof: route matrix calls respect limits and handle per-element errors.
- Source/test proof: optimization respects max stops, buffers, breaks, working hours, and blocked contacts.
- Browser proof: users can edit constraints and see the route rebuild without layout jumps.

## Sources

- Google Routes API overview: https://developers.google.com/maps/documentation/routes
- Google Compute Route Matrix docs: https://developers.google.com/maps/documentation/routes/compute_route_matrix

