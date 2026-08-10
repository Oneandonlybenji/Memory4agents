---
name: wa-aas-root-scripts
description: Triage WA-AAS root `bun run build`, `dev`, `dev:all`, `start`, or `server` failures by checking the real root planners, scope definitions, cache/lock state, and host-specific blockers before patching.
when_to_use: When a root bun script (build/dev/dev:all/start/server) fails or hangs — before patching, check planners, scope defs, cache/lock state, and host blockers.
verified: 2026-07-24
---

# WA-AAS Root Scripts

## When to use

Use this for WA-AAS root Bun script problems where the user names `bun run build`, `bun run dev`, `bun run dev:all`, `bun run start`, or `bun run server`, or asks for those commands to “work as intended”, “end to end”, or “with no errors”.

Non-goals:
1. Do not use this for leaf-app-only issues unless the root planner routes there.
2. Do not assume a leaf command proves the root wrapper is fixed.

## Inputs / context to gather

1. Confirm the checkout path: `/mnt/a/...` vs `/mnt/wsl/docker-desktop-bind-mounts/...`.
2. Read the root `package.json` script entries for `build`, `dev`, `dev:all`, `start`, `server`, and any profile aliases.
3. Read the relevant planner files before editing:
   - `scripts/dev/run-root-build.mjs` or `apps/app-shell-app/platform-ops/scripts/dev/build-workspace.mjs`
   - `scripts/dev/build-workspace.mjs` or `apps/app-shell-app/platform-ops/scripts/dev/build-workspace.mjs`
   - `scripts/dev/run-root-dev.mjs`
   - `scripts/dev/dev-session.mjs`
   - `scripts/dev/start-workspace.mjs` or `apps/app-shell-app/platform-ops/scripts/dev/start-workspace.mjs`
   - `scripts/dev/run-root-server.mjs` or `apps/app-shell-app/platform-ops/scripts/dev/run-root-server.mjs` when the ask mentions `server`
   - `services/App-Shell/platform-ops/scripts/dev/dev-stack-config.mjs` or `apps/app-shell-app/platform-ops/scripts/dev/dev-stack-config.mjs`
4. Inspect current lock/cache state when the symptom looks like a hang:
   - `apps/*/.turbo/next-build-script.lock`
   - `apps/*/.next/lock`
   - `apps/*/.next/cache`

## Procedure

1. Reproduce the exact root command first.
   - Use the named root command, not a narrowed leaf command.
   - Prefer dry-run or skip-start variants where available to learn planner shape fast.
2. Map the scope to the intended units.
   - For `build`, inspect target selection in `build-workspace.mjs`.
   - For `dev` / `dev:all` / `start` / `server`, inspect scope/profile definitions in `dev-stack-config.mjs`.
3. Separate planner bugs from environment blockers.
   - Planner bug examples: wrong cwd for shell, stale path in config, wrong scope default, concurrency cap, wrong cache path.
   - Environment blocker examples: Docker socket denied, Windows-side port ownership, restricted local sockets, `/mnt/wsl/...` trace-root issues.
4. For `build` failures:
   - Check the first real failing workspace, not warning spam.
   - If the checkout is under `/mnt/wsl/...`, inspect Next trace-root handling.
   - In `/59a2...`, verify whether `apps/app-shell-app/next.config.ts` is delegating to `src/app/next.config.ts`; patch the source config if App Shell manifest/page-data collection is failing.
   - If `bun install --frozen-lockfile` fails with workspace `NOENT`, inspect ghost workspace entries such as `apps/customer-success-app` before assuming dependencies are missing.
   - Verify whether the failure is app-only or also affects `chat-gateway`, `model-management`, or `webApp`.
5. For `dev` / `dev:all` failures:
   - Compare root `package.json` aliases against the launcher contract before chasing runtime bugs; missing aliases like `dev:backend:deps` can be the first blocker.
   - Clean stale Next locks if present.
   - Use `bun run dev -- --skip-start --dry-run` and `bun test apps/app-shell-app/platform-ops/scripts/dev/run-root-dev.test.ts` to verify alias coverage and startup-plan shape.
   - Verify the shell workspace dir resolves to `apps/app-shell-next/src/app`.
   - Check whether `dev:all` is incorrectly production-building apps before start.
