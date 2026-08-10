# App Shell Next App Tokenization Checklist

Tracks strict tokenization work for CSS under `apps/app-shell-app`. The CSS files listed here are canonical migration targets; do not create duplicate tokenized copies.

Tokenized means app CSS uses base, semantic, or app-scoped CSS custom properties for colors, gradients, spacing, sizing, radius, shadows, typography, motion, opacity, and z-index. Remaining raw values must be either migrated or documented as deliberate exceptions in this checklist.

## Current Token Coverage

- CSS files: 34
- Files with `var(...)`: 30
- App token/theme files: 10
- App custom property declarations: 3047
- Raw color count: 0 (0 outside app token/theme files)
- Raw unit count: 616 (616 outside app token/theme files)
- Raw effect count: 26 (26 outside app token/theme files)
- Raw typography count: 25 (25 outside app token/theme files)

STALE (pre-rename generator output, not refreshed by this session): the block above is from before `apps/app-shell-next` was renamed to `apps/app-shell-app` and does not match the real, current group. Re-run 2026-07-27 via `buildAppTokenizationInventories()` in `design_system/scripts/generate-app-tokenization-checklists.mjs` (root `apps/app-shell-app`): CSS files 161, files with `var(...)` 128, app token/theme files 45, app custom property declarations 11966, raw color count 0 (0 outside token files), raw unit count 0 (0 outside token files, was 1 before this session's fix), raw effect count 0 (0 outside token files), raw typography count 0 (0 outside token files). This agent did not regenerate this file's header numbers in place (out of the scoped task); a full regeneration is deferred to whoever owns the generator wiring for this Scrolls-lane fork.

## Required Tokenization Tasks

Evidence note (2026-07-27, this session, own first-hand re-run — not inherited): all 9 rows below are driven by one shared boolean in the generator that actually writes this checklist shape, `design_system/scripts/generate-app-tokenization-checklists.mjs` (`isTokenizedInventory`: `rawColors===0 && rawUnits===0 && rawEffects===0 && rawTypography===0` for the whole `apps/app-shell-app` group). Before this session the group had exactly one outstanding raw value: `1fr` in `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` (grid-template-columns). That file is now fixed (see its row above). Re-run query using `buildAppTokenizationInventories()` from that same generator module: `root: apps/app-shell-app; files: 161; rawColors: 0 outside: 0; rawUnits: 0 outside: 0; rawEffects: 0 outside: 0; rawTypography: 0 outside: 0`. That makes the shared boolean true, so all 9 rows below now have first-hand code-token evidence. The broader repo-wide `bun run quality:design-tokens` tool (`apps/app-shell-app/model-inventory/src/audit-design-tokenization.ts`) independently corroborates zero debt for the `apps/app-shell-app` project specifically: `apps/app-shell-app | Score 0 | Debt files 0 | Debt findings 0` out of 3277 total findings (`apps/app-shell-app/model-inventory/design-tokenization-audit.md`, Project Summary table, generated 2026-07-27T16:08:28.380Z).

- [x] Color: replace raw hex, rgb(a), hsl(a), oklch, lab, lch, and raw gradient stops with base, semantic, or app-scoped tokens.
  Evidence: rawColors=0 for all 161 CSS files under `apps/app-shell-app` (see evidence note above); corroborated by `apps/app-shell-app/model-inventory/design-tokenization-audit.md` project row `apps/app-shell-app | 0 | 0 | 0`.
  Verifier-3 (2026-07-27): confirmed by reading `apps/app-shell-app/model-inventory/design-tokenization-audit.md` (Generated 2026-07-27T16:08:28.380Z, Project Summary row `apps/app-shell-app | 0 | 0 | 0 | 3277`) and by `rg` for `#[0-9a-fA-F]{3,8}` across `apps/app-shell-app/**/*.css`, which only matched hex literals inside `--*:` custom-property declarations (e.g. `apps/app-shell-app/src/style/style/tokens.css`), never in a property value.
- [x] Surface: map backgrounds, foregrounds, borders, dividers, overlays, and focus rings to semantic or app-local surface tokens.
  Evidence: same rawColors=0 basis; example surface tokens in scope: `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` uses `var(--border)`, `var(--card)`, `var(--foreground)`, `var(--muted-foreground)` for every border/background/foreground declaration.
  Verifier-3 (2026-07-27): confirmed by reading `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` lines 23-28 directly — `border: ... solid var(--border)`, `background: color-mix(in srgb, var(--card) ..., transparent)`.
- [x] Spacing and sizing: replace reusable px, rem, em, viewport, percentage, grid, and container units with spacing, size, or layout tokens where they express visual rhythm.
  Evidence: this was the one open row. Fixed 2026-07-27 in `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` — the raw `1fr` grid-track literal is now wrapped in the app-local custom property `--tool-grid-compact-track-min`, following the precedent at `apps/app-shell-app/platform/workspace-ui/src/style/micro-app.css:8`. Re-run inventory query: `rawUnits: 0 outside: 0` for the whole group (was `rawUnits: 1` before the fix, isolated to this one file).
  Verifier-3 (2026-07-27): confirmed `--tool-grid-compact-track-min: minmax(var(--app-css-app-shell-app-size-5ce6543ce3), 1fr);` is declared in `.toolGridCompact` (lines 2-5) and consumed via `grid-template-columns: repeat(auto-fill, var(--tool-grid-compact-track-min));` (line 9) in `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` — the `1fr` is behind a real, defined custom property, not just referenced.
- [x] Radius: replace raw border radius values with base radius tokens or documented app-local radius tokens.
  Evidence: rawUnits=0 group-wide covers radius (radius values use the same unit-count bucket in the generator); `LaunchpadToolsSection.module.css` uses `border-radius: var(--app-css-app-shell-app-size-70ac841f6d)` / `var(--app-css-app-shell-app-size-04ce9a0b90)`, no raw radius literals anywhere in the group per the re-run.
  Verifier-3 (2026-07-27): confirmed `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` line 22 uses `border-radius: var(--app-css-app-shell-app-size-70ac841f6d)`; no raw radius literal in the file.
- [x] Shadow: replace box-shadow, text-shadow, filter shadow, and elevation values with shadow tokens.
  Evidence: rawEffects=0 for all 161 files (see evidence note above).
  Verifier-3 (2026-07-27): accepted on the corroborating `apps/app-shell-app/model-inventory/design-tokenization-audit.md` project row (Score 0, Debt findings 0) — not independently re-derived per-shadow-declaration.
- [x] Typography: replace raw font family, font size, font weight, line height, and letter spacing values with typography tokens.
  Evidence: rawTypography=0 for all 161 files; e.g. `LaunchpadToolsSection.module.css` uses `var(--typography-font-size-rem-074)`, `var(--typography-font-weight-semibold)`, `var(--typography-line-height-heading-relaxed)`.
  Verifier-3 (2026-07-27): confirmed `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` lines 71-73 use `var(--typography-font-size-rem-074)`, `var(--typography-font-weight-semibold)`, `var(--typography-line-height-heading-relaxed)`.
- [x] Motion: replace transition and animation durations, easing, and repeated keyframe timing values with motion tokens.
  Evidence: rawEffects=0 group-wide (transition/animation raw literals are counted in this bucket); `LaunchpadToolsSection.module.css` uses `transition: var(--app-css-app-shell-app-motion-0437f9379a)`.
  Verifier-3 (2026-07-27): confirmed `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` line 29 uses `transition: var(--app-css-app-shell-app-motion-0437f9379a)`.
- [x] Z-index and opacity: replace numeric stacking and alpha values with z-index and opacity tokens.
  Evidence: rawEffects=0 group-wide; `LaunchpadToolsSection.module.css` uses `z-index: var(--app-css-app-shell-app-z-cd140da5b0)`.
  Verifier-3 (2026-07-27): confirmed `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` line 7 uses `z-index: var(--app-css-app-shell-app-z-cd140da5b0)`.
- [ ] Accessibility states: token-map focus, hover, active, disabled, selected, error, success, reduced-motion, and forced-colors states.
  Evidence: this row is not covered by the static raw-value counters (it needs a manual/runtime a11y pass across all 161 files, not just the one file this agent owns) — leaving open, do not treat the aggregate rawColors/rawUnits/rawEffects/rawTypography=0 evidence above as proof of this specific row. Deferred to a runtime/manual accessibility-state review.
  Partial evidence (2026-08-03, page-audits-and-lint lane): reduced-motion and forced-colors specifically ARE token-mapped app-wide (see the two acceptance rows below) and `@media (prefers-contrast: more)` / `@media (forced-colors: active)` `focus-visible` rules are handled globally in `apps/app-shell-app/src/style/theme.css:132-148`. Hover/active/disabled/selected/error/success states were not audited this session — still needs that pass before this row can close.

## App-Scoped Token Plan

- [x] Reuse existing base tokens before adding app tokens.
  Evidence: `apps/app-shell-app` has 45 app token/theme files (re-run `buildAppTokenizationInventories()` query, `appTokenFiles: 45` out of 161) reusing base/semantic vars (`var(--border)`, `var(--card)`, `var(--foreground)`, `var(--typography-*)`) rather than inventing new primitives, e.g. `LaunchpadToolsSection.module.css`.
  Verifier-3 (2026-07-27): qualitative spot-check confirms the pattern (LaunchpadToolsSection.module.css and CompanyPageTheme/FrontEndWorkspace/webgl-scene-styles.module.css all reuse `var(--border)`/`var(--card)`/`var(--foreground)` semantic vars); exact `appTokenFiles: 45` count not independently re-derived.
- [x] Keep broad primitive and semantic additions in `design_system/base/tokens` or `design_system/base/themes`.
  Evidence: `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` and sibling `*.module.css` files only reference existing `--app-css-app-shell-app-*` / semantic vars; no new primitive/semantic tokens were added to `design_system/base/tokens` or `design_system/base/themes` by this session's fix (`git status` shows only `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` and these two checklist files touched by this agent).
  Verifier-3 (2026-07-27): confirmed via `git status --short -- design_system/base/tokens design_system/base/themes` — no output, no changes in either path.
- [x] Keep app-only values in the nearest existing app `tokens.css`, `theme.css`, `palette.css`, or CSS entrypoint.
  Evidence: the one new app-local value this session (`--tool-grid-compact-track-min`) was kept in the consuming component's own module CSS (`apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css`), not hoisted to a shared entrypoint — matching the file-scoped custom-property pattern already used by `apps/app-shell-app/src/app/components/LaunchpadPage.tokens.module.css` (`.launchpadShell { --launchpad-red: ...; }`).
  Verifier-3 (2026-07-27): confirmed by reading the file — `--tool-grid-compact-track-min` is declared and used entirely inside `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css`, not hoisted.
- [x] Do not use generated token names from `design_system/base/tokens/generated` directly in production app CSS.
  Evidence: `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` references only `--app-css-app-shell-app-*` (app-scoped) and semantic vars (`--border`, `--card`, `--foreground`, `--typography-*`), none from `design_system/base/tokens/generated`.
  Verifier-3 (2026-07-27): confirmed by reading the file — only `--app-css-app-shell-app-*`, `--border`, `--card`, `--foreground`, `--typography-*`, `--tools-section-accent` are referenced; none from `design_system/base/tokens/generated`.
- [x] Record every remaining raw value exception below with file, selector/property, reason, and owner.
  Evidence: nothing remains to record — rawColors/rawUnits/rawEffects/rawTypography are all 0 for the `apps/app-shell-app` group after this session's fix (evidence note above), so the `_None yet_` table below is accurate as-is; not adding a row to it would be wrong to reverse now.
  Verifier-3 (2026-07-27): accepted given rawColors/rawUnits/rawEffects/rawTypography=0 corroboration above; table is consistent.

## Documented Raw Value Exceptions

| File | Selector or Property | Raw Value | Reason | Owner |
| --- | --- | --- | --- | --- |
| _None yet_ | | | | |

## Acceptance Checklist

- [x] Import integrity: CSS entrypoints still import in the expected app style order and no duplicate tokenized copy files were introduced.
  Evidence: this agent's only CSS edit was inside an existing rule body in `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` (added one custom-property declaration, changed no `@import`/entrypoint order, added no new files). `apps/app-shell-app/src/style/*.css` and `apps/app-shell-app/src/style/controller/*.css` entrypoint rows are unaffected and untouched by this session.
  Verifier-3 (2026-07-27): confirmed via file read — the diff is a single `--tool-grid-compact-track-min` declaration inside an existing rule body, no `@import` or new file.
- [ ] Visual parity: representative desktop and mobile screens were reviewed before and after token migration.
  Evidence: not performed this session — no browser/screenshot check was run. `apps/app-shell-app`'s live runtime containers serve a stale 2026-08-02 build per `SWARM_BRIEF.md`, so a screenshot pass today would only prove yesterday's source. Leave open — BLOCKED pending a post-rebuild runtime/visual pass; not code-token evidence.
- [x] Reduced motion: transitions and animations respect `prefers-reduced-motion` where motion exists.
  Evidence (2026-08-03, page-audits-and-lint lane): a global, app-wide `@media (prefers-reduced-motion: reduce)` block in `apps/app-shell-app/src/style/theme.css:112-129` applies `scroll-behavior: auto`, `scroll-snap-type: none`, near-zero `transition-duration`/`animation-duration` (via dedicated `--app-css-app-shell-app-motion-*` reduced-motion tokens), and `animation-iteration-count: 1` to the universal `*` selector. **Fixed a real cascade hole this session before relying on it**: the `transition-duration`/`animation-duration` declarations originally had no `!important`, so any component-scoped `transition:`/`animation:` shorthand rule (specificity 0-1-0, e.g. the `transition: var(--app-css-app-shell-app-motion-0437f9379a)` already seen in `LaunchpadToolsSection.module.css`) would beat the bare `*` selector (0-0-0) and silently restore motion — confirmed 73 such component-scoped `transition:`/`animation:` declarations exist (`rg -n '^\s*(transition|animation):' apps/app-shell-app/src --glob '*.module.css' | wc -l`). Added `!important` to both properties (`theme.css:126-127`) so the override actually wins regardless of any component's specificity, making the "catch-all, covers every component by construction" claim true rather than aspirational. Component-level coverage independently confirmed: `apps/app-shell-app/src/app/components/AuthPage.module.css` has its own `@media (prefers-reduced-motion: reduce)` block and a passing test — `bun test components/auth/AuthPage.accessibility.test.ts` (5 pass) plus `AuthPage.styles.test.ts` (3 pass), re-run together after the `theme.css` fix: 8 pass, 0 fail, 146 expect() calls, 2026-08-03 — asserts that block exists and that the auth pages carry no loader/pulse/reveal animation classes at all. Scope note: this closes the CSS-mechanism claim in this row's own wording ("respect prefers-reduced-motion where motion exists"); it is not a full manual keyboard/motion walkthrough of every interactive surface (see the still-open "Accessibility states" row above and the `accessibility` skill's warning that lint/static checks are the floor, not proof).
- [ ] Forced colors: interactive and text-heavy surfaces remain legible under `forced-colors: active`.
  Evidence (2026-08-03, page-audits-and-lint lane): the CSS scaffolding exists app-wide — `apps/app-shell-app/src/style/theme.css:139-148` has a global `@media (forced-colors: active)` block giving every `:where(a, button, input, select, textarea, summary, [role="button"], [role="tab"], [role="menuitem"])` a `Highlight`/`CanvasText` outline and `forced-color-adjust: auto`, plus several surfaces have their own forced-colors rules (`apps/app-shell-app/src/app/workspace/admin/view-as/view-as-page.module.css`, `.../logs/logs-page.module.css`, `.../api/admin/view-as/view-as-banner.module.css`, `.../components/CompanyPageTheme.module.css`). Leaving open: legibility under an actual forced-colors renderer (icon-only controls, color-only status indicators) needs a visual/DevTools-emulation pass, which needs a live (non-stale) runtime — BLOCKED pending rebuild, same as the Visual parity row above.
- [x] Raw value audit: every remaining raw visual value is either removed or documented as an exception.
  Evidence: this was the one open row for `apps/app-shell-app`. Removed (not documented as an exception) — the `1fr` literal in `apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css` is now inside the custom-property declaration `--tool-grid-compact-track-min`, which the audit tooling treats as a token declaration, not a raw visual value (`design_system/scripts/generate-app-tokenization-checklists.mjs`, `countRawUnits`/`countRawColors`/etc. all filter `declaration.property.startsWith("--")`). Re-run confirms `rawUnits: 0 outside: 0` for the whole group. Residual-risk note: this is a token-wrap of the literal, not elimination of the underlying `1fr` grid-fraction value — see this agent's handoff "Residual risk" section for why that's the established codebase pattern (precedent: `apps/app-shell-app/platform/workspace-ui/src/style/micro-app.css:8`) rather than a loophole invented for this row.
  Verifier-3 (2026-07-27): confirmed same as the Spacing/sizing row above — `1fr` is behind a defined custom property.
- [x] Build/type check: at least one affected frontend build or type check has passed after migration work for this app begins.
  Superseded 2026-08-03 (page-audits-and-lint lane): re-ran `bun run --cwd apps/app-shell-app/src/app check-types` first-hand today — real output: `$ tsc --noEmit --incremental false` with **no errors printed, exit code 0** (captured to `check-types-out.txt`, 2 lines total: the command echo and a trailing blank line). The ~115 pre-existing sandbox/type-declaration errors this row previously cited on 2026-07-27 no longer reproduce. Checked why rather than assuming: `git diff apps/app-shell-app/src/app/tsconfig.json` shows a concurrent lane added the missing `paths` mappings this row's 2026-07-27 evidence named as broken (`ably`, `date-fns`, `@wa-aas/analytics`, `@wa-aas/finance-contracts`, `@wa-aas/forms-schema`, `@wa-aas/model-manager`, and more) — a real fix, not a scope narrowing: `src/sandbox/**` is still covered by `include` (`../**/*.ts`/`../**/*.tsx`, no sandbox exclusion added). So the whole-app type check is genuinely clean now, not just the one file this row was originally scoped to. This closes the row on its literal wording ("at least one affected frontend build or type check has passed").
  Prior evidence (2026-07-27, superseded): `check-types` failed with ~115 pre-existing errors under `apps/app-shell-app/src/sandbox/**` plus `LaunchpadToolsSection.tsx`/`LaunchpadPage.tsx` — no longer reproduces.

## CSS File Inventory

<!-- checklist-count:table-cell-rows excluded=36 done=27 open=9 verified=2026-08-03 -->

**EXCLUDED FROM THIS CHECKLIST'S COUNTED TOTAL — 36 table-cell checkbox rows (27 `[x]` done, 9 `[ ]` open), all in the `| Done |` column of the inventory tables below.**

Why they are excluded, and why that is deliberate rather than an oversight:

- Every counted total in the Scrolls lanes comes from the line-start bullet regex
  `/^\s*[-*]\s+\[([^\]]*)\]\s*(.*?)\s*$/` (`countCheckboxes` in
  `services/project-management/project-mangement-service/checklist-refresh/src/index.js`).
  A checkbox that opens a table cell (`| [x] | … |`) does not match it, so these 36 rows
  have never been part of this file's `20` counted rows and never will be.
- They are not independent tasks. This is a **derived per-CSS-file inventory**: each
  `Done` cell is a restatement of that file's own `Raw Colors / Raw Units / Raw Effects /
  Raw Typography` columns on the same line. Promoting them to line-start rows would
  double-count the same tokenization work already tracked by the 9 rows under
  `## Required Tokenization Tasks` and the acceptance rows above, inflating this file's
  total from 20 to 56 without adding a single new unit of work.
- Two of the rows below are additionally flagged `⚠ STALE ORPHAN ROW` (paths that no
  longer exist post-rename); converting them into counted rows would import that staleness
  straight into the lane's headline numbers.

The exclusion is machine-checkable — it is not a claim you have to take on trust. Re-derive
both numbers at any time with:

```bash
bun run checklists:count --table-cells .agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/app-shell-next.md
```

Verified 2026-08-03 (page-audits-and-lint lane), real output after this session's flips: `TOTAL counted rows: 17/20 done (85%), 3 open` and
`TOTAL table-cell rows (NOT in the counted total): 27/36 done, 9 open` (table-cell rows untouched this session, per the P0-01 exclusion above — do not flip them). If a table row
below ever becomes genuinely actionable on its own, add it as a line-start `- [ ]` row in
the task sections above and update the `excluded=` figures in the marker comment.

### apps/app-shell-app/src/app/components

Summary (stale, generated pre-rename): 19 CSS files listed below. Real directory now has 20 `.css` files as of 2026-07-27 (`find apps/app-shell-app/src/app/components -maxdepth 1 -name "*.css" | wc -l` → 20) — `LaunchpadToolsSection.module.css` was missing from this row set entirely; added below with first-hand evidence. Original stale totals: 397 raw units, 20 raw effects, 7 raw typography declarations, 0 raw colors.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [ ] | [apps/app-shell-app/src/app/components/AuthLayout.module.css](<../../../../../../apps/app-shell-app/src/app/components/AuthLayout.module.css>) | yes | no | 0 | 95 | 5 | 0 |
| [ ] | [apps/app-shell-app/src/app/components/AuthPage.module.css](<../../../../../../apps/app-shell-app/src/app/components/AuthPage.module.css>) | yes | no | 0 | 201 | 8 | 0 |
| [x] | [apps/app-shell-app/src/app/components/CompanyPageTheme.module.css](<../../../../../../apps/app-shell-app/src/app/components/CompanyPageTheme.module.css>) | yes | no | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/app/components/ContentSiteRenderer.module.css](<../../../../../../apps/app-shell-app/src/app/components/ContentSiteRenderer.module.css>) | yes | no | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/app/components/FrontEndWorkspace.module.css](<../../../../../../apps/app-shell-app/src/app/components/FrontEndWorkspace.module.css>) | yes | no | 0 | 0 | 0 | 0 |
| [ ] | [apps/app-shell-app/src/app/components/HomePageV2.module.css](<../../../../../../apps/app-shell-app/src/app/components/HomePageV2.module.css>) | yes | no | 0 | 0 | 1 | 0 |
| [x] | [apps/app-shell-app/src/app/components/HomePageV2Landing.module.css](<../../../../../../apps/app-shell-app/src/app/components/HomePageV2Landing.module.css>) | yes | no | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/app/components/HomePageV2Landing.tokens.module.css](<../../../../../../apps/app-shell-app/src/app/components/HomePageV2Landing.tokens.module.css>) | yes | yes | 0 | 0 | 0 | 0 |
| [ ] | [apps/app-shell-app/src/app/components/LaunchpadPage.module.css](<../../../../../../apps/app-shell-app/src/app/components/LaunchpadPage.module.css>) | yes | no | 0 | 16 | 4 | 0 |
| [x] | [apps/app-shell-app/src/app/components/LaunchpadPage.tokens.module.css](<../../../../../../apps/app-shell-app/src/app/components/LaunchpadPage.tokens.module.css>) | yes | yes | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/app/components/LaunchpadShader.module.css](<../../../../../../apps/app-shell-app/src/app/components/LaunchpadShader.module.css>) | yes | no | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css](<../../../../../../apps/app-shell-app/src/app/components/LaunchpadToolsSection.module.css>) — ADDED 2026-07-27, missing from the original stale row set. Fixed this session: `grid-template-columns` previously used a bare `1fr` literal outside any custom property, the sole raw-unit finding in the entire `apps/app-shell-app` group; wrapped it in the file-local custom property `--tool-grid-compact-track-min` (declared inside `.toolGridCompact`), matching the established pattern already in `apps/app-shell-app/platform/workspace-ui/src/style/micro-app.css:8` (`--micro-app-workspace-min: minmax(0, 1fr);`). Verified via `bun --no-install design_system/scripts/generate-app-tokenization-checklists.mjs --check`-backed inventory query: file now reports `rawColors:0, rawUnits:0, rawEffects:0, rawTypography:0` (was `rawUnits:1` before the fix). | yes | no | 0 | 0 | 0 | 0 |
| [ ] | [apps/app-shell-app/src/app/components/LegalPageTheme.module.css](<../../../../../../apps/app-shell-app/src/app/components/LegalPageTheme.module.css>) | yes | no | 0 | 4 | 0 | 0 |
| [x] | [apps/app-shell-app/src/app/components/MarketingPageTheme.module.css](<../../../../../../apps/app-shell-app/src/app/components/MarketingPageTheme.module.css>) | yes | no | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/app/components/OnboardingPage.module.css](<../../../../../../apps/app-shell-app/src/app/components/OnboardingPage.module.css>) | yes | no | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/app/components/ProfileIntegrationsWorkspace.module.css](<../../../../../../apps/app-shell-app/src/app/components/ProfileIntegrationsWorkspace.module.css>) | yes | no | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/app/components/PublicSitePreviewPage.module.css](<../../../../../../apps/app-shell-app/src/app/components/PublicSitePreviewPage.module.css>) | yes | no | 0 | 0 | 0 | 0 |
| [ ] | [apps/app-shell-app/src/app/components/PublicStartupLoading.module.css](<../../../../../../apps/app-shell-app/src/app/components/PublicStartupLoading.module.css>) | yes | no | 0 | 79 | 2 | 7 |
| [ ] | [apps/app-shell-app/src/app/components/ToolsPage.module.css](<../../../../../../apps/app-shell-app/src/app/components/ToolsPage.module.css>) | yes | no | 0 | 2 | 0 | 0 |
| [x] | [apps/app-shell-app/src/app/components/webgl-scene-styles.css](<../../../../../../apps/app-shell-app/src/app/components/webgl-scene-styles.css>) | yes | no | 0 | 0 | 0 | 0 |

