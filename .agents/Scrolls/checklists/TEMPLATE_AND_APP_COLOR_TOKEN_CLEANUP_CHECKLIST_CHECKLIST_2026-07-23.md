---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/template-and-app-color-token-cleanup-checklist.md
source-basename: template-and-app-color-token-cleanup-checklist.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/TEMPLATE_AND_APP_COLOR_TOKEN_CLEANUP_CHECKLIST_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# TEMPLATE_AND_APP_COLOR_TOKEN_CLEANUP_CHECKLIST — execution checklist

Source report: `template-and-app-color-token-cleanup-checklist.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/template-and-app-color-token-cleanup-checklist.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Template And App Color Token Cleanup Checklist — sections: Current Baseline; Checklist; Acceptance Criteria; Verification.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/template-and-app-color-token-cleanup-checklist.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Remove or reclassify copied customer-success vendor token sheets.
- [ ] Migrate customer-success template palette utilities.
- [ ] Migrate product template palette utilities.
- [ ] Decide game-surface policy.
- [ ] Close smaller app/service tails.
- [ ] Refresh counts and index.
- [ ] Customer-success template color debt reaches zero or generated token sheets are separately classified.
- [ ] Product template color debt reaches zero.
- [ ] Game surfaces either reach zero global color debt or have game-owned semantic token exceptions.
- [ ] Smaller app/service tails reach zero.
- [ ] Duplicated product/customer-success templates do not drift after cleanup.

### Phase 3 — Checklist

- [ ] Assess & close: Target: `apps/customer-success-app/Active/wa-aas/templates/*/src/styles/vendor/ds-tokens/colors.css`.
- [ ] Assess & close: Prefer imports from `@wa-aas/design-system-base/tokens/primitives/colors.css` where templates do not need standalone snapshots.
- [ ] Assess & close: If standalone snapshots are required, generate them from the design system and classify them as generated artifacts.
- [ ] Assess & close: Start with highest-count templates from the color debt index.
- [ ] Assess & close: Replace Tailwind palette utilities with semantic template classes or design-system roles.
- [ ] Assess & close: Keep brand-specific values in template token files, not component markup.
- [ ] Assess & close: Start with `apps/product-app/templates/Template - Solar/src/app/components/Estimator.tsx`.
- [ ] Assess & close: Continue with HVAC pages listed in the top debt table.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/template-and-app-color-token-cleanup-checklist.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
