# Wave 2 / Agent 4 — Workflow Builder canvas-stack

## Changed files
- `apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx` — added `WorkflowCanvasNode`
  (custom node component, registered per category in `workflowNodeTypes`, real `Handle`s: target `"input"`,
  source `"next"` or `"true"`/`"false"` for condition), `WorkflowCanvasEdge` (custom edge, `getBezierPath`/
  `BaseEdge`/`EdgeLabelRenderer`, registered as `workflowEdgeTypes` under `default`/`true`/`false`), wired both
  into `<ReactFlow nodeTypes=... edgeTypes=...>`; `rfNodes`/`rfEdges` derivation rewritten to emit typed nodes/
  edges instead of `type: "default"` + inline JSX; added 3 `useHotkey` registrations (`delete`, `backspace` →
  `handleDeleteSelectedNode`; `mod+d` → `handleDuplicateSelectedNode`), following the exact convention in
  `apps/crm-app/src/features/decks/pages/deck-creation.tsx:298-300`.
- `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/tools/workflow-builder/canvas-stack-implementation-checklist.md`
  — added a path-drift note (`apps/app-shell-next` → `apps/app-shell-app`; `apps/tech` no longer exists),
  a discovery note about the unused `@wa-aas/workflow-contract` shared catalog, and a dated
  "Verification Evidence, 2026-07-27 (Wave 2)" section with per-row in-repo citations. No checkboxes flipped.
- No changes to `apps/app-shell-app/contracts/workflow/**` (read-only; discovery only — see Deferred).

## Triage claims confirmed/refuted
- Confirmed: xyflow (L25/33), elkjs (L5 type import, L1151 dynamic import), drag-and-drop (palette
  draggable + `handleCanvasDrop`), `fitView` (now L1903), hotkeys (save/undo/redo pre-existing), manual-v1
  positions — all held before this wave's edits.
- Confirmed genuinely missing: `nodeTypes`/`edgeTypes` registration (all nodes were xyflow's built-in
  `type: "default"`, all edges the built-in bezier edge with no registered `type`) — now implemented.
