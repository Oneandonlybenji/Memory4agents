# App Shell App Structure Checklist - P4: App Shell Check-Types Recovery

> Parent plan: [APP_SHELL_APP_STRUCTURE_PLAN.md](../frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md)
> Prerequisite: [P3 - Sandbox Dead Components](./APP_SHELL_APP_STRUCTURE_CHECKLIST_P3_SANDBOX_DEAD_COMPONENTS.md)
> Status: **complete** | Started 2026-06-13 | Completed 2026-06-13. Scope was limited to unblocking App Shell `check-types`.

## Purpose

Make `bun run --cwd apps/app-shell-app/src/app check-types` validate source again instead of failing
early on a stale type-root path.

## 1. Confirm The Type Root Blocker | Effort: S | Risk: LOW

- [x] Verify the failing `check-types` output.
- [x] Verify the configured `typeRoots` path.
- [x] Verify the actual app-local `node_modules/@types` location.

**Acceptance:** the blocker is a path/config mismatch, not missing source types caused by P3 deletions.

## 2. Fix Type Resolution | Effort: S | Risk: LOW

- [x] Remove or correct the stale `typeRoots` override in `apps/app-shell-app/src/app/tsconfig.json`.
- [x] Prefer the sibling app pattern unless App Shell has a documented reason to diverge.

**Acceptance:** TypeScript can resolve `node`, `react`, and `react-dom` type packages from the app install.

## 3. Verify | Effort: S-M | Risk: MED

- [x] Run `bun run --cwd apps/app-shell-app/src/app check-types`.
- [x] Run `bun run --cwd apps/app-shell-app/src/app build`.
- [x] Run `bun run check:repo-structure`.
- [x] Update the parent plan and prior checklist evidence if the blocker is closed.

**Acceptance:** App Shell `check-types` exits 0, the build exits 0, and structure check exits 0.

## P4 Evidence

- [x] Blocker proof: the stale `typeRoots` override in
  `apps/app-shell-app/src/app/tsconfig.json` pointed TypeScript at
  `../../node_modules/@types`, which resolves from the app tsconfig to missing
  `apps/app-shell-app/node_modules/@types`. The installed app-local type
  packages are under
  `apps/app-shell-app/src/app/node_modules/@types/{node,react,react-dom}`.
- [x] Fix: removed the stale `typeRoots` override, mirrored the app resolver into
  TypeScript `paths` for sandbox/workspace-ui/product-contracts/dependency
  packages, added three CRM compatibility shims for shared workspace-ui
  components, and fixed the strict source errors that surfaced after TypeScript
  advanced past the original resolution blocker.
- [x] Verification: `bun run --cwd apps/app-shell-app/src/app check-types` exits
  0; `bun run --cwd apps/app-shell-app/src/app build` exits 0 with 54/54 static
  routes generated and the known App Shell warnings still present; `bun run
  check:repo-structure` exits 0 after removing the generated root `.turbo`
  cache, with only the known 2384 baseline violations reported.
