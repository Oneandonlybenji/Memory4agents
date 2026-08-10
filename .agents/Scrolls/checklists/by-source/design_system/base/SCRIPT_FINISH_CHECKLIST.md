<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# Script Finish Checklist

Last updated: 2026-06-02

## Completed In The Latest Pass

- Fixed shell and CRM design-system stylesheet drift and verified the `units:shell,crm` build passes.
- Synced `bun.lock` so Turbo sees `@wa-aas/workspace-ui`; the previous transitive-closure warning is gone.
- Hardened `apps/app-shell-next/scripts/run-next.mjs` for WSL `/mnt/a` package `node_modules` restore failures.
- Fixed backend Kotlin compile drift in `CreativeWriteService.kt` and `CheckoutService.kt`.
- Verified focused route/style/CRM tests: 19 passing tests.
- Verified focused backend build: `units:backend` passes.
- Confirmed no active build, dev, start, Turbo, Gradle, or Next processes were left running.

## Remaining Script Work

- [ ] Run one clean full `bun run build` after the dirty worktree and package changes are settled.
- [ ] Run `bun run dev` and confirm the full stack reaches ready state.
- [ ] Run `bun run start` after the full build and smoke `/`, `/launchpad`, CRM, and backend health.
- [ ] Add test coverage for `run-next.mjs` package `node_modules` hide/restore behavior, especially failed rename plus copy fallback.
- [ ] Fix the recurring `Turbo completed tasks but did not exit after 5000ms` behavior instead of relying on forced timeout cleanup.
- [ ] Make backend KSP cleanup proactive or faster; it now recovers, but it still wastes minutes failing once before retry.
- [ ] Decide and commit the workspace package state: `bun.lock`, `package.json`, `bunfig.toml`, and untracked `@wa-aas/workspace-ui` and app package manifests.
- [ ] Add or formally own the untracked backend Kotlin files needed for successful backend compile.
- [ ] After package and generated-artifact drift is resolved, rerun `quality:shell`, `quality:packages`, `quality:package-build-policy`, and repo structure checks.

## Current Script Risks

- The worktree is still dirty, so broad quality gates should not be treated as authoritative until package and generated-artifact drift are resolved.
- Turbo task execution succeeds for scoped builds, but the wrapper still needs a timeout cleanup because Turbo sometimes does not exit promptly after successful tasks.
- Backend KSP output can still start from stale generated state; the script recovers, but the recovery path is expensive.
