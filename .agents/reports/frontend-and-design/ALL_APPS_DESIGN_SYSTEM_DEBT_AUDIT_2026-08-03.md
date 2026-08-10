# All Apps Design-System Debt Audit

Date: 2026-08-03

Scope: app-facing WA-AAS surfaces under `apps/**`, as seen by the repo-owned design-token audit, app style-contract audit, accessible-token audit, and hand-rolled button ratchet. This is a static design-system debt audit, not a browser screenshot or runtime visual QA pass.

## Evidence

- `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens`
  - Passed and refreshed `apps/app-shell-app/model-inventory/design-tokenization-audit.json` and `.md`.
  - Scanned 8,843 files.
  - Found 9 strict debt files / 26 strict findings globally.
  - Found 219 allowlisted files / 9,769 suppressed findings. Suppressed findings do not fail the gate, but they are not proof of design-system cleanliness.
- `bun run quality:design-tokens`
  - Failed, as expected from the strict findings above.
- `bun run quality:app-style-contracts`
  - Passed for 11 apps.
  - Warnings remain in Creative, CRM, and Customer Success.
- `bun run quality:accessible-tokens`
  - Passed for 21 semantic pairs across light and dark themes.
- `bun run check:handrolled-buttons`
  - Failed the component ratchet:
    - `chat-app`: 289 -> 358, +69.
    - `app-shell-app`: 616 -> 643, +27.
    - `desktop`: 0 -> 6, +6.
    - `game-app`: 0 -> 1, +1.

## Read This First

There are three different debt classes in the current results:

- Strict token debt: counted findings in non-allowlisted files. These block `quality:design-tokens`.
- Suppressed token findings: raw colors, spacing, or style literals in token sources, generated templates, tests, email templates, or other allowlisted surfaces. These do not fail today, but high counts identify areas where app code may still be generated or visually inconsistent.
- Component/style-contract debt: hand-rolled component ratchet failures and non-failing app style warnings.

## Highest-Priority Apps

| Priority | App | Current debt signal | Why it should improve next |
| --- | --- | --- | --- |
| 1 | Customer Success | 3 strict token findings across 2 files; 1 style-contract warning | It is the highest-scored promoted app token debt: `apps/customer-success-app/src/app/customer_succes_components/DataQualityPanel.tsx`, `apps/customer-success-app/src/app/customer_succes_components/CsmPortfolioRollup.tsx`, and `apps/customer-success-app/src/app/pages/AccountDetailPage.tsx`. |
| 2 | App Shell | 5 strict token findings in 1 file; +27 hand-rolled buttons; 3,318 suppressed findings | The strict file is `apps/app-shell-app/src/app/workspace/[appId]/unavailable/page.tsx`. The shell also owns many token-source and generated bridge files, so debt here leaks into the shared wrapper experience. |
| 3 | Chat | +69 hand-rolled buttons; 120 suppressed generated findings | Token audit does not count strict app debt for Chat, but the button ratchet is the largest component-system regression. The suppressed findings are concentrated in generated/imported chat UI assets. |
| 4 | Product | 1,812 suppressed findings across 50 files; no strict app debt | Product has the largest app-level suppressed token surface, mostly generated offer-management and tracking-app pages. This is not a failing gate today, but it is the biggest consistency risk if those generated pages become active product surfaces. |
| 5 | Creative | 0 strict token debt; 719 suppressed findings; 6 app style-contract warnings | The Creative-specific report already covers this app. Remaining debt is now mostly generated/test/Figma-plugin inventory plus raw `color-mix(...)` literals in hook testing and live streaming pages. |
| 6 | CRM | 0 strict token debt; 37 suppressed findings; 3 app style-contract warnings | CRM is broadly tokenized but still has dynamic `color-mix(...)` literals in custom field and offer detail UI. |
| 7 | Desktop and Game | Desktop +6 hand-rolled buttons; Game +1 hand-rolled button | Small component-system regressions. Token/style checks do not show major app debt here. |
| 8 | Projects | 0 strict token debt; 97 suppressed findings | Suppressed findings are mostly tests and token-source surfaces. No current style-contract warning. |

