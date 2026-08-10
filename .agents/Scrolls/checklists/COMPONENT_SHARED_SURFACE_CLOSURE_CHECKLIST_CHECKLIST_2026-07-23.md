---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/component-shared-surface-closure-checklist.md
source-basename: component-shared-surface-closure-checklist.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/COMPONENT_SHARED_SURFACE_CLOSURE_CHECKLIST_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# COMPONENT_SHARED_SURFACE_CLOSURE_CHECKLIST — execution checklist

Source report: `component-shared-surface-closure-checklist.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/component-shared-surface-closure-checklist.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Component Shared Surface Closure Checklist — sections: Current Baseline; Checklist; Acceptance Criteria; Verification.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/component-shared-surface-closure-checklist.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Keep component import boundaries green.
- [ ] Close the public-ui front-end primitive gap.
- [ ] Close the public-flow primitive gap.
- [ ] Add coverage markers for shared imports reused by multiple apps.
- [ ] Decide whether zero-root app inventories are accurate.
- [ ] Refresh the component evidence.
- [ ] Strict component boundary check passes with 0 violations.
- [ ] Public front-end header/footer/layout status is shared or intentionally split with evidence.
- [ ] Public-flow presentation primitives are shared or intentionally app-owned with evidence.
- [ ] High-reuse shared imports have applicable fixture/story, a11y, responsive, and theme markers.
- [ ] Zero-root app inventory rows are either fixed or documented.

### Phase 3 — Current Baseline

- [ ] Assess & close: Strict app component boundary check passes with 0 violations.
- [ ] Assess & close: Component overlap audit reports 62 reusable shared imports used by more than one app.
- [ ] Assess & close: Public UI audit still reports gaps for front-end header/footer/layout and public-flow primitives.
- [ ] Assess & close: App component inventory reports 681 component files across 13 app checklists.
- [ ] Assess & close: Front End, Mobile, and Sandbox currently report 0 component roots in the app component inventory.

### Phase 4 — Checklist

- [ ] Assess & close: Run `node design_system/scripts/check-app-component-boundaries.mjs --strict-local --verbose`.
- [ ] Assess & close: Fix any app-local primitive imports by switching consumers to `@wa-aas/ui-kit` or `@wa-aas/ui-kit/primitives`.
- [ ] Assess & close: Fix any deprecated `@wa-aas/ui` imports in app code unless the file is an allowed compatibility shim.
- [ ] Assess & close: Add the strict boundary check to the design-system gate if it is not already part of the recurring workflow.
- [ ] Assess & close: Inspect the audit row for `Public front-end header/footer/layout`.
- [ ] Assess & close: Confirm whether `libraries/platform/public-ui/src/frontend/FrontendLayout.tsx`, `FrontendHeader.tsx`, and `FrontendFooter.tsx` are the canonical shared primitives.
- [ ] Assess & close: Keep App Shell wrappers app-owned only for offline/auth/runtime behavior.
- [ ] Assess & close: Update imports or audit expectations so the overlap audit reports `shared` or a documented app-local wrapper split.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/component-shared-surface-closure-checklist.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
