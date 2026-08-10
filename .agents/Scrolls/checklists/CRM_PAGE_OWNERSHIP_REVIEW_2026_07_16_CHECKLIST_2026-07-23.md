---
status: active
source-report: .agents/reports/app-crm/CRM_PAGE_OWNERSHIP_REVIEW_2026-07-16.md
source-basename: CRM_PAGE_OWNERSHIP_REVIEW_2026-07-16.md
category: app-crm
lane: CRMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10
queued-from: .agents/Scrolls/checklists-queue/CRM_PAGE_OWNERSHIP_REVIEW_2026_07_16_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# CRM_PAGE_OWNERSHIP_REVIEW_2026_07_16 — execution checklist

Source report: `CRM_PAGE_OWNERSHIP_REVIEW_2026-07-16.md` (`.agents/reports/app-crm/CRM_PAGE_OWNERSHIP_REVIEW_2026-07-16.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM Page Ownership Review - 2026-07-16 — sections: Scope And Proof Level; Execution Update - 2026-07-16; Executive Decision; Inventory Defect Found During Review; Ownership Rules Used; Move Or Retarget To Creative - 29 Routes; Move Or Retarget To App Shell - 6 Routes; Split CRM Integrations From App Shell Integrations - 1 Route.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-page-ownership-review-2026-07-16.md` — 28/29 done (97%), name-overlap score 3
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/legacy/crm-page-organization-migration-checklist.md` — 0/107 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/legacy/memory/crm-page-organization-migration-checklist.md` — 0/107 done (0%), name-overlap score 2
  - `.agents/Scrolls/checklists/crm-contacts-page-ux-review-2026-07-16.md` — 21/39 done (54%), name-overlap score 2
  - `.agents/Scrolls/checklists/tools-page-ownership-index-2026-07-16.md` — 14/19 done (74%), name-overlap score 2
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-crm/CRM_PAGE_OWNERSHIP_REVIEW_2026-07-16.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Scope And Proof Level

- [ ] Assess & close: remain CRM-owned;
- [ ] Assess & close: move or redirect to Creative;
- [ ] Assess & close: move or redirect to App Shell;
- [ ] Assess & close: hand off to another canonical owner; or
- [ ] Assess & close: be merged/retired as compatibility or implementation-variant routes.

### Phase 3 — Execution Update - 2026-07-16

- [ ] Assess & close: exactly `29` legacy CRM routes now redirect to Creative;
- [ ] Assess & close: exactly `6` legacy CRM routes now redirect to App Shell;
- [ ] Assess & close: the old CRM URLs remain registered so existing deep links continue to work;
- [ ] Assess & close: canonical-owner redirects bypass CRM alpha, production-scope, operational,
- [ ] Assess & close: all `35` moved route ids are removed from CRM sidebar, mobile utility, and
- [ ] Assess & close: `forms` and `admin-permissions` are no longer advertised as CRM GA pages;
- [ ] Assess & close: CRM backend/data contracts for form submissions, contacts, attribution, and
- [ ] Assess & close: focused ownership/governance tests: `6` passed, `417` assertions;

### Phase 4 — Executive Decision

- [ ] Assess & close: Decks and Lead Magnets to Creative.
- [ ] Assess & close: Brand Themes to Creative.
- [ ] Assess & close: CRM Settings and company/team permission management to App Shell.
- [ ] Assess & close: Docker Inventory to Tech.
- [ ] Assess & close: Forty duplicate/compatibility routes retired after redirect telemetry.

### Phase 5 — Inventory Defect Found During Review

- [ ] Assess & close: `73` direct routes;
- [ ] Assess & close: `72` redirect routes.

### Phase 6 — Ownership Rules Used

- [ ] Assess & close: CRM owns customer and company records, relationship state, pipeline/deal
- [ ] Assess & close: Creative owns campaign creation, creative content, email/content authoring,
- [ ] Assess & close: App Shell owns identity, user profile, company/workspace settings, roles and
- [ ] Assess & close: Legal owns legal workspace pages even when CRM remains the execution surface
- [ ] Assess & close: Tech owns infrastructure/operator tooling such as Docker inventory.
- [ ] Assess & close: Compatibility aliases are not product pages. Keep them only long enough to

### Phase 7 — Recommended Migration Order

- [ ] Assess & close: Fix `check-crm-surface-inventory.mjs` so comments before `id` do not hide
- [ ] Assess & close: Add `contacts-v2` to production/deferred classification and entity
- [ ] Assess & close: Add a test proving the script and exported manifest contain the same route
- [ ] Assess & close: Retarget Deck and Lead Magnet CRM aliases to Creative.
- [ ] Assess & close: Retarget Brand Theme aliases to Creative.
- [ ] Assess & close: Retarget company/account identity aliases to App Shell.
- [ ] Assess & close: Preserve old URLs as redirects; do not copy the destination page source into
- [ ] Assess & close: Move company/workspace permission editing into App Shell Team.

### Phase 8 — Acceptance Gates For Any Move

- [ ] Assess & close: The destination owns the page source; CRM uses a redirect or shared contract,
- [ ] Assess & close: No app imports another app directly.
- [ ] Assess & close: Existing CRM deep links redirect predictably.
- [ ] Assess & close: CRM data remains authoritative for customer/audience/submission/attribution
- [ ] Assess & close: App Shell remains authoritative for profile, company, role, permission, and
- [ ] Assess & close: Creative remains authoritative for content/campaign/deck/lead-magnet
- [ ] Assess & close: Route inventory, route contracts, sidebar navigation, command palette, tests,
- [ ] Assess & close: Browser proof covers authenticated desktop/mobile routing and relevant

### Phase 9 — Primary Source Evidence

- [ ] Assess & close: `apps/crm-app/src/app/crm-route-manifest.ts`
- [ ] Assess & close: `apps/crm-app/src/app/crm-production-scope.ts`
- [ ] Assess & close: `apps/crm-app/src/app/crm-entity-registry.ts`
- [ ] Assess & close: `apps/crm-app/src/app/crm-deferred-surface-governance.ts`
- [ ] Assess & close: `apps/crm-app/scripts/check-crm-surface-inventory.mjs`
- [ ] Assess & close: `apps/crm-app/crm_components/navigation.ts`
- [ ] Assess & close: `apps/crm-app/src/features/sandbox-crm/pages.tsx`
- [ ] Assess & close: `apps/creative-app/src/app/route-registry.ts`

### Phase 10 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-crm/CRM_PAGE_OWNERSHIP_REVIEW_2026-07-16.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
