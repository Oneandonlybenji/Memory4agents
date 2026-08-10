---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/tokens/CSS/CSS_IMPROVEMENT_CLOSEOUT_2026-06-16.md
source-basename: CSS_IMPROVEMENT_CLOSEOUT_2026-06-16.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/CSS_IMPROVEMENT_CLOSEOUT_2026_06_16_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CSS_IMPROVEMENT_CLOSEOUT_2026_06_16 — execution checklist

Source report: `CSS_IMPROVEMENT_CLOSEOUT_2026-06-16.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/tokens/CSS/CSS_IMPROVEMENT_CLOSEOUT_2026-06-16.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CSS Improvement Closeout — sections: Completed Improvements; Verification.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/tokens/CSS/CSS_IMPROVEMENT_CLOSEOUT_2026-06-16.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Completed Improvements

- [ ] Assess & close: Folder layout guard: `design_system/scripts/check-token-css-layout.mjs` now fails on root-level token CSS files, symlinked token directories, missing typed folders, missing required token sheets, unresolved CSS imports, and the removed legacy `tokens/CSS/Main` bundle.
- [ ] Assess & close: Split entrypoints: `entrypoints/primitives.css`, `entrypoints/tokens.css`, and `entrypoints/runtime.css` now represent primitive/component consumers, all-token consumers, and full runtime consumers. `entrypoints/index.css` is a thin compatibility alias for `runtime.css`.
- [ ] Assess & close: Import boundaries: runtime app CSS now consumes package exports instead of repo-relative `design_system/base/tokens` paths, and the layout checker rejects those boundary violations in the main app CSS entrypoints.
- [ ] Assess & close: Duplicated app CSS reduced: project-management primitive color aliases were removed, customer-success globals collapsed to `entrypoints/tokens.css`, and the leadcarvan factoring template collapsed thirteen token imports to `entrypoints/primitives.css`.
- [ ] Assess & close: Raw CSS gates tightened: the layout checker blocks raw color literals in runtime CSS folders, verifies contrast through `check-token-contrast.mjs`, and is wired into `generate-design-tokens.mjs --check`.
- [ ] Assess & close: Semantic token usage strengthened: the checker verifies semantic role prefixes and component API prefixes, while app-local primitive aliases in project-management are no longer allowed.
- [ ] Assess & close: Cascade layers standardized: `entrypoints/runtime.css` declares the runtime layer order `reset`, `base`, `integrations`, `utilities` and imports reset/global/utilities through those layers.
- [ ] Assess & close: Generated and migration CSS isolated: generated Figma tokens live only in `tokens/CSS/generated/figma.css`; vendor snapshots are classified and checked for provenance without importing generated Figma tokens.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/tokens/CSS/CSS_IMPROVEMENT_CLOSEOUT_2026-06-16.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
