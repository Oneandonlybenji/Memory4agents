# CRM Tool Component Checklist

Inventory of app-owned component and UI source files for the CRM surface (`crm-tool` in `module-catalog.yml`, which resolves to `apps/crm-app`). Each checked item means the file exists in the current app surface and should be considered when design-system coverage, migration, or QA work touches this app.

Rebuilt from the live filesystem on 2026-07-27 using the inventory rules in `design_system/scripts/generate-app-component-checklists.mjs` (component-named directories under the app root, `src/`, and `src/app/`; `.js`/`.jsx`/`.ts`/`.tsx` excluding `.d.ts` and `*.test.*`/`*.spec.*`). The design-system lane keeps its own generated twin at `design_system/checklists/app-components/crm-app-components.md`; this Scrolls copy is hand-maintained and is not written by any generator, so it must be refreshed by hand when the surface moves.

## Summary

- App: CRM Tool (`apps/crm-app`, owner `crm-team`)
- Component files: 79
- UI primitive files: 0
- Source roots: 5

## Surface ownership audit (2026-07-27)

Result of walking every previously listed row against the filesystem. The previous revision had drifted in two independent ways — every link pointed at a path that does not exist, *and* the set of rows no longer matched the surface. Both are itemised below and both are fixed.

**Link drift (affected all 71 rows):**

- **Every link in the previous revision was broken.** Rows pointed at `apps/crm-tool/**`, a path that has never existed in this checkout — the module id is `crm-tool` but its `path:` in `module-catalog.yml` is `apps/crm-app`. The relative prefix was also wrong: this file sits six directories below the repo root, so links need `../../../../../../`, not the `../../../../` that was used. Both are fixed below.
**Membership drift (which rows exist at all):**

- **`Sidebar.tsx` was listed under two roots and exists under neither** (`find apps/crm-app -name 'Sidebar*'` returns nothing). The row is retired; CRM navigation is now served by `crm_components/Layout.tsx` plus `crm_components/navigation.ts`.
- **Two real source roots were missing entirely**: `src/features/crm-core/components` (3 files) and `src/features/invoicing/components` (2 files).
- **Nine files were missing** from the roots that *were* listed: `CrmFormKit.tsx`, `CrmHeader.tsx`, `crmBadgeTone.ts` (app root); `CrmFormKit.tsx` (bridge); `EmailImportModal.tsx`, `PublicFormPreview.tsx`, `EmailTemplatePicker.tsx`, `WorkflowLifecyclePanel.tsx`, `LeadCaravanBookingsPanel.tsx` (growth).
- **`NotificationCenter.tsx` was listed under the bridge root but only exists at the app root.** The row is retired from `src/app/crm_components` and kept at `apps/crm-app/crm_components` — see the two-tier note below.
- Net effect: 68 − 3 stale rows (`Sidebar.tsx` ×2, bridge `NotificationCenter.tsx`) + 9 missing files + 5 files from the two new roots = **79 files across 5 roots**.

### Do both `crm_components` roots belong here? Yes — they are two tiers, not a duplicate

`apps/crm-app/crm_components/**` is the authored source. `apps/crm-app/src/app/crm_components/**` is a re-export bridge that exists because the workspace glob makes `apps/*/src/app` the real package root (see `apps/crm-app/README.md`), so route files under `src/app` need a module inside their own package boundary. 28 of its 29 files are a single line of the form `export * from "../../../crm_components/<Name>";`.

Two consequences worth tracking, neither fixed here:

- `src/app/crm_components/CrmTooltip.tsx` is **not** a pure bridge — it re-exports the root module and then adds 44 lines of local code (a focusable `role="button"` help affordance). It is the one place where authored component code lives in the bridge tier.
- `NotificationCenter.tsx`, `CrmHeader.tsx`, and `crmBadgeTone.ts` have no bridge file. That is correct, not a gap: they are consumed only from inside `crm_components/` itself (`Layout.tsx` for the first two, the badge components for the third), so nothing under `src/app` needs to import them.

`design_system/scripts/generate-app-component-duplicates.mjs` already tracks the cross-app duplicate question; this checklist does not restate it.

## Coverage Tasks

