---
status: active
source-report: .agents/reports/app-crm/CRM_HANDROLLED_CONSOLIDATION.md
source-basename: CRM_HANDROLLED_CONSOLIDATION.md
category: app-crm
lane: CRMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/CRM_HANDROLLED_CONSOLIDATION_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CRM_HANDROLLED_CONSOLIDATION — execution checklist

Source report: `CRM_HANDROLLED_CONSOLIDATION.md` (`.agents/reports/app-crm/CRM_HANDROLLED_CONSOLIDATION.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM Handrolled → Design-System Consolidation — sections: Key principle; Honest triage of CRM handrolled (97 after the CommandPalette slice); Outcome; Done; Possible further steps (optional, not done).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-crm/CRM_HANDROLLED_CONSOLIDATION.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Outcome

- [ ] Assess & close: **4 components rewired** to consume shared DS primitives (handrolled → consumed).
- [ ] Assess & close: **75 page/route + framework files reclassified** as *App surfaces* (not
- [ ] Assess & close: **18 remain**, and all 18 correctly stay app-local: CRM-specific domain

### Phase 3 — Done

- [ ] Assess & close: **Result:** −135 net lines (261 deletions / 126 insertions); file flips
- [ ] Assess & close: **Matrix:** CRM handrolled 98 → 97, consumed 64 → 65.
- [ ] Assess & close: **Typecheck:** CRM `check-types` = 44 errors before and after (all
- [ ] Assess & close: `CrmLoadErrorState` → renders `WorkspaceRouteDataState` (error state) with
- [ ] Assess & close: `NotFound` → `WorkspaceRouteDataState` empty state + back action.
- [ ] Assess & close: `RouteErrorBoundary` → `WorkspaceRouteDataState` error state in its fallback;

### Phase 4 — Possible further steps (optional, not done)

- [ ] Assess & close: The 4 `*UnavailableRoute` + `CrmReadOnlyNotice` are transitively DS-backed but
- [ ] Assess & close: Domain components (`Crm*Badges`, `CrmRecordDetailShell`, etc.) stay app-local
- [ ] Assess & close: Apply the same pattern to other apps' handrolled error/empty/command surfaces

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-crm/CRM_HANDROLLED_CONSOLIDATION.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
