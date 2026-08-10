# App Shell App Structure Checklist - P2: Sandbox, Structure, And Guardrails

> Parent plan: [APP_SHELL_APP_STRUCTURE_PLAN.md](../frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md)
> Source phases: Phase 3 - Sandbox cleanup; Phase 4 - Folder-structure optimization; Phase 5 - Guardrails + docs
> Prerequisite: [P1 - UI Kit Unification And Local Dedup](./APP_SHELL_APP_STRUCTURE_CHECKLIST_P1_UI_KIT_UNIFICATION.md)
> Status: **complete** | Completed 2026-06-13. Sandbox ownership is documented, the duplicate full-SPA `Layout.tsx` filename is removed, dead aliases are removed, structure/docs guardrails are in place, and runtime/type checks are green with noted pre-existing warnings.

## Purpose

Clean the sandbox surface, narrow the app root to owned concerns, and add guardrails so the structure and
design-system boundary do not drift back.

## Ground rules

- Sequence this after P1. The sandbox and folder moves have wider blast radius than package unification.
- Do not move `shell_components/` unless generator roots and mirror sync are changed in the same commit.
- Keep `Layout.tsx` as the single sandbox layout source after prior dedup; update aliases around that
  fact instead of creating new copies.
- Treat root moves as ownership changes: update compose/scripts/docs/import aliases together.

## 1. Classify `src/sandbox/sandbox_components` | Effort: M | Risk: HIGH

- [x] Inventory all 42 sandbox components and their importers.
- [x] Mark each component as: duplicates a kit primitive, sandbox-only tool UI, or dead/unused.
- [x] For primitive duplicates, migrate usage to `@wa-aas/ui-kit`.
- [x] For sandbox-only tool UI, keep it isolated and document why it is not part of the shared kit.
- [x] For dead/unused files, delete only after import/build proof.

**Acceptance:** every sandbox component has a classification and action, with no unresolved imports.

## 2. Decide the sandbox SPA home | Effort: M-L | Risk: HIGH

- [x] Decide whether the isolated tools SPA should be extracted to a clearly named owning location or
      deleted as obsolete.
- [x] Update `@sandbox/*` aliases in app-shell-app, creative, and tech configs to match the chosen home.
- [x] Preserve the single `Layout.tsx` source.
- [x] Remove aliases that no longer have live importers.

**Acceptance:** `rg "@sandbox/"` references all resolve to the intended owner, and dead aliases are gone.

## 3. Verify affected app builds after sandbox cleanup | Effort: M | Risk: HIGH

- [x] Build app-shell-app after sandbox changes.
- [x] Build or type-check creative and tech if their `@sandbox/*` aliases changed.
- [x] Record any intentionally deferred build blocker with exact command and output.

**Acceptance:** affected builds are green, or documented external blockers are reproducible and not caused
by the sandbox move.

## 4. Map app root directories to owners | Effort: M | Risk: MED

- [x] Map each `apps/app-shell-app` top-level directory through `module-catalog.yml` or the current
      ownership artifact.
- [x] Propose or execute owner moves for `platform-ops/`, `schema_shell/`, `model-inventory/`, `db/`,
      `sandbox-apps/`, `desktop/`, and `mobile-app/`.
- [x] Update scripts, compose files, aliases, generated-path assumptions, and docs for every executed
      move.
- [x] Keep co-located directories only when there is a written ownership reason.

**Acceptance:** app root directories have owners, and any move is reflected in the code paths that depend
on it.

## 5. Preserve generator-sensitive paths | Effort: S-M | Risk: HIGH

- [x] Inspect `generate-kit.mjs` roots such as `PRIMITIVES_ROOT`, `APPSHELL_ROOT`, and `WORKSPACE_ROOT`.
- [x] If any generator-sensitive path moves, update the generator and drift guard in the same change.
- [x] Re-run the mirror generation/drift checks after any move touching those roots.
- [x] Document `shell_components/` in the app README as "DS authoring source; consume through
      `@wa-aas/ui-kit`."

