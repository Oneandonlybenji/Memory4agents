---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/tokens/FONT_SYSTEM_IMPROVEMENT_PLAN_2026-06-13.md
source-basename: FONT_SYSTEM_IMPROVEMENT_PLAN_2026-06-13.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/FONT_SYSTEM_IMPROVEMENT_PLAN_2026_06_13_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# FONT_SYSTEM_IMPROVEMENT_PLAN_2026_06_13 — execution checklist

Source report: `FONT_SYSTEM_IMPROVEMENT_PLAN_2026-06-13.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/tokens/FONT_SYSTEM_IMPROVEMENT_PLAN_2026-06-13.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Font System Improvement Plan — sections: Current State; Audit Snapshot; What To Improve; Next Pass.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/tokens/FONT_SYSTEM_IMPROVEMENT_PLAN_2026-06-13.md` and confirm which findings are still true in the current repo
  - 2026-07-25: The plan is still directionally true: fonts.css is the font role bridge, no design-system font binaries have been promoted, and Inter/Space Grotesk/Playfair Display remain candidates. Current audit counts differ from the June snapshot and are recorded in the generated `design_system/checklists/font-token-gap-audit.md`.
- [x] Decide scope: execute / partially execute / retire the report (record the decision here)
  - 2026-07-25: Partially execute the intake foundation only: source/provider library, target `fonts/<family>/` path, catalog links, exported helpers, and guard.

### Phase 2 — Current State

- [ ] Assess & close: `design_system/tokens/CSS/foundations/fonts.css` is now the canonical font runtime bridge for apps. It exposes `--font-ui`, `--font-body`, `--font-display`, `--font-brand`, `--font-serif`, `--font-mono`, and `--font-code`.
- [ ] Assess & close: `design_system/tokens/JSON/core.tokens.json` now has explicit font-family roles for `ui`, `body`, `display`, `brand`, `serif`, and `code`; `design_system/tokens/CSS/primitives/typography.css` was regenerated from those tokens.
- [ ] Assess & close: `--typography-letter-spacing-tight` is now `0` instead of a negative value, so the design system no longer promotes compressed display text.
- [ ] Assess & close: No checked-in `.woff`, `.woff2`, `.ttf`, or `.otf` font assets were found. Current branded/template fonts are still delivered remotely through app-local CSS imports.
- [ ] Assess & close: `design_system/assets/asset-catalog.json` now tracks Inter, Space Grotesk, and Playfair Display as `approved-candidate` font sources. They are not shipping adapters until license/source review and checked-in `.woff2` files are complete.
- [ ] Assess & close: `design_system/checklists/font-token-gap-audit.md` now reports real CSS/HTML font debt instead of scanning the wrong repo root.

### Phase 3 — Audit Snapshot

- [ ] Assess & close: Font-like token definitions: 523
- [ ] Assess & close: App CSS/HTML font-like token references: 1,765
- [ ] Assess & close: Undefined font-like token names: 0
- [ ] Assess & close: Generated or legacy font references: 461
- [ ] Assess & close: Raw CSS typography declarations: 1,269
- [ ] Assess & close: App-local Google Fonts imports in CSS/HTML: 8
- [ ] Assess & close: JSX arbitrary typography classes are intentionally excluded from the default audit; run `node design_system/scripts/check-font-token-gaps.mjs --include-arbitrary-classes` for that heavier pass.

### Phase 4 — What To Improve

- [ ] Assess & close: Self-host the fonts we already use remotely before adding new families.
- [ ] Assess & close: Start with Inter for `ui`/`body`.
- [ ] Assess & close: Add Space Grotesk only if product/supplement templates keep needing a brand display voice.
- [ ] Assess & close: Add Playfair Display only as an editorial/serif template accent, not as the default app font.
- [ ] Assess & close: Move font binaries through design-system asset intake.
- [ ] Assess & close: Store files under `design_system/assets/fonts/<family>/`.
- [ ] Assess & close: Add entries to `design_system/assets/asset-catalog.json` with license, source URL, weights, styles, owner, and consuming roles.
- [ ] Assess & close: Export those assets from `design_system/assets/index.mjs` only after the catalog entry exists.

### Phase 5 — Next Pass

- [x] Assess & close: Add a font library source map and checked intake path before binary promotion.
  - Evidence: `design_system/assets/font-library.json`, `design_system/assets/fonts/README.md`, `design_system/scripts/check-font-asset-intake.mjs`.
- [ ] Assess & close: Complete license/source review for the three approved-candidate font entries.
- [ ] Assess & close: Add self-hosted `.woff2` files through `design_system/assets/fonts/` once licenses and sources are recorded.
- [ ] Assess & close: Update `fonts.css` with the corresponding `@font-face` blocks.
- [ ] Assess & close: Replace the eight app-local Google Fonts imports with design-system role variables.
- [ ] Assess & close: `node design_system/scripts/check-font-token-gaps.mjs`
- [ ] Assess & close: `node design_system/scripts/check-design-system-intake.mjs`
- [ ] Assess & close: `node design_system/scripts/generate-design-tokens.mjs --check`

### Phase 6 — Wrap-up

- [x] Verify the executed changes with the smallest relevant checks
  - Passed: `bun run --cwd design_system/assets --no-install check:fonts`; `bun run --cwd design_system/assets --no-install check:catalog`; `bun --no-install design_system/scripts/check-token-css-layout.mjs`.
  - Expected fail remains for broader debt: `bun --no-install design_system/scripts/check-font-token-gaps.mjs` reports 123 undefined font-like names, 493 generated/legacy refs, and 923 raw CSS typography declarations.
- [x] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/tokens/FONT_SYSTEM_IMPROVEMENT_PLAN_2026-06-13.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: design_system/, design system, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
