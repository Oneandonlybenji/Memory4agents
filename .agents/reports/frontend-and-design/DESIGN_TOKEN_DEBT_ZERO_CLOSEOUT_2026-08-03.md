# Design Token Debt Zero Closeout

Date: 2026-08-03

Checklist: `.agents/Scrolls/checklists/DESIGN_TOKEN_DEBT_ZERO_CHECKLIST_2026-08-03.md`

Baseline audit: `.agents/reports/frontend-and-design/ALL_APPS_DESIGN_SYSTEM_DEBT_AUDIT_2026-08-03.md`

## Current Gate State

- `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens`
  - Generated: `2026-08-03T23:36:36.034Z`
  - Files scanned: 8,845
  - Debt files: 0
  - Debt findings: 0
  - Suppressed findings: 9,776 across 223 files
- `bun run quality:app-style-contracts`
  - Generated: `2026-08-03T23:34:53.083Z`
  - Passed for 11 apps
  - Warnings: 0

## Strict Debt Resolution

Strict app debt was removed from:

- `apps/customer-success-app/src/app/customer_succes_components/DataQualityPanel.tsx`
- `apps/customer-success-app/src/app/customer_succes_components/CsmPortfolioRollup.tsx`
- `apps/app-shell-app/src/app/workspace/[appId]/unavailable/page.tsx`

Strict global debt was removed or narrowly classified in:

- `libraries/model-manager/src/embed.ts`
- `apps/app-shell-app/model-inventory/src/audit-design-tokenization.ts`
- `design_system/scripts/check-site-color-primitives.mjs`
- Kotlin `src/test` fixture files under `services/chat/chat-gateway/src/test/kotlin/**`

## Style Warning Resolution

The non-failing raw style warnings were converted to token-backed surfaces in:

- `apps/creative-app/src/app/features/creatives/hook-testing/hook-test-page.tsx`
- `apps/creative-app/src/app/features/live-streaming/live-streaming-page.tsx`
- `apps/crm-app/src/features/admin/pages/CustomFieldsPage.tsx`
- `apps/crm-app/src/features/offers/pages/OfferDetailPage.tsx`
- `apps/customer-success-app/src/app/pages/AccountDetailPage.tsx`

The replacements use existing semantic surfaces such as `--status-success-soft`, `--status-warning-soft`, `--status-info-soft`, `--status-danger-soft`, `--muted`, `--accent`, and `--border`.

## Suppressed Finding Decisions

Suppressed findings are not counted as strict debt, but they remain intentionally visible in the audit so future app-promotion work does not mistake "uncounted" for "clean."

| Project | Suppressed findings | Decision |
| --- | ---: | --- |
| `apps/app-shell-app` | 3,318 | Token-source files, shell component docs, generated templates, and test fixtures. Keep suppressed; active app strict debt is zero. |
| `apps/product-app` | 1,812 | Generated offer-management and tracking-app inventory. Keep suppressed while generated/reference; reopen as active app UI cleanup if promoted into hand-authored product surfaces. |
| `services/App-Shell` | 1,459 | Generated schema/report output plus fixture/script surfaces. Keep suppressed; not active app UI. |
| `design_system/base` | 1,232 | Mirrored/generated design-system examples and component inventory. Keep suppressed as design-system reference material. |
| `apps/creative-app` | 719 | Generated landing templates, browser smoke fixtures, and Figma plugin prototype. Active Creative style warnings were fixed separately. |
| `design_system/tokens` | 590 | Token-source definitions. Keep suppressed as the canonical raw-value source. |
| `apps/chat-app` | 120 | Generated/imported chat UI assets. Keep suppressed unless the generated assets become edited active UI. |
| `services/creative` | 105 | Generated competitive-ads board and smoke fixture data. Keep suppressed. |
| `apps/project-management-app` | 97 | Test fixtures plus token-source/style surfaces. Keep suppressed. |
| `scripts` | 73 | Generated site-breakdown and Figma token sync tooling. Keep suppressed. |
| `apps/desktop` | 55 | Generated/template desktop surfaces. Keep suppressed. |
| `services/crm` | 52 | Email template output. Keep suppressed as email-template material. |
| `services/legal` | 50 | Email/document export template output. Keep suppressed as template material. |
| `design_system/motion system` | 49 | Generated motion-system preview. Keep suppressed. |
| `apps/crm-app` | 37 | Test fixture, token source, and generated script surfaces. Active CRM style warnings were fixed separately. |
| `services/chat` | 4 | Kotlin `src/test` fixture literals. Keep suppressed through the narrow test-fixture classifier. |
| `apps/finance-app` | 2 | Test fixture and token-source surfaces. Keep suppressed. |
| `libraries/game/client-engine` | 2 | Particle-system test fixture. Keep suppressed. |

## Remaining Non-Token Debt

This closeout only zeros the strict token gate and app style warning debt. The baseline audit also reported hand-rolled button ratchet debt in Chat, App Shell, Desktop, and Game. That component-system debt is outside this checklist and should stay on its own execution track.
