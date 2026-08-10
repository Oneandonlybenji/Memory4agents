# Bun Run Dev

`bun run dev` is the root entrypoint for local development. It orchestrates preflight checks, workspace preparation, and startup for the selected stack profile.

In this repository, `bun run dev` passes `--scope full --frontend-fallback auto`, so it starts the promoted public frontend, App Shell, CRM, and backend surface. Use `bun run dev:all` when you need every managed unit. If backend Docker dependencies are unavailable, it starts the frontend stack automatically in degraded mode.

## Quick start

```sh
bun run dev
bun run dev -- --dry-run
bun run dev:all -- --dry-run
bun run dev:all -- --open
bun run dev:all-apps -- --open
bun run dev:apps:all -- --open
bun run dev:production -- --dry-run
bun run dev -- --profile app-shell --skip-build
bun run dev -- --services
bun run dev -- --apps
bun run dev -- --frontend-fallback auto
```

The wrapper runs `bun run` with `--no-install`, so install dependencies first with `bun install` or `bun install --frozen-lockfile`.

## Core modes

Use one of:

- Default mode: promoted full stack, ordered public frontend, App Shell, CRM, then backend.
- `bun run dev:all`: all managed units, including routed product apps, sandbox, backend, and model-management.
- `bun run dev:production` / `bun run dev:full`: promoted production surface, matching the default full-stack intent.
- `bun run dev:all-apps`: public frontend, App Shell, every non-sandbox routed app, and backend.
- `bun run dev:legacy-full`: every routed app plus sandbox-only and model-management units.
- `bun run dev:next`: public frontend, App Shell, and every Next-based routed app.
- `bun run dev:app-shell`, `bun run dev:crm-frontend`, `bun run dev:model-management`: focused root-managed profiles for common non-app scopes.
- `--profile <name>`: start one managed profile (`app-shell`, `full`, `production`, `all-apps`, `all`, `legacy-full`, `next`, `frontend`, `crm-frontend`, `backend`, `model-management`, or any routed app id).
- `--scope <full|apps/frontend|services/backend>`: coarse startup scope.
- `--services`: backend-only flow.
- `--apps` / `--frontend-only`: frontend/app-only flow.
- `--backend-only`: backend-only alias for the backend-only flow.

## Useful options

```text
--open               Open managed URLs in your default browser after startup
--skip-build         Skip the prepare step before startup
--skip-preflight     Skip Bun/Node/Turbo prerequisite checks
--skip-start         Skip managed process startup (prepare still runs unless --skip-build)
--skip-port-binding-check
                     Skip local socket listener verification before startup.
                     In socket-restricted environments, startup auto-enables
                     `--skip-start` unless this check is explicitly skipped.
--build-profile      local-light | local-safe | local-8-core
                     Tune prepare concurrency. Use local-light for Windows-backed
                     `/mnt/<drive>` checkouts or flaky Next build locks.
--degrade-noncritical-builds
                     Profile launches only: keep critical units fatal, but mark
                     non-critical unit prepare failures degraded and continue.
--critical-profile   Critical profile used by --degrade-noncritical-builds.
                     Defaults to full.
--frontend-fallback  auto | never  (for full-stack only)
--verbose            Show resolved filters, cache paths, and child commands
--plain              Remove decorative terminal art from status output
--dry-run            Print resolved command without executing
--help / -h          Show full help
```

Optional environment variable:

- `WA_AAS_DEV_FRONTEND_FALLBACK=auto` enables automatic `frontend` fallback when invoking scripts directly.
- `WA_AAS_SKIP_START=true` skips managed stack process startup while keeping prepare/validation behavior.
- `WA_AAS_SKIP_PORT_BINDING_CHECK=true` skips local socket listener verification before startup.
- `WA_AAS_DEV_DEGRADE_NONCRITICAL_BUILDS=true` enables optional profile build degradation for direct profile launches.

## Desktop launcher contract

The Electron server launcher defaults to the `full` launcher profile: public Frontend, App Shell, CRM, and backend. That is the dependable button path and the critical profile for operator launches.

The launcher profile picker also exposes `all-apps` for exhaustive verification. In that mode the desktop app invokes root dev with `--build-profile local-light --degrade-noncritical-builds --critical-profile full`, so a failed optional routed app is reported as degraded and excluded from the managed-stack handoff while the critical `full` units can still start.

`local-light` is the documented low-concurrency launcher build profile for `/mnt/<drive>` and other Windows-backed WSL checkouts. Override with `WA_AAS_LAUNCHER_BUILD_PROFILE=local-safe` or `WA_AAS_LAUNCHER_BUILD_PROFILE=local-8-core` only when the checkout and machine can tolerate more concurrent Next build work.

## Docker and port prerequisites

For Windows/WSL operator runs, enable Docker Desktop -> Settings -> Resources -> WSL Integration for the active distro. If `docker` or `bun` is not on `PATH`, set `DOCKER_EXECUTABLE` or `BUN_EXECUTABLE` before launching.

Before compose startup, root dev reports occupied platform ports such as `5432`, `5435`, `6379`, `9092`, `8082`, `9644`, `9000`, and `9001`. To inspect a suspected owner manually:

```sh
ss -ltnp 'sport = :5432'
ss -ltnp 'sport = :5435'
```

Rootless Docker can leave orphaned `pasta` or `pasta.avx2` host port-forwarders after containers are removed. Recovery is manual: only stop or kill a listener after verifying that exact Docker port-forwarder pattern and confirming it is not an unrelated user process.

## Recommended flows

- Start every managed unit and open each managed URL in browser:
  - `bun run dev:all -- --open`
- Start every routed app without sandbox-only/model-management units:
  - `bun run dev:all-apps -- --open`
  - `bun run dev:apps:all -- --open`
- App-scoped focused flow:
  - `bun run dev -- --profile app-shell`
  - `bun run dev:chat`
- Frontend-only work:
  - `bun run dev -- --apps`
  - `bun run dev:frontend`
- Backend-only work:
  - `bun run dev -- --services`
  - `bun run dev:backend`

## Notes

- `bun run dev` and `bun run dev:stack` automatically switch to `--skip-start` in socket-restricted environments
  unless `--skip-port-binding-check` is set.
- `bun run dev`, `bun run dev:all`, and `bun run dev:apps:all` default to opening nothing until startup succeeds.
- Selected frontend app processes start in deterministic order: public `front-end` first, App Shell second, selected product apps next, and `sandbox` last among apps.
- In Docker-hostile or socket-restricted environments, backend-dependent profiles can fail with dependency/port errors unless `SKIP_DOCKER_DEPS=true` is set for a remote-backed workflow.
- `bun run dev` now passes `--scope full --frontend-fallback auto` by default, so full-stack fallback lands in frontend-only mode automatically when Docker dependencies are unavailable.
- For startup failures, use `bun run dev:doctor` and `bun run dev:ports:clear` from your local shell.

## Related scripts

- [`README.md`](README.md)
- [`BUILD.md`](BUILD.md)
- `bun run dev:focus`
- `bun run dev:stack`
- `bun run dev:all`
