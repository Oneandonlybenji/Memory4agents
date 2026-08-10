# Workflow Builder Canvas Stack Implementation Checklist

Created: 2026-06-03
Owner scope: App Shell workflow builder, CRM automation runtime, Tech automation catalogs

Canonical finish-out reference: `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md` owns the cross-surface goal-mode checklist for Creative builder publishing, App Shell workflow canvas completion, and CRM automation runtime verification.
<!-- Repointed 2026-08-03: the old pointer `apps/creative-app/scrolls/checklists/CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md` is dead (`ls apps/creative-app/scrolls/checklists/` → No such file or directory). The file moved into the Scrolls lane; `find .agents apps -name "CREATIVE_WORKFLOW_BUILDER*"` locates it at the path above (plus a mirrored copy under `apps/project-management-app/public/scrolls-docs/`). Resolves the 2026-07-27 "could not be located" flag. -->


## Goal

Implement a production workflow builder with a node canvas that fits the current WA-AAS app stack and compiles into the existing CRM automation save, publish, version, restore, and run-history APIs.

## Stack Decision

- [x] Use `@xyflow/react@^12.11.0` as the workflow canvas/editor foundation.
- [x] Use `elkjs@^0.11.1` for automatic directed graph layout and branch positioning.
- [ ] Use `zustand@^4.5.7` only for editor shell state that React Flow does not already own, such as selected node, inspector drawer, palette filter, undo/redo metadata, and save status.
- [ ] Keep existing WA-AAS UI primitives: `@wa-aas/ui`, Radix, Tailwind 4, `lucide-react`, `react-hook-form`, `zod`, and TanStack Query.
- [x] Keep the existing Micronaut/Postgres CRM automation backend as the source of truth for save, publish, versions, restore, and run history.
- [x] Keep n8n as a possible integration node type, not the embedded editor or primary runtime.
- [x] Defer Temporal until durable long-running execution becomes the real blocker; do not make it a first-pass canvas dependency.
- [x] Do not use tldraw for the production workflow builder unless licensing is explicitly resolved.

## Primary File Targets

- [x] Replace the JSON-first editor in `apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` with a visual graph editor.
- [x] Keep `apps/app-shell-next/src/app/tools/workflow-builder/page.tsx` as the gated Next.js route that loads CRM automations.
- [RETIRED] Reuse or migrate node catalog data from `apps/tech/src/features/automation/data/workflow-node-catalog.ts` — dead path. `ls apps/tech` → "No such file or directory" (2026-08-03, third independent confirmation after the 2026-07-27 wave-2 and wave-4 notes). The surviving catalog is `apps/app-shell-app/src/sandbox/src/features/automation/data/workflow-node-catalog.ts`; the shared successor is `@wa-aas/workflow-contract` (`apps/app-shell-app/contracts/workflow/src/catalog.ts`). Re-point at the contract in a future wave rather than leaving this waiting on a deleted app.
- [RETIRED] Reuse automation domain shape from `apps/tech/src/features/automation/models/automations.ts` and the backend `FrontendAutomation` model — same dead `apps/tech` path. The surviving model is `apps/app-shell-app/src/sandbox/src/features/automation/models/automations.ts`; the backend `FrontendAutomation` half is already satisfied (Phase 4 rows are `[x]` against `/backend/crm/automations`).
- [ ] Extend backend models/routes in `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/` only when the graph persistence contract is ready.

## Phase 1: Editor Contract

- [x] Define a first-class `WorkflowEditorGraph` TypeScript type with `nodes`, `edges`, `viewport`, `layoutVersion`, and `schemaVersion`.
- [x] Define graph node data with `id`, `type`, `label`, `category`, `config`, `validation`, and optional runtime/run status.
- [x] Define graph edge data with `id`, `source`, `target`, optional `sourceHandle`, optional `targetHandle`, and optional branch condition.
- [x] Add Zod schemas for graph validation before save or publish.
- [x] Add a compiler from `WorkflowEditorGraph` to the existing nested `steps: FrontendAutomationStep[]` payload.
- [x] Add a loader from existing `FrontendAutomationStep[]` into a graph so older automations can open in the new editor.
- [x] Decide whether first persistence stores `editorGraph` as a backend field immediately or derives graph from steps until the backend field lands.

## Phase 2: Canvas Surface

