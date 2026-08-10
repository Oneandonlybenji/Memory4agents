---
status: active
source-report: .agents/reports/frontend-and-design/OVERLAY_COMPONENTS_INDEX.md
source-basename: OVERLAY_COMPONENTS_INDEX.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/OVERLAY_COMPONENTS_INDEX_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# OVERLAY_COMPONENTS_INDEX — execution checklist

Source report: `OVERLAY_COMPONENTS_INDEX.md` (`.agents/reports/frontend-and-design/OVERLAY_COMPONENTS_INDEX.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS — Modals, Panels & Pop-ups Index — sections: How to read this; 1. @wa-aas/ui — shared primitive library; 2. @wa-aas/app-shell; 3. @wa-aas/workspace-ui; 4. libraries/platform/public-ui; 5. App-specific instances; Vendored / mirrored primitive sets (not canonical); Notes & observations.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/OVERLAY_COMPONENTS_INDEX.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — How to read this

- [ ] Assess & close: **Reusable primitives** live in `libraries/platform/ui`, `app-shell`, `workspace-ui`,
- [ ] Assess & close: **Feature instances** live under `apps/**` — most wrap the shared `@wa-aas/ui` Dialog /
- [ ] Assess & close: Every `@wa-aas/ui` primitive is a Radix / vaul / cmdk / sonner wrapper with

### Phase 3 — Notes & observations

- [ ] Assess & close: **`design_system/`** holds only tokens (CSS vars / JSON) — **no overlay components**.
- [ ] Assess & close: **Toast pattern is duplicated per app:** crm, chat, creative, legal, sandbox, tech each
- [ ] Assess & close: **Custom (non-Radix) overlays** rely on the `useAccessibleOverlay` /
- [ ] Assess & close: **"Panel" is overloaded:** some are true overlays (`role=dialog`/slide-over —

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/OVERLAY_COMPONENTS_INDEX.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
