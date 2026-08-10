# Workflow Builder — R/Y/G Index (all apps)

_Audit date: 2026-06-10. Ratings reflect end-to-end shippability: real UI **and** real backend persistence/publish, routed and reachable. Evidence is code-level (actual fetch calls / handlers), not comments._

## Legend
- 🟢 **Green** — real UI + real backend wiring (save/publish/runs), routed & reachable. Ship-ready.
- 🟡 **Yellow** — real, usable UI but persistence is mock/partial or delegated; needs backend wiring to be production.
- 🔴 **Red** — stub, no persistence, WIP, or orphaned/unrouted. Not usable for real work.

## Index

| Rating | App | Surface | Backend | CRUD flow | Routed | Path |
|---|---|---|---|---|---|---|
| 🟢 | app-shell-app | `/tools/workflow-builder` (WorkflowBuilderRuntimePage, ~2,200 LoC) | REAL `/backend/crm/automations/*` | save / publish / versions / runs all WORK | YES | `apps/app-shell-app/src/app/tools/workflow-builder/page.tsx` + `src/app/components/tools/WorkflowBuilderRuntimePage.tsx` |
| 🟢 | project-management | WorkflowBuilderPage (linear trigger→conditions→actions) | REAL `/backend/projects/workflows/*`, typed `@wa-aas/projects-contracts` | create / save / publish / dry-run WORK; 409-conflict handling | YES | `apps/project-management/src/app/project_mangement_components/workflows/WorkflowBuilderPage.tsx` (+ `features/projects-workflows/api.ts`) |
| 🟢* | crm-tool | WorkflowBuilder (React, ~5,200 LoC, 100+ step types) — **authoritative** as of 2026-06-10 | REAL — `onSave`/publish → `useCrmAutomationMutations` → `/backend/crm/automations(/publish)`; lifecycle panel reads versions/runs/dry-run | create / configure / save / publish (version snapshot) / restore / dry-run / runs all wired | YES | `…/WorkflowBuilder/WorkflowBuilder.tsx` + `WorkflowLifecyclePanel.tsx` + `pages/AutomationsPage.tsx` |
| 🟡 | sandbox | WorkflowBuilderPage (graph canvas) | MOCK — localStorage key `sandbox-automation-workspace:v1` | save/activate persist to localStorage only; no dry-run/validation | YES | `apps/sandbox/src/pages/automation/WorkflowBuilderPage.tsx` (+ `features/automation/logic/automationStorage.ts`) |
| 🔴 | creative-app | Workflows (marketing-content canvas, typed ports, minimap, 45+ node types) | NONE — pure React state | save = `toast.success`, run = `toast.info` simulation; state lost on refresh | YES | `apps/creative-app/src/app/features/marketing-content/pages/workflows.tsx` (+ `components/workflow/`) |
| 🔴 | crm-tool | SolidWorkflowBuilder (SolidJS port, 1,276 LoC) | REAL CRM automations-api calls, **but** `@ts-nocheck` WIP, **0/29 checklist done**, not imported/routed | full flow coded but unverified, build-isolated | NO | `apps/crm-tool/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx` |
| 🔴 | app-shell-app | shell_pages scaffolds (WorkflowBuilderPage, AgenticWorkflowBuilderPage, WorkflowsOverview, WorkflowLogs) | NONE/localStorage copy of sandbox | orphaned — not imported by any route | NO | `apps/app-shell-app/shell_pages/*.tsx` |

Supporting (not builders): `libraries/content/workflows` (JSON schema lib), `services/App-Shell/app-shell/.../workflows/` (Temporal runtime engine).

---

## What's in place / what needs improvement

### 🟢 app-shell-app `/tools/workflow-builder`
- **In place:** Real `fetchBackendApi` calls to `/backend/crm/automations` for save (POST/PUT), `/publish`, `/versions` (list+restore), `/runs` (list+detail). All handlers execute. Graceful degradation when backend unreachable (`getWorkflowPersistenceState`). Node graph editor with trigger/action/condition.
- **Improve:** Confirm error UX on backend-down; add tests around publish/restore; reconcile with the unrouted `shell_pages` scaffolds (delete the dead copies).

### 🟢 project-management WorkflowBuilderPage
- **In place:** Real backend CRUD via `features/projects-workflows/api.ts`, contract-typed catalog (`PROJECT_WORKFLOW_{TRIGGER,CONDITION,ACTION}_NODES`), draft/publish/dry-run, 409 conflict recovery.
- **Improve:** Linear model only (trigger→conditions*→actions+) — no branching/parallel like the graph builders. Add run-history depth if needed.

### 🟡 crm-tool React WorkflowBuilder
- **In place:** By far the richest UI — 100+ step types, branching, undo/redo, zoom/pan, analytics overlay, run-history view. Routed & active.
- **Improve / open question:** Component itself is presentational + local state; data comes from `mock-data-workflow-builder` and save calls a parent `onSave` prop. **Action: verify the parent wires `onSave` to the real `@crm/features/crm-core/automations-api`** — if it doesn't, this rich UI persists nothing. No publish/versions/runs wiring inside the component.

### 🟡 sandbox WorkflowBuilderPage
- **In place:** Full graph canvas, node palette, branch (true/false) hierarchy, run logs UI. Persists across refresh via localStorage.
- **Improve:** localStorage-only — no backend, no schema validation, no dry-run. Acceptable as a sandbox/prototype; needs backend wiring to graduate. Shares its storage key and lineage with the dead app-shell `shell_pages` copy.

### 🔴 creative-app Workflows
- **In place:** Polished canvas (typed content/media/signal/data ports, connection validation, minimap, inspector, 45+ node types), pre-loaded example workflow.
- **Improve:** **Zero persistence** — save/run are toast placeholders, state lost on refresh. Needs a real model + backend (or at least localStorage) before it's more than a demo.

### 🔴 crm-tool SolidWorkflowBuilder
- **In place:** SolidJS port with real CRM automations-api calls coded (publish, dry-run, versions, restore, runs).
- **Improve:** `@ts-nocheck`, **0/29** of `.agents/apps/CRMscrolls/checklists/CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md`, not type-checked, not routed. Either finish the checklist or drop the port.

### 🔴 app-shell-app shell_pages scaffolds
- **In place:** Nothing reachable — copy-paste of the sandbox builder.
- **Improve:** Delete or fold into the live `/tools/workflow-builder`. Dead code that confuses the inventory.

---

## Cross-cutting observations
1. **Two production builders** (app-shell CRM automations, project-management) prove the backend pattern: `fetchBackendApi` → `/backend/<domain>/workflows|automations/*` with typed contracts. New builders should adopt it.
2. **Fragmentation:** at least 4 distinct node/step models (CRM automations, projects task-workflows, sandbox/shell automations, creative content-ports). No shared workflow-builder library despite `libraries/content/workflows` existing for schema. Consolidation opportunity.
3. **Richest UI ≠ wired:** crm-tool React builder is the most capable surface but its persistence path is unverified — highest-leverage fix.
4. **Dead/WIP code:** shell_pages scaffolds and the SolidJS port should be resolved (delete or finish) to clean the picture.
