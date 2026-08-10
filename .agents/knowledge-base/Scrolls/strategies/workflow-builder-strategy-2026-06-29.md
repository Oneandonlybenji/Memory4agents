# Workflow Builder Strategy

Last updated: 2026-06-29
Status: proposed strategy (segment-then-consolidate; contract-first)
Owner lane: app-shell platform + per-app frontend teams (CRM, creative, PM, tech)
Companion checklist: `.agents/knowledge-base/Scrolls/checklists/workflow-builder-improvement-checklist-2026-06-29.md`

## Goal

Improve the workflow-builder surfaces across the apps without forcing them into a single tool. Today there are **eight builders, three rendering paradigms, and zero genuinely shared code** — each app re-rolls its node catalog, validation, and workflow model, and two different UIs edit the *same CRM automations*. The strategy is to **segment** the builders by health, **kill the dead/duplicated ones**, and **consolidate at the contract/model layer first** (not the rendering layer), so the canvas builders can later share a real library the way forms already do via `@wa-aas/forms-react`.

Explicit non-goal: merging all eight into one builder. A node canvas for CRM trigger→action automations is a different artifact from PM's form-driven approval lifecycle. Unifying them is the generic answer and the wrong one.

## Why now — current-state proof (survey 2026-06-29)

Eight workflow-builder surfaces, verified by file:

| # | App | Entry / key files | Paradigm | Maturity |
|---|-----|-------------------|----------|----------|
| 1 | app-shell-app | `src/app/tools/workflow-builder/page.tsx` → `src/app/components/tools/WorkflowBuilderRuntimePage.tsx` (~2,200 lines) | `@xyflow/react` canvas + `elkjs` auto-layout; versioning, undo/redo, AI assist | **Mature, production**; edits CRM automations via `/backend/crm` |
| 2 | app-shell-app (sandbox) | `src/sandbox/src/features/agent-workflows/AgentWorkflowBuilderPage.tsx` (~493 lines) + `codegen.ts`/`types.ts`/`validate.ts` | `@xyflow/react` canvas for AI agent/prompt orchestration; emits executable script | Real, prototype sandbox |
| 3 | app-shell-app (sandbox) | `src/sandbox/src/features/automation/` (`components/automation-workspace-components.tsx` ~1,232 lines, `data/workflow-node-catalog.ts`, `logic/automationWorkspace.ts`) | Step/card list (`MiniFlowPreview`) | Substantial but mock-driven |
| 4 | crm-app | `src/features/growth/components/WorkflowBuilder/WorkflowBuilder.tsx` (~5,734 lines) | **Hand-rolled** node/branch canvas (no xyflow); branches, A/B split, AI nodes | **Most mature, production CRM** |
| 4b | crm-app | `SolidWorkflowBuilder.solid.tsx` + bridge + `solid-workflow-builder-logic.ts`, `pages/AutomationsSolidPage.tsx` | SolidJS canvas rewrite | **WIP stub**, `@ts-nocheck`, "0/29 done", isolated from CRM build |
| 5 | creative-app | `src/app/features/marketing-content/pages/workflows.tsx` (~660 lines) + `components/workflow/*` | **Hand-rolled** node canvas (no xyflow) | Real; content/social pipelines |
| 6 | creative-app | `src/app/features/creative-builder/CreativeBuilderPage.tsx` (~2,080 lines) | `@xyflow/react` graph for AI image/creative generation pipeline | Real, mature |
| 7 | project-management-app | `src/app/project_mangement_components/workflows/` (`WorkflowBuilderPage.tsx`, `WorkflowDraftEditor.tsx`, etc.); `src/features/projects-workflows/api.ts` | Form/list-driven (no canvas); draft→publish→dry-run lifecycle, run history | Real, different paradigm |
| 8 | tech-app | route `/tech/workflow-builder` in `src/app/App.tsx` → resolves via webpack alias to shared sandbox #2 | (reuses #2) | **Working via alias, not broken** — see correction below |

