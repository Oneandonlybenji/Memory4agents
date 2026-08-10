# App Shell App Structure Checklist - P6: Guardrails Docs

> Parent plan: [APP_SHELL_APP_STRUCTURE_PLAN.md](../frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md)
> Prerequisite: [P5 - Folder Ownership Map](./APP_SHELL_APP_STRUCTURE_CHECKLIST_P5_FOLDER_OWNERSHIP.md)
> Status: **complete** | Started 2026-06-13 | Completed 2026-06-13. Scope was limited to documenting the App Shell structure/UI-kit gate set.

## Purpose

Make the App Shell structure and design-system guardrails explicit before any
future physical folder moves or wider sandbox cleanup.

## 1. Confirm Current Wiring | Effort: S | Risk: LOW

- [x] Verify `check:repo-structure` exists as a root script and is referenced by
  CI.
- [x] Verify `check-app-component-boundaries.mjs`, ui-kit `check:drift`,
  ui-kit `check-types`, App Shell `check-types`, and App Shell `build` remain
  manual gate commands for this slice.
- [x] Verify the existing guardrail reference location under
  `.agents/knowledge-base/guardrails/`.

**Acceptance:** the docs distinguish CI-live gates from manual gates.

## 2. Document The Gate Contract | Effort: S | Risk: LOW

- [x] Add an App Shell-specific guardrail note under
  `.agents/knowledge-base/guardrails/`.
- [x] Link the note from architecture/boundary and code-quality guardrail
  references.
- [x] Link the note from the App Shell README.
- [x] Update the parent plan with P6 status and evidence.

**Acceptance:** future App Shell structure slices have one canonical command set
and source-record list.

## 3. Verify | Effort: S-M | Risk: LOW

- [x] Run `node design_system/scripts/check-app-component-boundaries.mjs`.
- [x] Run `bun run --cwd design_system/base/mirrored-components check:drift`.
- [x] Run `bun run --cwd design_system/base/mirrored-components check-types`.
- [x] Run `bun run --cwd apps/app-shell-app/src/app check-types`.
- [x] Run `bun run check:repo-structure`.
- [x] Run a scoped `git diff --check` over the updated docs.

**Acceptance:** the documented manual gates are runnable and the docs-only slice
does not introduce structure drift.

## P6 Evidence

- [x] Guardrail note:
  [.agents/knowledge-base/guardrails/APP-SHELL-STRUCTURE-AND-UI-KIT.md](../../knowledge-base/guardrails/APP-SHELL-STRUCTURE-AND-UI-KIT.md)
- [x] Status: `bun run check:repo-structure` is live in CI; App Shell
  component-boundary, ui-kit drift/typecheck, App Shell typecheck, and App Shell
  build remain manual gates.
- [x] Verification: `node design_system/scripts/check-app-component-boundaries.mjs`,
  `bun run --cwd design_system/base/mirrored-components check:drift`, `bun run
  --cwd design_system/base/mirrored-components check-types`, `bun run --cwd
  apps/app-shell-app/src/app check-types`, `bun run check:repo-structure`, and
  scoped `git diff --check` all exit 0.