- **Correction to triage:** "duplicate hotkeys" at checklist L48 does NOT mean duplicate/redundant hotkey
  *registrations* (there were none — only 3 `useHotkey` calls existed: save/undo/redo). It means the
  **duplicate-node keyboard shortcut** required by that checklist row ("...keyboard shortcuts for delete,
  duplicate, undo, redo, and save") was missing, alongside delete's. Both are now implemented.
- **Correction to triage:** "L47 rename" — there is no dedicated rename *command*, but the row's intent is
  satisfied by the Inspector's editable Label input (a field edit, not a missing command). Left as evidence,
  not implemented as a new command — implementing a redundant rename button would not add real capability.
- **New finding, not in the original triage:** `apps/app-shell-app/contracts/workflow/src/{index,catalog,validate}.ts`
  already implements a domain-agnostic "shared node catalog" (`@wa-aas/workflow-contract`, dated 2026-06-29 per
  its own header), already consumed by `apps/crm-app/src/features/growth/logic/automationWorkflowGraph.ts`, but
  **not** by `WorkflowBuilderRuntimePage.tsx`, which still has its own local `workflowNodeCatalog`. This is the
  real "shared node catalog" gap — bigger and better-specified than checklist rows 27/28 (which point at a
  dead `apps/tech` path). See Deferred.

## Checks run (verbatim)
- `bun run --cwd apps/app-shell-app/src/app check-types` (`tsc --noEmit --incremental false`) → **exit 2**,
  441 `error TS` lines total across the app, **zero** referencing `WorkflowBuilderRuntimePage.tsx`
  (`grep -n "WorkflowBuilderRuntimePage"` on the log: no output). All 441 are pre-existing, unrelated errors
  (e.g. `components/LaunchpadPage.tsx`, `dashboards/page.tsx`, `../sandbox/src/pages/**`), consistent with this
  checklist's own 2026-06-06 evidence that check-types was already failing on unrelated files before this wave.
- `bun test apps/app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.test.ts` (both from repo
  root and from `--cwd apps/app-shell-app/src/app`) → **fails before any assertion runs**:
  `error: Cannot find module '@/lib/api/micronaut' from '.../design_system/base/mirrored-components/apps/
  app-shell-app/src/app/components/tools/WorkflowBuilderRuntimePage.tsx'`. Root cause: the test imports from
  `@wa-aas/ui-kit/apps/app-shell-app/...`, which resolves (via `design_system/base/mirrored-components/
  package.json`'s `"./*": "./*"` export) to a **mirrored copy** of this file, not the real source — and that
  mirrored copy (already `git diff`-dirty at HEAD, pre-dating this session) has always carried the
  unresolvable `@/lib/api/micronaut` alias import outside the app's own tsconfig context. Confirmed
  pre-existing/environmental: `git show HEAD:design_system/base/mirrored-components/.../WorkflowBuilderRuntimePage.tsx`
  already contains that same import. My edits were never exercised by this run either way, and I did not
  touch the mirrored copy (out of scope). **Could not get a green test run in this session** — flag for
  wave-3 to either sync the mirror (`node design_system/base/mirrored-components/tooling/generate-kit.mjs`,
  outside my file scope) or fix test resolution, then rerun.
- Did not run `bun run build` or full `qa` per instructions. Did not run Playwright (left to a runtime wave
  per instructions; containers were not probed this pass).

## Proposed flips (row + in-repo citation) — for wave-3 verifier, none flipped by me
- Phase 2 "Install `@xyflow/react` and import its base stylesheet" — `WorkflowBuilderRuntimePage.tsx:25,37`;
  version pin `apps/app-shell-app/src/app/package.json:29`.
- Phase 2 "Create custom React Flow node components for trigger, action, condition, integration, and agent
  nodes" — `WorkflowCanvasNode` at `WorkflowBuilderRuntimePage.tsx:810`, `workflowNodeTypes` at `:870-878`,
  wired at `:1890`. Note: one shared implementation across 5 registry keys, not 5 distinct files — see checklist
  body for the tradeoff note.
- Phase 2 "Create custom edge components for default, true branch, false branch, and error/fallback branch
  edges" — `WorkflowCanvasEdge` at `:881`, `workflowEdgeTypes` at `:916-920`, wired at `:1891`. **"error/fallback
  branch" has no data-model analog** (`WorkflowEdgeHandle` at `:229` is closed to `"next"|"true"|"false"`) —
  do not flip this row as fully done; it's N/A for that clause.
- Phase 2 "Add fit-view, zoom controls, minimap, and keyboard shortcuts for delete, duplicate, undo, redo, and
  save" — delete/duplicate hotkeys newly added at `:1606,1613,1620`; fit-view/zoom/minimap/save/undo/redo were
  pre-existing. Now fully satisfied.
- Phase 3 "Preserve manually moved node positions once a user edits layout" — `onRFNodesChange` position-change
  sync, pre-existing, confirmed unaffected by this wave's type changes.

## Deferred (with scope reason)
- **Migrating the local `workflowNodeCatalog`/`WorkflowEditorNode`/`WorkflowEditorGraph` shape onto
  `@wa-aas/workflow-contract`'s `WorkflowNodeType`/`WorkflowGraph`.** Reason: touches this file's
  `workflowGraphToSteps`/`workflowStepsToGraph` compiler AND the CRM backend's `editorGraph` Kotlin models
  (`services/chat/chat-gateway/.../AirtableFrontendModels.kt` etc., out of scope) since the contract's `kind`
  union (includes `"branch"`) doesn't map 1:1 onto the local 5-way `WorkflowNodeCategory`. Multi-file,
  contract-shape change — flagged in the checklist for deliberate future scoping, not attempted.
- **zustand editor-shell state, realtime sync.** Not started — explicitly out of one-file scope per the task
  brief; no code touched for either.
- **ELK layout on initial load** (only the auto-layout button runs ELK today) — left open, noted as partial
  in the checklist rather than silently claimed.
- **Playwright run** — left to the runtime wave per instructions.

## Notes
- Lock claimed: `shell-final/wave2-canvas-stack` by `green-shell-2026-07-27-w2a4`. Not yet released — release
  after this handoff is accepted (see final message).
- No commits, no `git add`, no checkbox flips made.
