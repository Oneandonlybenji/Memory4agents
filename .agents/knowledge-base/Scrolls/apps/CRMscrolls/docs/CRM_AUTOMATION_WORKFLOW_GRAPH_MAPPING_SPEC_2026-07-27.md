# CRM `Automation` ↔ `@wa-aas/workflow-contract` `WorkflowGraph` — Mapping Spec

Created: 2026-07-27 · App: `crm-app` · Lane 2, step 3 of the consolidation strategy
Strategy: `.agents/knowledge-base/Scrolls/strategies/builders-workflows-nodes-consolidation-strategy-2026-07-10.md`
Checklist: `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-builders-workflows-checklist-2026-07-10.md`
Implementation: `apps/crm-app/src/features/growth/logic/automationWorkflowGraph.ts`
Parity tests: `apps/crm-app/src/features/growth/logic/automationWorkflowGraph.test.ts`

## Scope

Model only. This spec defines a **lossless, bidirectional** projection between the CRM
automation model and the shared workflow contract. It deliberately does **not** change
`WorkflowBuilder.tsx` (~5.8k lines, production): the strategy requires the mapping to
exist behind parity tests before the renderer moves, and forbids a from-scratch rewrite
(the parked Solid A2 path is the anti-pattern).

## The two shapes

| | CRM `Automation` | contract `WorkflowGraph` |
| --- | --- | --- |
| Topology | ordered **nested tree** (`steps[]`, `trueSteps[]`, `falseSteps[]`) | flat `nodes[]` + directed `edges[]` |
| Trigger | `{ type, value }` field on the automation, not a step | must be a node like any other |
| Node identity | `AutomationStep.type` (open string) | `WorkflowNodeInstance.nodeId` → catalog `WorkflowNodeType.id` |
| Config | `Record<string, string>` | `Record<string, unknown>` |
| Order | array index | **must not** be `position` — `WorkflowNodePosition` is layout metadata that cannot carry execution semantics |

## Mapping rules

### 1. Node-type ids (namespaced, reversible)

- Trigger: `crm.trigger.<Automation.trigger.type>`
- Step: `crm.step.<AutomationStep.type>`

Both prefixes are exported constants with inverse helpers. Namespacing keeps CRM node
types from colliding with PM (`project-workflow.*`) or sandbox agent node types in a
merged catalog.

### 2. Trigger node

One synthesized node, instance id `crm-automation-trigger` (reserved; CRM step ids are
`step_*`). Its config carries a single key `value` = `Automation.trigger.value`. The
first top-level step edges from it on the `next` port. An automation with zero steps
therefore still produces a valid one-node graph with no edges.

### 3. Order lives in edges, never in position

- Sibling chain: `step[i] --next--> step[i+1]`, and `trigger --next--> step[0]`.
- Branch children: `branchStep --true--> trueSteps[0]`, `branchStep --false--> falseSteps[0]`;
  each branch child list is itself a `next` chain.
- A branch step still emits its own `next` edge to the sibling that follows it, so
  "continue after the branch" and "enter the branch" are distinguished purely by
  `fromPort`. Reconstruction is unambiguous.
- `position` is omitted entirely. CRM computes layout from the tree; re-deriving it is
  the renderer's job, not the model's.
- Edge ids are `edge:<from>:<port>:<to>` — deterministic and unique.

### 4. Node kind is derived, category is not conflated

`WorkflowNodeInstance` carries no kind; kind belongs to the catalog entry. `crmStepKind()`
derives it: the four branch types (`condition`, `crm.control.if`, `crm.control.switch`,
`ab_split` — the exact set `automationWorkspace.ts` validates as branch steps) → `branch`;
agent step types → `agent`; everything else → `action`. CRM's `StepTypeCategory`
(`communication` / `timing` / `logic` / `integration` / `ai` / `action`) maps to the
contract's **open** `category` string, not to `kind`.

### 5. Config narrowing (the only lossy direction, and only for foreign graphs)

Forward (`Automation` → graph) is a widening copy — always lossless.
Reverse (`graph` → `Automation`) narrows `unknown` → `string`:

| value | result |
| --- | --- |
| `string` | passed through byte-exact (so a CRM-authored graph round-trips losslessly) |
| `number`, `boolean` | `String(value)` |
| `null`, `undefined` | key dropped |
| object, array | `JSON.stringify(value)` — matches how CRM already stores `object` / `string[]` schema fields |

### 6. Status

| `Automation.status` | `WorkflowStatus` |
| --- | --- |
| `active` | `published` |
| `paused` | `disabled` |
| `draft` | `draft` |
| `paused` ← | `archived` (no CRM peer; collapses onto the closest non-destructive state) |

### 7. Definition-level fields

`automationToWorkflowDefinition()` emits `scope: "crm-automation"`, `scopeRefId: null`,
`version` from `workflowMetadata.schemaVersion` (default `1`), and passes `createdAt` /
`updatedAt` through. `workflowDefinitionToAutomation(definition, base)` folds the graph
back onto an existing automation, **preserving every CRM-only field the contract does not
model**: `contactsEntered`, `contactsCompleted`, `workflowMetadata`, `compiledPlan`.

### 8. Reachability

Reverse mapping walks only nodes reachable from the trigger through `next` / `true` /
`false` edges. Unreachable nodes are ignored rather than appended, so a foreign or
partially-edited graph cannot inject orphan steps into a CRM automation. A `visited` set
makes the walk cycle-safe.

## Round-trip guarantee

For any automation whose step tree is **normalized** (`normalizeAutomationSteps` omits
empty `trueSteps` / `falseSteps` rather than storing `[]`), which is what
`prepareAutomationForSave` always produces:

```
workflowGraphToAutomationCore(automationToWorkflowGraph(a))
  deep-equals { trigger: a.trigger, steps: a.steps }
```

An input carrying `trueSteps: []` round-trips to the key being omitted — the same
normalization the save path already applies.

The emitted graph also passes the contract's own `validateWorkflowGraph()` with zero
issues: no duplicate node ids, no dangling edges, no directed cycles.

## Non-goals / follow-ups

- **No catalog yet.** Building `createWorkflowCatalog()` over `STEP_TYPES` (stripping
  `icon` / colors into an app-side presentation map keyed by node-type id) is the next
  checklist item.
- **Subpath resolution caveat.** The contract package's `exports` map declares only `"."`.
  `crm-app` reaches `@wa-aas/workflow-contract/validate` (and would reach `/catalog`) via
  the `@wa-aas/workflow-contract/*` entry added to `apps/crm-app/tsconfig.json` +
  `apps/crm-app/src/app/tsconfig.json`, which bypasses the exports map. Today that subpath
  is used **only from the parity test**; the mapping module itself imports the root
  specifier, so nothing bundled by Next depends on it. Before any production code imports
  a subpath, extend the contract package's `exports` map rather than relying on tsconfig
  `paths`.
- **No renderer change.** `WorkflowBuilder.tsx` still reads the nested tree.
- **No persistence change.** `/backend/crm/automations` still stores `Automation`.
- **Canvas-render parity tests** are still missing: `crm-app` has no jsdom/RTL harness,
  so only the save round-trip half of the parity requirement is covered.
