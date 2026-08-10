---
status: active
source-report: .agents/reports/checklists/WORKFLOW_BUILDER_RYG_INDEX.md
source-basename: WORKFLOW_BUILDER_RYG_INDEX.md
category: checklists
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/WORKFLOW_BUILDER_RYG_INDEX_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# WORKFLOW_BUILDER_RYG_INDEX — execution checklist

Source report: `WORKFLOW_BUILDER_RYG_INDEX.md` (`.agents/reports/checklists/WORKFLOW_BUILDER_RYG_INDEX.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Workflow Builder — R/Y/G Index (all apps) — sections: Legend; Index; What's in place / what needs improvement; Cross-cutting observations.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md` — 0/102 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md` — 57/79 done (72%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md` — 1/29 done (3%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/checklists/WORKFLOW_BUILDER_RYG_INDEX.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Legend

- [ ] Assess & close: 🟢 **Green** — real UI + real backend wiring (save/publish/runs), routed & reachable. Ship-ready.
- [ ] Assess & close: 🟡 **Yellow** — real, usable UI but persistence is mock/partial or delegated; needs backend wiring to be production.
- [ ] Assess & close: 🔴 **Red** — stub, no persistence, WIP, or orphaned/unrouted. Not usable for real work.

### Phase 3 — What's in place / what needs improvement

- [ ] Assess & close: **In place:** Real `fetchBackendApi` calls to `/backend/crm/automations` for save (POST/PUT), `/publish`, `/versions` (list+restore), `/runs` (list+detail). All handlers execute. Graceful degradation when backend unreachable (`getWorkflowPersistenceState`). Node graph editor with trigger/action/condition.
- [ ] Assess & close: **Improve:** Confirm error UX on backend-down; add tests around publish/restore; reconcile with the unrouted `shell_pages` scaffolds (delete the dead copies).
- [ ] Assess & close: **In place:** Real backend CRUD via `features/projects-workflows/api.ts`, contract-typed catalog (`PROJECT_WORKFLOW_{TRIGGER,CONDITION,ACTION}_NODES`), draft/publish/dry-run, 409 conflict recovery.
- [ ] Assess & close: **Improve:** Linear model only (trigger→conditions*→actions+) — no branching/parallel like the graph builders. Add run-history depth if needed.
- [ ] Assess & close: **In place:** By far the richest UI — 100+ step types, branching, undo/redo, zoom/pan, analytics overlay, run-history view. Routed & active.
- [ ] Assess & close: **Improve / open question:** Component itself is presentational + local state; data comes from `mock-data-workflow-builder` and save calls a parent `onSave` prop. **Action: verify the parent wires `onSave` to the real `@crm/features/crm-core/automations-api`** — if it doesn't, this rich UI persists nothing. No publish/versions/runs wiring inside the component.
- [ ] Assess & close: **In place:** Full graph canvas, node palette, branch (true/false) hierarchy, run logs UI. Persists across refresh via localStorage.
- [ ] Assess & close: **Improve:** localStorage-only — no backend, no schema validation, no dry-run. Acceptable as a sandbox/prototype; needs backend wiring to graduate. Shares its storage key and lineage with the dead app-shell `shell_pages` copy.

### Phase 4 — Cross-cutting observations

- [ ] Assess & close: **Two production builders** (app-shell CRM automations, project-management) prove the backend pattern: `fetchBackendApi` → `/backend/<domain>/workflows|automations/*` with typed contracts. New builders should adopt it.
- [ ] Assess & close: **Fragmentation:** at least 4 distinct node/step models (CRM automations, projects task-workflows, sandbox/shell automations, creative content-ports). No shared workflow-builder library despite `libraries/content/workflows` existing for schema. Consolidation opportunity.
- [ ] Assess & close: **Richest UI ≠ wired:** crm-tool React builder is the most capable surface but its persistence path is unverified — highest-leverage fix.
- [ ] Assess & close: **Dead/WIP code:** shell_pages scaffolds and the SolidJS port should be resolved (delete or finish) to clean the picture.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/checklists/WORKFLOW_BUILDER_RYG_INDEX.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
