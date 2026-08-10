---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/base/DESIGN_SYSTEM_LIBRARY_UPGRADE_PLAN_2026-06-12.md
source-basename: DESIGN_SYSTEM_LIBRARY_UPGRADE_PLAN_2026-06-12.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/DESIGN_SYSTEM_LIBRARY_UPGRADE_PLAN_2026_06_12_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# DESIGN_SYSTEM_LIBRARY_UPGRADE_PLAN_2026_06_12 — execution checklist

Source report: `DESIGN_SYSTEM_LIBRARY_UPGRADE_PLAN_2026-06-12.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/base/DESIGN_SYSTEM_LIBRARY_UPGRADE_PLAN_2026-06-12.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Design System Library Upgrade Plan — sections: Goal; Best Storage Model; Current Repo Snapshot; Candidate Library Findings; Upgrade Plan; Recommended First Work Packet.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/css-html-design-system-cleanup-checklist-2026-06-25.md` — 38/76 done (50%), name-overlap score 2
  - `.agents/Scrolls/checklists/DESIGN_SYSTEM_ADOPTION_MIGRATION_CHECKLIST_2026-06-26.md` — 2/61 done (3%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_ADMIN_DESIGN_SYSTEM_DUPLICATION_CHECKLIST.md` — 61/61 done (100%), name-overlap score 2
  - `.agents/Scrolls/checklists/design-system-consumption-drift-spark-checklist-2026-07-21.md` — 54/54 done (100%), name-overlap score 2
  - `.agents/Scrolls/archive/checklists/TEMPLATES_DESIGN_SYSTEM_ASSET_AND_CUSTOM_FIELD_CHECKLIST.md` — 40/40 done (100%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/base/DESIGN_SYSTEM_LIBRARY_UPGRADE_PLAN_2026-06-12.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Best Storage Model

- [ ] Assess & close: `design_system/base/library-catalog.json`
- [ ] Assess & close: Non-3D UI library intake.
- [ ] Assess & close: Stores package names, source URLs, license, promotion state, adapter target,
- [ ] Assess & close: Candidate libraries stay here until there is a concrete shared component.
- [ ] Assess & close: `design_system/assets/asset-catalog.json`
- [ ] Assess & close: Media, icons, illustrations, animation files, hero assets, and future asset
- [ ] Assess & close: Installed assets must resolve to a design-system-owned file or an existing
- [ ] Assess & close: `design_system/base/mirrored-components`

### Phase 3 — Current Repo Snapshot

- [ ] Assess & close: Radix primitives
- [ ] Assess & close: `class-variance-authority`, `clsx`, `tailwind-merge`
- [ ] Assess & close: `motion`
- [ ] Assess & close: `embla-carousel-react`
- [ ] Assess & close: `react-day-picker`
- [ ] Assess & close: `react-dnd`
- [ ] Assess & close: `react-hook-form`
- [ ] Assess & close: `recharts`

### Phase 4 — Candidate Library Findings

- [ ] Assess & close: React Aria Components: https://react-aria.adobe.com/
- [ ] Assess & close: Base UI: https://base-ui.com/
- [ ] Assess & close: Ariakit: https://ariakit.com/
- [ ] Assess & close: Ark UI: https://ark-ui.com/
- [ ] Assess & close: TanStack Table: https://tanstack.com/table/latest/docs/introduction
- [ ] Assess & close: TanStack Virtual: https://tanstack.com/virtual/latest/docs/introduction
- [ ] Assess & close: Floating UI: https://floating-ui.com/docs/getting-started
- [ ] Assess & close: React Virtuoso: https://virtuoso.dev/

### Phase 5 — Upgrade Plan

- [ ] Assess & close: Keep new libraries in `library-catalog.json` until an adapter is designed.
- [ ] Assess & close: Keep new assets in `asset-catalog.json` until source, license, fallback, and
- [ ] Assess & close: Continue running:
- [ ] Assess & close: No uncataloged shared UI library additions.
- [ ] Assess & close: No shared asset without catalog metadata.
- [ ] Assess & close: Apps consume shared UI through `@wa-aas/ui-kit`.
- [ ] Assess & close: `@wa-aas/ui-kit/data`
- [ ] Assess & close: `@tanstack/react-table`

### Phase 6 — Recommended First Work Packet

- [ ] Assess & close: Create `@wa-aas/ui-kit/data` with TanStack Table and TanStack Virtual behind
- [ ] Assess & close: Build a tokenized `DataTable` and `VirtualList`.
- [ ] Assess & close: Pilot it in one CRM table and one Projects table.
- [ ] Assess & close: Add stories or static fixtures for loading/empty/error/selected states.
- [ ] Assess & close: Run `design-system:intake`, UI-kit type-check, and strict component boundary

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/base/DESIGN_SYSTEM_LIBRARY_UPGRADE_PLAN_2026-06-12.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
