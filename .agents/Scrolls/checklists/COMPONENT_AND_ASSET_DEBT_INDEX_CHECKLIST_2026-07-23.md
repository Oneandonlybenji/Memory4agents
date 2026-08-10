---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/component-and-asset-debt-index.md
source-basename: component-and-asset-debt-index.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/COMPONENT_AND_ASSET_DEBT_INDEX_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# COMPONENT_AND_ASSET_DEBT_INDEX — execution checklist

Source report: `component-and-asset-debt-index.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/component-and-asset-debt-index.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Component And Asset Debt Index — sections: Snapshot; Component Priority Index; Asset Priority Index; App Asset Counts; Design-System Asset Catalog; Closure Order; Verification.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/component-and-asset-debt-index.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Closure Order

- [ ] Assess & close: Keep the strict component boundary check passing while component imports are migrated.
- [ ] Assess & close: Close or classify the two public-ui primitive gaps in the overlap audit.
- [ ] Assess & close: Triage the 48 UI-kit ownership gaps into mirror, host-owned, or out-of-scope buckets.
- [ ] Assess & close: Remove the two exact duplicate component groups, then review the same-name groups for real promotion candidates.
- [ ] Assess & close: Promote reviewed font files through `design_system/assets` and `design_system/tokens/CSS/foundations/fonts.css`.
- [ ] Assess & close: Add an asset usage scanner that distinguishes media paths from `/assets/*` app routes.
- [ ] Assess & close: Catalog shared template logos, previews, hero media, Lottie, Rive, and video assets before adding more app-local files.

### Phase 3 — Verification

- [ ] Assess & close: Component checklist generation passes and writes 13 app checklists.
- [ ] Assess & close: Component duplicate generation passes with 2 exact groups.
- [ ] Assess & close: Component overlap audit passes with 62 reusable shared imports and 6,381 hard-coded color matches across 557 files.
- [ ] Assess & close: Strict app component boundary check passes.
- [ ] Assess & close: Design-system intake passes for library catalog plus asset catalog.
- [ ] Assess & close: UI-kit typecheck passes.
- [ ] Assess & close: UI-kit ownership guard passes but reports 48 informational gap files.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/component-and-asset-debt-index.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
