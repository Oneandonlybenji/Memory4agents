---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/apps/creative-app/roadmap/editor-workbench/EDITOR_WORKBENCH_COMPLETION_RYG_INDEX.md
source-basename: EDITOR_WORKBENCH_COMPLETION_RYG_INDEX.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/EDITOR_WORKBENCH_COMPLETION_RYG_INDEX_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# EDITOR_WORKBENCH_COMPLETION_RYG_INDEX — execution checklist

Source report: `EDITOR_WORKBENCH_COMPLETION_RYG_INDEX.md` (`.agents/reports/frontend-and-design/from-moved-docs/apps/creative-app/roadmap/editor-workbench/EDITOR_WORKBENCH_COMPLETION_RYG_INDEX.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Editor Workbench Completion RYG Index — sections: RYG Rules; Current Summary; Shared Blockers; Completion Index; Completion Plan; Verification Log.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/apps/creative-app/roadmap/editor-workbench/EDITOR_WORKBENCH_COMPLETION_RYG_INDEX.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — RYG Rules

- [ ] Assess & close: Green: tool has source, dependency/bootstrap ownership, passing build/type gate, and browser/runtime proof for its primary workflow.
- [ ] Assess & close: Yellow: tool has substantial source and may be useful as a prototype, but build/browser proof is missing or fixture/mock behavior still blocks completion.
- [ ] Assess & close: Red: tool is not completion-ready because a build/runtime gate is known to fail or required source/bootstrap assets are missing.

### Phase 3 — Shared Blockers

- [ ] Assess & close: Dependency bootstrap is missing for standalone tool execution. A sampled build for `180-Degree Product Rotation Viewer (Community)` failed immediately with `vite: command not found`; that tool has no local `node_modules`, and the repo root has no `node_modules/.bin/vite`.
- [ ] Assess & close: Every `src/main.tsx` imports a historical CSS path under `design_system/apps/roadmap/sandbox-apps/editor-workbench/.../src/style/index.css`. That `design_system/apps` tree is absent in this checkout.
- [ ] Assess & close: No tool currently has committed browser proof, screenshot proof, or per-tool smoke tests in this workbench folder.
- [ ] Assess & close: Several larger editor surfaces still expose mock, stub, TODO, or "coming soon" paths. Those can stay as prototype notes, but they block Green completion.

### Phase 4 — Completion Plan

- [ ] Assess & close: Add a workbench-level package/toolchain plan so `vite`, React, and shared dependencies are available without installing separately inside 20 prototype folders.
- [ ] Assess & close: Replace the historical `design_system/apps/roadmap/sandbox-apps/editor-workbench/.../src/style/index.css` imports with Creative-owned local or shared CSS.
- [ ] Assess & close: Add a repeatable build smoke that runs each tool with output directed to `/tmp/editor-workbench-build-smoke/<slug>`.
- [ ] Assess & close: Add a browser smoke checklist for each tool's primary workflow. Canvas/WebGL tools must prove nonblank pixels and correct framing.
- [ ] Assess & close: Promote a row to Yellow only after build passes but browser proof or product integration remains incomplete.
- [ ] Assess & close: Promote a row to Green only after build and browser proof pass and any mock/stub behavior is either replaced or explicitly scoped as intentional lab functionality.

### Phase 5 — Verification Log

- [ ] Assess & close: `find apps/creative-app/roadmap/editor-workbench -mindepth 1 -maxdepth 1 -type d | wc -l` -> `20`.
- [ ] Assess & close: Static package/source audit found all 20 tools have `build` and `dev` scripts plus source trees.
- [ ] Assess & close: `rg "design_system/apps/roadmap/sandbox-apps/editor-workbench/.*/src/style/index.css" apps/creative-app/roadmap/editor-workbench/*/src/main.tsx` found 20 historical CSS imports.
- [ ] Assess & close: Sampled build: `bun run --cwd "apps/creative-app/roadmap/editor-workbench/180-Degree Product Rotation Viewer (Community)" build --outDir /tmp/editor-workbench-build-smoke/180-degree-product-rotation-viewer` failed with `vite: command not found`.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/apps/creative-app/roadmap/editor-workbench/EDITOR_WORKBENCH_COMPLETION_RYG_INDEX.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
