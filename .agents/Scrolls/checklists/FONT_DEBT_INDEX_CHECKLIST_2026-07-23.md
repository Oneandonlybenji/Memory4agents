---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/font-debt-index.md
source-basename: font-debt-index.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/FONT_DEBT_INDEX_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# FONT_DEBT_INDEX — execution checklist

Source report: `font-debt-index.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/font-debt-index.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Font Debt Index — sections: Snapshot; Priority Index; App Counts; Remote Font Import Index; Next Closure Pass; Verification.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/font-debt-index.md` and confirm which findings are still true in the current repo
  - 2026-07-25: FD-001 is still true in shape: Inter, Space Grotesk, and Playfair Display remain approved-candidate font-family assets with no checked-in `.woff2` promotion. The old product/customer-success template paths are stale in this checkout; current focused remote-font evidence is in starter-template font CSS, Creative builder Google Fonts URL generation, and app-shell/tech/sandbox Google font resource hints.
- [x] Decide scope: execute / partially execute / retire the report (record the decision here)
  - 2026-07-25: Partially execute. This pass creates the source-provider library, repo intake path, and guard. It does not promote binaries, complete license review, replace runtime imports, or remove resource hints.

### Phase 2 — Next Closure Pass

- [x] Assess & close: Create the checked font source library and repository ingestion path.
  - Evidence: `design_system/assets/font-library.json`, `design_system/assets/fonts/README.md`, `design_system/scripts/check-font-asset-intake.mjs`, `design_system/assets/asset-catalog.json` fontLibrary links, `@wa-aas/design-system-assets` font-library export.
- [ ] Assess & close: Complete license/source review for `font-inter`, `font-space-grotesk`, and `font-playfair-display` in `design_system/assets/asset-catalog.json`.
- [ ] Assess & close: Add reviewed `.woff2` files under `design_system/assets/fonts/<family>/`.
- [ ] Assess & close: Add all `@font-face` rules to `design_system/tokens/CSS/foundations/fonts.css`.
- [ ] Assess & close: Replace the eight template Google Fonts imports with design-system font role variables.
- [ ] Assess & close: Remove Google Fonts resource hints once the self-hosted font preload policy is in place.
- [ ] Assess & close: Migrate app-shell shared CSS aliases before broad template cleanup.

### Phase 3 — Wrap-up

- [x] Verify the executed changes with the smallest relevant checks
  - Passed: `bun run --cwd design_system/assets --no-install check:fonts`; `bun run --cwd design_system/assets --no-install check:catalog`; `bun --no-install design_system/scripts/check-token-css-layout.mjs`.
  - Expected fail remains for broader debt: `bun --no-install design_system/scripts/check-font-token-gaps.mjs` reports 123 undefined font-like names, 493 generated/legacy refs, and 923 raw CSS typography declarations.
- [x] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/font-debt-index.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: design_system/, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
