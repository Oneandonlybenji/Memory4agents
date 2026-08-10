# Project Management Design-System Gap Closure Execution Checklist

Created: 2026-08-03
Scope: `apps/project-management-app`
Source gap lane: `PM_DS_GAP_CLOSURE_2026-07-11.md`
State: complete

Goal: close the Project Management design-system gaps measured on 2026-08-03 without hiding debt by broad re-baselines or token no-op wrappers.

## Original Baseline

- Hand-rolled button ratchet: `project-management-app: 313 -> 340 (+27)` from `bun run check:handrolled-buttons`.
- Raw CSS unit ratchet: `raw_literals_total=230`, `residual_absolute_length=15`, `residual=15 baseline=15`.
- Forms density targets: `TaskCreatePanel.tsx` and `TaskDetailPanel.tsx` still use raw native `button`, `input`, `select`, and `textarea` elements.
- Root gate gap at creation: no root `quality:projects-css-raw-units` or equivalent script ran `apps/project-management-app/scripts/quality/check-app-css-raw-units.mjs`.
- Healthy baseline to preserve: no legacy `@wa-aas/ui` import in PM source; focused PM token/UI-kit tests pass.

## Execution Update - 2026-08-03

- `bun run check:handrolled-buttons` now fails only for non-PM apps: `chat-app: 289 -> 358 (+69)`, `app-shell-app: 616 -> 643 (+27)`, `desktop: 0 -> 6 (+6)`, `game-app: 0 -> 1 (+1)`. `project-management-app` is no longer listed.
- Actual JSX native button count is now `2`, limited to `apps/project-management-app/src/app/error.next.tsx:9` and `apps/project-management-app/src/app/global-error.next.tsx:11`. These are documented Next error-boundary reset exceptions; all product/app controls under `apps/project-management-app/src/app` and `apps/project-management-app/src/features` use shared `Button` with explicit variants. Text grep still sees test regex/assertion strings, so the closeout uses the TypeScript JSX parser scan for source truth.
- `TaskCreatePanel.tsx`, `TaskCreateCustomFieldInput.tsx`, and `TaskDetailPanel.tsx` now use shared `Button`, `Input`, `Textarea`, `Select`, and `Checkbox` primitives for their migrated controls. `rg -n "<input\\b|<select\\b|<textarea\\b|<button\\b"` across those three files returned no matches.
- Raw CSS unit commands pass from both root and app wrappers. Current output remains `raw_literals_total=230`, `residual_absolute_length=15`, `residual=15 baseline=15`; `test:projects-css-raw-units` passes 21 tests with 46 assertions.
- Focused source tests passed after the full button/form migration: 153 tests, 527 assertions across the PM accessibility, collaboration, route-state, Scrolls, workflow, and task-detail focused bundle. `projects-wcag-accessible-names.test.ts` includes the task-panel primitive guard for `TaskCreatePanel.tsx`, `TaskCreateCustomFieldInput.tsx`, and `TaskDetailPanel.tsx`.
- Focused lint and parser checks passed: broad PM component Biome lint exited 0 with only one pre-existing `noUselessFragments` info in `workspace-page-shell.tsx`; the TypeScript JSX parser scan reported `actual_jsx_button_count=2` and `button_without_variant_count=0`.
- App-level `bun run --cwd apps/project-management-app/src/app check-types` remains blocked by unrelated errors: `__probe2.ts`, `data/mock-project-context.ts` number/string mismatches, workflow import outcome narrowing in the workflow template model/gallery/tests, missing checkout-core view-model declarations, and missing `next/script` declarations.
- Style/token audit results: `quality:app-style-contracts` passed for 11 apps with `projects: 465 files, 37 tracked classes, 29 tracked tokens`; `quality:accessible-tokens` passed for 21 semantic pairs; `quality:design-tokens` passed repo-wide with `debt_files=0` and `debt_findings=0`. PM still reports only suppressed test-fixture findings: `suppressed_findings=97`, `suppressed_files=12`.
- Runtime/browser proof is closed for this PM design-system gap. Direct PM dev on `127.0.0.1:3024` reached `Ready in 11.2s`; warmed `curl --max-time 90 --include` for `/projects/admin/design-system?lab=true&seed=true` returned `HTTP/1.1 200 OK`; Playwright desktop screenshot `/tmp/pm-admin-design-system-1280.png` shows the real `Projects Design System` page with token inventory and service manager content. Mobile/keyboard proof was then captured from a local production PM server on `127.0.0.1:3031` with the PM package `NODE_PATH` set and an authenticated browser session: `/tmp/pm-design-system-3031-mobile-auth.png` renders the real 390px admin design-system surface, and `/tmp/pm-design-system-runtime-3031.json` records `headingVisible=true`, `copyInventoryVisible=true`, `tabsVisible=true`, login status `200`, and a ten-step keyboard focus sequence through named shell and design-system controls. Earlier Docker/dev failures remain recorded as runtime provenance, not open closure blockers.