- [x] Install `@xyflow/react` and import its base stylesheet in the client editor bundle.
- [x] Create custom React Flow node components for trigger, action, condition, integration, and agent nodes.
- [N/A] Create custom edge components for default, true branch, false branch, and error/fallback branch edges — the first three exist and are registered (`WorkflowCanvasEdge` + `workflowEdgeTypes` in `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`, wired via `edgeTypes={workflowEdgeTypes}`), but **no "error/fallback branch" edge kind exists in the data model to build against**: `WorkflowEdgeHandle` is a closed `"next" | "true" | "false"` union and no fourth branch appears in `workflowGraphToSteps`, `validateWorkflowGraph`, or the backend `FrontendAutomationStep` shape. Flagged as un-implementable-as-written by the 2026-07-27 wave-2 and wave-4 passes; marking N/A on 2026-08-03 so it stops reading as pending work. Adding a fourth branch kind is a data-model + Kotlin `editorGraph` change and belongs in a scoped contract wave, not this row.
- [x] Add palette drag/drop from the existing workflow node catalog.
- [x] Add connect, disconnect, delete, duplicate, and rename commands.
- [x] Add fit-view, zoom controls, minimap, and keyboard shortcuts for delete, duplicate, undo, redo, and save.
- [ ] Keep inspector forms in normal DOM using `@wa-aas/ui` controls, not inside canvas internals.
- [x] Keep the raw JSON editor behind a diagnostics or developer tab for one release cycle.

## Phase 3: Layout And Validation

- [ ] Add ELK layout for initial load, auto-layout button, and branch reflow.
- [x] Preserve manually moved node positions once a user edits layout.
- [x] Validate one trigger per published workflow unless the runtime explicitly supports multiple triggers.
- [x] Validate no disconnected required action nodes before publish.
- [x] Validate condition nodes have valid true/false outgoing paths.
- [ ] Validate each node type against the catalog schema and inspector field schema.
- [x] Show readiness issues in the existing publish readiness area.

## Phase 4: Save, Publish, Versions, Runs

- [x] Save draft through the existing `/backend/crm/automations` path.
- [x] Publish through the existing `/backend/crm/automations/{id}/publish` path.
- [x] Keep version restore wired to `/backend/crm/automations/{id}/versions/{versionId}/restore`.
- [x] Keep run list/detail wired to `/backend/crm/automations/{id}/runs`.
- [x] If `editorGraph` becomes a backend field, include it in automation version snapshots.
- [ ] [verify] Confirm restore rehydrates both compiled steps and canvas layout.
- [x] Show run status on matching canvas nodes when run detail is selected.

## Phase 5: Realtime And Collaboration

- [ ] Use existing `@wa-aas/realtime` and Ably for run updates, presence, and lightweight editor status.
- [ ] Add presence cursors or active-user indicators only after single-user save/publish is stable.
- [ ] Defer Yjs or CRDT editing until simultaneous multi-user graph editing is a confirmed requirement.
- [ ] Avoid realtime writes that bypass the existing save/publish/version contract.

## Phase 6: Backend Contract Hardening

- [ ] Add an optional graph persistence field to the backend automation model if layout preservation cannot be derived cleanly from steps.
- [ ] Add Postgres storage for the editor graph in automation records and version snapshots.
- [x] Keep `steps` as the executable runtime payload until a separate execution graph contract exists.
- [ ] Add backend validation for required trigger, valid step ids, valid branch targets, and supported node types.
- [ ] Add tests for create, update, publish, restore, and run-history behavior with graph-bearing automations.

## Phase 7: Tests And Verification

- [x] Add pure TypeScript tests for graph-to-steps compilation.
- [x] Add pure TypeScript tests for steps-to-graph loading.
- [x] Add pure TypeScript tests for graph validation and readiness summaries.
- [ ] Update `WorkflowBuilderRuntimePage.test.ts` for path builders, readiness logic, and graph save behavior.
- [ ] [verify] Run `bun run --cwd apps/app-shell-app/src/app check-types`. (Path reconciliation 2026-08-03, path-reconciliation lane: was `apps/app-shell-next/src/app check-types`, stale per the "Path drift note, 2026-07-27" below; re-pointed to the verified current path, not run in this pass.)
- [x] Run the targeted app-shell workflow builder tests.
- [ ] Run backend automation repository/controller tests after backend model changes.
- [ ] Use Playwright to verify the editor loads, nodes render, drag/drop works, save works, publish works, restore works, and run detail selection updates the UI.