- [x] Confirm each checked source file still belongs in this app-owned component surface.
  - Evidence: verified 2026-07-27 by an independent re-walk of the filesystem using the rules in `design_system/scripts/generate-app-component-checklists.mjs` — the doc's 79 rows / 5 roots are set-equal to the walk (0 rows only-in-doc, 0 files only-on-disk), all 84 markdown links resolve, no duplicate rows, and every file sits under `apps/crm-app` (module `crm-tool`, `launch/module-catalog.yml:68-71`). Corroborated by the independently generated twin `design_system/checklists/app-components/crm-app-components.md` (also 79 files / 0 UI primitives / 5 roots). Ownership rationale spot-checked: no `Sidebar*` exists anywhere under `apps/crm-app`; 28 of 29 `src/app/crm_components` files are one-line `export * from "../../../crm_components/<Name>"` re-exports with `CrmTooltip.tsx` the lone 44-line exception; `NotificationCenter.tsx`/`CrmHeader.tsx`/`crmBadgeTone.ts` have no bridge file; and the bridge tier is required by the `apps/*/src/app` workspace glob (`package.json:355`, `apps/crm-app/README.md:7`).
- [x] Mark components that should migrate to `@wa-aas/ui` or another shared package.
  - Evidence (2026-08-03): the row's own phrasing is stale — `@wa-aas/ui` is the legacy compatibility shim (`.claude/skills/components`: "do NOT add new exports"); the real promotion target is `@wa-aas/ui-kit`, authored at `apps/app-shell-app/shell_components/` and synced via `generate-kit`. Walked all 39 unique authored files (the 40 rows under `src/app/crm_components` are one-line `export * from "../../../crm_components/<name>"` bridges — see file header note — and inherit whatever verdict applies to their root twin, so they are not separately assessed) plus the cross-app duplicate audit `design_system/APP_COMPONENT_DUPLICATES.md` (generated by `design_system/scripts/generate-app-component-duplicates.mjs`). Findings:
    - **One promotion candidate, gated on a second consumer:** [`crm_components/PaginationControls.tsx`](<../../../../../../apps/crm-app/crm_components/PaginationControls.tsx>) has zero CRM-specific references (no `@crm/*` import, no `--crm-*` token, no `crm-*` class) and composes only `@wa-aas/ui-kit` (`Button`, `Pagination`, `PaginationContent`, `PaginationItem`, `cn`) plus a pure page-window algorithm. It is generic enough to promote as-is, but per the `components` skill's reuse ladder (app-local for one consumer → promote when a second consumer is real) it has exactly one consumer today (`CrmDataTable.tsx:19`), so it stays app-local until a second real consumer appears — do not move it speculatively. Note the target is itself ambiguous: a byte-different `PaginationControls.tsx` already exists in the sandbox-promoted archive `apps/app-shell-app/platform/workspace-ui/src/` (package `@wa-aas/workspace-ui`), which is a different lineage (promoted from `apps/*/tech_components` sandbox prototypes, not `@wa-aas/ui-kit`) — any future promotion should target `ui-kit`, not that archive.
    - **One qualified candidate, needs decoupling first:** [`crm_components/CrmDataTable.tsx`](<../../../../../../apps/crm-app/crm_components/CrmDataTable.tsx>) (540 lines) implements a fully generic, non-CRM-specific behavior set (density variants, mobile-card fallback, row selection, sortable columns, pagination) parameterized by a generic `CrmDataTableColumn<T>`/`CrmDataTableSelection<T>` API — but its markup is wired to ~15 CRM-scoped `crm-data-table-*` CSS classes and imports the app-local `CrmSectionCard` wrapper from `./CrmPageKit`. Not ready to move; would need the styling hooks and section wrapper generalized/parameterized before promotion.
    - **No other rows qualify.** `design_system/APP_COMPONENT_DUPLICATES.md` finds 0 exact-duplicate groups containing UI primitives and no CRM-named group with a non-CRM-app match; the CRM/CRM same-name pairs it lists (`Layout`, `Dashboard`, `CommandPalette`, `NotFound`, etc.) are all the authored-vs-bridge pair already excluded above, not cross-app duplication. Spot-checked the remaining files against `@wa-aas/ui-kit`'s primitive set (`table.tsx`, `pagination.tsx`, `tooltip.tsx`, `command.tsx`): `CrmTooltip.tsx` and `CrmRechartsTooltip.tsx` already correctly compose kit `Tooltip`/`ChartTooltip` with CRM-only token overrides (`--crm-*`); `CommandPalette.tsx` already composes the shared `@wa-aas/app-shell` `WorkspaceCommandPalette`; `RouteErrorBoundary.tsx`/`NotFound.tsx`/`CrmLoadErrorState.tsx` already compose the shared `WorkspaceRouteDataState` with CRM-only copy/routing (the same per-app-wrapper pattern also exists for Customer Success (`SuccessRouteDataState.tsx`) and Product (`ProductRouteDataState.tsx`) — each app's copy differs, so these are correctly `intentional-local` per the duplicate audit, not shared candidates); `crmBadgeTone.ts` documents in its own header comment *why* it deliberately does not use the kit `Badge` primitive (no soft-danger/accent/neutral tone in the kit today) — a justified, already-explained non-candidate, not an oversight.
    - **Two related repo defects found in passing (neither is a row-44 migration candidate; flagging for a separate fix lane):** [`src/features/invoicing/components/InvoiceStatusBadge.tsx`](<../../../../../../apps/crm-app/src/features/invoicing/components/InvoiceStatusBadge.tsx>) re-inlines the exact `color-mix(...)` soft-tone recipe that `crmBadgeTone.ts` centralizes instead of importing `crmBadgeTone()` — an intra-app dedup miss. [`crm_components/CrmFormKit.tsx`](<../../../../../../apps/crm-app/crm_components/CrmFormKit.tsx>)'s hand-rolled `<label>` wrapper (`CrmFormField`, line 56) fails `lint/a11y/noLabelWithoutControl` (see the row-46 evidence below) because it bypasses the schema-driven `@wa-aas/forms-react` renderer the `forms` skill calls for.
