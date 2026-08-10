# Projects Admin Accordion Completion Strategy

Date: 2026-07-21
Basis: [ADMIN_ACCORDION_COMPLETENESS_REPORT_2026-07-21.md](../apps/PMscrolls/reports/ADMIN_ACCORDION_COMPLETENESS_REPORT_2026-07-21.md)
Index: [PROJECTS_ADMIN_ACCORDION_PAGE_INDEX_2026-07-21.md](../indexes/PROJECTS_ADMIN_ACCORDION_PAGE_INDEX_2026-07-21.md)
Execution checklist: [PROJECTS_ADMIN_ACCORDION_COMPLETION_CHECKLIST_2026-07-21.md](../../../Scrolls/checklists/PROJECTS_ADMIN_ACCORDION_COMPLETION_CHECKLIST_2026-07-21.md)

## Position

The accordion is 26 nav items: 13 solid read-only surfaces on real backend data, 6 collaboration pages with real reads but disabled/proof-only writes, 2 hand-maintained catalog pages, and 5 dead entries (contract-hidden Operations group + Design System). Nothing is a stub, and nothing is complete. The cheapest wins are truthfulness fixes (dead nav, contract inconsistency); the expensive lane is finishing the six advertised-but-disabled collaboration features.

## Lane A — Navigation truthfulness (small, do first)

Goal: the accordion offers only links that work, and hidden surfaces are hidden on purpose.

1. **Decide Operations**: the four `/projects/operations/*` pages are polished but seed-derived (empty in production) and contract-denied. Default recommendation: **remove the Operations group from `SIDEBAR_ADMIN_NAV_GROUPS`** (navigation.ts) and leave the routes contract-hidden until operations records become first-class persisted data. Promoting instead requires: routes added to `projectsProductionPaths`, plus real deals/conversations/agents/time-entries persistence replacing `buildOperationsState` seed derivation — that is backend work, not a nav flip.
2. **Reconcile Design System exposure**: in `apps/app-shell-app/contracts/projects/src/routes.ts`, `/projects/admin/design-system` is internal-only-flagged but omitted from `projectsProductionPaths`, computing `hidden`/denied instead of `internal`/audience-gated. Pick one: add it to production paths (state becomes `internal`, the audience flag works) or drop it from `PROJECTS_INTERNAL_ONLY_ROUTE_PATHS` and the admin nav group so config stops promising a page that cannot exist. Contract tests (`route-contract.test.ts`, `navigation.test.ts`) pin current behavior — update them with the decision.

## Lane B — Collaboration feature completion (large, sequenced)

All six PARTIAL pages already have real backend reads (`ProjectsCollaborationController`) and an in-UI note naming their disabled feature. Complete them in value order, one feature per change, each behind its existing write gate:

1. **Approvals** (closest to done — full proof-write set exists): implement reviewer assignment + reminder endpoints (currently status stubs), then enable the `aria-disabled` state actions. This unlocks a real review workflow with immutable snapshots already framed in the UI.
2. **Whiteboards / Mind Maps** (shared shape): the record CRUD persists today; the gap is the canvas editor and structured node editor. Scope as an editor component over the existing `updateWhiteboardElements` / `editMindMapNode` write paths; enable template creation when canvas persistence is proven.
3. **Integrations**: backend OAuth connect + revocation flows for Slack/Jira/Figma; until then the page is honest (disabled Disconnect) — do not enable buttons before the flows exist.
4. **SLAs**: SLA timer + breach workflow endpoints (currently status-proof), then enable policy creation.
5. **Email-In**: inbound receive + reply handlers, then enable triage actions. Depends on SLA clocks if due-times stay on the inbox rows.

## Lane C — De-mock the catalog pages (medium)

1. `/projects/manager/data-map` (803 lines of constants): generate route rows from `@wa-aas/projects-contracts/routes` and entity rows from `projectContentSchema` instead of parallel hand-written arrays, or add a drift test asserting the constants against those sources. The schema page already demonstrates the pattern (static schema + live counts).
2. `/projects/merge`: static by design (migration landing). Lowest priority — either retire it post-migration or leave as-is; do not invest.

## Lane D — Write capability for core admin surfaces (deliberate deferral)

The 13 FUNCTIONAL-READONLY dashboards (manager, team, matrix, data) are analytics projections; adding writes there duplicates the owning surfaces (tasks, project detail, team management). Default: **accept read-only as the intended contract** for these pages and record it, rather than manufacturing write features. Revisit only when a page's in-UI copy promises an action it doesn't have.

## Sequencing and verification

Order: A1 → A2 (one session, nav + contract + tests together) → B1 → C1 → B2 → B3/B4/B5 as backend capacity allows. Verify each step with, from `apps/project-management-app/src/app`: `bun test ./navigation.test.ts ./route-contract.test.ts ./projects-route-exposure.test.ts ./projects-not-found-routing.test.ts`, plus collaboration contract tests under `apps/app-shell-app/contracts/projects/` for Lane B. Per-app `check-types` is hollow for this app — use targeted `tsc`/`next build` evidence.

Non-goals: no new admin groups, no COMPLETE-chasing on analytics dashboards, no enabling disabled buttons ahead of their backend flows.
