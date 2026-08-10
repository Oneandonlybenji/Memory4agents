# Workflow Builder Improvement Checklist

Last updated: 2026-06-29
Status: in progress — Tier 1 complete (reframed), Phase 2 contract scaffolded; Phases 3–4 + Tier 3 are decision-gated / multi-week
Companion strategy: `.agents/knowledge-base/Scrolls/strategies/workflow-builder-strategy-2026-06-29.md`

## Session progress 2026-06-29
**Done (durable, with proof):**
- Corrected a material survey error: tech-app #8 is NOT a broken stub — its `/tech/workflow-builder` route resolves via next.config webpack aliases + the `libraries/platform/app-shell/src/sandbox` symlink to the shared sandbox builder #2. No deletion done (would have broken a working route). See Phase 0.
- Parked CRM Solid rewrite #4b (user-approved): PAUSED banners on all 4 Solid files + ADR `adr-2026-06-29-crm-solid-workflow-builder-paused.md`.
- Scaffolded the shared workflow contract `@wa-aas/workflow-contract` at `apps/app-shell-app/contracts/workflow/` (presented as `libraries/contracts/workflow/` via symlink). Generalized from the proven `projects-contracts/task-workflows`. Typechecks clean (`tsc -p` exit 0). ADR `adr-2026-06-29-workflow-shared-contract.md`.

**Notes / caveats:**
- ADRs live under `.agents/Scrolls/architecture/adrs/`, which is **gitignored** (`.gitignore:226`) — the conventional, local-only ADR lane (all existing ADRs are there too).
- The contract package is untracked (`?? apps/app-shell-app/contracts/workflow/`) and **not yet `bun install`ed** — deferred to the first adopting change, by design (no consumer yet).
- CRM banner edits are comment-only; CRM `lint`/`check-types` not re-run this session.