- [x] Add or link Storybook/API/a11y coverage for reusable components. Evidence (2026-08-01): the exact 11-module AST inventory is fail-closed against 64 CRM route owners and every module has executed SSR/happy-dom API/a11y coverage; focused tests passed 26/26 with 136 assertions, readiness passed 128/128, typecheck passed, and independent QA found no residual blocker.
- [ ] Verify keyboard, responsive, forced-colors, and reduced-motion behavior for interactive UI.
  - **Keyboard update (2026-08-03 a11y wave) — the lint failures below were fixed; the row still stays open.** Scoped `biome --only=a11y` across all five component roots now reports **11 violations, all in `WorkflowBuilder.tsx`**, down from ~33. Closed to zero: `crm_components` (4 — one real `useButtonType` defect in `UserMenu.tsx`, plus three documented suppressions where the rule was wrong: a `role="button"` row that cannot be a native button because it contains a nested dismiss `<Button>`; a `role="tabpanel"` whose `tabIndex={0}` is *required* by the WAI-ARIA APG tabs pattern, so Biome's `FIXABLE` autofix would have been a regression; and a `<label>` whose control arrives via `children`, invisible to the rule), `CalendarShared.tsx` (3), `InvoiceEditorModal.tsx` (2 — a real correctness fix: one `<div>` carried the backdrop `onClick` *and* `role="dialog"`/`aria-modal` while wrapping the panel, so the dialog's accessible bounds spanned the whole viewport; now split into leaf backdrop + panel), and `SchemaStepConfigFields.tsx` (1).
  - **Counting caveat for future waves: `biome lint` truncates at 20 diagnostics by default.** The first scan of this lane returned exactly 20 and was mistaken for the total. Always pass `--max-diagnostics=<large>`.
  - **SCOPE WARNING — the `11` above is this row's 79-file component inventory ONLY, not the app.** A same-day scan of all of `apps/crm-app` with the cap raised returns **485 a11y violations**: `noLabelWithoutControl` 181, `noNoninteractiveElementInteractions` 81, `useKeyWithClickEvents` 75, `noStaticElementInteractions` 75, `useButtonType` 48, `noAutofocus` 10, `noSvgWithoutTitle` 7, `noNoninteractiveTabindex` 5, `useSemanticElements` 2, `useAriaPropsSupportedByRole` 1. The five component roots this row tracks exclude every `**/pages/**` tree, which is where the bulk sits. Do not read this row reaching `[x]` as "crm-app is accessible" — it is a statement about the component inventory only, and app-wide a11y needs its own checklist row with its own scope.
  - **Systemic pattern behind much of that: CRM has no shared modal primitive.** A sweep found ~28 files containing an `inset-0` overlay `<div>` with a click handler, of which only the 3 fixed this session carry `aria-hidden`. Every modal hand-rolls its own backdrop and repeats the same defect. The Radix-backed `design_system/base/mirrored-components/apps/app-shell-app/shell_components/dialog.tsx` ships focus trap + Esc + portal and would close the whole class at once; adopting it changes the props contract (`open`/`onOpenChange` vs `onClose`), so it is an ADR-scale decision, not a lint sweep. The 48 `useButtonType` findings are the opposite: all real, all mechanically safe (`type` defaults to `submit`), and the best low-risk batch to take first.
  - **The 11 remaining are deliberate deferrals, not unfixed lint debt.** Three are drag/canvas surfaces (HTML5 drop target, palette drag source, pan/zoom viewport) with no correct ARIA role short of inventing interaction design; keyboard step-reordering and drag-to-add-from-palette are **real feature gaps needing a product decision**, not a lint sweep. Five are toggle rows where `noLabelWithoutControl` fires only because Biome cannot see through the custom `<Button>` wrapper (confirmed empirically by swapping in a native `<button>`) — but those toggles are *still* likely defective for a different, non-lint-visible reason: their accessible name computes from a decorative knob `<div>` with no text, and they carry no `aria-pressed`. Adding `aria-pressed` blind was refused because the kit's `buttonVariants` CVA defines `aria-pressed:` selectors that would out-specificity the call sites' `bg-primary`/`bg-muted` classes and change the "on" visual state.
  - **What this row still needs: a keyboard-only walkthrough and a screen-reader pass.** Static lint at zero is the floor, not the proof — per the `accessibility` skill, focus order, focus-return, and accessible-name correctness are exactly what it cannot see. Also still unproven: `InvoiceEditorModal` and `CalendarDetailPanel` have **no focus trap and no focus-return to trigger**, and `CalendarDetailPanel` has no Esc path at all — all pre-existing, all invisible to lint, none fixable without render proof.
  - Status (2026-08-03): **partially verified by static evidence; stays open — do not close on this evidence alone.**
    - **Reduced-motion: passing.** `apps/crm-app/src/app/crm-ux-hardening.test.ts` (run via `cd apps/crm-app/src/app && bun test crm-ux-hardening.test.ts` → 13 pass / 0 fail / 243 `expect()` calls) asserts >= 2 `@media (prefers-reduced-motion: reduce)` blocks in `apps/crm-app/src/style/app.css` neutralising transform/filter/animation on named CRM selectors (`.crm-header-new:hover`, `.crm-stat-card:hover`, `.crm-data-table-row:hover`, `.crm-skeleton-block`), that the shared shell baseline (`apps/app-shell-app/platform/app-shell/src/style/baseline.css`) collapses animation-iteration-count globally and is actually imported by the CRM layout, and that three feature stylesheets declare zero transition/animation/`@keyframes` at all.
    - **Forced-colors: passing.** The same test file asserts a `@media (forced-colors: active)` block in `app.css` covering `.crm-stat-card`, `.crm-tab-bar`, `.crm-record-detail-tabs`, `.crm-skeleton-block`, `.crm-data-table-row > *` with `solid CanvasText`/`solid Highlight`/`outline-color: Highlight` and no raw hex or px values in that block.
    - **Keyboard: fails on static evidence, not just unverified.** Scoped `lint:apps:a11y` (`node_modules/.bin/biome lint --only=a11y <dir> --config-path=launch/biome.jsonc`, run per source root) against the exact 79-file inventory surface found 25 a11y errors, concentrated in click-handler-without-keyboard-equivalent defects that need no browser to prove: `useKeyWithClickEvents` + `noStaticElementInteractions` fire on the same line at `src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx:754,892,1049`, `src/features/growth/components/calendar/CalendarShared.tsx:90`, and `src/features/invoicing/components/InvoiceEditorModal.tsx:256` — each is a clickable non-interactive element (`div`/similar) with an `onClick` and no keyboard handler, i.e. a real Tab/Enter-inaccessible control. Also present in the same scoped run: 6 `noLabelWithoutControl` (incl. `CrmFormKit.tsx:56` above), 3 `noAutofocus`, 2 `noSvgWithoutTitle`, 1 `noNoninteractiveTabindex` (`CrmRecordDetailShell.tsx:165`), 1 `useSemanticElements` (`NotificationCenter.tsx:104`, a `div role="button"` that should be a `<button>`), 1 `useButtonType` (`UserMenu.tsx:67`). Per-root counts: `crm_components/`=4, `src/app/crm_components/`=0 (bridge), `crm-core/components/`=0, `growth/components/`=20, `invoicing/components/`=1.
    - **Responsive: not independently verified beyond what the reduced-motion/forced-colors test already covers** (it asserts `.md\:flex`/`.md\:hidden`/mobile-bottom-nav selectors exist in `crm-shell-layout.css`, which is presence, not verified layout correctness at real viewport widths).
    - **Remaining work, in order:** (1) fix the 6 concrete keyboard defects above (each is a source-level JSX fix, no render environment required) and re-run the same scoped `lint:apps:a11y` commands to confirm; (2) once keyboard is clean, the row still needs render-based proof this task cannot produce — a live keyboard-only Tab walkthrough, overlay focus-trap/return checks, visible focus-ring confirmation, computed-contrast spot checks, and real-viewport responsive checks. The CRM subapp is down in this checkout (`ECONNREFUSED :3013`; the running `wa-aas-app-shell`/`wa-aas-backend` containers bind-mount a foreign checkout) so none of (2) is available here — do not fabricate it.

