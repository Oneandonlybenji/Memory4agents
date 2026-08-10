# Component Shared Surface Closure Checklist

Generated: 2026-06-13

Source index: `design_system/checklists/component-and-asset-debt-index.md`

Scope: CA-001, CA-002, CA-006, and CA-008. This checklist closes the shared component surface gaps while keeping app imports locked to the design-system package.

## Current Baseline

- Strict app component boundary check passes with 0 violations.
- Component overlap audit reports 62 reusable shared imports used by more than one app.
- Public UI audit still reports gaps for front-end header/footer/layout and public-flow primitives.
- App component inventory reports 681 component files across 13 app checklists.
- Front End, Mobile, and Sandbox currently report 0 component roots in the app component inventory.

## Checklist

- [ ] Keep component import boundaries green.
  - Run `node design_system/scripts/check-app-component-boundaries.mjs --strict-local --verbose`.
  - Fix any app-local primitive imports by switching consumers to `@wa-aas/ui-kit` or `@wa-aas/ui-kit/primitives`.
  - Fix any deprecated `@wa-aas/ui` imports in app code unless the file is an allowed compatibility shim.
  - Add the strict boundary check to the design-system gate if it is not already part of the recurring workflow.

- [ ] Close the public-ui front-end primitive gap.
  - Inspect the audit row for `Public front-end header/footer/layout`.
  - Confirm whether `libraries/platform/public-ui/src/frontend/FrontendLayout.tsx`, `FrontendHeader.tsx`, and `FrontendFooter.tsx` are the canonical shared primitives.
  - Keep App Shell wrappers app-owned only for offline/auth/runtime behavior.
  - Update imports or audit expectations so the overlap audit reports `shared` or a documented app-local wrapper split.

- [ ] Close the public-flow primitive gap.
  - Inspect the audit row for `Preview fallback and checkout/auth public pages`.
  - Verify the current locations of preview fallback, checkout, and auth page components.
  - Promote presentation-only cards/pages into `@wa-aas/public-ui` when at least two public/template consumers need them.
  - Leave backend/auth/checkout orchestration app-owned and document the boundary in the audit or source comments.

- [ ] Add coverage markers for shared imports reused by multiple apps.
  - Use `design_system/base/COMPONENT_OVERLAP_AND_GAP_GOAL_AUDIT.md` to find imports with missing story/fixture, a11y, responsive, or theme markers.
  - Add source markers only where they represent real behavior, not scanner appeasement.
  - Prioritize imports used by five or more apps before two-app imports.

- [ ] Decide whether zero-root app inventories are accurate.
  - Review Front End, Mobile, and Sandbox rows in `design_system/APP_COMPONENT_CHECKLISTS.md`.
  - Add missing roots to `design_system/scripts/generate-app-component-checklists.mjs` if component source exists outside the current inventory.
  - If a zero-root row is correct, document the reason in the generator notes or index.

- [ ] Refresh the component evidence.
  - Run all component generators.
  - Update `design_system/checklists/component-and-asset-debt-index.md` with new shared import and inventory counts.
  - Keep the strict boundary result in the index current.

## Acceptance Criteria

- [ ] Strict component boundary check passes with 0 violations.
- [ ] Public front-end header/footer/layout status is shared or intentionally split with evidence.
- [ ] Public-flow presentation primitives are shared or intentionally app-owned with evidence.
- [ ] High-reuse shared imports have applicable fixture/story, a11y, responsive, and theme markers.
- [ ] Zero-root app inventory rows are either fixed or documented.

## Verification

```sh
node design_system/scripts/generate-app-component-checklists.mjs
node design_system/scripts/generate-component-overlap-goal-audit.mjs
node design_system/scripts/check-app-component-boundaries.mjs --strict-local --verbose
bun run --cwd design_system/base/mirrored-components --no-install check-types
```
