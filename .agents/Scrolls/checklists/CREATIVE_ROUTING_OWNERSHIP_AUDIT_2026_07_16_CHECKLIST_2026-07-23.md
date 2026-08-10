---
status: active
source-report: .agents/reports/frontend-and-design/CREATIVE_ROUTING_OWNERSHIP_AUDIT_2026-07-16.md
source-basename: CREATIVE_ROUTING_OWNERSHIP_AUDIT_2026-07-16.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15
queued-from: .agents/Scrolls/checklists-queue/CREATIVE_ROUTING_OWNERSHIP_AUDIT_2026_07_16_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# CREATIVE_ROUTING_OWNERSHIP_AUDIT_2026_07_16 — execution checklist

Source report: `CREATIVE_ROUTING_OWNERSHIP_AUDIT_2026-07-16.md` (`.agents/reports/frontend-and-design/CREATIVE_ROUTING_OWNERSHIP_AUDIT_2026-07-16.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Creative Routing Ownership Audit — 2026-07-16 — sections: Purpose; Sources Reviewed; Ownership Rules; Executive Decision; Keep In Creative — 52 Contracted Routes; Conditional Creative Labs — 7 Routes; Move To App Shell — 5 Routes; Return To Sandbox — 21 Routes.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md` — 124/131 done (95%), name-overlap score 3
  - `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/FINANCE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md` — 96/96 done (100%), name-overlap score 2
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/CREATIVE_ROUTING_OWNERSHIP_AUDIT_2026-07-16.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Purpose

- [ ] Assess & close: which pages belong permanently in Creative;
- [ ] Assess & close: which routes are App Shell concerns;
- [ ] Assess & close: which pages are still Sandbox prototypes or references;
- [ ] Assess & close: which routes belong to Sales/CRM;
- [ ] Assess & close: which routes should be retired; and
- [ ] Assess & close: where the router and route contract disagree.

### Phase 3 — Sources Reviewed

- [ ] Assess & close: `module-catalog.yml`
- [ ] Assess & close: `apps/app-shell-app/README.md`
- [ ] Assess & close: `apps/app-shell-app/src/sandbox/README.md`
- [ ] Assess & close: `apps/creative-app/src/app/route-registry.ts`
- [ ] Assess & close: `apps/creative-app/src/app/route-contract.ts`
- [ ] Assess & close: `apps/creative-app/creative_components/routes.tsx`
- [ ] Assess & close: `apps/creative-app/src/app/features/channels/pages.tsx`
- [ ] Assess & close: `apps/creative-app/src/app/pages/SandboxDesignPages.tsx`

### Phase 4 — Ownership Rules

- [ ] Assess & close: Creative owns campaign creation, audiences, creative production, asset
- [ ] Assess & close: App Shell owns identity, profile, billing, permissions, shared developer
- [ ] Assess & close: Sandbox owns generic prototypes, diagnostics, demonstrations, and experiments
- [ ] Assess & close: CRM/Sales owns pipeline, outreach, sales operations, account drilldowns, and
- [ ] Assess & close: A Creative URL rendering an `@sandbox/pages/*` component is migration debt,
- [ ] Assess & close: Compatibility redirects are not canonical product pages and should not appear

### Phase 5 — Keep In Creative — 52 Contracted Routes

- [ ] Assess & close: `/creative`
- [ ] Assess & close: `/creative/campaigns`
- [ ] Assess & close: `/creative/campaigns/new`
- [ ] Assess & close: `/creative/audiences`
- [ ] Assess & close: `/creative/audiences/builder`
- [ ] Assess & close: `/creative/creatives`
- [ ] Assess & close: `/creative/reporting`
- [ ] Assess & close: `/creative/data`

### Phase 6 — Conditional Creative Labs — 7 Routes

- [ ] Assess & close: `/creative/studios/camera-capture`
- [ ] Assess & close: `/creative/studios/clip-editor`
- [ ] Assess & close: `/creative/studios/ai`
- [ ] Assess & close: `/creative/studios/voice`
- [ ] Assess & close: `/creative/studios/characters`
- [ ] Assess & close: `/creative/studios/avatar-model`
- [ ] Assess & close: `/creative/studios/world-builder`
- [ ] Assess & close: migrate the implementation and its data/behavior into a Creative-owned

### Phase 7 — Move To App Shell — 5 Routes

- [ ] Assess & close: Keep `/creative/settings` only as a compatibility redirect to `/profile`.
- [ ] Assess & close: Keep `/creative/billing` only as a compatibility redirect to
- [ ] Assess & close: Remove the root `/design-system/*` redirect into Creative. A global route

### Phase 8 — Return To Sandbox — 21 Routes

- [ ] Assess & close: `/creative/templates/ads`
- [ ] Assess & close: `/creative/templates/landers`
- [ ] Assess & close: `/creative/templates/content`
- [ ] Assess & close: `/creative/templates/products`
- [ ] Assess & close: `/creative/templates/social`
- [ ] Assess & close: `/creative/templates/lists`
- [ ] Assess & close: `/creative/analytics/campaigns`
- [ ] Assess & close: `/creative/analytics/content`

### Phase 9 — Move To CRM/Sales — 11 Routes

- [ ] Assess & close: `/creative/sales`
- [ ] Assess & close: `/creative/sales/pipeline`
- [ ] Assess & close: `/creative/sales/outreach`
- [ ] Assess & close: `/creative/sales/resources`
- [ ] Assess & close: `/creative/sales/operations`
- [ ] Assess & close: `/creative/sales/research`
- [ ] Assess & close: `/creative/sales/operations/team-performance`
- [ ] Assess & close: `/creative/sales/operations/meeting-quality`

### Phase 10 — Retire — 8 Routes

- [ ] Assess & close: `/creative/promotions`
- [ ] Assess & close: `/creative/recreate`
- [ ] Assess & close: `/creative/recreate/2026-05-28T00-04-07-764Z_advanced_dupe`
- [ ] Assess & close: `/creative/2026-05-28T00-04-07-764Z_advanced_dupe`
- [ ] Assess & close: `/creative/recreate/2026-05-27T23-31-32-468Z_advanced_dupe`
- [ ] Assess & close: `/creative/2026-05-27T23-31-32-468Z_advanced_dupe`
- [ ] Assess & close: `/creative/recreate/2026-05-27T20-39-29-857Z_advanced_dupe`
- [ ] Assess & close: `/creative/2026-05-27T20-39-29-857Z_advanced_dupe`

### Phase 11 — Sandbox Coupling

- [ ] Assess & close: `17` belong to the routes recommended to return to Sandbox;
- [ ] Assess & close: `7` power conditional Creative studios;
- [ ] Assess & close: `1` mounts the duplicate `/creative/studios/social-account-ops` route.

### Phase 12 — Verification

- [ ] Assess & close: `63` focused Creative routing, navigation, ownership, redirect, checkout,
- [ ] Assess & close: Creative `tsc --noEmit` passed.
- [ ] Assess & close: App Shell route-contract tests passed (`17` tests).
- [ ] Assess & close: CRM route-contract tests passed (`5` tests), and CRM contract typecheck passed.
- [ ] Assess & close: The focused Creative Airtable authorization-policy test passed in the
- [ ] Assess & close: `quality:shell-manifest`, `quality:shell-routes`, and the direct
- [ ] Assess & close: Direct Creative `@sandbox/pages/*` imports are zero.
- [ ] Assess & close: The ownership model reports `54` canonical routes, `47` compatibility

### Phase 13 — Recommended Order

- [ ] Assess & close: Fix the router/contract drift and add an explicit canonical-owner model.
- [ ] Assess & close: Move shell concerns behind App Shell compatibility redirects.
- [ ] Assess & close: Move Sales routes to CRM/Sales compatibility destinations.
- [ ] Assess & close: Remove the 21 Sandbox/reference routes from Creative navigation and
- [ ] Assess & close: Decide and migrate or redirect the seven conditional studios.
- [ ] Assess & close: Delete the recreate/advanced-dupe and promotions routes.
- [ ] Assess & close: Run focused route, navigation, type, shell-boundary, browser, and telemetry

### Phase 14 — Execution Update — 2026-07-16

- [ ] Assess & close: `54` canonical Creative routes;
- [ ] Assess & close: `47` compatibility redirects: `10` App Shell, `12` CRM/Sales, `13` Creative consolidation, and `12` Sandbox;
- [ ] Assess & close: `8` retired routes;
- [ ] Assess & close: zero direct `@sandbox/pages/*` imports in Creative;
- [ ] Assess & close: App Shell destinations at `/tools/routes`, `/tools/design-system`, profile integrations, and admin-only `/tools/data-operations/airtable`;
- [ ] Assess & close: CRM destinations for the Sales family and company detail;
- [ ] Assess & close: Sandbox-native routes for returned generic prototypes, diagnostics, and rejected studios;
- [ ] Assess & close: native Creative ownership retained for Clip Editor and Creative Builder;

### Phase 15 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/CREATIVE_ROUTING_OWNERSHIP_AUDIT_2026-07-16.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
