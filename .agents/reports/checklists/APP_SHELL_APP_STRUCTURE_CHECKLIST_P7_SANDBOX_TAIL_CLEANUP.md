# App Shell App Structure Checklist - P7: Sandbox Tail Cleanup

> Parent plan: [APP_SHELL_APP_STRUCTURE_PLAN.md](../frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md)
> Prerequisite: [P6 - Guardrails Docs](./APP_SHELL_APP_STRUCTURE_CHECKLIST_P6_GUARDRAILS_DOCS.md)
> Status: **complete** | Started 2026-06-13 | Completed 2026-06-13. Scope was limited to the remaining low-confidence sandbox component candidates.

## Purpose

Finish the P3 sandbox component tail audit by resolving the remaining mobile and
status candidates in `apps/app-shell-app/src/sandbox/sandbox_components/`.

## 1. Re-Audit Tail Candidates | Effort: S | Risk: MED

- [x] Search for live importers of `MobileChatDemo.tsx`.
- [x] Search for live importers of `MobileChatInput.tsx`.
- [x] Search for live importers of `SystemStatusBar.tsx`.
- [x] Search for live importers of `TokenUsageCard.tsx`.
- [x] Confirm same-named Tech/workspace-ui files are separate copies, not
  importers of the App Shell sandbox files.

**Acceptance:** each deletion candidate has no live App Shell route/import
evidence.

## 2. Delete Confirmed Dead Files | Effort: S | Risk: MED

- [x] Delete `MobileChatDemo.tsx`.
- [x] Delete `MobileChatInput.tsx`.
- [x] Delete `SystemStatusBar.tsx`.
- [x] Delete `TokenUsageCard.tsx`.
- [x] Remove stale baseline entries that referenced the deleted
  `MobileChatDemo.tsx` sandbox alias.
- [x] Update `SANDBOX_COMPONENT_CLASSIFICATION.md`.

**Acceptance:** deleted files are gone, baseline references are cleaned, and the
classification records 34 current `.tsx` files.

## 3. Verify | Effort: S-M | Risk: MED

- [x] Re-run deleted-symbol/path searches.
- [x] Run `bun run --cwd apps/app-shell-app/src/app check-types`.
- [x] Run `bun run --cwd apps/app-shell-app/src/app build`.
- [x] Run `node design_system/scripts/check-app-component-boundaries.mjs`.
- [x] Run `bun run check:repo-structure`.
- [x] Run scoped `git diff --check`.

**Acceptance:** no stale live references remain, App Shell typecheck exits 0,
component boundaries pass, and repo structure exits 0.

## P7 Evidence

- [x] Importer proof: broad source search found no live App Shell importers of
  the four deleted sandbox files. Remaining matches are separate Tech
  components, the workspace-ui `SystemStatusBar`, checklist/classification docs,
  or baseline entries cleaned in this pass.
- [x] Deleted files: `MobileChatDemo.tsx`, `MobileChatInput.tsx`,
  `SystemStatusBar.tsx`, and `TokenUsageCard.tsx` were removed from
  `apps/app-shell-app/src/sandbox/sandbox_components/`.
- [x] Baseline cleanup: removed the stale `MobileChatDemo.tsx` entries from
  `apps/app-shell-app/platform-ops/scripts/quality/app-service-boundary-baseline.json`
  and `services/App-Shell/app-shell-guards/cross-app-dependency-baseline.json`.
- [x] Verification: deleted-path search exits 1 with no matches for the App
  Shell sandbox paths; both edited baseline JSON files parse; `bun run --cwd
  apps/app-shell-app/src/app check-types`, `bun run --cwd
  apps/app-shell-app/src/app build`, `node
  design_system/scripts/check-app-component-boundaries.mjs`, `bun run
  check:repo-structure`, and scoped `git diff --check` all exit 0. The build
  exits 0 with 54/54 static routes and the known App Shell warnings still
  present. The post-build root `.turbo` cache was removed before the final
  structure rerun.
- [x] Broad guard note: `check-app-service-boundaries.mjs --fail-on-violations`
  and `check-cross-app-dependencies.mjs` were attempted after baseline cleanup,
  but both still fail on existing broad unapproved violations unrelated to the
  deleted sandbox files. They are not the acceptance gates for this scoped P7
  cleanup.