Confirmed gaps and duplication:

- **CORRECTION (2026-06-29, verified): tech-app #8 is NOT broken.** The initial read-only survey called it a dangling stub; that was wrong because it did not trace the next.config webpack aliases. Ground truth: `apps/tech-app/src/app/next.config.ts` aliases `@/features` and `@sandbox/pages` to `sandboxSourceRoot = libraries/platform/app-shell/src/sandbox/src`, and `libraries/platform/app-shell/src/sandbox` is a **symlink → `apps/app-shell-app/src/sandbox`**. So `/tech/workflow-builder`'s `@/features/agent-workflows/AgentWorkflowBuilderPage` resolves to the **shared app-shell sandbox builder #2** (file exists), and the `api/agent-workflows/*.next.ts` routes import `@/features/agent-workflows/server` (same shared code). tech-app uses `@xyflow/react` transitively through that shared feature. **tech-app already demonstrates the consolidation this strategy advocates: reuse one shared builder via the symlinked sandbox library rather than fork.** (Caveat: under `tsc`, `@/*` maps to local `./src/*`, not the webpack alias — a tsc/runtime resolution mismatch worth a separate hardening note, but the route is not dangling.)
- **#3 ↔ #8 is NOT careless duplication to delete.** app-shell sandbox `features/automation` and tech-app `features/automation` share a file set, but tech-app's local copy (`src/features/automation/models/automations.ts`) is referenced by a data-model **contract test** (`apps/tech-app/src/app/app-data-model-contracts.test.ts`) — intentional per-app scaffolding validated by tests, not dead copy-paste. Any dedupe must preserve that contract test, not blindly remove files.
- **#1 and #4 edit the same data with different UIs.** app-shell's `/tools/workflow-builder` reads CRM automations from the Micronaut backend, but its canvas is wholly separate from CRM's own `WorkflowBuilder.tsx`. Two editors, one automation model.
- **No shared builder code.** Each builder owns its node catalog + validation + workflow model. `@wa-aas/ui-kit` references look cross-app but are a **generated mirror** of per-app source (`design_system/base/mirrored-components/`) — not real reuse. Do not treat the mirror as a shared package.
- **Three forked rendering strategies:** `@xyflow/react` (#1, #2, #6), hand-rolled canvas (#4, #5), form/step list (#3, #7, #4b).

Feasibility anchor: **`libraries/forms-react` (`@wa-aas/forms-react`, react peer dep) proves a real shared React component package can live in `libraries/`** — legal under `launch/boundaries.yml` (apps may import libraries; apps may not import other apps). The mirror is not that; a real library is the model.

## Strategy: three tiers

### Tier 1 — Decide-and-act now (cheap, no project)

These are decisions, not initiatives. Do them first to stop the bleeding and shrink the surface.

1. **tech-app #8 — NO deletion (premise corrected).** Verification showed the route is not dangling: it resolves via webpack alias + the `libraries/platform/app-shell/src/sandbox` symlink to the shared sandbox builder #2. Do **not** delete the route. The only real follow-up is a **hardening note**: the `tsc` `@/*` mapping (`./src/*`) diverges from the next.config webpack alias (shared sandbox), so typecheck and runtime resolve `@/features/*` differently — worth aligning so `check-types` reflects what ships. Low priority, not destructive.
2. **#3 ↔ #8 — do not blind-dedupe.** tech-app's local `features/automation` is referenced by a data-model contract test; any consolidation must keep that test green. Treat as a deliberate future refactor under the shared contract (Tier 2), not a Tier 1 file deletion.
3. **Resolve CRM Solid rewrite #4b.** State its fate explicitly: supersede, absorb into Tier 2, or pause. Recommendation: **pause/park** — a from-scratch SolidJS rewrite (0/29) competes directly with the shared-library direction and should not proceed independently. Fold its goals into Tier 2 scoping.

### Tier 2 — Consolidate at the contract layer first (the real leverage)

Lead with the model, not the canvas. The smell is not "three canvases" — it is "every builder invents its own workflow schema, node catalog, and validation, and #1/#4 disagree about the same automations." Sequence:

1. **Shared workflow contract — `libraries/contracts` (or new `@wa-aas/workflow-contract`).** One TypeScript schema for a workflow graph: nodes (trigger/action/condition/branch/AI), edges, ports, versioning. This is what #1, #4, and the CRM backend automation model collapse into. Pure, no app/service imports (per `launch/boundaries.yml`).
2. **Shared node catalog + validation — `libraries/`.** Extract the node-type registry and `validate`/`schema-step-validation` logic (today forked across #2 `validate.ts`, #4 `schema-step-validation.ts`, #3/#8 `workflow-node-catalog.ts`) into one package keyed off the contract. Apps register app-specific node types against the shared registry.
3. **Reconcile #1 vs #4 on the CRM automation model.** With a shared contract, decide whether app-shell `/tools/workflow-builder` and CRM's builder converge on one editor or remain two renderers over one contract. Pick one; document the call as an ADR.
4. **Shared canvas library — `libraries/` (model after `@wa-aas/forms-react`).** Only after 1–3. Standardize the `@xyflow/react` adopters (#1, #2, #6) on a shared `@wa-aas/workflow-builder-react` providing the canvas shell, node/edge primitives, layout (`elkjs`), undo/redo, and minimap. Then migrate the hand-rolled canvases (#4, #5) onto it — this is where ~5,700 lines of CRM hand-rolled geometry and creative's custom connectors collapse onto a maintained base. **Do not** start here; the contract gates it.

### Tier 3 — Harden in place, do not converge

- **PM #7 stays form-driven.** Its draft→publish→dry-run lifecycle, run history, and approval semantics serve a different need than a node canvas. Keep it; let it consume the shared contract (Tier 2.1) for the workflow *model* only, not the rendering. Harden its validation/UX in place.

## Sequencing summary

```
Tier 1 (now)            Tier 2 (contract-first)                    Tier 3
  park #4b           →    contract → catalog/validation →           harden #7
  tsc/alias note          reconcile #1↔#4 → shared canvas lib        (consume contract,
  (no deletions)          (migrate #4,#5 onto xyflow base)            keep form paradigm)
```

Tier 1 is independent and unblocks scope. Tier 2.4 (shared canvas) is the largest lift and is **gated** on 2.1–2.3 — resist the temptation to extract a React component before the contract exists. Tier 3 runs in parallel and only depends on 2.1.

## Constraints (bake into every step)

- **Boundaries:** shared code lands in `libraries/` (or `design_system/base`), never cross-app. `apps/**` cannot import other apps/subapps (`launch/boundaries.yml`). Pure contract packages take no app/service imports.
- **The mirror is not reuse.** `@wa-aas/ui-kit` / `design_system/base/mirrored-components` is generated from per-app source — never build a shared foundation on it.
- **Precedent to follow:** `@wa-aas/forms-react` is the shape of a legal shared React builder library.
- **Verify before scoping:** counts/line-sizes here are from the 2026-06-29 survey; re-confirm against the filesystem before committing engineering estimates.

## Risks

- **Big-bang canvas extraction.** Mitigated by contract-first sequencing and migrating one adopter at a time.
- **CRM production regression (#4 is ~5,700 lines, live).** Migrate behind the shared contract with parity tests before swapping the renderer; do not rewrite from scratch (the #4b path).
- **Scope creep into "one builder to rule them all."** Tier boundaries are the guardrail — PM and the AI-generation pipeline (#6) are deliberately not converged.

## Next step

Burn down the companion checklist (`workflow-builder-improvement-checklist-2026-06-29.md`) starting with Tier 1 — it is independent and shrinks the surface before any consolidation work begins.
