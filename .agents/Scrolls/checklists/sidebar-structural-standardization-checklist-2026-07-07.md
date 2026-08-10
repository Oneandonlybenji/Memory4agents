<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# Sidebar Structural Standardization — Checklist

**Started:** 2026-07-07
**Goal:** Establish ONE canonical navigation-sidebar abstraction — the shared `WorkspaceSidebar` (`apps/app-shell-app/platform/app-shell/src/components/workspace-sidebar.tsx`) rendered via `WorkspaceAppFrame` — and converge the route-nav apps that don't yet use it onto an **enriched** version of it.

## Decision trail (2026-07-07)
- User initially asked to "make a sidebar per app"; investigation found **all 10 apps already have a sidebar** (in 3 shapes). Styling was already harmonized on 2026-06-26 (`workspace-sidebar.css` opt-in layer).
- User chose full structural refactor. Six read-only catalogs (crm, creative, chat, tech, finance, project-management) then proved that "all 10 onto one component, no feature loss" is **not achievable** — chat and tech's sandbox `AppSidebar` are category-different.
- **Final scope (user-confirmed): converge crm + creative + finance** onto an enriched shared `WorkspaceSidebar`; prove on crm first. Document chat, tech-`AppSidebar`, project-management as justified exceptions.

## Per-app verdict
| App | Today | Verdict |
|-----|-------|---------|
| legal, customer-success, product, tech `/tech` workspace | shared `WorkspaceAppFrame` | ✅ Already converged — leave as-is (they benefit from the enrichment automatically) |
| **crm** | bespoke, 3-level accordion | 🔨 Converge FIRST (drives the superset API) |
| **creative** | bespoke, groups→folders | 🔨 Converge |
| **finance** | inline in `layout.tsx` | 🔨 Extract + converge |
| project-management | bespoke + favorites/search/task-stats/8-state sync footer | ⏸️ Exception (revisit only if slot escape-hatches are wanted) |
| chat | data-driven chat panel, no router | ⛔ Exception — category-different, keep bespoke |
| tech `AppSidebar` (sandbox chrome) | 6,477-line shadcn primitive, 40+ sections, 145 localStorage keys | ⛔ Exception — different primitive, ~zero value to rewrite |

## Enriched `WorkspaceSidebar` API — required capabilities (union of crm+creative+finance)
Must be **additive/backward-compatible** — the 4 already-converged apps pass flat `navItems` and must keep working unchanged.
- [ ] Nested nav model (optional `navSections` alongside existing flat `navItems`): section → (link | group/folder) → item; 2–3 levels.
- [ ] Per-node collapsible open state + initial-open derivation from active route; `accordion` (single-open) mode for crm sections vs multi-open for creative groups/folders + finance groups.
- [ ] Section header optionally a nav target (crm navigates to `section.to` on open).
- [ ] Per-item: `badge` ("Lab"/"Preview"), icon-initials fallback when no icon, custom `match(pathname, search)` predicate + `end`/exact.
- [ ] Loading skeleton (`menusReady` / `isLoading`).
- [ ] Identity-card initial/avatar (`workspaceInitial`) + existing `workspaceStatusLabel` (apps derive live/offline text).
- [ ] Footer nav items slot (`footerNavItems`) for crm utilities.
- [ ] Collapsed-rail tooltip hook (`renderCollapsedTooltip`) so crm can inject onboarding-step tooltips without baking crm onboarding into the shared component.
- [ ] `renderNavLink` escape hatch already exists — finance uses it for react-router `NavLink` + `withFinanceRuntimeSearch` (preserve `?lab=`/`?dataSource=`).
- [ ] Collapse persistence + responsive auto-expand lifted into `WorkspaceAppFrame` (opt-in `collapseStorageKey` + auto-expand/collapse media query) — matches crm (`"sidebar:collapsed"`, desktopLarge auto-expand) and finance (tablet/desktopLarge auto-collapse).
- App-side (NOT component): crm live/flag filtering (`createCrmWorkspaceSections`), finance permission/readiness filtering (`filterFinanceProductionRoutes`), finance theme toggle (stays in header).

## Phase 1 — Prove on crm (the gate)
- [ ] Write the enriched API spec doc (this file's API section is the brief)
- [ ] Implement enriched `WorkspaceSidebar` (+ nested nav-model types, unit tests) — backward-compatible
- [ ] Migrate crm onto it via `WorkspaceAppFrame`; build crm nav-model in the shared nested shape; delete `crm_components/Sidebar.tsx` + dead sub-components
- [ ] Verify crm: `check-types`, `biome check`, crm sidebar test + `crm-sidebar-smoke.spec.ts`, feature parity (accordion, custom match, onboarding tooltip, persistence, initials, utilities footer)
- [ ] GATE: if the superset can't absorb crm without feature loss → stop, revisit design/scope before creative/finance

## Phase 2 — Migrate creative + finance (fan out only after crm gate passes)
- [ ] Migrate creative (groups→folders, skeleton, live/offline, badges, initials) — delete `creative_components/Sidebar.tsx` + `sidebar-model.ts` dead code
- [ ] Migrate finance: extract inline sidebar from `layout.tsx`; preserve permission filtering + `withFinanceRuntimeSearch` + collapsible groups; theme toggle stays in header

## Phase 3 — Verify + document
- [ ] Repo-wide: `check-types`, `lint`, `check:repo-structure`, app tests, `qa:fast`
- [ ] Render-verify crm + creative + finance + one already-shared app (legal) — no nav regression
- [ ] Refresh/supersede `SIDEBAR_STYLING_INDEX_2026-06-26.md` to record the single-abstraction state + documented exceptions (chat, tech-AppSidebar, project-management)
- [ ] Update guardrail flags if enforcement changed; `bun run memory:refresh`

## 2026-07-31 source cross-reference addendum

- [x] Add source-only app chrome cross-reference report for sidebars, headers, and page shells across cataloged app modules.
  - Report: `.agents/reports/frontend-and-design/app-chrome-cross-reference-2026-07-31.md`
  - Evidence type: source scan/read only; no authenticated browser, build, typecheck, screenshot, or geometry proof.
- [x] Add app chrome component strategy that maps each app to current and target component bundles.
  - Strategy: `.agents/reports/frontend-and-design/app-chrome-component-strategy-2026-07-31.md`
  - Evidence type: source-derived planning artifact; no component migrations implemented in this pass.
- [x] Add dedicated execution checklist derived from the app chrome component strategy.
  - Checklist: `.agents/Scrolls/checklists/app-chrome-component-strategy-checklist-2026-07-31.md`
  - Scope note: this is the primary checklist for the strategy; this older checklist remains the historical sidebar-structural lane.
- [ ] Decide whether the new cross-reference report supersedes `SIDEBAR_STYLING_INDEX_2026-06-26.md` or whether the original sidebar-only index still needs a narrower refresh.
  - 2026-07-31 note: this report records current chrome ownership and corrects the stale CRM inventory, but it does not complete a shared-sidebar implementation convergence pass.

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: apps/, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
