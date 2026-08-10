# Builders · Workflows · Nodes — Consolidation Strategy

Last updated: 2026-07-10
Status: proposed (supersedes the 8-builder survey in `workflow-builder-strategy-2026-06-29.md`; same thesis, fuller map)
Owner lane: app-shell platform + per-app frontend teams (CRM, creative, PM, tech, product) + platform-backend (runtime)
Source of truth: `.agents/reports/frontend-and-design/BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md` (+ `…_INDEX.md`)
Companion checklists: one per app under `.agents/knowledge-base/Scrolls/apps/<App>scrolls/checklists/*-builders-workflows-checklist-2026-07-10.md`
Predecessor: `strategies/workflow-builder-strategy-2026-06-29.md` (+ `checklists/workflow-builder-improvement-checklist-2026-06-29.md`)

## What changed since the 2026-06-29 strategy

The prior strategy surveyed **8 builders** and prescribed *segment → kill duplicates → consolidate at the contract layer first → shared canvas library last (modeled on `@wa-aas/forms-react`)*. That thesis holds. Three things are now known that sharpen it:

1. **The inventory is 30 systems, not 8** (full report, 2026-07-10). The extra surface is mostly the app-shell **sandbox** automation suite (all localStorage/`useState` mock) plus product/finance/legal surfaces the first survey didn't reach.
2. **The shared contract now EXISTS but is adopted by none.** `@wa-aas/workflow-contract` (`apps/app-shell-app/contracts/workflow/src/{index,catalog,validate}.ts`) — the Tier-2.1 deliverable of the old strategy — is built and tested (`WorkflowNodeKind`, `WorkflowNodeInstance`, `WorkflowEdge`, `WorkflowGraph` `contractVersion "workflow-graph/v1"`, queryable `catalog.ts`). **No builder imports it for its live graph.** The gap moved from "build the contract" to "adopt the contract."
3. **There is no workflow runtime.** The `workflows` and `workflows-platform` module-catalog boundaries (both → `services/finance`) are reserved but empty — no scheduler/retry/activity/execution engine. Only `spreadsheet_2_Logic` *emits* node/port contracts; nothing executes a graph of them. Real execution today is per-product and backend-specific (CRM `/backend/crm/automations`, PM `ProjectWorkflowController.kt`, Creative `CreativeAiWorkflow*`).

Explicit non-goal (unchanged): **one builder to rule them all.** A CRM trigger→action canvas, a landing-page element tree, a PM approval lifecycle, and an AI-media pipeline are different artifacts. Converge the **model and validation**, not the rendering.

## Current-state map (2026-07-10)

30 product-facing systems across 8 apps; 4 apps (chat, customer-success, game, front-end) have none. Grouped by health:

- **Real / production-wired (9):** CRM Workflow Builder (A1), Smart List Filter Builder (A3), Forms & Surveys (A4), Landing Page Builder (A7), Creative Builder AI-media (A8, lab), Email Builder (A9), Campaign Wizard (A11), Project Task Workflow Builder (A26), Finance Expense Approval (A28).
- **Real-but-gated / partial (5):** app-shell Workflow Builder Next runtime (A13, backend-gated), Legal Contract Builder (A29), Audience Builder (A10, client-side analytics), Finance Accounting Adjustment (A27, no UI), Solid Workflow Builder (A2, flagged off).
- **Mock / prototype (13):** the entire app-shell **sandbox** suite (A15–A23), plus Conversation Tree Optimizer (A6), Asset Naming Builder (A12), Offer Funnel Builder (A30, unmounted).
- **Foundations / plumbing (3):** `@wa-aas/workflow-contract` (A24, adopted by none), Workflows Control-Plane (A25, in-memory MVP), `spreadsheet_2_Logic` compiler (B3, mvp).

Fragmentation proof: **≥6 mutually-incompatible node/graph models** coexist (sandbox `WorkflowBuilderSeedNode`, sandbox `WorkflowNode`, sandbox CreativeBuilder `Node`, NodeManager `Node`, Next-runtime `WorkflowEditorGraph`, agent-workflows `AgentWorkflowGraph`) — plus the product graphs in CRM/`Automation`, Creative/`CreativeBuilderGraph`, PM/`ProjectWorkflowGraph`. The unifier `@wa-aas/workflow-contract` sits unused above all of them.

## Strategy — five lanes

Lanes are independent enough to parallelize across teams; ordering *within* a lane matters. Each lane maps to concrete per-app checklist items.

### Lane 1 — Prune the sandbox (cheap, do now)
The app-shell `src/sandbox/**` automation suite (A15–A23) is nine mock surfaces, several with disjoint graph models and inconsistent stores (A17 localStorage vs A18/A19 inline mock). Decide per surface: **promote** (has a real target owner), **park** (keep as design reference, mark clearly), or **delete** (dead duplicate). Anchor: the `wa-aas-sandbox-ownership-move` skill + `sandbox-page-migration` memory. Preserve tech-app's `features/automation` contract test (per the 2026-06-29 correction — it is deliberate scaffolding, not dead copy).