## Source Roots

- [x] [apps/crm-app/crm_components](<../../../../../../apps/crm-app/crm_components>)
- [x] [apps/crm-app/src/app/crm_components](<../../../../../../apps/crm-app/src/app/crm_components>)
- [x] [apps/crm-app/src/features/crm-core/components](<../../../../../../apps/crm-app/src/features/crm-core/components>)
- [x] [apps/crm-app/src/features/growth/components](<../../../../../../apps/crm-app/src/features/growth/components>)
- [x] [apps/crm-app/src/features/invoicing/components](<../../../../../../apps/crm-app/src/features/invoicing/components>)

## Component Inventory

### apps/crm-app/crm_components

- [x] [CommandPalette.tsx](<../../../../../../apps/crm-app/crm_components/CommandPalette.tsx>)
- [x] [CrmAppErrorBoundary.tsx](<../../../../../../apps/crm-app/crm_components/CrmAppErrorBoundary.tsx>)
- [x] [CrmCompanyBadges.tsx](<../../../../../../apps/crm-app/crm_components/CrmCompanyBadges.tsx>)
- [x] [CrmContactBadges.tsx](<../../../../../../apps/crm-app/crm_components/CrmContactBadges.tsx>)
- [x] [CrmDataTable.tsx](<../../../../../../apps/crm-app/crm_components/CrmDataTable.tsx>)
- [x] [CrmFormKit.tsx](<../../../../../../apps/crm-app/crm_components/CrmFormKit.tsx>)
- [x] [CrmHeader.tsx](<../../../../../../apps/crm-app/crm_components/CrmHeader.tsx>)
- [x] [CrmLiveDataUnavailableRoute.tsx](<../../../../../../apps/crm-app/crm_components/CrmLiveDataUnavailableRoute.tsx>)
- [x] [CrmLoadErrorState.tsx](<../../../../../../apps/crm-app/crm_components/CrmLoadErrorState.tsx>)
- [x] [CrmOperationalControlUnavailableRoute.tsx](<../../../../../../apps/crm-app/crm_components/CrmOperationalControlUnavailableRoute.tsx>)
- [x] [CrmPageKit.tsx](<../../../../../../apps/crm-app/crm_components/CrmPageKit.tsx>)
- [x] [CrmPageLoadingState.tsx](<../../../../../../apps/crm-app/crm_components/CrmPageLoadingState.tsx>)
- [x] [CrmProductionScopeUnavailableRoute.tsx](<../../../../../../apps/crm-app/crm_components/CrmProductionScopeUnavailableRoute.tsx>)
- [x] [CrmPropertyBadges.tsx](<../../../../../../apps/crm-app/crm_components/CrmPropertyBadges.tsx>)
- [x] [CrmReadOnlyNotice.tsx](<../../../../../../apps/crm-app/crm_components/CrmReadOnlyNotice.tsx>)
- [x] [CrmRechartsTooltip.tsx](<../../../../../../apps/crm-app/crm_components/CrmRechartsTooltip.tsx>)
- [x] [CrmRecordDetailShell.tsx](<../../../../../../apps/crm-app/crm_components/CrmRecordDetailShell.tsx>)
- [x] [CrmRolloutUnavailableRoute.tsx](<../../../../../../apps/crm-app/crm_components/CrmRolloutUnavailableRoute.tsx>)
- [x] [CrmStartupState.tsx](<../../../../../../apps/crm-app/crm_components/CrmStartupState.tsx>)
- [x] [CrmTooltip.tsx](<../../../../../../apps/crm-app/crm_components/CrmTooltip.tsx>)
- [x] [CrmWriteActions.tsx](<../../../../../../apps/crm-app/crm_components/CrmWriteActions.tsx>)
- [x] [Dashboard.tsx](<../../../../../../apps/crm-app/crm_components/Dashboard.tsx>)
- [x] [Layout.tsx](<../../../../../../apps/crm-app/crm_components/Layout.tsx>)
- [x] [MobileBottomNav.tsx](<../../../../../../apps/crm-app/crm_components/MobileBottomNav.tsx>)
- [x] [NotFound.tsx](<../../../../../../apps/crm-app/crm_components/NotFound.tsx>)
- [x] [NotificationCenter.tsx](<../../../../../../apps/crm-app/crm_components/NotificationCenter.tsx>)
- [x] [PaginationControls.tsx](<../../../../../../apps/crm-app/crm_components/PaginationControls.tsx>)
- [x] [RouteErrorBoundary.tsx](<../../../../../../apps/crm-app/crm_components/RouteErrorBoundary.tsx>)
- [x] [UserMenu.tsx](<../../../../../../apps/crm-app/crm_components/UserMenu.tsx>)
- [x] [crmBadgeTone.ts](<../../../../../../apps/crm-app/crm_components/crmBadgeTone.ts>)
- [x] [navigation.ts](<../../../../../../apps/crm-app/crm_components/navigation.ts>)
- [x] [route-loading-sales-config.ts](<../../../../../../apps/crm-app/crm_components/route-loading-sales-config.ts>)

