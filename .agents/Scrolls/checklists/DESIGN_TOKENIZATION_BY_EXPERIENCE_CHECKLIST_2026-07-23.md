---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/model-inventory/design-tokenization-by-experience.md
source-basename: design-tokenization-by-experience.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/DESIGN_TOKENIZATION_BY_EXPERIENCE_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# DESIGN_TOKENIZATION_BY_EXPERIENCE — execution checklist

Source report: `design-tokenization-by-experience.md` (`.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/model-inventory/design-tokenization-by-experience.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Design Tokenization by Experience — sections: Summary; Experience summary; Notes; Per-experience detail.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/model-inventory/design-tokenization-by-experience.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Summary

- [ ] Assess & close: Experiences: 10
- [ ] Assess & close: Scoped files: 1381
- [ ] Assess & close: Scoped files with findings: 0
- [ ] Assess & close: Debt files: 0
- [ ] Assess & close: Debt findings: 0
- [ ] Assess & close: Debt score: 0
- [ ] Assess & close: Status: `pass`

### Phase 3 — Notes

- [ ] Assess & close: This is a CSV-scoped merge over the core design tokenization findings.
- [ ] Assess & close: Coverage status is based on route-map scopes resolving to scannable source files.
- [ ] Assess & close: Use `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens` to refresh base findings before reruns.

### Phase 4 — Per-experience detail

- [ ] Assess & close: File scopes: `apps/app-shell-app/src/app/components/auth/CreateAccountPage.tsx`, `apps/app-shell-app/src/app/components/auth/SignInPage.tsx`, `apps/app-shell-app/src/app/components/auth/ForgotPasswordPage.tsx`, `apps/app-shell-app/src/app/components/auth/ResetPasswordPage.tsx`, `apps/app-shell-app/src/app/components/auth/VerifyEmailResultPage.tsx`, `apps/app-shell-app/src/app/components/auth/ConfirmEmailPage.tsx`, `apps/app-shell-app/src/app/components/auth/OAuthCallbackPage.tsx`
- [ ] Assess & close: Route paths: `/auth/callback`, `/confirm-email`, `/create-account`, `/forgot-password`, `/login`, `/reset-password`, `/sign-in`, `/verify-email`
- [ ] Assess & close: Route definition files: `apps/app-shell-app/src/app/components/auth/ConfirmEmailPage.tsx`, `apps/app-shell-app/src/app/components/auth/CreateAccountPage.tsx`, `apps/app-shell-app/src/app/components/auth/ForgotPasswordPage.tsx`, `apps/app-shell-app/src/app/components/auth/OAuthCallbackPage.tsx`, `apps/app-shell-app/src/app/components/auth/ResetPasswordPage.tsx`, `apps/app-shell-app/src/app/components/auth/SignInPage.tsx`, `apps/app-shell-app/src/app/components/auth/VerifyEmailResultPage.tsx`
- [ ] Assess & close: No files with matching tokenization findings in this scope.
- [ ] Assess & close: File scopes: `apps/app-shell-app/src/app/components/CartPage.tsx`, `apps/app-shell-app/src/app/components/checkout`, `apps/app-shell-app/src/app/components/CookiePage.tsx`, `apps/app-shell-app/src/app/components/PricingPage.tsx`, `apps/app-shell-app/src/app/components/PrivacyPage.tsx`, `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`, `apps/app-shell-app/src/app/components/backend/TeamPage.tsx`, `apps/app-shell-app/src/app/components/ToolsPage.tsx`, `apps/app-shell-app/src/app/components/TermsOfServicePage.tsx`, `apps/app-shell-app/src/app/page.tsx`
- [ ] Assess & close: Route paths: `/`, `/cart`, `/checkout`, `/checkout/success`, `/cookies`, `/pricing`, `/privacy`, `/profile`, `/team`, `/terms`, `/tools`
- [ ] Assess & close: Route definition files: `apps/app-shell-app/src/app/components/CartPage.tsx`, `apps/app-shell-app/src/app/components/CookiePage.tsx`, `apps/app-shell-app/src/app/components/PricingPage.tsx`, `apps/app-shell-app/src/app/components/PrivacyPage.tsx`, `apps/app-shell-app/src/app/components/TermsOfServicePage.tsx`, `apps/app-shell-app/src/app/components/checkout/CheckoutProviderPanel.tsx`, `apps/app-shell-app/src/app/page.tsx`, `apps/app-shell-app/src/app/profile/page.tsx`, `apps/app-shell-app/src/app/team/page.tsx`, `apps/app-shell-app/src/app/tools/page.tsx`
- [ ] Assess & close: No files with matching tokenization findings in this scope.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/model-inventory/design-tokenization-by-experience.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
