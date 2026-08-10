# Bun + Turborepo Build Script Review

Date: 2026-06-30

Scope: root Bun scripts, Turbo configuration, and build planner behavior in `/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send`.

## Executive Finding

The repo is already using Turbo in the right broad role: the root Bun scripts are command coordinators, and Turbo is the package task runner/cache layer. That is a reasonable shape for this codebase because the build has Next app ordering, Gradle/Kotlin service work, model-management exceptions, cache trust policy, preflight checks, and start/dev parity requirements that raw `turbo run build` does not encode by itself.

The current risk is not "Bun wrapper vs Turbo." The risk is contract drift:

- Root docs and tests say `bun run build` defaults to `--scope all`.
- The current root `package.json` maps `build` to `--scope profile:legacy-full`.
- The focused `run-root-build` tests fail today because they still expect `--scope all` and a hardcoded `--concurrency 8`, while this machine resolves concurrency to `6`.

## Current Shape

- Root scripts are Bun-first and guarded with `--no-install`, which is good for reproducible build execution after an explicit install.
- `packageManager` is pinned to `bun@1.3.14`.
- The root workspace list is explicit, but large: 221 discovered `package.json` files in app/service/library/design-system areas.
- Root `build`, `build:all`, `build:full`, `build:ci`, `build:backend`, `build:frontend`, and `build:services` all delegate to `scripts/dev/run-root-build.mjs`.
- Root `lint`, `check-types`, and `test` delegate directly through `scripts/dev/run-turbo-task.mjs`.
- `turbo.json` defines `build`, `build:ci`, `lint`, `check-types`, `test`, `dev`, `start`, and `start:ci`.
- Local Turbo cache is centralized outside the repo at `/tmp/wa-aas-turbo/<checkout-hash>/cache`, with logs under `apps/app-shell-app/.turbo/runtime/logs`.
- Remote cache env keys are recognized (`TURBO_TOKEN`, `TURBO_TEAM`, `TURBO_API`, `TURBO_REMOTE_ONLY`), and writes are restricted to trusted CI/release contexts.

## Dry-Run Evidence

`bun run build -- --dry-run` currently reports:

- Scope: `profile:legacy-full`
- Targets: `server-launcher`, all app workspaces including `front-end` and `customer-success-app`, `mobile-app`, `chat-gateway`, `model-management`, and `webApp`
- Command: `bun --no-install scripts/dev/build-workspace.mjs build --env local --scope profile:legacy-full --concurrency 6`

`bun run build:all -- --dry-run` currently reports:

- Scope: `all`
- Targets: `app-shell-app`, `chat-app`, `crm-app`, `project-management-app`, `finance-app`, `creative-app`, `product-app`, `legal-app`, `tech-app`, `game-app`, `chat-gateway`, `model-management`, `webApp`
- Command: `bun --no-install scripts/dev/build-workspace.mjs build --env local --scope all --concurrency 6`

`bun run build:services -- --dry-run` currently reports:

- Scope: `services`
- Targets: `chat-gateway`, `model-management`, `webApp`
- Command: `bun --no-install scripts/dev/build-workspace.mjs build --env local --scope services --concurrency 6`

## What Is Good

1. Keep Bun as the root command surface.

   This is appropriate because the repo is Bun-managed, the lockfile is Bun, and the package manager is pinned. Developers should keep using `bun run build`, not hand-run `turbo run build`, for root workflows.

2. Keep Turbo as the task graph/cache engine.

   `build-workspace.mjs` still invokes Turbo for most workspace builds. That preserves dependency ordering (`dependsOn: ["^build"]`), filters, task output caching, and shared log handling.

3. Keep custom root orchestration for this repo's special cases.

   The build planner does work Turbo should not own alone here: preflight checks, local socket/network handling, model-management direct Gradle execution, Next app phase ordering, suspicious placeholder build detection, and cache write policy.

4. Keep `dev` and `start` non-cacheable/persistent in Turbo.

   That matches Turbo's intended shape for long-lived processes.

5. Keep app/package-specific `turbo.json` overrides.

   Next apps correctly override outputs from their workspace location to the real `.next` location. Gradle-backed packages also declare build output directories instead of relying only on the root `dist/**` default.

## Best-Practice Gaps