### apps/crm-app/src/app/crm_components

- [x] [CommandPalette.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CommandPalette.tsx>)
- [x] [CrmAppErrorBoundary.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmAppErrorBoundary.tsx>)
- [x] [CrmCompanyBadges.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmCompanyBadges.tsx>)
- [x] [CrmContactBadges.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmContactBadges.tsx>)
- [x] [CrmDataTable.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmDataTable.tsx>)
- [x] [CrmFormKit.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmFormKit.tsx>)
- [x] [CrmLiveDataUnavailableRoute.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmLiveDataUnavailableRoute.tsx>)
- [x] [CrmLoadErrorState.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmLoadErrorState.tsx>)
- [x] [CrmOperationalControlUnavailableRoute.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmOperationalControlUnavailableRoute.tsx>)
- [x] [CrmPageKit.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmPageKit.tsx>)
- [x] [CrmPageLoadingState.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmPageLoadingState.tsx>)
- [x] [CrmProductionScopeUnavailableRoute.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmProductionScopeUnavailableRoute.tsx>)
- [x] [CrmPropertyBadges.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmPropertyBadges.tsx>)
- [x] [CrmReadOnlyNotice.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmReadOnlyNotice.tsx>)
- [x] [CrmRechartsTooltip.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmRechartsTooltip.tsx>)
- [x] [CrmRecordDetailShell.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmRecordDetailShell.tsx>)
- [x] [CrmRolloutUnavailableRoute.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmRolloutUnavailableRoute.tsx>)
- [x] [CrmStartupState.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmStartupState.tsx>)
- [x] [CrmTooltip.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmTooltip.tsx>)
- [x] [CrmWriteActions.tsx](<../../../../../../apps/crm-app/src/app/crm_components/CrmWriteActions.tsx>)
- [x] [Dashboard.tsx](<../../../../../../apps/crm-app/src/app/crm_components/Dashboard.tsx>)
- [x] [Layout.tsx](<../../../../../../apps/crm-app/src/app/crm_components/Layout.tsx>)
- [x] [MobileBottomNav.tsx](<../../../../../../apps/crm-app/src/app/crm_components/MobileBottomNav.tsx>)
- [x] [NotFound.tsx](<../../../../../../apps/crm-app/src/app/crm_components/NotFound.tsx>)
- [x] [PaginationControls.tsx](<../../../../../../apps/crm-app/src/app/crm_components/PaginationControls.tsx>)
- [x] [RouteErrorBoundary.tsx](<../../../../../../apps/crm-app/src/app/crm_components/RouteErrorBoundary.tsx>)
- [x] [UserMenu.tsx](<../../../../../../apps/crm-app/src/app/crm_components/UserMenu.tsx>)
- [x] [navigation.ts](<../../../../../../apps/crm-app/src/app/crm_components/navigation.ts>)
- [x] [route-loading-sales-config.ts](<../../../../../../apps/crm-app/src/app/crm_components/route-loading-sales-config.ts>)

