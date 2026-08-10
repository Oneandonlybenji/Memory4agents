---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/color-token-debt-index.md
source-basename: color-token-debt-index.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/COLOR_TOKEN_DEBT_INDEX_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# COLOR_TOKEN_DEBT_INDEX — execution checklist

Source report: `color-token-debt-index.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/color-token-debt-index.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Color Token Debt Index — sections: Snapshot; Priority Index; Project Counts; Top Color Debt Files; Repeated Vendor Token Copies; Closure Order; Verification.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/color-token-debt-index.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Repeated Vendor Token Copies

- [ ] Assess & close: Replace copied vendor token files with imports from `@wa-aas/design-system-base/tokens/primitives/colors.css`.
- [ ] Assess & close: Move generated/vendor token copies into a documented generated-artifact path and classify them separately.
- [ ] Assess & close: If templates must be standalone, keep a generated manifest that proves the file mirrors the design-system token source.

### Phase 3 — Closure Order

- [ ] Assess & close: Fix `check-token-contrast.mjs` paths and run the contrast check.
- [ ] Assess & close: Reclassify generated token-source files so `design_system/tokens/CSS/primitives/colors.css`, `figma.css`, and copied vendor token sheets do not inflate app debt.
- [ ] Assess & close: Replace product/customer-success template Tailwind palette utilities with semantic roles.
- [ ] Assess & close: Decide whether app-shell sandbox surfaces are production debt or generated/sandbox debt; route them into the right bucket.
- [ ] Assess & close: Migrate `semantic-theme.css` away from raw color literals and `--palette-*` usage.
- [ ] Assess & close: Close smaller project tails after the major buckets are under control.

### Phase 4 — Verification

- [ ] Assess & close: `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens -- --check --fail-on-debt` fails with 1,117 debt files and 44,827 total debt findings.
- [ ] Assess & close: `node design_system/scripts/check-token-contrast.mjs` fails before contrast evaluation because it resolves stale token paths.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/color-token-debt-index.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