**Acceptance:** generator roots, mirror drift checks, and docs agree on the same source/consume boundary.

## 6. Add guardrails and docs | Effort: S-M | Risk: MED

- [x] Add `check:drift` to CI or document why it remains a manual gate.
- [x] Add `design_system/scripts/check-app-component-boundaries.mjs` to CI or document why it remains a
      manual gate.
- [x] Update app-shell-app README with the new folder structure and UI import rules.
- [x] Update/retire `libraries/platform/ui` README based on the P1 result.
- [x] Refresh `design_system/base/mirrored-components/README.md` source-scope language.
- [x] Add an ADR for the boundary decision: DS authored in-app, consumed through one kit package.
- [x] Run `bun run memory:refresh` if that command is current and safe in this checkout.

**Acceptance:** drift/boundary rules are enforced or explicitly documented, and READMEs/ADR match the
implemented structure.

## 7. Final P2 verification | Effort: S | Risk: MED

- [x] Run `bun run check:repo-structure`.
- [x] Re-run app-shell-app build.
- [x] Re-run affected creative/tech checks if sandbox aliases changed.
- [x] Search for stale references to moved paths, `@wa-aas/ui`, direct `shell_components` consumers, and
      obsolete `@sandbox/*` aliases.
- [x] Update the parent plan with the final status and evidence links.

**Acceptance:** repo structure check, relevant builds, import searches, and docs all agree with the final
folder/design-system boundary.

## P2 Evidence

- [x] Sandbox classification: [apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md](../../../apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md) records the original 42-file inventory. Live CRM/responsive/dashboard components stay sandbox-only, seven zero-import files were later deleted in [P3](./APP_SHELL_APP_STRUCTURE_CHECKLIST_P3_SANDBOX_DEAD_COMPONENTS.md), and `Layout.tsx` was renamed to `SandboxSpaLayout.tsx` so the public `@sandbox/sandbox_components/Layout` shim is the only public `Layout.tsx`.
- [x] Sandbox alias proof: `@sandbox-legacy` was removed from App Shell and Creative `next.config.ts`/`tsconfig.json`; `rg -n "@sandbox-legacy" apps/app-shell-app apps/creative-app apps/tech` now finds only the sandbox README note. `@sandbox/*` references still resolve to the documented App Shell sandbox home.
- [x] Root ownership map: [apps/app-shell-app/STRUCTURE_OWNERSHIP.md](../../../apps/app-shell-app/STRUCTURE_OWNERSHIP.md) maps the root directories, records that no broad owner moves were safe in P2, and lists the move rules.
- [x] Generator/drift proof: `bun run --cwd design_system/base/mirrored-components check:drift` exits 0 with 318 canonical files, 318/318 origin-present, 0 orphan, and the existing 48 gaps. `bun run --cwd design_system/base/mirrored-components check-types` exits 0.
- [x] Guardrail/docs proof: [apps/app-shell-app/README.md](../../../apps/app-shell-app/README.md), [apps/app-shell-app/src/sandbox/README.md](../../../apps/app-shell-app/src/sandbox/README.md), and [APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md](../frontend-and-design/APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md) document manual gates, folder ownership, the sandbox home, and the UI boundary. `bun run memory:refresh:dry-run` exits 0; the non-dry refresh was not run to avoid broad generated `.agents/MEMORY.md` churn during this phase.
- [x] Final verification: `bun run check:repo-structure` exits 0 after generated `.turbo` cleanup with known baseline 2384. `bun run --cwd apps/app-shell-app/src/app build` exits 0 and generates 54 static pages with the known P1 warnings (`motion.tsx` dynamic import and `react-router-dom`/`react-router` mismatch). `bun run --cwd apps/creative-app/src/app check-types` exits 0. `bun run --cwd apps/tech/src/app check-types` exits 0. `node design_system/scripts/check-app-component-boundaries.mjs` exits 0. Filtered App Shell workspace-pattern tests for the updated sandbox paths pass; the broader combined test command still has unrelated pre-existing failures for missing `apps/front-end` fixtures and an older route-data export expectation.