### Lane 2 — Adopt the contract (the real leverage; contract now exists)
`@wa-aas/workflow-contract` (A24) is built. Migrate live graphs onto it **one adopter at a time, behind parity tests**, starting where the payoff is highest and risk is lowest:
1. **PM (A26)** — its `ProjectWorkflowGraph`/`task-workflows.ts` is literally what A24 was generalized from; re-express it as a typed specialization of the shared contract (model only, keep the form UI). Lowest-risk first mover.
2. **app-shell Next runtime (A13)** — already zod-validates a graph; point it at the shared contract's validation.
3. **CRM (A1)** — highest value, highest risk (~production, large). Map `Automation`↔`WorkflowGraph` behind parity tests before touching the renderer. Do **not** rewrite from scratch (the A2 Solid path is the anti-pattern).
4. Extract the forked node-catalog + validation (A14 `validate.ts`, A1 `schema-step-validation.ts`, A15/A16 `workflow-node-catalog.ts`) into one registry keyed off A24's `catalog.ts`.

### Lane 3 — Reconcile the duplicate CRM editors
A1 (CRM's own builder) and A13 (app-shell Next runtime) **edit the same `/backend/crm/automations` with two separate canvases.** With Lane 2 underway, decide: one editor, or two renderers over one contract. Write the call as an ADR. Fold the parked Solid rewrite (A2) into this decision — do not let it proceed as an independent from-scratch rewrite.

### Lane 4 — Decide the runtime question
The `workflows`/`workflows-platform` boundaries promise a scheduler/retry/activity/execution engine that does not exist. Either (a) **build** a real runtime behind those boundaries, or (b) **retract** the boundaries and document that execution is per-product (CRM/PM/Creative backends) — do not leave reserved-but-empty boundaries that read as "owned." Separately, wire the Workflows Control-Plane (A25) to real data or mark it explicitly pre-alpha. Fix the `spreadsheet_2_Logic` path drift (3 recorded paths; code is at `services/finance/finance-service/spreadsheet_2_Logic`).

### Lane 5 — Finish the half-built product surfaces (per-app, in place)
Not consolidation — completion. Each app owns its gaps: mount or delete the product-app funnel builder (A30), give the finance adjustment workflow a UI or defer it (A27), surface or delete the CRM sheet-import entry point (A5), replace synthetic analytics with real telemetry (A1, A10, A25), wire a real e-sign provider for legal (A29). These are tracked in the per-app checklists.

## Sequencing

```
Lane 1 (prune sandbox)  ─ independent, do now, shrinks surface
Lane 2 (adopt contract) ─ PM → shell-runtime → CRM → shared catalog   (gates Lane 3)
Lane 3 (reconcile A1↔A13) ─ needs Lane 2 underway; produces an ADR
Lane 4 (runtime decision) ─ independent; build-or-retract + control-plane + path drift
Lane 5 (finish surfaces) ─ per-app, parallel, mostly independent
```

Lane 2 is the leverage and is now unblocked (the contract exists). Do **not** start with a shared *canvas* React library — that remains gated on contract adoption (Lane 2), exactly as the 2026-06-29 strategy warned. `@wa-aas/forms-react` is still the shape of a legal shared React builder library when that time comes.

## Constraints (unchanged, bake into every step)
- **Boundaries** (`launch/boundaries.yml`): shared code lands in `libraries/` or `design_system/base`, never cross-app; `apps/**` cannot import other apps/subapps; pure contract packages take no app/service imports.
- **The mirror is not reuse.** `@wa-aas/ui-kit` / `design_system/base/mirrored-components` is generated from per-app source — never build a shared foundation on it.
- **Migrate behind parity tests**; never from-scratch-rewrite a live builder (the A2 anti-pattern).
- **Verify counts before scoping** — line-sizes/counts here are from the 2026-07-10 report; re-confirm against the filesystem before committing estimates.

## Risks
- Big-bang contract adoption on CRM (A1 is production, large) → mitigate with one-adopter-at-a-time + parity tests, PM first.
- Sandbox prune deletes something still referenced (tech-app contract test) → grep consumers before deletion; preserve the test.
- Runtime lane over-scopes into building a workflow engine nobody needs → prefer "retract + document per-product execution" unless a concrete multi-app scheduling need is proven.

## Next step
Burn down the per-app checklists (`apps/<App>scrolls/checklists/*-builders-workflows-checklist-2026-07-10.md`). Lane 1 (sandbox prune) and Lane 2 step 1 (PM contract adoption) are the independent, highest-leverage starting points.
