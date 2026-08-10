# Component Consolidation Checklist — 2026-07-11

Status: open
Source strategy: [`component-consolidation-strategy-2026-07-11.md`](../strategies/component-consolidation-strategy-2026-07-11.md)
Source audit: [`component-architecture-audit-2026-07-11.md`](../indexes/component-architecture-audit-2026-07-11.md)
Inventory: `.agents/reports/frontend-and-design/component-index/INDEX.md`

Concrete, gap-oriented tasks. Mark `- [x]` the moment each is verified. Out-of-scope lanes (token debt, mirror drift, header classes) are tracked in their own checklists — see the strategy.

## Snapshot

| Lane | Open items | Theme |
| --- | ---: | --- |
| A — Structure & naming | 6 | one dir per app, spelled right |
| B — Scaffold containment | 3 | stop counting duplicates |
| C — Pattern promotion | 8 | promote genuine shared components |
| D — Inventory upkeep | 2 | keep the index true |

## Lane A — Structure & naming hygiene

- [ ] Decide + document the canonical component location (recommend `apps/<app>/src/app/<app>_components/`); write it into the app-shell-structure guide and, if enforceable, into `design_system/scripts/check-app-component-boundaries.mjs`.
- [ ] Rename `apps/customer-success-app/src/app/customer_succes_components/` → `customer_success_components/` and rewrite imports; verify with `bun run check-types`.
- [ ] Rename `apps/project-management-app/src/app/project_mangement_components/` (14 files) → `project_management_components/` and rewrite imports.
- [ ] Consolidate `apps/crm-app/crm_components/` (33) + `apps/crm-app/src/app/crm_components/` (30) into the chosen single location; delete the emptied dir.
- [ ] Consolidate `apps/chat-app/` split — fold `src/app/chat_components/` (5) into `chat_components/` (89) or vice-versa per the ratified convention.
- [ ] Consolidate `apps/product-app/` split — fold `src/app/product_components/` (4) into `product_components/` (47); and reconcile `apps/app-shell-app/` `shell_components/` vs `src/app/components/`.

## Lane B — Scaffold containment

- [ ] Update the component-index generator (`scratchpad/component-index.workflow.js` bucketing) and any component metric to tag/exclude `sites/_starter-template/**`, `**/mirrored-components/**`, and `export * from "@wa-aas/ui-kit/primitives"` barrels; publish the "unique authored components" number.
- [ ] Determine whether `sites/_starter-template` niches (1,399 files / 144 distinct) are generated from one canonical source; document the generator, or file the hand-maintained-copies debt if not.
- [ ] Add a one-line note in the app-shell-structure guide that `tool/**/components/ui/*` barrels are shadcn shims over `@wa-aas/ui-kit`, not authored components.

## Lane C — Cross-app pattern promotion (verify each before merging)

- [ ] Eyeball 2 `*ErrorBoundary` instances (7 total, e.g. `apps/crm-app/crm_components/CrmAppErrorBoundary.tsx`); classify duplicate vs app-specific.
- [ ] If ErrorBoundary is a true duplicate, promote a shared boundary to `@wa-aas/ui-kit`/app-shell via `generate-kit`; repoint one app; verify; repoint the rest.
- [ ] Eyeball 2 `*EmptyState` instances (3 total, e.g. `ProjectFilterEmptyState`); classify and promote if duplicate.
- [ ] Review `CommandPalette` (4 total) — confirm they are wrappers over `@wa-aas/app-shell` `WorkspaceCommandPalette`; if so, standardize the nav-config contract instead of merging components.
- [ ] Review `Skeleton` (4) + shell loading cards (`workspace-loading-card`, `workspace-shell-loading`) for a single shared loading primitive.
- [ ] Review `Badge` families (12) — decide whether a shared `Badge` + per-app tone config replaces the per-app badge modules (`CrmCompanyBadges`, `CrmContactBadges`, …).
- [ ] Review `Avatar` (8) for promotion to a single kit primitive.
- [ ] Record a verdict (promoted / standardized / left) for every F5 family so none stays "maybe duplicate".

## Lane D — Inventory upkeep

- [ ] Confirm the index regeneration path works end-to-end (re-run `component-index` workflow → `assemble.py`) and that the coverage note stays accurate.
- [ ] Optionally surface a "unique authored component" count in the RYG dashboard or auto-memory so future drift is visible.

## Verify (smallest relevant checks)
- After any rename/move: `bun run check-types`, `bun run check:repo-structure`, `design_system/scripts/check-app-component-boundaries.mjs`.
- After a mirror-tracked dir rename: `bun run --cwd design_system/base/mirrored-components check:drift`.
- After a kit promotion: the touched app's local `test`/`lint`, then `bun run test:changed`.
