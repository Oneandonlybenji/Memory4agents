# Builders/Workflows Checklist — Execution Log & Blockers

Date: 2026-07-11
Context: attempt to execute the per-app builders/workflows checklists via swarms.
Strategy: `../strategies/builders-workflows-nodes-consolidation-strategy-2026-07-10.md`
Checklists: `apps/<App>scrolls/checklists/*-builders-workflows-checklist-2026-07-10.md`

## Outcome: execution BLOCKED by environment; design captured for a clean run

The analytical deliverables are complete and safe (committed in `6d395f2d`): the inventory report + index, the strategy, and the 8 per-app checklists. The *implementation* pass could not be completed safely in this checkout. This log records why, and the ready-to-apply design for the highest-value item, so a future run starts from a solved problem.

### Environmental blockers encountered (in order)
1. **Harness `isolation: worktree` branches from the wrong base.** Auto-created agent worktrees branched from `c76f526c4` ("feat(app-shell): structure cleanup"), NOT the session checkpoint `6d395f2d`. That base has **no `@wa-aas/workflow-contract`** and none of the uncommitted WIP the inventory is built on — so worktree swarms work against a stale tree. Parallel isolated execution is not viable via the harness here.
2. **`git status` is pathologically slow** over this WSL 9p mount (times out >90s even when clean). Use path-scoped git only (`git status --short -- <path>`, `git add <path>`).
3. **Background agents stall mid-stream** (API "Response stalled mid-stream") — the PM pilot died after orientation, before implementing.
4. **A concurrent Codex agent is actively committing to the same branch** (`leadcaravan/checkout-ux-improvements`): `782106f13` and `aae127974` ("...restore concurrent AI-copy work in EmailBuilder clobbered by animation land") landed on top of the checkpoint mid-session. Clobbering between concurrent workers is already occurring. In-place swarms would clobber / be clobbered.
5. **Contract adoption needs a new workspace dependency** (`@wa-aas/projects-contracts` → `@wa-aas/workflow-contract`), which hits the repo's frozenLockfile hazard and requires a full build to verify generated Kotlin/consumers — not safely runnable here.

### Recommended way to actually execute
- Run in a **quiet branch** (Codex idle) or a **dedicated isolated checkout/worktree created manually at the faithful commit** (`git worktree add <path> 6d395f2d`), where a full `bun run build` + backend rebuild can verify.
- Do it **serially, one app per commit**, path-scoped.
- Start with PM (below) — lowest risk, highest fit.

## Ready-to-apply design: PM contract adoption (Lane 2, first mover)

Verified by reading both files at `6d395f2d`. The mapping is **1:1** — this is a type-alias + adapter job, not a rewrite.

`@wa-aas/projects-contracts/task-workflows` ↔ `@wa-aas/workflow-contract`:
- `ProjectWorkflowNodeInstance` {id, nodeId, config, position?} is **structurally identical** to `WorkflowNodeInstance`.
- `ProjectWorkflowEdge` {id, from, fromPort?, to, toPort?} is **structurally identical** to `WorkflowEdge`.
- `ProjectWorkflowNodePosition` == `WorkflowNodePosition` ({x,y}).
- `ProjectWorkflowNodeKind` ("trigger"|"condition"|"action"|"output") ⊂ `WorkflowNodeKind` (adds "branch"|"agent").
- `ProjectWorkflowStatus` == `WorkflowStatus`; `ProjectWorkflowRunStatus` == `WorkflowRunStatus`; `ProjectWorkflowRunTriggerSource` == `WorkflowRunTriggerSource`.
- `ProjectWorkflowScope` ("project"|"workspace"|"user") narrows `WorkflowScope` (string); `ProjectWorkflowPortDataType` narrows `WorkflowPortDataType` (string).
- `ProjectWorkflowGraph` = `Omit<WorkflowGraph, "contractVersion">` (project graph has no `contractVersion` field). This is the ONLY non-alias difference.

Implementation steps (each verifiable):
1. Add dependency: `apps/app-shell-app/contracts/projects/package.json` → `"@wa-aas/workflow-contract": "workspace:*"`. Run install with the repo's frozenLockfile workaround; then `bun run build` for the contracts to confirm generated output is unchanged.
2. In `task-workflows.ts`, add compile-time parity assertions (no runtime change):
   ```ts
   import type { WorkflowNodeInstance, WorkflowEdge, WorkflowGraph, WorkflowNodeKind } from "@wa-aas/workflow-contract";
   type _AssertNode = ProjectWorkflowNodeInstance extends WorkflowNodeInstance ? true : never;
   type _AssertEdge = ProjectWorkflowEdge extends WorkflowEdge ? true : never;
   type _AssertKind = ProjectWorkflowNodeKind extends WorkflowNodeKind ? true : never;
   ```
   If PM's types ever drift from the shared contract, `check-types` fails — the specialization becomes enforced.
3. Add adapters: `toWorkflowGraph(g: ProjectWorkflowGraph): WorkflowGraph` (spread + `contractVersion: WORKFLOW_CONTRACT_VERSION`) and `fromWorkflowGraph(g: WorkflowGraph): ProjectWorkflowGraph` (drop `contractVersion`). Add `projectWorkflowCatalogAsShared(): WorkflowNodeType[]` mapping `ProjectWorkflowNodeDefinition` → `WorkflowNodeType` (id/kind/label/description/category map directly; `ports.inputs/outputs` → `inputs/outputs`; `configSchema.properties`+`required` → `WorkflowNodeConfigField[]`).
4. **Do NOT replace `validateProjectWorkflowGraph`** — it carries domain semantics the shared validator lacks (missing-trigger, missing-action, missing-connection, unreachable-node, invalid-task-field allow-lists, unsupported-mutation). Instead layer: run shared `validateWorkflowGraph(toWorkflowGraph(g), {catalog})` for the structural subset (duplicate-id, dangling-edge, unknown-node, required-config, **cycle** — which PM currently does NOT detect) and keep the PM-specific checks. Prove agreement on the shared subset with a test.
5. Parity test (`task-workflows.parity.test.ts`): round-trip `fromWorkflowGraph(toWorkflowGraph(g))` deep-equals `g` for the catalog templates; and shared vs PM validators agree on duplicate-id + dangling-edge.
6. Keep the UI (`WorkflowBuilderPage.tsx` etc.) untouched — model-only.
7. Verify: `apps/project-management-app` local `check-types` + `test` (keep `src/features/projects-workflows/api.test.ts` green) + contracts `check-types`. Backend guards (test-run single-target/idempotency, `mutatesTaskFields` allow-list) → confirm in `ProjectWorkflowController.kt`; "needs backend rebuild to verify".

**Bonus hardening found:** `validateProjectWorkflowGraph` has no directed-cycle check (its BFS reachability tolerates cycles). The shared validator's `hasCycle` (Kahn's) covers this — adopting step 4 closes the gap. A cyclic graph currently passes PM validation.

## Status of the 8 checklists
Unchanged from 2026-07-10 (no items checked off — implementation deferred per blockers above). The checklists remain the live record; this log is the "how to execute safely" companion.