## App-by-App Findings

| App package | Strict debt | Suppressed token findings | Style-contract warning | Component ratchet |
| --- | ---: | ---: | --- | --- |
| `apps/app-shell-app` | 5 findings / 1 file | 3,318 / 70 files | Not in the 11-app style contract output | +27 hand-rolled buttons |
| `apps/chat-app` | 0 | 120 / 2 files | None | +69 hand-rolled buttons |
| `apps/creative-app` | 0 | 719 / 21 files | 6 raw style literals | None reported |
| `apps/crm-app` | 0 | 37 / 5 files | 3 raw style literals | None reported |
| `apps/customer-success-app` | 3 findings / 2 files | 0 | 1 raw style literal | None reported |
| `apps/desktop` | 0 | 55 / 3 files | Not in the 11-app style contract output | +6 hand-rolled buttons |
| `apps/finance-app` | 0 | 2 / 2 files | None | None reported |
| `apps/front-end` | No token matches reported | No token matches reported | None | None reported |
| `apps/game-app` | No token matches reported | No token matches reported | None | +1 hand-rolled button |
| `apps/legal-app` | No token matches reported | No token matches reported | None | None reported |
| `apps/product-app` | 0 | 1,812 / 50 files | None | None reported |
| `apps/project-management-app` | 0 | 97 / 12 files | None | None reported |
| `apps/tech-app` | No token matches reported | No token matches reported | None | None reported |

## Strict App Token Debt

These are the app files that currently block strict token quality:

| File | Findings | Kinds |
| --- | ---: | --- |
| `apps/app-shell-app/src/app/workspace/[appId]/unavailable/page.tsx` | 5 | `inline_px_style` x5 |
| `apps/customer-success-app/src/app/customer_succes_components/DataQualityPanel.tsx` | 2 | `arbitrary_color_utility` x1, `theme_fallback_literal` x1 |
| `apps/customer-success-app/src/app/customer_succes_components/CsmPortfolioRollup.tsx` | 1 | `arbitrary_px_utility` x1 |

## App Style-Contract Warnings

- Creative: 6 raw `color-mix(...)` style literals in `hook-test-page.tsx` and `live-streaming-page.tsx`.
- CRM: 3 dynamic `color-mix(...)` style literals in `CustomFieldsPage.tsx` and `OfferDetailPage.tsx`.
- Customer Success: 1 arbitrary `bg-[color-mix(...)]` utility in `AccountDetailPage.tsx`.

These are non-failing warnings today, but they are good cleanup targets because they bypass reusable semantic surfaces.

## Global Non-App Blockers

The user asked for apps, but these non-app files still block `quality:design-tokens` and will keep the global design-token gate red even after app files are fixed:

| File | Findings | Kinds |
| --- | ---: | --- |
| `libraries/model-manager/src/embed.ts` | 10 | `inline_px_style` x8, `color_literal` x2 |
| `services/App-Shell/app-shell/src/test/kotlin/chat/gateway/frontend/FrontEndPreviewRepositoryTest.kt` | 3 | `color_literal` x3 |
| `services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeFigmaSyncServiceTest.kt` | 2 | `color_literal` x2 |
| `services/chat/chat-gateway/src/test/kotlin/chat/gateway/creative/CreativeMarketingContentRepositoryTest.kt` | 1 | `color_literal` x1 |
| `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsEntityWriteControllerTest.kt` | 1 | `color_literal` x1 |
| `design_system/scripts/check-site-color-primitives.mjs` | 1 | `theme_fallback_literal` x1 |

## Recommended Fix Order

1. Clear strict app token blockers in Customer Success and App Shell.
2. Reduce the hand-rolled button ratchet, starting with Chat, then App Shell.
3. Convert Creative, CRM, and Customer Success style-contract warnings to semantic tokens or reusable helpers.
4. Decide whether Product's generated offer-management/tracking pages should remain allowlisted generated surfaces. If they are active app UI, promote them into design-system cleanup work.
5. Sweep the small Desktop/Game button regressions.
6. Clear global non-app blockers so `quality:design-tokens` can turn green after the app fixes.