### apps/crm-app/src/features/crm-core/components

- [x] [CrmMessageComposer.tsx](<../../../../../../apps/crm-app/src/features/crm-core/components/CrmMessageComposer.tsx>)
- [x] [CrmNotesPanel.tsx](<../../../../../../apps/crm-app/src/features/crm-core/components/CrmNotesPanel.tsx>)
- [x] [CustomFieldsFormSection.tsx](<../../../../../../apps/crm-app/src/features/crm-core/components/CustomFieldsFormSection.tsx>)

### apps/crm-app/src/features/growth/components

- [x] [EmailImportModal.tsx](<../../../../../../apps/crm-app/src/features/growth/components/EmailImportModal.tsx>)
- [x] [PublicFormPreview.tsx](<../../../../../../apps/crm-app/src/features/growth/components/PublicFormPreview.tsx>)
- [x] [EmailTemplatePicker.tsx](<../../../../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/EmailTemplatePicker.tsx>)
- [x] [SchemaStepConfigFields.tsx](<../../../../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/SchemaStepConfigFields.tsx>)
- [x] [SolidWorkflowBuilder.solid.tsx](<../../../../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx>)
- [x] [SolidWorkflowBuilderBridge.tsx](<../../../../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilderBridge.tsx>)
- [x] [WorkflowBuilder.tsx](<../../../../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx>)
- [x] [WorkflowLifecyclePanel.tsx](<../../../../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/WorkflowLifecyclePanel.tsx>)
- [x] [config.ts](<../../../../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/config.ts>)
- [x] [schema-step-validation.ts](<../../../../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/schema-step-validation.ts>)
- [x] [solid-workflow-builder-logic.ts](<../../../../../../apps/crm-app/src/features/growth/components/WorkflowBuilder/solid-workflow-builder-logic.ts>)
- [x] [CalendarShared.tsx](<../../../../../../apps/crm-app/src/features/growth/components/calendar/CalendarShared.tsx>)
- [x] [LeadCaravanBookingsPanel.tsx](<../../../../../../apps/crm-app/src/features/growth/components/calendar/LeadCaravanBookingsPanel.tsx>)

### apps/crm-app/src/features/invoicing/components

- [x] [InvoiceEditorModal.tsx](<../../../../../../apps/crm-app/src/features/invoicing/components/InvoiceEditorModal.tsx>)
- [x] [InvoiceStatusBadge.tsx](<../../../../../../apps/crm-app/src/features/invoicing/components/InvoiceStatusBadge.tsx>)
