---
status: active
source-report: .agents/reports/app-crm/CRM_CONTACTS_PAGE_UX_REVIEW_2026-07-16.md
source-basename: CRM_CONTACTS_PAGE_UX_REVIEW_2026-07-16.md
category: app-crm
lane: CRMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/CRM_CONTACTS_PAGE_UX_REVIEW_2026_07_16_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CRM_CONTACTS_PAGE_UX_REVIEW_2026_07_16 — execution checklist

Source report: `CRM_CONTACTS_PAGE_UX_REVIEW_2026-07-16.md` (`.agents/reports/app-crm/CRM_CONTACTS_PAGE_UX_REVIEW_2026-07-16.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM Contacts Page UX Review — 2026-07-16 — sections: Decision; Evidence and scope; Scorecard; What the market patterns have in common; Prioritized findings; Recommended desktop layout; Recommended mobile layout; Implementation sequence.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/crm-contacts-page-ux-review-2026-07-16.md` — 21/39 done (54%), name-overlap score 3
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/crm-contacts-leadcaravan-integration-design-checklist-2026-07-21.md` — 4/164 done (2%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/legacy/crm-page-organization-migration-checklist.md` — 0/107 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/legacy/memory/crm-page-organization-migration-checklist.md` — 0/107 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-page-ownership-review-2026-07-16.md` — 28/29 done (97%), name-overlap score 2
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-crm/CRM_CONTACTS_PAGE_UX_REVIEW_2026-07-16.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Evidence and scope

- [ ] Assess & close: Canonical route: `/crm/contacts`; `/crm/sales/contacts` loads the same page.
- [ ] Assess & close: Owning page: `apps/crm-app/src/features/people/pages/list/ContactsPage.tsx`.
- [ ] Assess & close: Runtime: direct CRM app from this checkout at `http://127.0.0.1:3002/crm/contacts`.
- [ ] Assess & close: Viewports: desktop 1440 × 1000 and mobile 390 × 844, light and dark themes.
- [ ] Assess & close: States: populated state inspected in the browser; loading, empty, error,
- [ ] Assess & close: The already-running App Shell container was excluded from visual proof because
- [ ] Assess & close: No Core Web Vitals trace was captured because the required Chrome DevTools MCP

### Phase 3 — Implementation sequence

- [ ] Assess & close: Remove the circular `Smart lists (v2)` action.
- [ ] Assess & close: Move views, search, filters, and table directly below the page header.
- [ ] Assess & close: Compress healthy source metadata; collapse insights/outreach/readiness.
- [ ] Assess & close: Add recovery actions to both empty-state variants.
- [ ] Assess & close: Reduce row actions to the frequent actions plus overflow.
- [ ] Assess & close: Fix sortable-header and dialog accessibility.
- [ ] Assess & close: Merge V2 saved-view CRUD and advanced AND/OR filter builder.
- [ ] Assess & close: Persist sort, columns, density, and filters with each view.

### Phase 4 — Source map

- [ ] Assess & close: Route ownership: `apps/crm-app/src/app/crm-route-manifest.ts:575`.
- [ ] Assess & close: Header, dashboard sections, filters, table, and empty state:
- [ ] Assess & close: Non-persisted local layout state:
- [ ] Assess & close: Contact modal:
- [ ] Assess & close: Shared table sorting and row semantics:
- [ ] Assess & close: Existing saved-view and advanced-filter capability to reuse:

### Phase 5 — Proof limits

- [ ] Assess & close: This is a review and recommendation artifact; no CRM product code changed.
- [ ] Assess & close: Empty, fatal-error, permission-denied, and very-large-dataset states were not
- [ ] Assess & close: Keyboard and screen-reader findings are based on rendered markup/source, not a
- [ ] Assess & close: Performance remains unmeasured until Chrome DevTools tracing is available.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-crm/CRM_CONTACTS_PAGE_UX_REVIEW_2026-07-16.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