6. For `start` failures:
   - Confirm root `start` uses `--scope full`, not `--scope all`.
   - Distinguish build-plan parity errors from later Docker/runtime errors.
7. For `server` failures:
   - Inspect the actual `server` entrypoint first. Some checkouts still wrap `build && start`, while others now use a dedicated `run-root-server.mjs` coordinator with its own dry-run plan.
   - If the checkout has a dedicated server planner, verify `bun run server -- --dry-run` before treating it as a generic build/start wrapper.
   - Check for workspace-enumeration failures first: stale dirs like `apps/customer-success-app` and stale filters like `front-end` / `customer-success` can abort the wrapper before real app code runs.
   - Use planner-focused proof in this order: focused tests, `bun run start -- --dry-run`, `bun run build -- --dry-run`, then a live `bun run server` rerun.
8. Re-run the closest authoritative verification:
   - `bun run build`
   - `bun run build -- --services`
   - `bun run dev -- --dry-run`
   - `bun run dev -- --skip-start`
   - `bun run dev:all -- --dry-run`
   - `bun run dev:all -- --skip-start`
   - `bun run start`
   - `bun run server`

## Efficiency plan

1. Read planner files before wide repo scans.
2. Use dry-run and skip-start variants first to learn phase shape without waiting for full process trees.
3. Check only the first true failing workspace or first parity blocker before chasing secondary errors.
4. Cache these facts once found:
   - shell workspace dir
   - current root scope defaults
   - active cache paths
   - whether 3010 is owned by Docker/Windows host
5. Stop once the root command or the exact blocking layer is proven with one authoritative rerun.

## Pitfalls and fixes

- Symptom: `build` fails on `/mnt/wsl/...` with trace or mkdir issues.
  - Likely cause: Next `outputFileTracingRoot` / standalone path handling under bind mounts.
  - Fix: inspect shared Next config and normalize trace root before chasing app code.

- Symptom: `dev` appears hung in prepare.
  - Likely cause: stale `.turbo/next-build-script.lock` or `.next/lock`, or wrong shell cwd.
  - Fix: clean stale locks, confirm shell runs from `apps/app-shell-next/src/app`, and if the lock PID is not visible in the sandbox inspect host-side ownership because `/mnt/wsl/...` bind mounts can hide the real owner.

- Symptom: `dev:all` spends too long building apps before startup.
  - Likely cause: planner is reusing production-build prep.
  - Fix: prepare packages/backend prerequisites only, then start managed units.

- Symptom: `start` fails on missing targets before Docker is even relevant.
  - Likely cause: wrong default scope or build-plan parity mismatch.
  - Fix: verify `--scope full` and inspect `dev-stack-config.mjs`.

- Symptom: `server` fails on `ENOENT` during workspace scanning or `unknown workspace filter(s)`.
  - Likely cause: stale workspace paths or scope names in planner config.
  - Fix: make directory enumeration resilient to `ENOENT` / `ENOTDIR`, then realign scope filters to the actual checkout contents before touching app code.

- Symptom: `server` seems to "do the wrong thing" even though `build` and `start` both work.
  - Likely cause: the checkout now has a dedicated `run-root-server.mjs` plan surface, but docs/tests/package aliases are out of sync.
  - Fix: update `package.json`, the planner tests, `check-build-time-plan.mjs`, and `root-script-matrix.mjs` together, then prove with `bun run server -- --dry-run`.

- Symptom: port `3010` looks blocked but WSL tools cannot find a listener.
  - Likely cause: Docker/Windows host owns the port.
  - Fix: check Docker containers and host-side ownership instead of only Linux listeners.

## Verification checklist

1. The exact root command named by the user was re-run or dry-run verified.
2. Scope/profile behavior was checked in planner source, not inferred from memory.
3. The first true blocker was identified as planner/config vs environment/runtime.
4. Any lock/cache/path cleanup was followed by a rerun.
5. Final notes distinguish what is fixed from what remains environment-specific.
