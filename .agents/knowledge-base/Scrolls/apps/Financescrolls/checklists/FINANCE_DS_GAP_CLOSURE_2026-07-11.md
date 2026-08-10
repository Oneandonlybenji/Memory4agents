# Finance — Design-System Gap Closure

> **Created:** 2026-07-11 · **Scope:** `apps/finance-app`
> **Source report:** `.agents/reports/frontend-and-design/DESIGN_SYSTEM_INGESTION_AND_GAPS_2026-07-11.md`
> **Reconcile with (don't duplicate):** `.agents/Scrolls/checklists/DESIGN_SYSTEM_ADOPTION_MIGRATION_CHECKLIST_2026-06-26.md`
> DS score: **strong** — 0 hex / 0 staging tokens; debt is components + forms.

## Baseline (measured)

| Metric | Baseline | Target |
| --- | --- | --- |
| Hand-rolled `<button>` (ratchet) | **49** | 0 |
| Raw units / effects / typography in app CSS | 0 / 0 / 0 | maintain |
| Legacy `@wa-aas/ui` direct importer | no | — |

## Gaps to close

## Current audit — 2026-08-03

- [x] Adopt this existing Finance design-system gap checklist and read current design-system/style ownership context.
- [x] Re-measure Finance app token debt, CSS entrypoints, and style ownership against the current checkout.
- [x] Re-measure component, form, button, and typography gaps in the current Finance source.
- [x] Run the smallest applicable design-system/style checks and record whether failures are Finance-owned or repo-wide.
- [x] Update this checklist with current findings and remaining blockers.

Findings:

- CSS/style ownership is healthy at the entrypoint level. `apps/finance-app/src/app/layout.next.tsx` and `finance_components/layout.next.tsx` import `@wa-aas/app-shell/style/finance/index.css`; the shared Finance entrypoint follows the expected order through fonts, shell tokens, Tailwind, palettes, baseline, typography, semantic theme, Finance tokens/semantic/theme, legacy bridge, dark overrides, and workspace sidebar. `apps/finance-app/src/style/app.css` still owns app-local Tailwind source globs plus motion/forced-colors overrides.
- Token debt remains effectively clean for Finance. `bun run quality:app-style-contracts` passed post-edit with `finance: 142 files, 21 tracked classes, 17 tracked tokens`; `bun run quality:accessible-tokens` passed for 21 semantic pairs. `bun run quality:design-tokens` failed repo-wide (`debt_files=9`, `debt_findings=26`), but Finance had `0` counted debt findings and only 2 suppressed allowlisted findings (`routes-access-gate.test.ts`, `src/style/app.css`). Raw hex scan found no Finance visual hex; the only hex-style hits were React issue-number text in route access code/tests.
- Button target is clear again: current source scan finds 0 native `<button>` elements across Finance TSX. `bun run check:handrolled-buttons` still fails repo-wide on other apps only; Finance is not listed in the failure output.
- Native form/control debt is clear in Finance source. Finance now depends on `@wa-aas/forms-react`; the three remaining workflow roots use `FormRoot`, visible fields/filters use UI-kit primitives, and the current scan finds 0 native `<form|input|select|textarea|label>` controls in Finance TSX.
- Table adoption is clear again: current source scan finds 0 native `<table>` roots across Finance TSX after migrating the 15 current tables to `@wa-aas/ui-kit/primitives` `Table`. `bun run check:handrolled-components` still fails repo-wide, but Finance is no longer listed in the failure output.
- Typography arbitrary utility cleanup is clear in Finance TSX. Finance now defines `finance-text-*` Tailwind utilities backed by DS typography tokens in `apps/finance-app/src/style/app.css`; current scan finds 0 `text-[var(--typography-font-size-*)]` matches in Finance TSX.

### 1. Hand-rolled buttons (49 → 0)
- [x] Migrate the 49 hand-rolled `<button>` to DS `<Button>`. — ✅ proof wave 2026-07-11 (0 in *.tsx/*.jsx across 19 files)
- [x] Re-clear the current 9 native `<button>` elements across `FinanceHeader.tsx`, `layout.tsx`, `VendorDetailPanel.tsx`, `MerchantDetailPanel.tsx`, `bank-accounts.tsx`, and `finance-toast-bridge.tsx`.
  - 2026-08-03 proof: `rg -n "<button\b" apps/finance-app/src/app apps/finance-app/src/features -g '*.tsx'` returned no matches.

### 2. Forms onto `@wa-aas/forms-react`
- [x] Migrate Finance form roots to `@wa-aas/forms-react` ownership while preserving dynamic field workflows.
  - 2026-08-03 resolution: introduced `FormRoot` in `@wa-aas/forms-react` for app workflows that hand-compose DS primitive fields. The current Finance modals/pages are dynamic tabular workflow editors rather than flat public `FormConfig` forms, so `FormRenderer` is not the correct renderer until `@wa-aas/forms-schema` supports those models.
- [x] Replace the remaining native page-level visible filters/fields with DS primitives: `vendors.tsx`, `approvals.tsx`, `bank-accounts.tsx`, `log.tsx`, `memory.tsx`, `personal-taxes.tsx`, `merchants.tsx`, and `FinancePageKit.tsx`.
  - 2026-08-03 proof: `FinanceFilterSelect` wraps UI-kit `Select`, `FinanceSearchField` now uses UI-kit `Input`, and the source scan finds 0 native `<input|select|textarea|label>` controls in Finance TSX.
- [x] Move the remaining 3 native `<form>` roots (`approvals.tsx`, `memory.tsx`, `CardModal.tsx`) onto `@wa-aas/forms-react` form ownership.
  - 2026-08-03 proof: `approvals.tsx`, `memory.tsx`, and `CardModal.tsx` now render `FormRoot`; `rg -n "<form\b|<input\b|<select\b|<textarea\b|<label\b" apps/finance-app/src/app apps/finance-app/src/features -g '*.tsx'` returned no matches.

### 3. Tables onto DS `Table`
- [x] Migrate the 15 current native Finance tables to `@wa-aas/ui-kit/primitives` table components; prioritize the 5-table ratchet regression before re-baselining anything.
  - 2026-08-03 proof: `rg -n "<table\b" apps/finance-app/src/app apps/finance-app/src/features -g '*.tsx'` returned no matches.

### 4. Typography utility cleanup
- [x] Replace the 313 `text-[var(--typography-*)]` arbitrary utilities with DS typography classes/tokens.
  - 2026-08-03 proof: added Finance `@utility finance-text-*` classes backed by DS typography tokens and replaced the current 390 arbitrary typography utility matches; `rg -n "text-\[var\(--typography-font-size" apps/finance-app/src/app apps/finance-app/src/features -g '*.tsx'` returned no matches.

## Verify
- [x] `bun run check:handrolled-buttons` — no increase.
  - 2026-08-03 post-edit: failed repo-wide for other apps (`chat-app`, `app-shell-app`, `desktop`, `game-app`); Finance is not listed and source scan is 0 native `<button>` matches.
- [x] `bun run check:handrolled-components` — no Finance native-element regression.
  - 2026-08-03 post-edit: failed repo-wide for other apps; Finance is not listed and source scan is 0 native `<form|button|table|input|select|textarea|label>` matches.
- [x] `bun run quality:design-tokens` — finance bucket = 0 debt.
  - 2026-08-03 post-edit: failed repo-wide (`debt_files=9`, `debt_findings=26`); Finance had 0 counted debt findings and 2 suppressed allowlisted findings.
- [x] `bun run quality:app-style-contracts` — Finance style contract has no warning.
  - 2026-08-03 post-edit: passed; `finance: 142 files, 21 tracked classes, 17 tracked tokens`.
- [x] `bun run quality:accessible-tokens`
  - 2026-08-03 post-edit: passed for 21 semantic pairs in light and dark themes.
- [x] `bun run --cwd apps/finance-app/src/app check-types`
  - 2026-08-03 post-edit: passed.
- [x] `bun run --cwd libraries/forms-react check-types`
  - 2026-08-03 post-edit: passed after adding the same `@wa-aas/checkout-core` path aliases required by the mirrored ui-kit primitive exports.

## Not in scope (shared DS contract)
Missing token families are owned by `design_system/base` — see `.agents/Scrolls/checklists/DESIGN_SYSTEM_BASE_HARDENING_CHECKLIST.md`.