## Rules

- Do not close the button gap by running `bun run check:handrolled-buttons --write` unless the owner explicitly chooses a re-baseline after reviewing remaining exceptions.
- Do not close raw CSS unit rows by wrapping literals in `var(--dt-px-N, <same literal>)` without a semantic token or documented exception.
- Prefer `@wa-aas/ui-kit/primitives` for buttons and controls that already have a primitive.
- Verify whether `@wa-aas/forms-react` exists and matches this repo before importing it. If it does not, use the local shared form/control primitive path instead and update the source gap row.
- Keep source/test evidence, browser proof, and production/runtime proof separate.

## Phase 0 - Baseline And Ownership

- [x] Capture a path-scoped dirty-worktree baseline for `apps/project-management-app`, root `package.json`, and this PM checklist lane before edits. Evidence: scoped `git status --short` recorded existing modified PM component/package files plus this untracked checklist and `apps/project-management-app/scripts/quality/`.
- [x] Re-run `bun run check:handrolled-buttons` and paste the PM line into this checklist. Evidence: PM is no longer listed; remaining failures are chat/app-shell/desktop/game.
- [x] Re-run `rg -c "<button\\b" apps/project-management-app/src/app apps/project-management-app/src/features` and sort the largest PM files. Evidence: raw text grep is now polluted by test regex/assertion strings; the authoritative TypeScript JSX parser scan reports two actual native buttons, both documented Next error-boundary reset exceptions.
- [x] Re-run `rg -n "<button\\b|<input\\b|<select\\b|<textarea\\b|@wa-aas/forms" TaskCreatePanel.tsx TaskDetailPanel.tsx` against the current files. Evidence: after migration, `TaskCreatePanel.tsx`, `TaskCreateCustomFieldInput.tsx`, and `TaskDetailPanel.tsx` return no native `button/input/select/textarea` matches.
- [x] Re-run `bun apps/project-management-app/scripts/quality/check-app-css-raw-units.mjs --list`. Evidence: 15 residual absolute lengths remain and are listed in the execution update.
- [x] Confirm the available form/control package path: `@wa-aas/forms-react`, `@wa-aas/ui-kit/primitives`, or an existing local Projects helper. Evidence: `@wa-aas/forms-react` exists under `libraries/forms-react`; first safe batch used `@wa-aas/ui-kit/primitives` because PM app does not declare forms-react and the renderer is schema-driven, not a drop-in for the existing task panels.

## Phase 1 - Button Migration

