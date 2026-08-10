


# Build Script Review: Root `build` Should Include All Apps + Services

## What changed
- Updated root script in `package.json`:
  - `build` now maps to `bun --no-install scripts/dev/run-root-build.mjs --scope all`
  - This replaces the previous `--scope full` behavior that only covered the 4-unit profile (`front-end`, `shell`, `crm`, `backend`).

## Why `--scope all` is required
- `full` profile is defined as a promoted stack subset (4 units), not every managed unit.
- `all` profile is defined as `ALL_PROFILE_UNIT_IDS` in `scripts/dev/dev-stack-config.mjs` and includes managed apps + services.

## Review checklist
- [x] Confirm `scripts/dev/dev-stack-config.mjs` profile definitions:
  - `STACK_PROFILES.full` is a reduced scope.
  - `STACK_PROFILES.all` is the complete managed stack.
- [x] Confirm root default build entrypoint points to `run-root-build.mjs` with `--scope all`.
- [x] Confirm `build:all` is wired to `--scope all` instead of reduced scope.
- [x] Run `bun run build -- --dry-run` and verify output plan includes all managed app/service targets.
- [ ] Run `bun run build` once in this workspace and confirm non-error completion.
- [x] Change `start` default scope to `--scope all` in [package.json](/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/61c89deb26ef1bcee12cc58831a1ce399044af77485fb2bb2b895ed7a21e99e0/package.json).
- [x] Run `bun run start -- --dry-run` and verify startup plan includes all managed units.
- [x] Change root `dev` defaults (`dev`, `dev:local`, `dev:fast`) to `--scope all` in [package.json](/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/61c89deb26ef1bcee12cc58831a1ce399044af77485fb2bb2b895ed7a21e99e0/package.json).
- [x] Run `bun run dev -- --dry-run` and verify all managed units startup flow is selected.
- [ ] Confirm any constrained resources/environment limits are documented (`node`, `bun`, Java, turbo cache, required service ports).
- [x] Add a short runbook note in `launch/README.md` or team runbook explaining the difference between `build` and `build:full`.

## Optional follow-ups
- [ ] If `build` now takes too long locally, add a quick `bun run build:full` alias for common dev cycles.
- [ ] Add a CI guard to reject future accidental reversion of `package.json#build` back to `--scope full`.
- [ ] Consider keeping an explicit `start:full` alias for promoted stacks while default remains `all`.

## 2026-06-08 run notes

- [x] `bun run build -- --scope all` now resolves to the 14-unit stack.
- [x] `bun run build:all -- --dry-run` now resolves to `--scope all` (was incorrectly using `--scope full`).
- [x] `bun run start` and `bun run start:all` both resolve to all managed units.
- [x] `bun run dev` and related aliases still resolve to all managed units.
- [ ] `bun run build` does not complete due dependency resolution gaps:
  - Missing `@wa-aas` contract packages in build env (`@wa-aas/product-contracts`, `@wa-aas/platform-contracts`, `@wa-aas/customer-success-contracts`, `@wa-aas/legal-contracts`, etc.).
  - Missing external packages (`@tanstack/react-virtual`, `rxjs`, `sonner`, `@remix-run/router`, `chroma-js`, `react-dnd-touch-backend`, `next-themes`, ...).
  - `crm-tool` repeatedly logged `Waiting for another crm-tool Next build to finish...`, suggesting lock/process contention after failed module-resolution in sibling builds.
- [ ] `bun run start` still fails fast until all build artifacts exist (BUILD_ID checks): front-end built, but most app `.next/BUILD_ID` files are absent from earlier build failures.
