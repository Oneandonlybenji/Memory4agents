# Creative — Design-System Gap Closure

> **Created:** 2026-07-11 · **Scope:** `apps/creative-app`
> **Source report:** `.agents/reports/frontend-and-design/DESIGN_SYSTEM_INGESTION_AND_GAPS_2026-07-11.md`
> **Reconcile with (don't duplicate):** `.agents/Scrolls/checklists/DESIGN_SYSTEM_ADOPTION_MIGRATION_CHECKLIST_2026-06-26.md`
> Creative + Product are the **two largest token-debt buckets** in the repo. Tokenize **promoted runtime routes before generated/Figma-mirror folders.**

## 2026-08-03 Codex audit pass

- [x] Re-read repo guidance, `module-catalog.yml`, `launch/boundaries.yml`, and design-system ownership/lifecycle docs.
- [x] Re-read the current generated design-token audit at `apps/app-shell-app/model-inventory/design-tokenization-audit.{md,json}`.
- [x] Inspect Creative style ingestion, app-local CSS, Creative design-system runtime/catalog, and landing-page builder token sync surfaces.
- [x] Run focused design-system gates or record the current blocker with exact command evidence.
- [x] Add/update a source-backed Creative design-system gap report under `.agents/reports/frontend-and-design/`.
- [x] Record final current gaps and next fix order in this checklist.

Initial evidence before the closure implementation:

- `bun run quality:app-style-contracts` passed for 11 apps. Creative: 466 files scanned, 8 tracked classes, 16 tracked tokens, 1 warning.
- `bun run quality:design-tokens` failed: `files_scanned=8780`, `files_with_matches=239`, `debt_files=10`, `debt_findings=81`, `suppressed_findings=12110`, `suppressed_files=229`, `report_not_written`.
- Persisted token audit showed Creative as the largest real app debt bucket at the start of this closure pass: 1 debt file / 55 findings in `apps/creative-app/src/app/data/starter-landing-page-templates.generated.ts`, plus 3077 suppressed findings.
- `bun run check:handrolled-buttons` failed globally due Chat/App Shell/Projects/Desktop/Game increases, not Creative. Creative currently has 172 script-matched hand-rolled buttons against the 184 baseline.
- Report: `.agents/reports/frontend-and-design/CREATIVE_DESIGN_SYSTEM_GAP_AUDIT_2026-08-03.md`.

## 2026-08-03 Codex closure implementation pass

- [x] Keep true generated starter/client-success/Figma snapshots on a documented generated cleanup path without suppressing promoted Creative runtime files.
- [x] Remove promoted Creative runtime exact-path suppressions from `audit-design-tokenization.ts`.
- [x] Tokenize the promoted runtime findings exposed by that classifier change.
- [x] Regenerate `design-tokenization-audit.{md,json}` and verify Creative reports `0` debt findings.
- [x] Re-run the hand-rolled button ratchet and record Creative-specific status.

Closure evidence:

- `bun test apps/app-shell-app/model-inventory/src/audit-design-tokenization.test.mjs` passed: 30 tests, including promoted Creative runtime surfaces classified as `ui_surface` and generated starter/client-success/Figma surfaces classified as `generated_template`.
- `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens` wrote refreshed audit artifacts with global `files_scanned=8843`, `files_with_matches=228`, `debt_files=9`, `debt_findings=26`, `suppressed_findings=9769`, `suppressed_files=219`; Creative is `debt_findings=0`, `suppressed_findings=719`, `suppressed_files=21`.
- Focused non-generated Creative runtime scanner reports `raw-fontSize-expressions=0` across `apps/creative-app/src/app` and `apps/creative-app/creative_components`.
- Focused promoted-runtime scanner reports no `var(--palette-*)`, raw hex, or raw rgb color debt across non-generated/non-test Creative runtime source.
- `bun run quality:design-tokens` still exits 1 globally: `debt_files=9`, `debt_findings=26`, but its uncounted-project output lists `apps/creative-app debt_findings=0`.
- `bun run check:handrolled-buttons` still exits 1 globally due Chat/App Shell/Desktop/Game increases; Creative is not a regression and is currently 172 against the 184 baseline.
- `bun run quality:app-style-contracts` passed for 11 apps. Creative is 466 files scanned, 8 tracked classes, 18 tracked tokens, 1 warning.
- `bun run --cwd apps/creative-app/src/app check-types` passed.
- Figma tab raw Tailwind palette utility scanner reports `unique=0`, `refs=0`.
- Scoped generated alias scan reports no `--creative-palette-*`, `--creative-motion-*`, `--creative-ease-*`, or `--app-css-creative-app-*` references in Creative source/Figma/theme paths.
- Scoped remaining `--creative-*` scan reports 635 refs / 78 unique tokens / 58 files, limited to app/runtime APIs (`--creative-builder`, `--creative-template`, `--creative-route`, `--creative-dynamic`, `--creative-theme`, `--creative-waapi`, density/control, dot/progress/spinner hooks).
- `git diff --check -- <touched Creative/checklist/model-inventory/Figma paths>` passed.
- `timeout 600 bun run --cwd apps/creative-app/src/app build` passed after the current 2026-08-03 edits: `Compiled successfully in 2.5min`, route table emitted, exit 0. The current build fix uses a direct `.ts` import for the app-shell Next config helper plus `allowImportingTsExtensions` so Next does not rewrite `@wa-aas/app-shell/next` to the bare `src/next` directory.

## Baseline (measured)

| Metric | Baseline | Target |
| --- | --- | --- |
| Hand-rolled `<button>` (ratchet) | **721** | 0 |
| Raw units / effects / typography in app CSS | 0 / 2 / 0 | 0 |
| Legacy `@wa-aas/ui` direct importer | no | — |

## Gaps to close

### 1. Hand-rolled buttons (721 → 0)
- [x] Migrate hand-rolled `<button>` to DS `<Button>` on promoted route surfaces first. — ✅ scale wave 2026-07-11 (~531 migrated; residual 5 = 2 Next error boundaries + 2 builder-chrome + 1 MotionLab; `tsc --noEmit` exit 0 clean. 127 more `<button>` live only in generated `clientSuccessSites/*.generated.ts` site snapshots — not React, out of scope)

### 2. Inline typography → DS type tokens
- [x] Replace the ~796 inline `fontSize` sites with DS typography tokens/utilities. — ✅ 2026-08-03 runtime pass: non-generated Creative `src/app` + `creative_components` scanner now reports `raw-fontSize-expressions=0`. Generated/template/Figma mirror residuals stay on the separate generated cleanup path.

### 3. Retire local `--creative-*` and `--app-css-*` layers
- [x] Migrate the local `--creative-*` vars to DS tokens (keep only true app overrides in the app `tokens.css`). — ✅ 2026-08-03 closure: generated `--creative-palette-*`, `--creative-motion-*`, and `--creative-ease-*` refs are 0 in scoped Creative source/Figma/theme scan. Remaining `--creative-*` refs are app/runtime APIs: builder compatibility colors/shadows, route loader, template variables, dynamic color variables, theme override persistence, WAAPI controls, density/control, spinner, dot, and progress hooks. Current scoped count is 635 refs / 78 unique tokens / 58 files.
- [x] Migrate the `--app-css-creative-app-*` staging vars to DS tokens. — ✅ 2026-08-03 closure: `--app-css-creative-app-*` refs are 0 in Creative source/Figma/theme scan. `creative-animation-examples.css` now uses shared `--motion-*`, `--motion-ease-*`, `--shadow-*`, status, and DS semantic tokens.

### 4. Generated / Figma-mirror surfaces (raw Tailwind palette utilities)
- [x] Sweep raw Tailwind palette utilities (`bg-gray-*`/`text-blue-*`) in Figma/plugin mirror tabs → DS semantic classes. — ✅ 2026-08-03 closure: exact Figma tab scanner reports `unique=0`, `refs=0` under `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/src/app/components/tabs`.
- [x] Decide classification: keep generated mirror imports in the production debt gate, or move to a documented separate cleanup path (do not hide promoted runtime surfaces behind allowlists). — ✅ 2026-08-03 classifier/test pass keeps promoted Creative runtime files as `ui_surface`; true generated starter/client-success/Figma snapshots are `generated_template` and reported through suppressed counts.

## Verify
- [x] **Production build green** — ✅ 2026-07-11 `bun run --cwd apps/creative-app/src/app build` → "Compiled successfully in 2.2min", exit 0, full route table (host build, container untouched). Confirms the 531 button migrations + token cleanup build cleanly.
- [x] **Current production build green after 2026-08-03 edits** — ✅ `timeout 600 bun run --cwd apps/creative-app/src/app build` → `Compiled successfully in 2.5min`, route table emitted (`/_not-found`, `/[[...path]]`), exit 0.
- [x] `bun run check:handrolled-buttons` — Creative no increase: 172 current vs 184 baseline. Global command still exits 1 due non-Creative increases in Chat/App Shell/Desktop/Game.
- [x] `bun run quality:design-tokens` — Creative bucket = 0 debt in refreshed audit and strict no-write output. Global command still exits 1 due 9 non-Creative debt files / 26 findings.

## Not in scope (shared DS contract)
Missing token families are owned by `design_system/base` — see `.agents/Scrolls/checklists/DESIGN_SYSTEM_BASE_HARDENING_CHECKLIST.md`.