**Remaining = decision-gated or multi-week (NOT auto-completable):** Phase 3 (shared catalog/validation), Phase 4 (reconcile #1↔#4 + shared canvas lib + the ~5,700-line CRM cutover behind parity tests), Tier 3 (PM harden onto contract). These need ADR-level decisions and/or a real engineering project — see handoff.

Burn-down discipline: mark `- [x]` the moment an item lands with proof; do not batch at the end. Do Tier 1 first — it is independent and shrinks the surface. Tier 2 is contract-first: **the shared canvas (Phase 4) is gated on the contract (Phase 2) existing** — do not extract a React canvas before then.

## Tier 1 — Decide-and-act now (cheap, no project)

### Phase 0 — tech-app #8 — CORRECTED: NOT a broken stub
- [x] Investigated "is it broken/dangling" — **answer: no.** Proof: `apps/tech-app/src/app/next.config.ts:134` sets `sandboxSourceRoot = libraries/platform/app-shell/src/sandbox/src`; lines 185-189 alias `@/features`/`@/pages` (and `@sandbox/*`, 177-184) there; `libraries/platform/app-shell/src/sandbox` is a symlink → `apps/app-shell-app/src/sandbox`. So `@/features/agent-workflows/AgentWorkflowBuilderPage` (App.tsx:78-79) + the `api/agent-workflows/*.next.ts` `@/features/agent-workflows/server` import resolve to the **shared sandbox builder #2** — file exists at `…/sandbox/src/features/agent-workflows/AgentWorkflowBuilderPage.tsx`. `@xyflow/react` is a real dep (`apps/tech-app/src/app/package.json:67`), used via that shared feature.
- [x] Decision: **do NOT delete.** The route works and is a positive example of shared-builder reuse. Original survey ("dangling, delete") was wrong — it didn't trace the webpack aliases.
- [x] Confirmed local `apps/tech-app/src/features/automation/*` is not orphaned junk: referenced by `apps/tech-app/src/app/app-data-model-contracts.test.ts` (data-model contract test). Do not delete.
- [ ] (Hardening, low priority, non-destructive) Align the `tsc` `@/*` mapping (`apps/tech-app/src/app/tsconfig.json` → `./src/*`) with the next.config webpack alias so `check-types` resolves `@/features/*` the same way the build does. Track as its own small task; not required for the route to ship.

### Phase 1 — park only (no dedupe/deletion)
- [x] Park CRM Solid rewrite #4b (user chose "Park it", 2026-06-29). Added PAUSED banners to all four files: `SolidWorkflowBuilder.solid.tsx`, `SolidWorkflowBuilderBridge.tsx`, `solid-workflow-builder-logic.ts`, `pages/AutomationsSolidPage.tsx`. Banners are comments only (no behavior change); files were already build-isolated.
- [x] ADR for #4b decision: `.agents/Scrolls/architecture/adrs/adr-2026-06-29-crm-solid-workflow-builder-paused.md`
- [x] ~~Dedupe #3 ↔ #8 `features/automation`~~ — **removed.** Not careless duplication; tech-app's copy backs a contract test. Any consolidation happens under the shared contract (Tier 2), preserving the test.
- [ ] Verify CRM still compiles after banner comments (lint/check-types) — banners are comment-only, but run `apps/crm-app` `lint`/`check-types` when convenient. Not yet run this session.

## Tier 2 — Consolidate, contract-first

### Phase 2 — Shared workflow contract (the gate)
- [x] Created `@wa-aas/workflow-contract` at `libraries/contracts/workflow/` (`package.json`, `tsconfig.json`, `src/index.ts`). Pure, zero runtime deps, no app/service imports. Graph schema: `WorkflowNodeKind`, `WorkflowNodeType` + `WorkflowNodeConfigField`/`WorkflowPort`, `WorkflowNodeInstance`, `WorkflowEdge`, `WorkflowGraph`, `WorkflowDefinition`, `WORKFLOW_CONTRACT_VERSION`, `emptyWorkflowGraph()`, `isWorkflowGraph()`.
- [x] **Generalized from the proven `@wa-aas/projects-contracts/task-workflows`** (the one production graph contract) rather than invented fresh — avoids a competing standard.
- [x] Mapping of existing models (#1/#2/#4/#7) onto the contract documented in the package doc comment. (Code-level adoption/migration of each is follow-up work, not done here.)
- [x] ADR: contract ownership + versioning policy — `.agents/Scrolls/architecture/adrs/adr-2026-06-29-workflow-shared-contract.md`
- [x] Verify (partial): `node_modules/.bin/tsc -p libraries/contracts/workflow/tsconfig.json` → exit 0 (clean).
- [ ] Register the new package (`bun install`) + repo-wide `bun run check-types` / `check:repo-structure`. **Blocked by design:** root installs are guarded off (`scripts/dev/guard-root-install.mjs`: "Root installs are disabled for this checkout"); the suggested `bun run install:app-shell` script does not exist, leaving only the `WA_AAS_ALLOW_ROOT_INSTALL=1 bun install` override. Not forced this session — the package is zero-dep with no consumer yet, so registration belongs to the first adopting change (or an explicit maintainer-approved install). Workspace glob `apps/app-shell-app/contracts/*` (root `package.json:187`) already covers it.

### Phase 3 — Shared node catalog + validation
- [ ] Extract node-type registry + validation into a `libraries/` package keyed off the contract (sources: #2 `validate.ts`, #4 `schema-step-validation.ts`, #3/#8 `workflow-node-catalog.ts`)
- [ ] Provide an app-side registration API so apps add app-specific node types against the shared registry
- [ ] Migrate one consumer (recommend sandbox #2) onto the shared catalog/validation as proof
- [ ] Verify: app-local tests + `bun run check-types`

### Phase 4 — Reconcile #1 ↔ #4, then shared canvas (gated on Phase 2)
- [ ] Decide #1 vs #4: one editor vs two renderers over one contract (app-shell `/tools/workflow-builder` and CRM `WorkflowBuilder.tsx` edit the same CRM automations). Record as ADR
- [ ] Create `@wa-aas/workflow-builder-react` in `libraries/` (model after `@wa-aas/forms-react`) — canvas shell, node/edge primitives, `elkjs` layout, undo/redo, minimap, on `@xyflow/react`
- [ ] Migrate `@xyflow/react` adopters first: app-shell #1 (`WorkflowBuilderRuntimePage.tsx`), sandbox #2, creative #6 (`CreativeBuilderPage.tsx`)
- [ ] Migrate hand-rolled canvases onto the shared base **behind parity tests**: CRM #4 (`WorkflowBuilder.tsx` ~5,734 lines) and creative #5 (`marketing-content/.../workflow/*`) — do not rewrite from scratch
- [ ] Add guardrail flag in `.agents/knowledge-base/guardrails/` flagging new bespoke workflow canvases as a regression
- [ ] Verify: scoped app tests + `bun run qa:fast`; full `bun run qa` before CRM cutover

## Tier 3 — Harden PM in place (parallel; depends only on Phase 2)
- [ ] Keep PM #7 form-driven (`project_mangement_components/workflows/*`); do not move to a canvas
- [ ] Point its workflow *model* at the shared contract (Phase 2) via `@wa-aas/projects-contracts/task-workflows`
- [ ] Harden validation + draft→publish→dry-run UX in place; add/extend tests
- [ ] Verify: app-local PM tests + `bun run check-types`

## Cross-cutting guardrails (every phase)
- [ ] Shared code lives in `libraries/` or `design_system/base` only — never cross-app (`apps/**` may not import other apps/subapps)
- [ ] Do not build on `@wa-aas/ui-kit` / `design_system/base/mirrored-components` as if shared — it is a generated mirror of per-app source
- [ ] No committed secrets; run `bun run security:secrets` if touching config
- [ ] Update nearest README + `.agents/MEMORY.md` (`bun run memory:refresh`) when ownership/placement changes