1. Fix the root command contract drift first.

   Decide whether canonical `bun run build` should mean `--scope all` or `--scope profile:legacy-full`. Then align:

   - root `package.json`
   - `README.md`
   - `launch/README.md`
   - `services/App-Shell/platform-ops/scripts/dev/README.md`
   - `run-root-build.test.ts`
   - any root command alias inventories

   Recommended direction: use `bun run build` for the default managed production/local stack and expose exhaustive transitional coverage as an explicit alias, for example `build:legacy-full` or `build:exhaustive`. If the team wants "all means all managed and legacy," rename the narrower `all` profile to avoid ambiguity.

2. Stop hardcoding machine-dependent default concurrency in tests.

   `run-root-build.test.ts` expects `--concurrency 8`, but the current machine resolves `6`. Tests should inject a fake CPU/memory profile, set `TURBO_BUILD_CONCURRENCY`, or assert the option exists instead of asserting the host-dependent default.

3. Make root `turbo.json` outputs more explicit.

   Root `build`/`build:ci` outputs are only `dist/**`; package overrides cover some major cases, but any workspace without a package-level override and non-`dist` output will be under-cached or misrepresented. Add package-level overrides for every non-`dist` builder, or broaden root outputs carefully with exclusions:

   - Next: `.next/**`, excluding `.next/cache/**`
   - Gradle/Kotlin: `build/classes/**`, `build/generated/**`, `build/libs/**`, `build/resources/**`, excluding reports/tmp/test outputs
   - Static sites/packages: `dist/**`

4. Avoid `--env-mode=loose` as the permanent default.

   It is understandable while the repo is still normalizing env contracts, but Turbo best practice is to declare task-affecting env vars in `globalEnv`/task env and pass through runtime-only secrets separately. Keep `--env-mode=loose` only where the wrapped toolchain truly requires it, and add a cleanup checklist for the env vars that still need explicit ownership.

5. Keep using root scope/profile names instead of handwritten Turbo filters, but make names less ambiguous.

   Today `all`, `full`, `legacy-full`, `all-apps`, `frontend`, `backend`, and `production` overlap. The code handles this, but humans will misread it. Best practice is intent-named aliases:

   - `build:production`
   - `build:local`
   - `build:apps`
   - `build:services`
   - `build:exhaustive`

6. Make `build-workspace.mjs` print phase-level Turbo commands in dry-run mode.

   `run-root-build.mjs --dry-run` prints the delegated planner command and target list, but not the actual phase commands (`front-end`, `app-shell`, `remaining-apps`, `non-app`, isolated service). For a custom wrapper around Turbo, dry-run should reveal exactly what Turbo will execute.

7. Add a small "Turbo boundaries" ADR.

   The repo should state that Turbo owns package graph execution and cache metadata, while Bun wrappers own repo policy: profiles, preflight, app ordering, lock cleanup, runtime/start parity, and deployment post-steps. That prevents future scripts from adding a second competing planner.

## Recommended Cleanup Order

1. Resolve the `build` default contract (`all` vs `legacy-full`) and update tests/docs together.
2. Make default concurrency tests deterministic.
3. Add or audit package-level `turbo.json` outputs for every workspace with a `build` script.
4. Add phase-level dry-run output to `build-workspace.mjs`.
5. Reduce `--env-mode=loose` by moving task-affecting vars into Turbo config.
6. Add a one-page ADR documenting the Bun wrapper/Turbo responsibility split.

## Verification Run

Commands run during review:

- `bun run build -- --dry-run`
- `bun run build:all -- --dry-run`
- `bun run build:services -- --dry-run`
- `bun run check-types -- --dry-run`
- `bun run test -- --dry-run`
- `bun test services/App-Shell/platform-ops/scripts/dev/run-root-build.test.ts` - failed: 6 stale expectations around concurrency and `build` alias
- `bun test services/App-Shell/platform-ops/scripts/dev/build-workspace.test.mjs services/App-Shell/platform-ops/scripts/dev/run-turbo-task.test.ts services/App-Shell/platform-ops/scripts/dev/turbo-runner.test.ts` - passed: 17 tests
- `bun --version` - `1.3.14`
- `turbo --version` - `2.9.9`

## References

- Turborepo task configuration and `turbo.json`: https://turborepo.com/docs/crafting-your-repository/configuring-tasks
- Turborepo configuration reference: https://turborepo.com/docs/reference/configuration
- Turborepo run reference: https://turborepo.com/docs/reference/run
- Bun workspaces: https://bun.sh/docs/pm/workspaces