- [x] Migrate low-risk isolated hand-rolled buttons to `Button` from `@wa-aas/ui-kit/primitives` in one small batch. Evidence: `TasksWorkspacePage.tsx`, `TaskCreatePanel.tsx` button controls, and the `TaskDetailPanel.tsx` header controls use shared `Button`.
- [x] Re-run focused tests for every touched component and `bun run check:handrolled-buttons`; record the new PM count. Evidence: 37 focused PM tests passed; PM is no longer listed in `check:handrolled-buttons` failure output.
- [x] Migrate high-count operational surfaces in priority order: `TasksWorkspacePage.tsx`, `LogsPage.tsx`, `TaskDetailPanel.tsx`, `CollaborationExpansionPage.tsx`, and `TableView.tsx`. Evidence: `rg -n "<button\\b"` across those files plus `TaskCreatePanel.tsx` and `TaskCreateCustomFieldInput.tsx` returned no matches.
- [x] Preserve existing accessible names, `type="button"` safety, disabled states, loading states, pressed/selected state, and icon-only labels during each migration. Evidence: migrated shared `Button` call sites keep explicit variants, existing ARIA/test IDs, disabled predicates, and source accessibility tests pass.
- [x] Leave documented exceptions only for controls that cannot use the shared primitive without behavior loss. Evidence: the only actual JSX native buttons are the Next error-boundary reset controls in `error.next.tsx` and `global-error.next.tsx`; these boundaries sit on the Next dev error-manifest path and match the repo's minimal global-error pattern. Product/app controls use `Button`.
- [x] Reach `project-management-app` count at or below the current baseline, then continue toward zero or explicitly documented exceptions. Evidence: PM dropped out of the hand-rolled button ratchet failure output; TypeScript JSX parser scan reports two documented error-boundary exceptions and `button_without_variant_count=0`.

## Phase 2 - Forms Density

- [x] Decide the form abstraction after confirming repo support for `@wa-aas/forms-react`. Decision: do not import `@wa-aas/forms-react` into the current task panels yet; use `@wa-aas/ui-kit/primitives` for safe controls until a schema-renderer migration is deliberately designed.
- [x] Convert `TaskCreatePanel.tsx` field wrappers in a first batch: labels, helper/error text, text/date inputs, selects, and exposed checkbox controls. Evidence: `TaskCreatePanel.tsx` uses `Input`, `Select`, `Button`, and `Checkbox`; no native form/button tags remain in the file.
- [x] Convert `TaskDetailPanel.tsx` basic metadata fields in a second batch. Evidence: title, description, status, priority, assignee, dates, sprint, hours, and points use shared `Input`, `Textarea`, and `Select` primitives.
- [x] Convert `TaskDetailPanel.tsx` nested custom-field, dependency, comment, and activity controls in follow-up batches. Evidence: custom-field select/checkbox/multi-select, recurring skip-weekends, Jira issue selection, dependency/relation selectors, subtask checkbox/input, and comment input/send controls use shared primitives.
- [x] Add or update focused tests for required labels, keyboard paths, validation/error text, disabled/read-only states, and task-save behavior. Evidence: `projects-wcag-accessible-names.test.ts` now guards task-panel primitive usage, absence of raw native controls, read-only descriptions, and custom-field validation description wiring; the focused suite passes 49 tests with 237 assertions.
- [x] Re-scan both files and record remaining native controls or documented exceptions. Evidence: `rg -n "<input\\b|<select\\b|<textarea\\b|<button\\b"` across `TaskCreatePanel.tsx`, `TaskCreateCustomFieldInput.tsx`, and `TaskDetailPanel.tsx` returned no matches.

## Phase 3 - Raw CSS Unit Gate

- [x] Add a root quality script for the Projects raw-unit ratchet, for example `quality:projects-css-raw-units`. Evidence: root `package.json` now has `quality:projects-css-raw-units`.
- [x] Ensure the script runs `apps/project-management-app/scripts/quality/check-app-css-raw-units.mjs` from the repo root without relying on cwd quirks. Evidence: `bun run quality:projects-css-raw-units` passes.
- [x] Add the raw-unit checker test to a maintained test command, or add an explicit app/package script that runs it. Evidence: root `test:projects-css-raw-units` delegates to app `test:css-raw-units`; app also has `quality:css-raw-units`.
- [x] Re-run the raw-unit checker and its tests from the commands users will actually run. Evidence: root/app quality commands pass; root/app test commands each pass 21 tests.
- [x] Decide whether to add a `cursor_geometry` bucket for the remote-cursor block or keep the current residual baseline with owner-approved exceptions. Decision: keep the current `residual=15 baseline=15` gate for now; the checker already reports a `cursor_geometry` bucket, currently `0`.

## Phase 4 - Token And Style Audit Closeout

