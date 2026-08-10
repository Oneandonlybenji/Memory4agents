---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/font-token-gap-audit.md
source-basename: font-token-gap-audit.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/FONT_TOKEN_GAP_AUDIT_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# FONT_TOKEN_GAP_AUDIT — execution checklist

Source report: `font-token-gap-audit.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/font-token-gap-audit.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Font Token Gap Audit — sections: Summary; App Counts; Undefined Font Token Names; Generated Or Legacy Font Token References; Raw Or Prohibited CSS Typography Examples; Arbitrary Typography Class Examples; Remote Font Delivery Examples; Acceptance Criteria.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/font-token-gap-audit.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Generated `--app-css-*type*` and legacy `--text-*` aliases are promoted to stable semantic/base/app-local names where they are production surfaces.
- [ ] Raw or prohibited CSS typography declarations are migrated to tokens or documented as deliberate exceptions.
- [ ] App-local Google Fonts and remote font delivery references are moved into the design-system font asset intake contract.
- [ ] JSX arbitrary typography classes are not part of the default font-delivery audit; run `node design_system/scripts/check-font-token-gaps.mjs --include-arbitrary-classes` for the heavier scan.

### Phase 3 — Summary

- [ ] Assess & close: Font-like token definitions found: 523
- [ ] Assess & close: App font-like token references found: 1765
- [ ] Assess & close: Undefined font-like token names: 0
- [ ] Assess & close: Generated or legacy font token references: 461
- [ ] Assess & close: Raw or prohibited CSS typography declarations: 1269
- [ ] Assess & close: Arbitrary typography classes in app TS/TSX/JS/JSX: not scanned by default; run with `--include-arbitrary-classes`
- [ ] Assess & close: Remote font delivery references: 8

### Phase 4 — Generated Or Legacy Font Token References

- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--font-size`
- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--text-base`
- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--font-weight-normal`
- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--text-2xl`
- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--font-weight-medium`
- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--text-xl`
- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--font-weight-medium`
- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--text-lg`

### Phase 5 — Raw Or Prohibited CSS Typography Examples

- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-size: var(--font-size, var(--brand-font-size-base, 16px))`
- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-size: var(--text-base)`
- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-weight: var(--font-weight-normal, var(--brand-font-weight-normal, 400))`
- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-size: var(--text-2xl)`
- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-weight: var(--font-weight-medium)`
- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-size: var(--text-xl)`
- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-weight: var(--font-weight-medium)`
- [ ] Assess & close: `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-size: var(--text-lg)`

### Phase 6 — Arbitrary Typography Class Examples

- [ ] Assess & close: None found.

### Phase 7 — Remote Font Delivery Examples

- [ ] Assess & close: `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/src/styles/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');`
- [ ] Assess & close: `apps/customer-success-app/Active/wa-aas/templates/Template - Digital Product/src/styles/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&display=swap');`
- [ ] Assess & close: `apps/customer-success-app/Active/wa-aas/templates/Template - Electrician/src/styles/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');`
- [ ] Assess & close: `apps/customer-success-app/Active/wa-aas/templates/Template - Suppliment/src/styles/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap');`
- [ ] Assess & close: `apps/product-app/templates/Project - Integrated Factoring/src/style/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');`
- [ ] Assess & close: `apps/product-app/templates/Template - Digital Product/src/style/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&display=swap');`
- [ ] Assess & close: `apps/product-app/templates/Template - Electrician/src/style/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');`
- [ ] Assess & close: `apps/product-app/templates/Template - Suppliment/src/style/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap');`

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/font-token-gap-audit.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
