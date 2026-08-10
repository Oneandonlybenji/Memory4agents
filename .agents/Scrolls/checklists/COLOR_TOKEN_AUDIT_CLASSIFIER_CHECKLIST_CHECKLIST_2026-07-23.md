---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/color-token-audit-classifier-checklist.md
source-basename: color-token-audit-classifier-checklist.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/COLOR_TOKEN_AUDIT_CLASSIFIER_CHECKLIST_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# COLOR_TOKEN_AUDIT_CLASSIFIER_CHECKLIST — execution checklist

Source report: `color-token-audit-classifier-checklist.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/color-token-audit-classifier-checklist.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Color Token Audit And Classifier Checklist — sections: Current Baseline; Checklist; Acceptance Criteria; Verification.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/color-token-audit-classifier-checklist.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Fix contrast checker paths.
- [ ] Reclassify canonical design-system token files.
- [ ] Reclassify generated or mirrored design-system component files.
- [ ] Reclassify copied vendor token sheets.
- [ ] Split audit output buckets.
- [ ] Refresh the index after classifier changes.
- [ ] `node design_system/scripts/check-token-contrast.mjs` runs against current token files.
- [ ] Design-system token-source files are not counted as app color debt.
- [ ] Copied vendor token sheets are classified or removed according to a documented ownership rule.
- [ ] The color debt index separates production cleanup from generated/sandbox/classifier cleanup.

### Phase 3 — Current Baseline

- [ ] Assess & close: Repo-wide design-token audit: 1,117 debt files and 44,827 total debt findings.
- [ ] Assess & close: Color-only recalculated debt: 34,911 findings across 983 files.
- [ ] Assess & close: Token-source/generated files are still counted as debt in some places.
- [ ] Assess & close: `node design_system/scripts/check-token-contrast.mjs` currently fails before contrast evaluation because it looks for stale paths.

### Phase 4 — Checklist

- [ ] Assess & close: Update `design_system/scripts/check-token-contrast.mjs` to read from current token paths:
- [ ] Assess & close: `design_system/tokens/CSS/primitives/colors.css`
- [ ] Assess & close: `design_system/tokens/CSS/themes/light.css`
- [ ] Assess & close: `design_system/tokens/CSS/themes/dark.css`
- [ ] Assess & close: Preserve support for current generated token format.
- [ ] Assess & close: Verify light and dark contrast pairs run instead of failing on `ENOENT`.
- [ ] Assess & close: Ensure `design_system/tokens/CSS/primitives/colors.css` is treated as token-source debt, not app debt.
- [ ] Assess & close: Ensure `design_system/tokens/CSS/generated/figma.css` is treated as generated token-source debt, not app debt.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/color-token-audit-classifier-checklist.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