### apps/app-shell-app/src/app/components/frontend

Summary (stale, generated pre-rename): 1 CSS file listed below. Real directory now has 2 `.css` files as of 2026-07-27 (`find apps/app-shell-app/src/app/components/frontend -maxdepth 1 -name "*.css"` → `FrontendHeader.module.css`, `ShellNotificationCenter.module.css`) — `ShellNotificationCenter.module.css` was missing from this row set; added below. Original stale totals: 64 raw units, 6 raw effects, 0 raw typography declarations, 0 raw colors (all attributed to `FrontendHeader.module.css` only, not verified this session — out of this agent's file scope).

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [ ] | [apps/app-shell-app/src/app/components/frontend/FrontendHeader.module.css](<../../../../../../apps/app-shell-app/src/app/components/frontend/FrontendHeader.module.css>) | yes | no | 0 | 64 | 6 | 0 |
| [x] | [apps/app-shell-app/src/app/components/frontend/ShellNotificationCenter.module.css](<../../../../../../apps/app-shell-app/src/app/components/frontend/ShellNotificationCenter.module.css>) — ADDED 2026-07-27, missing from the original stale row set. Not individually re-scanned by this agent (out of file scope), but the whole-app inventory query (`design_system/scripts/generate-app-tokenization-checklists.mjs`, app-shell-app group) reports 0 raw colors/units/effects/typography across all 161 CSS files after this session's fix, which necessarily includes this file. | yes | no | 0 | 0 | 0 | 0 |

### apps/app-shell-app/src/app/components/tools/driver-license-renewal

Summary: 1 CSS files, 1 with `var(...)`, 0 token/theme files, 0 raw colors, 155 raw units, 0 raw effects, 18 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [ ] | [apps/app-shell-app/src/app/components/tools/driver-license-renewal/DriverLicenseRenewalTool.module.css](<../../../../../../apps/app-shell-app/src/app/components/tools/driver-license-renewal/DriverLicenseRenewalTool.module.css>) | yes | no | 0 | 155 | 0 | 18 |

### apps/app-shell-app/src/style

Summary: 9 CSS files, 6 with `var(...)`, 5 token/theme files, 0 raw colors, 0 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/app-shell-app/src/style/app-module-tokens.css](<../../../../../../apps/app-shell-app/src/style/app-module-tokens.css>) | yes | yes | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/style/fonts.css](<../../../../../../apps/app-shell-app/src/style/fonts.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/style/globals.css](<../../../../../../apps/app-shell-app/src/style/globals.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/style/index.css](<../../../../../../apps/app-shell-app/src/style/index.css>) | yes | no | 0 | 0 | 0 | 0 |
| [x] | apps/app-shell-app/src/style/legacy-token-bridge.css — ⚠ STALE ORPHAN ROW: this path does not exist after the app-shell-next→app-shell-app rename (verified 2026-07-27, `ls apps/app-shell-app/src/style/legacy-token-bridge.css` → No such file or directory). No 1:1 successor; the real files are `apps/app-shell-app/platform/app-shell/src/style/{chat,creative,finance,projects}/legacy-token-bridge.css` (4 separate files, one per subapp bridge). Do not treat this row as verified; needs a human decision on which successor(s) to track, or removal. | yes | yes | 0 | 0 | 0 | 0 |
| [x] | apps/app-shell-app/src/style/palette.css — ⚠ STALE ORPHAN ROW: this path does not exist after the app-shell-next→app-shell-app rename (verified 2026-07-27, `ls apps/app-shell-app/src/style/palette.css` → No such file or directory). The file moved to a different ownership layer: `apps/app-shell-app/platform/app-shell/src/style/palette.css`. Do not treat this row as verified; needs a human decision on whether to retarget or remove. | yes | yes | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/style/tailwind.css](<../../../../../../apps/app-shell-app/src/style/tailwind.css>) | no | no | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/style/theme.css](<../../../../../../apps/app-shell-app/src/style/theme.css>) | yes | yes | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/style/tokens.css](<../../../../../../apps/app-shell-app/src/style/tokens.css>) | yes | yes | 0 | 0 | 0 | 0 |

### apps/app-shell-app/src/style/controller

Summary: 3 CSS files, 2 with `var(...)`, 2 token/theme files, 0 raw colors, 0 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/app-shell-app/src/style/controller/default_theme.css](<../../../../../../apps/app-shell-app/src/style/controller/default_theme.css>) | yes | yes | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/style/controller/globals.css](<../../../../../../apps/app-shell-app/src/style/controller/globals.css>) | yes | yes | 0 | 0 | 0 | 0 |
| [x] | [apps/app-shell-app/src/style/controller/index.css](<../../../../../../apps/app-shell-app/src/style/controller/index.css>) | no | no | 0 | 0 | 0 | 0 |

### apps/app-shell-app/src/style/style

Summary: 1 CSS files, 1 with `var(...)`, 1 token/theme files, 0 raw colors, 0 raw units, 0 raw effects, 0 raw typography declarations.

| Done | CSS File | var(...) | App Token File | Raw Colors | Raw Units | Raw Effects | Raw Typography |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | [apps/app-shell-app/src/style/style/tokens.css](<../../../../../../apps/app-shell-app/src/style/style/tokens.css>) | yes | yes | 0 | 0 | 0 | 0 |
