---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/model-inventory/design-tokenization-audit.md
source-basename: design-tokenization-audit.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/DESIGN_TOKENIZATION_AUDIT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# DESIGN_TOKENIZATION_AUDIT — execution checklist

Source report: `design-tokenization-audit.md` (`.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/model-inventory/design-tokenization-audit.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Design Tokenization Audit — sections: Summary; Project Summary; Finding Kinds; Top Debt Files; Allowlisted Sources; Top File Details; Notes; Recommended Next Steps.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/model-inventory/design-tokenization-audit.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Summary

- [ ] Assess & close: Files scanned: 13969
- [ ] Assess & close: Files with any matches: 981
- [ ] Assess & close: Allowlisted token-source files with matches: 981
- [ ] Assess & close: Debt files: 0
- [ ] Assess & close: Total matches: 43386
- [ ] Assess & close: Debt matches: 0

### Phase 3 — Notes

- [ ] Assess & close: This is a static text-pattern audit. It does not understand runtime theming, computed style objects, or whether a literal is intentionally persisted user data.
- [ ] Assess & close: Findings inside token source files are allowlisted so the audit can preserve the current semantic token contract without treating its raw literals as migration debt.
- [ ] Assess & close: High-score files are the best migration candidates for replacing hard-coded colors, palette references, and arbitrary px values with semantic tokens or shared scales.

### Phase 4 — Recommended Next Steps

- [ ] Assess & close: Split mixed app-shell theme files into token-only sources and component/layout CSS so raw token definitions can be allowlisted without hiding implementation debt.
- [ ] Assess & close: Retire `crm/dark-overrides.css` by replacing legacy hard-coded Tailwind color utilities with semantic classes or shared component variants.
- [ ] Assess & close: Replace direct `var(--dt-palette-___)` usage in app feature code with semantic surface, status, field, button, or tag tokens.
- [ ] Assess & close: Convert the highest-score app surfaces, especially onboarding, chat panels, and creative preview tools, away from raw palette values and arbitrary pixel utilities.
- [ ] Assess & close: Decide explicit policy for non-app surfaces such as email templates, model-management web UIs, and backend-stored brand defaults.
- [ ] Assess & close: Normalize generated front-end templates into semantic tokens before promotion into a manifest app or shared package.
- [ ] Assess & close: Add a CI or pre-merge step once the allowlist is stable enough that new debt should fail review.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/model-inventory/design-tokenization-audit.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