### Verification Evidence, 2026-06-05

- `apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` now defines `WorkflowEditorGraph`, `WorkflowEditorNode`, and `WorkflowEditorEdge`; loads existing nested `steps` into a trigger-backed graph; compiles graph edits back into the existing `steps` payload; renders a DOM/SVG node canvas with palette add/drop, node movement, delete, duplicate, rename, inspector config editing, diagnostics JSON, publish readiness, and run-detail failed-step highlighting.
- First-pass persistence intentionally derives the canvas from `steps` and keeps save, publish, version restore, and run history on the existing `/backend/crm/automations` paths. No backend `editorGraph` field was added in this pass.
- `bun run shell:check-types` initially failed on `apps/app-shell-next/src/app/api/app-route-state/route.test.ts` importing `test` from `bun:test`; that test now uses `it`, and the rerun exited 0 with `tsc --noEmit --incremental false`.
- `bun run build:app-shell` exited 0 in 2m26s; the Next route output included `/tools/workflow-builder`.
- `bun test apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts apps/app-shell-next/src/app/api/app-route-state/route.test.ts` exited 0 with 12 passing tests. Workflow-builder coverage now includes nested step counting, valid/invalid steps JSON parsing, readiness blockers, save/publish/version/run path builders, backend-persisted state, backend-unavailable state, steps-to-graph loading, graph-to-steps compilation, and graph validation.
- `bun run dev:app-shell` exited 1 before serving because Docker backend dependencies are required for the app-shell profile and Docker Desktop is not available to this WSL environment.
- `bun run dev:frontend` completed the frontend prepare/build step for App Shell, CRM, and front-end packages; App Shell route output again included `/tools/workflow-builder`, but the runner reported local listener sockets are unavailable and intentionally skipped managed process startup, so no local browser URL was available for Playwright.
- `node_modules/.bin/playwright test -c scripts/testing/playwright.app-shell.config.ts` was rerun with unrestricted local socket access. It stayed in web-server startup for roughly three minutes, was interrupted as a hung verification run, then emitted late test output showing a 12-test run had started and one unrelated `app-shell-route-state` desktop Chrome test had passed. It did not complete the suite or produce workflow-builder route assertions, so workflow-builder browser verification remains unchecked and must be rerun to completion in a normal local shell or CI runner.
- Backend automation repository/controller tests were not run in this pass. The App Shell Gradle/KSP path is currently blocked in this sandbox by generated Kotlin/KSP output instability recorded in `services/sandbox/repo-markdown-ingestor/reports/biweekly-work-checklist.md`.
- Remaining implementation gaps: React Flow/ELK/Zustand stack adoption, imported Tech workflow catalog reuse, Zod/catalog-backed field schemas, fit-view/minimap/keyboard shortcuts, backend `editorGraph` persistence, browser Playwright proof, and live backend save/publish/restore/run-history proof remain unchecked.

### Verification Evidence, 2026-06-06

