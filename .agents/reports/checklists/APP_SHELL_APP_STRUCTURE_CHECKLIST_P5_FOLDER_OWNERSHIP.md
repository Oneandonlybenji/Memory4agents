any# App Shell App Structure Checklist - P5: Folder Ownership Map

> Parent plan: [APP_SHELL_APP_STRUCTURE_PLAN.md](../frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md)
> Prerequisite: [P4 - App Shell Check-Types Recovery](./APP_SHELL_APP_STRUCTURE_CHECKLIST_P4_APP_SHELL_CHECK_TYPES.md)
> Status: **complete** | Started 2026-06-13 | Completed 2026-06-13. Scope was limited to documenting folder ownership before any physical moves.

## Purpose

Close the first safe slice of Phase 4 by mapping `apps/app-shell-app` top-level
ownership against `module-catalog.yml` and the actual symlink/reference layout.
No source directories are moved in this pass.

## 1. Confirm Catalog Anchors | Effort: S | Risk: LOW

- [x] Verify `module-catalog.yml` entries for `app-shell-app`, `mobile-app`,
  `app-shell-platform-ops`, `database-platform`, and `ui-kit`.
- [x] Verify the catalog's merged sandbox note still points to the App Shell
  `/sandbox` segment and `src/sandbox` tree.
- [x] Verify `services/App-Shell/platform-ops` resolves to
  `apps/app-shell-app/platform-ops`.
- [x] Verify co-located directories without direct catalog entries are not
  marked ready to move.

**Acceptance:** every move recommendation is grounded in a current catalog or
runtime reference, not only directory naming.

## 2. Update Ownership Docs | Effort: S | Risk: LOW

- [x] Update `apps/app-shell-app/STRUCTURE_OWNERSHIP.md` with catalog evidence,
  move readiness, and generated-output handling.
- [x] Update `apps/app-shell-app/README.md` so the manual gates include the now
  recovered App Shell `check-types` command.
- [x] Update the parent structure plan with P5 status and evidence.

**Acceptance:** future folder moves have a truthful source-of-record for owner,
catalog anchor, and required verification.

## 3. Verify | Effort: S | Risk: LOW

- [x] Run `bun run --cwd apps/app-shell-app/src/app check-types`.
- [x] Run `bun run check:repo-structure`.
- [x] Run a scoped `git diff --check` over the updated docs and touched App Shell
  structure artifacts.

**Acceptance:** docs-only ownership work keeps the App Shell type gate and repo
structure gate green.

## P5 Evidence

- [x] Catalog proof: `module-catalog.yml` identifies `apps/app-shell-app` as the
  promoted `app-shell-app`, `apps/app-shell-app/mobile-app/src/app` as a
  transitional `mobile-app`, `services/App-Shell/platform-ops` as
  `app-shell-platform-ops`, `apps/app-shell-app/platform-ops/scripts/db` as
  `database-platform`, and `design_system/base/mirrored-components` as
  experimental `ui-kit`. The sandbox entry remains a comment documenting that
  Tools/Sandbox was merged into App Shell under `src/app/sandbox` and
  `src/sandbox`.
- [x] Symlink proof: `services/App-Shell/platform-ops` is a symlink to
  `../../apps/app-shell-app/platform-ops`, so the app-local directory is the
  backing source for the cataloged service path in this checkout.
- [x] Move decision: no physical moves were executed. `content/`, `db/`,
  `schema_shell/`, `model-inventory/`, `desktop/`, `sandbox-apps/`,
  `shell_pages/`, and the empty `contracts/` placeholder remain documented as
  co-located or transitional until a later owner-specific move updates aliases,
  scripts, compose mounts, and gates in the same change.
- [x] Verification: `bun run --cwd apps/app-shell-app/src/app check-types` exits
  0; `bun run check:repo-structure` exits 0 with only the known 2384 baseline
  violations; scoped `git diff --check` exits 0.