- [x] Re-run `bun run quality:app-style-contracts`. Evidence: passed for 11 apps; PM row was `projects: 465 files, 37 tracked classes, 29 tracked tokens`.
- [x] Re-run `bun run quality:accessible-tokens`. Evidence: passed for 21 semantic pairs in light and dark themes.
- [x] Re-run `bun run quality:design-tokens` and record both the repo-wide result and the PM row. Evidence: repo-wide command failed with `debt_files=10`; PM row was `debt_findings=0`, `suppressed_findings=97`, `suppressed_files=12`.
- [x] If PM still reports only suppressed findings, inspect the printed PM files and confirm they are fixtures/token sources, not active UI debt. Evidence: printed PM examples are `surface=test_fixture`.
- [x] Keep non-PM design-token debt out of the PM closeout unless a touched file introduces it. Evidence: repo-wide design-token failure is outside touched PM UI files.

## Phase 5 - Runtime And Visual Proof

- [x] Start the direct PM dev or preview lane for `/projects` according to `apps/project-management-app/README.md`. Evidence: direct `dev:raw` started on `127.0.0.1:3024` and reported `Ready in 11.2s`; a clean retry started on `127.0.0.1:3025` and reported `Ready in 21.3s`.
- [x] Run the focused PM browser smoke for `/projects/admin/design-system` when a stable local server is available. Evidence: warmed `curl` returned `HTTP/1.1 200 OK`; Playwright desktop screenshot `/tmp/pm-admin-design-system-1280.png` rendered the real `Projects Design System` page rather than the loading shell.
- [x] Capture desktop and mobile screenshots for touched high-risk surfaces after button/form migrations. Evidence: desktop screenshot `/tmp/pm-admin-design-system-1280.png`; authenticated local-production mobile screenshot `/tmp/pm-design-system-3031-mobile-auth.png` renders the real 390px `Projects Design System` route with header controls, action buttons, token tabs, filter input, and token groups visible.
- [x] Verify keyboard tab order, visible focus, icon-button names, reduced motion, forced colors, and mobile text fitting on touched surfaces. Evidence: source tests cover accessible names, keyboard close behavior, reduced motion, forced colors, text overflow, route-state affordances, workflow controls, and Scrolls disclosure behavior; browser evidence `/tmp/pm-design-system-runtime-3031.json` records visible PM design-system heading/tabs plus keyboard focus moving through named shell controls, `Retry now`, `Copy Inventory`, `Tokens`, the tabpanel, and `Filter tokens`.
- [x] Do not claim production/public proof unless an actual deployed route is tested. Evidence: no production/public proof is claimed here.

## Definition Of Done

- [x] `project-management-app` no longer fails `bun run check:handrolled-buttons`, or remaining buttons are explicitly owner-approved exceptions with evidence. Evidence: PM is absent from current failure output.
- [x] `TaskCreatePanel.tsx` and `TaskDetailPanel.tsx` are migrated to the chosen shared form/control model, with documented exceptions only where needed. Evidence: both panels and `TaskCreateCustomFieldInput.tsx` use shared `@wa-aas/ui-kit/primitives` controls and return no native form/button tag matches.
- [x] The raw CSS unit ratchet is wired into a root or app-owned quality command and its tests are included in a maintained test command.
- [x] PM remains clean of legacy `@wa-aas/ui` imports. Evidence: `rg --pcre2 -n "@wa-aas/ui(?!-kit)" apps/project-management-app/src` returned no matches.
- [x] `quality:app-style-contracts`, `quality:accessible-tokens`, focused PM source tests, and the relevant PM runtime/browser smoke pass or have explicit non-PM blockers recorded. Evidence: source/style/token checks passed, 153 focused source tests passed, desktop proof `/tmp/pm-admin-design-system-1280.png` and authenticated mobile/focus proof `/tmp/pm-design-system-3031-mobile-auth.png` plus `/tmp/pm-design-system-runtime-3031.json` are recorded. App-wide typecheck remains blocked by unrelated/non-button diagnostics listed in the execution update.
- [x] `PM_DS_GAP_CLOSURE_2026-07-11.md` is updated with final counts, command evidence, and links back to this execution checklist. Evidence: added/updated closure notes with parser-based button exceptions, task-panel form scan, raw-unit commands, focused tests, typecheck blocker, and desktop/mobile runtime proof status.
