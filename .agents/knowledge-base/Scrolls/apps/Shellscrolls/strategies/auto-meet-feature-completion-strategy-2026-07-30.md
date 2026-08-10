# Auto-Meet Feature Completion Strategy - 2026-07-30

Parent checklist: [AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md](../checklists/AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md)  
Active RYG source: [AUTO_MEET_TOOL_COMPLETION_RYG_CHECKLIST_2026-07-30.md](../../../../../Scrolls/checklists/AUTO_MEET_TOOL_COMPLETION_RYG_CHECKLIST_2026-07-30.md)

## Objective

Promote Auto-Meet from a read-only CRM-location prototype into a field-sales scheduling workflow that can safely rank CRM locations, suggest calendar-aware visits, create reviewed CRM/calendar records, and capture post-meeting outcomes. The implementation must preserve the current boundaries: App Shell may consume shared contracts or backend APIs, but it must not import CRM service implementation code.

## Current Foundation

- App Shell page: `apps/app-shell-app/src/sandbox/src/pages/tools/AutoMeetPage.tsx`
- Auto-Meet logic/tests: `apps/app-shell-app/src/sandbox/src/pages/tools/AutoMeet.logic.ts` and `AutoMeet.logic.test.ts`
- Tool capsule: `tool/auto-meet/README.md` and `tool/auto-meet/launch.json`
- CRM location contract: `apps/app-shell-app/contracts/crm/src/data-models.ts`
- CRM API path helper: `apps/app-shell-app/contracts/crm/src/api-contract.ts`
- CRM in-person planner reference: `apps/crm-app/src/features/growth/services/in-person-appointment-planner.ts`
- CRM persistence references: `libraries/artifacts/schema-packs/crm/postgres/schema-catalog.md`

## Sequencing

### Phase 1 - Data readiness and ranking

1. Complete CRM location geocoding first. Every downstream route/map feature depends on trustworthy latitude/longitude, confidence, and review states.
2. Add contact matching next. Ranked route candidates are useful only when Auto-Meet can surface the safest person/channel to pursue.
3. Add priority scoring after geocoding/contact matching. Keep the model deterministic, explainable, and versioned.

### Phase 2 - Scheduling and writes

4. Add calendar-aware scheduling as a read-first provider integration. Use free/busy windows plus CRM calendar settings before creating events.
5. Add consent and compliance gates before any outreach or provider send path is promoted.
6. Add CRM writeback behind explicit confirmation, idempotency, and partial-failure handling.

### Phase 3 - Field workflow completion

7. Add route day builder once geocoded candidates and calendar windows are reliable.
8. Add outreach drafts as reviewed artifacts, not live sends.
9. Add map/list split view after geocoded coordinates are available.
10. Add post-meeting workflow to close the loop into CRM activities, bookings, follow-ups, and future scoring.

## Cross-Cutting Contracts

- Keep provider API keys and raw provider payloads behind backend/provider boundaries.
- Extend `FrontendLocation` only through generated/shared CRM contracts.
- Add a dedicated Auto-Meet contract or CRM endpoint contract before writes.
- Preserve consent-first browser geolocation and contact-outreach gates as separate permissions.
- Keep local demo/seed fallback states visible until runtime and provider proof exists.

## Proof Policy

Each feature checklist must remain open until its proof lane is actually collected:

- Source/test proof: focused unit/integration tests pass in this checkout.
- Backend/API proof: endpoint contract, auth, idempotency, errors, and degraded states are verified.
- Database proof: direct CRM readback proves persisted rows and relationships.
- Provider proof: current provider calls are verified with safe credentials or documented sandbox mode.
- Browser proof: App Shell route is loaded with desktop/mobile states and no misleading empty/overlap UI.
- Runtime proof: local route/API behavior is tested against this checkout, not another mounted container.

## Completion Reporting

The active RYG source checklist reports current Auto-Meet feature completion as code-backed foundation rows divided by all counted implementation rows. Research artifacts do not count as feature implementation. As of this strategy, the active RYG checklist starts at 4 done and 10 open rows, or 28.6% implementation completion, before generator-added verifier follow-ups.