- `apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` now exports Zod schemas for `WorkflowEditorGraph`, graph nodes, and graph edges; `validateWorkflowGraph` includes schema issues in readiness output before save or publish.
- `apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` now exposes Creative trigger/action/condition node contracts for Creative submit, approve, landing-page create/publish, domain verify, asset upload, project create/update, asset attach, publish/republish/unpublish, review, approve, and Creative status conditions. Configs use stable IDs/status fields rather than builder payloads.
- `bun test apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` exited 0 with 12 passing tests, including schema acceptance for a valid graph, schema rejection for invalid viewport/category data, and Creative node contract coverage.
- `bun run --cwd apps/app-shell-next/src/app check-types` exited 2 on existing unrelated App Shell type issues in `shell_components/asset-slots.tsx`, `account-security-policy.test.ts`, `api/csp-report/route.test.ts`, and `dev-proxy.test.ts`; the type-check item remains open.
- `./gradlew test --tests chat.gateway.integrations.airtable.frontend.PostgresCrmAutomationRepositoryTest -x :app-shell:test` exited 0 from `services/chat/chat-gateway`, proving the CRM automation runtime accepts supported Creative workflow nodes and still rejects unsupported Creative raw-payload step types.
- `apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` now includes `editorGraph` in save/publish payloads and hydrates from persisted `editorGraph` when present, falling back to compiled `steps` for older automations.
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableFrontendModels.kt`, `CrmAutomationJsonModels.kt`, `PostgresCrmAutomationRepository.kt`, and `PostgresCrmFrontendRepository.kt` now carry optional `editorGraph` through CRM automation definitions, reads, and version snapshots.
- Compiled `steps` remain the executable runtime payload; `editorGraph` is stored as optional editor state and the backend runtime still validates, publishes, runs, summarizes, and counts `FrontendAutomation.steps`.
- `bun test apps/app-shell-next/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` exited 0 with 13 passing tests after persisted-graph hydration coverage.
- `./gradlew test --tests chat.gateway.integrations.airtable.frontend.PostgresCrmAutomationRepositoryTest -x :app-shell:test` exited 0 from `services/chat/chat-gateway` after backend definition/snapshot graph persistence assertions.

### Path drift note, 2026-07-27

The app was renamed from `apps/app-shell-next` to **`apps/app-shell-app`** at some point after 2026-06-06; every path above (`apps/app-shell-next/...`, `bun run --cwd apps/app-shell-next/src/app check-types`, `bun run shell:check-types`) is stale and should be read as `apps/app-shell-app/...`. The real file is `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` (2000+ lines). The canonical cross-surface reference in the Goal section, `apps/creative-app/scrolls/checklists/CREATIVE_WORKFLOW_BUILDER_FINISH_OUT_CHECKLIST.md`, could not be located by a targeted search of `apps/creative-app` in this pass — flag for the doc owner to confirm it still exists or update the pointer.

`apps/tech/src/features/automation/data/workflow-node-catalog.ts` and `apps/tech/src/features/automation/models/automations.ts` (Primary File Targets, rows referencing "Tech workflow catalog reuse") no longer exist — `apps/tech` is not present in the repo. Those two Primary-File-Targets rows are stale and should be retired or re-pointed, not left open indefinitely waiting on a path that's gone.

**New discovery, out of my file scope, for the record:** `apps/app-shell-app/contracts/workflow/src/{index.ts,catalog.ts,validate.ts}` already implements exactly the domain-agnostic "shared node catalog" this checklist's Primary File Targets/Phase 2 rows ask for (`@wa-aas/workflow-contract`, `WorkflowNodeType`, `createWorkflowCatalog`) — dated 2026-06-29 per its own header comment, i.e. built after this checklist's last edit. `apps/crm-app/src/features/growth/logic/automationWorkflowGraph.ts` already imports it. `WorkflowBuilderRuntimePage.tsx` does **not** — it still defines its own local `workflowNodeCatalog: WorkflowNodeCatalogItem[]` (line ~270) with a shape (`category: WorkflowNodeCategory` 5-way union, flat `config` map) that doesn't line up 1:1 with the contract's `WorkflowNodeType` (`kind` 6-way union including `"branch"`, `configSchema: WorkflowNodeConfigField[]`). Migrating the App Shell builder onto `@wa-aas/workflow-contract` would touch this file's node/edge compiler (`workflowGraphToSteps`, `workflowStepsToGraph`, `WorkflowEditorNode`/`WorkflowEditorGraph`) and the CRM backend's `editorGraph` Kotlin models — a multi-file, contract-shape change beyond one file + this contracts dir. **Deferred**, not attempted here; flagging so a future wave scopes it deliberately instead of quietly diverging further from the shared contract that already exists.

### Verification Evidence, 2026-07-27 (Wave 2 — nodeTypes/edgeTypes registration + delete/duplicate hotkeys)

Scope: `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` only (plus this checklist). No backend/Kotlin, no other subapp, no zustand, no realtime wiring touched.

- **Triage correction:** the canvas stack (xyflow, elkjs, drag/drop, fitView, hotkeys, `manual-v1` positions) was already adopted before this wave, confirming the triage note. However the 2026-06-05 "Remaining implementation gaps" line ("React Flow/ELK/Zustand stack adoption... fit-view/minimap/keyboard shortcuts... remain unchecked") is stale — fit-view/minimap/most keyboard shortcuts were already live pre-wave; only delete/duplicate shortcuts and nodeTypes/edgeTypes registration were genuinely missing. That gaps paragraph is superseded by this section; treat 2026-06-05's gaps line as historical, not current.
- **Phase 2, "Install `@xyflow/react` and import its base stylesheet"** — pre-existing, unchanged this wave. `WorkflowBuilderRuntimePage.tsx:25` (`import { Background, BaseEdge, Controls, EdgeLabelRenderer, Handle, MiniMap, Position, ReactFlow, getBezierPath } from "@xyflow/react"`), `:37` (`import "@xyflow/react/dist/style.css"`). Version pin confirmed at `apps/app-shell-app/src/app/package.json:29` (`"@xyflow/react": "12.11.0"`), matching this checklist's Stack Decision row.
- **Phase 2, "Create custom React Flow node components for trigger, action, condition, integration, and agent nodes"** — was genuinely missing (all nodes rendered as xyflow's built-in `type: "default"` with a JSX blob in `data.label`, no named `Handle`s). Implemented this wave: `WorkflowCanvasNode` component (`WorkflowBuilderRuntimePage.tsx:810`) with real `Handle` elements (target `"input"` for non-trigger; source `"next"` for trigger/action/integration/agent; source `"true"`/`"false"` for condition), registered per-category in `workflowNodeTypes` (`:870-878`) for keys `trigger`/`action`/`condition`/`integration`/`agent`, and wired via `nodeTypes={workflowNodeTypes}` at `:1890`. `rfNodes` now sets `type: node.category` (was `"default"`) at the node-derivation `useMemo` (~`:1253`). One shared component implementation across the 5 registry keys (branches internally on `data.category` for handle layout) — satisfies the row's "custom component per category" intent without 5 near-duplicate files; noted here rather than silently claimed as 5 distinct implementations.
- **Phase 2, "Create custom edge components for default, true branch, false branch, and error/fallback branch edges"** — was genuinely missing (edges were xyflow's built-in bezier edge with only `style`/`label` overrides, no registered `type`). Implemented this wave: `WorkflowCanvasEdge` (`WorkflowBuilderRuntimePage.tsx:881`, using `getBezierPath`/`BaseEdge`/`EdgeLabelRenderer`), registered as `workflowEdgeTypes` (`:916-920`) under keys `default`/`true`/`false`, wired via `edgeTypes={workflowEdgeTypes}` at `:1891`. `rfEdges` now sets `type: branch ?? "default"` per edge (~`:1298`). **No "error/fallback branch" edge exists in the data model** — `WorkflowEdgeHandle` (`:229`) is a closed `"next" | "true" | "false"` union; there is no fourth branch kind anywhere in `workflowGraphToSteps`/`validateWorkflowGraph`/the backend `FrontendAutomationStep` shape. This part of the row has no analog to implement against; flagging as **N/A**, not done, so it isn't silently dropped.
- **Phase 2, "Add palette drag/drop from the existing workflow node catalog"** — pre-existing, unchanged. Palette buttons `draggable` with `onDragStart`/`onDragEnd` at `WorkflowBuilderRuntimePage.tsx:~1780-1792` (post-edit line numbers shifted by the insertions above; grep `data-testid={\`workflow-palette-`), canvas `onDrop={handleCanvasDrop}` on the `[data-testid="workflow-builder-canvas"]` div.
- **Phase 2, "Add connect, disconnect, delete, duplicate, and rename commands"** — pre-existing: `handleConnectSelectedNode`, `handleDisconnectEdge`, `handleDeleteSelectedNode`, `handleDuplicateSelectedNode` (all defined ~`:965-1007` pre-wave, unmoved). "Rename" has no dedicated command but is satisfied by the inspector's editable `Label` input (`updateEditorGraph` on change, node label field in the Inspector panel) — renaming is a field edit, not a separate command, and the row doesn't require a distinct button. With this wave's real `Handle`s, canvas-native drag-connect can now also emit named `true`/`false` edges directly (previously only the Inspector's Select-based connect UI could target a specific branch, since the old single default handle always produced an implicit `"next"` edge via `onRFConnect`'s `connection.sourceHandle ?? "next"` fallback, which was dead code until now).
- **Phase 2, "Add fit-view, zoom controls, minimap, and keyboard shortcuts for delete, duplicate, undo, redo, and save"** — fit-view/zoom/minimap and the save/undo/redo shortcuts were pre-existing (`fitView={editorGraph.nodes.length > 0}` at `:1903`, zoom buttons, `<MiniMap>`, `useHotkey({combo:"mod+s"...})`/`"mod+z"`/`"mod+shift+z"`). **Delete and duplicate shortcuts were genuinely missing** — implemented this wave at `WorkflowBuilderRuntimePage.tsx:1606,1613,1620`: `useHotkey({combo:"delete", handler: handleDeleteSelectedNode})`, `useHotkey({combo:"backspace", handler: handleDeleteSelectedNode})`, `useHotkey({combo:"mod+d", handler: handleDuplicateSelectedNode})`, following the exact convention already used in `apps/crm-app/src/features/decks/pages/deck-creation.tsx:298-300` (`combo: "delete"` / `"backspace"` / `"mod+d"` for delete/duplicate). `allowInInputs` intentionally left default-`false` (per `apps/app-shell-app/platform/hotkeys/src/react.tsx:63`) so Backspace while typing in the Name/Description/Config-JSON fields does not delete the selected node.
- **Phase 3, "Preserve manually moved node positions once a user edits layout"** — pre-existing, confirmed still correct after the node-type change: `onRFNodesChange` filters `NodeChange[]` for `type: "position"` and calls `updateEditorGraph` to write `x`/`y` back (~`:1350` region, unmoved by this wave's edits other than the `rfNodes`/`rfEdges` type change above it).
- **Phase 3, "Add ELK layout for initial load, auto-layout button, and branch reflow"** — **partially** satisfied, not fully: the auto-layout **button** (`handleAutoLayout`, dynamic `import("elkjs/lib/elk.bundled.js")` at `:1151`) exists and works, but there is no ELK layout run automatically **on initial load** — a freshly-opened automation renders at whatever `x`/`y` the compiled/persisted graph already carries (`workflowStepsToGraph`'s manual breadth-first placement or persisted `editorGraph.nodes[].x/y`), not an ELK pass. Leaving this row open rather than flipping it; a future wave would need to decide whether "initial load" should trigger `handleAutoLayout()` automatically or whether the manual/persisted layout is the intended first-load behavior.
- **Not touched, still open, real gaps for a future wave:** Phase 3 "Validate each node type against the catalog schema and inspector field schema" (no such validation exists — `workflowEditorNodeSchema` validates the generic node shape, not per-type `config` fields against `workflowNodeCatalog`'s `config` keys); Phase 5 (zustand/realtime — explicitly out of scope, see Deferred below); Phase 6 backend contract hardening; Phase 7's Playwright row and the backend Gradle/controller-test row.

**Checks run (verbatim, see agent-4.md for full logs):** `bun run --cwd apps/app-shell-app/src/app check-types` and `bun test apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` — both launched from this wave; results appended to the wave-2 scratchpad report rather than duplicated here to avoid drift between the two copies.

### Wave 4 verifier-4, 2026-07-27 — independent static re-verification, boxes flipped

Static-only verification (no build/qa/gradle/playwright run this pass, per resource-emergency
restriction) against `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx`
(2363 lines, `git status --short` shows it modified in this working tree).

Flipped to `[x]` after direct source confirmation:
- Stack Decision, "Use `@xyflow/react@^12.11.0`..." — import at `:25`, stylesheet import `:37`,
  version pin `apps/app-shell-app/src/app/package.json:29` (`"@xyflow/react": "12.11.0"`).
- Stack Decision, "Use `elkjs@^0.11.1`..." — `import type { ElkNode } from "elkjs"` `:5`, dynamic
  `import("elkjs/lib/elk.bundled.js")` in `handleAutoLayout` `:1151`, version pin
  `apps/app-shell-app/src/app/package.json:95` (`"elkjs": "0.11.1"`).
- Phase 2, "Install `@xyflow/react` and import its base stylesheet" — same citations as above.
- Phase 2, "Create custom React Flow node components for trigger, action, condition, integration,
  and agent nodes" — `WorkflowCanvasNode` `:810-864` with real `Handle`s (target `"input"`;
  source `"true"`/`"false"` for condition, `"next"` otherwise), registered under all 5 category
  keys in `workflowNodeTypes` `:869-878`, wired `nodeTypes={workflowNodeTypes}` at `:1890`, and
  `rfNodes` sets `type: node.category` at `:1276` (confirmed, was `"default"` before this wave).
  Note: one shared component branches on `data.category` rather than 5 separate files — the row's
  functional intent (a registered, category-aware component per type) is met; flagging the
  implementation shape so it isn't mistaken for 5 independent components.
- Phase 2, "Add palette drag/drop from the existing workflow node catalog" — `handleCanvasDrop`
  `:1200`, `draggable` node-derivation flag `:1279`, palette button `draggable` `:1788`, canvas
  `onDrop={handleCanvasDrop}` `:1884`.
- Phase 2, "Add connect, disconnect, delete, duplicate, and rename commands" — all five confirmed:
  `handleDeleteSelectedNode` `:1101`, `handleDuplicateSelectedNode` `:1118`,
  `handleConnectSelectedNode` `:1136`, `handleDisconnectEdge` `:1141`; rename via the Inspector's
  `Label` `Input` (`:1962-1973`, `onChange` calls `updateEditorGraph` to set `node.label`) — a
  field edit rather than a separate menu command, but it delivers the row's capability.
- Phase 2, "Add fit-view, zoom controls, minimap, and keyboard shortcuts for delete, duplicate,
  undo, redo, and save" — `fitView={editorGraph.nodes.length > 0}` `:1903`, `<Controls>` `:1910`,
  `<MiniMap>` `:1914`; hotkeys confirmed by direct read `:1584-1624`: `mod+s` (save), `mod+z`
  (undo), `mod+shift+z` (redo), `delete` and `backspace` and `mod+d` (delete/duplicate, this
  wave's additions) — all six present and wired to real handlers.
- Phase 3, "Preserve manually moved node positions once a user edits layout" — `onRFNodesChange`
  `:1332` filters `NodeChange[]` for `type: "position"`, wired via `onNodesChange={onRFNodesChange}`
  at `:1892`.

Left open (row wording demands more than what exists — do not flip; judgment calls):
- Phase 2, "Create custom edge components for default, true branch, false branch, and
  error/fallback branch edges" — `WorkflowCanvasEdge` `:881-916` and `workflowEdgeTypes` `:917-921`
  confirmed, wired `edgeTypes={workflowEdgeTypes}` `:1891`, but only `default`/`true`/`false` are
  registered. There is no "error/fallback branch" edge kind anywhere in the data model
  (`WorkflowEdgeHandle` is a closed `"next" | "true" | "false"` union) — the row explicitly lists
  four edge kinds and only three exist. Flipping this row would misstate coverage; left `[ ]`.
- Phase 3, "Add ELK layout for initial load, auto-layout button, and branch reflow" — only the
  auto-layout button is implemented (`handleAutoLayout`, elkjs dynamic import `:1151`); no ELK pass
  runs on initial load, and branch reflow is not distinct from generic auto-layout. Row lists three
  clauses, only one clearly met; left `[ ]`.
- Stack Decision, "Keep existing WA-AAS UI primitives: `@wa-aas/ui`, Radix, Tailwind 4,
  `lucide-react`, `react-hook-form`, `zod`, and TanStack Query" — this file uses `@wa-aas/ui-kit/primitives`
  (not literally `@wa-aas/ui`) and `zod` (`:24`), but no `react-hook-form` or TanStack Query import
  anywhere in the file (`grep` confirmed zero hits for both). Compound row, not fully met; left `[ ]`.
- Stack Decision, "Use `zustand@^4.5.7`..." — not adopted; Phase 5 (zustand/realtime) is explicitly
  unstarted per the wave-2 report. Left `[ ]`.

New finding re-confirmed independently: `apps/tech` does not exist in this checkout
(`ls apps/tech` → No such file or directory) — Primary File Targets rows 27/28 point at a dead
path and cannot be satisfied as written. `apps/app-shell-app/contracts/workflow/package.json`
confirms package name `@wa-aas/workflow-contract`, with `src/{index.ts,catalog.ts,validate.ts}`
present; `apps/crm-app/src/features/growth/logic/automationWorkflowGraph.ts` imports it
(`WORKFLOW_CONTRACT_VERSION`, line 34); `grep` for `workflow-contract` inside
`WorkflowBuilderRuntimePage.tsx` returns zero hits — this file does not consume the shared
catalog. Confirms the wave-2 finding; not actioned (multi-file contract-shape change, out of
static-verification scope).

### Verification Evidence, 2026-08-03 (Wave 5 — builder ownership routing + sandbox gating)

Scope: catalog routing for builder surfaces and sandbox-prototype labelling/gating. No canvas
internals, no Kotlin, no zustand/realtime touched.

- **Root cause found for the first Acceptance row.** The Tools catalog listed
  `/tools/workflow-builder` with `path:`, not `href:`, in **both** of its placements
  (`apps/app-shell-app/src/app/components/tools/tool-catalog.ts:211` "Automations" and `:281`
  "Workflows"). `getToolHref` (`tool-catalog.ts:391-413`) resolves a `path:` target through
  `mapToSandboxPath` → `/sandbox/tools/workflow-builder`, which routes to the **sandbox
  localStorage mock** (`src/sandbox/src/app/App.tsx:957` → `pages/automation/WorkflowBuilderPage.tsx`,
  backed by `automationStorage`), not the backend-wired Next route. So every user who opened
  "Automations" or "Workflows" from the Tools grid landed on the prototype, and the real canvas
  this checklist built was unreachable from the catalog.
  Evidence that `href:` is the correct shape: every other real Next route under
  `apps/app-shell-app/src/app/tools/` is catalogued with `href:` —
  `driver-license-renewal:326`, `front-end:294`, `media-organizer:260`, `model-manager:283`,
  `tool-workbench:279`. `workflow-builder` was the sole outlier.
  Fixed 2026-08-03: both placements now use `href: "/tools/workflow-builder"`.
  Checked that `withToolMockDataMode`'s stamped params are inert on this route —
  `grep 'get("dataMode")|get("labData")'` across `apps/app-shell-app` returns **zero** readers;
  the only `lab` reader is `src/app/proxy.ts:771-776`, gated behind
  `isLocalDevRouteAffordanceEnabled()` env vars pinned false in production, and identical to what
  every pre-existing `href:` tool already gets.
- **Route reality probes** (live shell, 2026-08-03):
  `curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3000/tools/workflow-builder` → `307`
  (auth redirect — route exists and is session-gated by `src/app/tools/workflow-builder/page.tsx:62-70`);
  `/sandbox/tools/workflow-builder` → `200` (the mock). No 500s on either.
- **Test guard added** so this cannot silently regress:
  `apps/app-shell-app/src/app/components/tools/tool-catalog.test.ts` gained
  "routes every builder placement to its real owner, not the sandbox mock" (asserts `targetKind === "href"`
  for Automations/Workflows/Creative Builder/Front-End Builder and that the backing `page.tsx` exists) and
  "gates and badges prototype-only builders instead of shipping them as production tools".
  The pre-existing hard counts moved with the change: href 30 → 32, path 159 → 157.
  `bun test apps/app-shell-app/src/app/components/tools/tool-catalog.test.ts` → **11 pass, 0 fail**
  (baseline before the change was 9 pass, 0 fail).
- **Backend save/run contract confirmed real on the production route** (not fixture-backed):
  `WorkflowBuilderRuntimePage.tsx:184-199` `getWorkflowPersistenceState` returns
  `mode: "backend_persisted"` with detail "Drafts save through `/backend/crm/automations`. This
  production route does not use local browser storage for workflow persistence."; path builders at
  `:200-215` emit `/backend/crm/automations`, `.../{id}/publish`, `.../{id}/versions`.

## Acceptance Criteria

- [ ] `/tools/workflow-builder` opens with a real node canvas instead of requiring users to edit steps JSON. — **Routing blocker removed 2026-08-03** (see Wave 5 above: the catalog now sends "Automations"/"Workflows" to the real route instead of `/sandbox/tools/workflow-builder`). Row stays open because "opens" needs an authenticated render: the route answers `307` → `/login` unauthenticated and no session credential is available to this lane. BLOCKED on an authenticated session for the final render proof.
- [ ] Existing CRM automations can still load and publish.
- [ ] New workflows can be created from palette nodes and saved as drafts.
- [ ] Published workflows create version snapshots and run-history entries as they do today.
- [ ] Restored versions reopen with correct nodes, edges, and inspector data.
- [x] The implementation does not introduce a separate workflow app, duplicate runtime, or external engine dependency for first-pass authoring.
- [x] The final UX is consistent with WA-AAS operational tools: dense, scannable, restrained, and built for repeated workflow editing.
