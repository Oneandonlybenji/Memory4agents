---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/ui-kit-ownership-and-duplicates-checklist.md
source-basename: ui-kit-ownership-and-duplicates-checklist.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/UI_KIT_OWNERSHIP_AND_DUPLICATES_CHECKLIST_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# UI_KIT_OWNERSHIP_AND_DUPLICATES_CHECKLIST — execution checklist

Source report: `ui-kit-ownership-and-duplicates-checklist.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/ui-kit-ownership-and-duplicates-checklist.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** UI-Kit Ownership And Duplicate Component Checklist — sections: Current Baseline; Checklist; Acceptance Criteria; Verification.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/ui-kit-ownership-and-duplicates-checklist.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Classify all UI-kit ownership gaps.
- [ ] Mirror or exclude classified gap files.
- [ ] Remove exact duplicate component groups.
- [ ] Classify same-name component variants.
- [ ] Preserve feature-tier boundaries.
- [ ] Refresh ownership evidence.
- [ ] UI-kit typecheck passes.
- [ ] UI-kit ownership guard has 0 unclassified gap files.
- [ ] Exact duplicate groups are 0 or documented generated/runtime artifacts.
- [ ] High-frequency same-name variant groups are classified with ownership decisions.
- [ ] Domain component roots remain app-owned unless a concrete shared consumer exists.

### Phase 3 — Current Baseline

- [ ] Assess & close: `@wa-aas/ui-kit` typecheck passes.
- [ ] Assess & close: `bun run --cwd design_system/base/mirrored-components --no-install check:drift` passes but reports 48 informational gap files.
- [ ] Assess & close: Duplicate report scans 681 component files.
- [ ] Assess & close: Exact duplicate report shows 2 exact groups and 4 files.
- [ ] Assess & close: Same-name report shows 52 variant groups that require manual review.
- [ ] Assess & close: Cross-app exact duplicate groups are currently 0.

### Phase 4 — Checklist

- [ ] Assess & close: Run `bun run --cwd design_system/base/mirrored-components --no-install check:drift`.
- [ ] Assess & close: Copy the 48 gap files into a working triage table.
- [ ] Assess & close: Mark each file as `mirror`, `host-owned`, or `out-of-scope`.
- [ ] Assess & close: Mirror only reusable presentation/components; keep route contracts, runtime wiring, app data, and host-only shims out of the primitive tier unless a feature tier is explicit.
- [ ] Assess & close: For `mirror` files, update `design_system/base/mirrored-components/tooling/generate-kit.mjs` or the covered source list.
- [ ] Assess & close: For `host-owned` files, narrow the ownership guard scope or add a documented exclusion.
- [ ] Assess & close: For `out-of-scope` files, move them out of covered folders or document why they should not appear in the guard.
- [ ] Assess & close: Rerun drift until the remaining gap list is intentional.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/ui-kit-ownership-and-duplicates-checklist.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
