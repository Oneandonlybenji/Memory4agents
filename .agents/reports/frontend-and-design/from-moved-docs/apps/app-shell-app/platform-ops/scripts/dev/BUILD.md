# Bun Run Build

`bun run build` is the canonical root build entrypoint for local, CI, and release builds. It validates the runtime, resolves the requested stack scope through the platform-ops planner, then delegates to `build-workspace.mjs` so Turbo, Next, and Gradle targets are scheduled from one build plan.

Use this command from the repo root. The root script runs Bun with `--no-install`, so install dependencies first with `bun install --frozen-lockfile`.

## Quick Use

```sh
bun run build
bun run build -- --dry-run
bun run build -- --scope frontend
bun run build -- --scope backend
bun run build -- --scope profile:production
bun run build -- --scope all
bun run build -- --env ci --scope profile:production
bun run build -- --plain --scope frontend
```

`--dry-run` prints the resolved environment, Turbo filters, target packages, exclusions, cache mode, and delegated command without writing build output.

## What The Default Builds

`bun run build` defaults to:

```sh
bun run build -- --env local --scope all
```

The default root build covers every managed unit in the shared stack registry,
including the promoted production surface, transitional routed apps, sandbox-only
targets, backend, and model-management:

- `front-end`
- `app-shell-app`
- `chat-gateway`
- `crm-tool`
- `chat-app`
- `project-management`
- `customer-success`
- `finance-app`
- `creative-app`
- `product-app`
- `legal-app`
- `tech`
- `sandbox`
- `webApp`

When app targets are selected, the build runner executes public `front-end`
first, `app-shell-app` second, then batches the remaining selected app
workspaces in one concurrent Turbo phase.

Use `bun run build:full`, `bun run build:production`, or
`bun run build -- --scope full` when you only need the promoted
public Frontend/App-Shell/CRM/backend surface.

## Environments

Use `--env` to state why the build is running.

| Environment | Use For | Behavior |
| --- | --- | --- |
| `local` | developer builds | Runs local preflight and may exclude restricted backend/model-management work when local capabilities are unavailable. |
| `ci` | CI validation | Strict mode. Required backend/model-management targets fail clearly instead of being skipped. |
| `release` | release packaging | Same strict target behavior as CI, intended for deployable outputs. |

Root aliases map to those environments:

```sh
bun run build:local
bun run build:all
bun run build:full
bun run build:production
bun run build:all-apps
bun run build:legacy-full
bun run build:next
bun run build:ci
bun run build:linode
bun run build:frontend:ci
bun run build:backend:ci
```

`build:linode` explicitly targets `profile:production`. `build:ci` also targets
`profile:production`, first verifies the configured Linode/VPS can accept update
pushes over SSH, then pushes the passing build and runs the e2e suite against
the deployed origin.

For `bun run build:ci`, the deploy verification flow is:

1. `bun run preflight:linode --updates --probe-ssh`
2. `bun run push:linode:updates --local-jar`
3. `node scripts/testing/run-e2e-all.mjs` with `WA_AAS_E2E_NO_WEBSERVER=1`

The deployed e2e base URL is resolved from `--e2e-base-url`,
`WA_AAS_E2E_BASE_URL`, `PUBLIC_APP_ORIGIN`, `PUBLIC_APP_HOST`, or the private
`DEPLOY_CONFIG_FILE`/`deploy.local.sh`. Use `--build-only` to run only the CI
build when validating the planner locally, or `--skip-linode-preflight` only
when another job has already proven deploy SSH access.

`bun run start` defaults to the promoted `full` runtime surface. Use
`bun run start -- --scope all` only when you need to serve every managed runtime
after an exhaustive `bun run build`.

## Scopes

Use `--scope` to choose what gets built.

| Scope | Builds |
| --- | --- |
| `all` | Default root build. Every managed stack unit, including sandbox-only and model-management targets. |
| `full` | Optimized production surface: public frontend, shell, CRM, backend. |
| `frontend` | Promoted frontend surface: public frontend, shell, and CRM. |
| `backend` | Backend runtime only. |
| `packages` | Built shared package artifacts only. |
| `apps` | Managed app workspaces. |
| `services` | Managed service workspaces. |
| `profile:<name>` | Named stack profile from `dev-stack-config.mjs`. |
| `units:<ids>` | Explicit comma-separated stack unit ids. |

Common profiles:

```sh
bun run build -- --scope profile:production
bun run build -- --scope profile:crm
bun run build -- --scope profile:chat
bun run build -- --scope profile:finance
bun run build -- --scope profile:all-apps
bun run build -- --scope profile:legacy-full
bun run build -- --scope profile:next
bun run build -- --scope profile:model-management
```

Focused root aliases use the same planner:

```sh
bun run build:full
bun run build:production
bun run build:all-apps
bun run build:legacy-full
bun run build:next
bun run build:app-shell
bun run build:model-management
bun run build:front-end
bun run build:crm
bun run build:chat
bun run build:finance
bun run build:projects
bun run build:backend
bun run build:frontend
bun run build:packages
```

## Build Before Start

`bun run start` starts built artifacts. Build with the same scope and environment first.

```sh
bun run build
bun run start
```

```sh
bun run build -- --scope frontend
bun run start -- --scope frontend
```

```sh
bun run build -- --env ci --scope profile:production
bun run start -- --env ci --scope profile:production
```

If `start-workspace.mjs` finds missing artifacts, it prints the matching `bun run build` command for the selected scope.

## Local Development

Use `bun run dev` for normal local development. It prepares required shared artifacts and starts watchers, but it does not production-build every app before launching the dev stack.

Use `bun run build` when you need production-style artifacts for `bun run start`, CI parity, release checks, or a focused app/backend verification.

## Options

| Option | Meaning |
| --- | --- |
| `--prepare` | Run the prepare-only path instead of a full build. |
| `--wa-aas` | Include `@wa-aas/*` workspaces in the build. |
| `--skip-model-management` | Exclude model-management from this build. |
| `--skip-preflight` | Skip Bun/Node/Turbo prerequisite checks. |
| `--dry-run` | Print the resolved plan without executing it. |
| `--plain` | Suppress decorative terminal art. |

## Concurrency Baseline

The root build runner resolves Turbo concurrency from, in order:

1. An explicit `--concurrency <n>` argument.
2. `TURBO_BUILD_CONCURRENCY`.
3. `WA_AAS_BUILD_PROFILE` or `--build-profile`.
4. The local machine or CI runner CPU/memory baseline.

CI should use the default planner value unless the runner size changes. For
local tuning, prefer the named profiles over ad hoc values:

```sh
bun run build -- --build-profile local-light --dry-run
bun run build -- --build-profile local-safe --dry-run
bun run build -- --build-profile local-8-core --dry-run
```

The root dry-run prints the delegated command with the resolved concurrency, so
runner-size changes should be reviewed there before changing workflow defaults.

## Operational Notes

- Run full CI/release builds from a clean shell or CI runner without concurrent `bun run dev`, Next build, or Gradle build processes writing the same outputs.
- Mixed app+backend builds keep package/service cache writes enabled while app builds remain read-only.
- `roadmap/**` workspaces are planning artifacts and are hard-excluded from managed builds.
- Prefer root scopes and profiles over hand-written Turbo filter lists. The planner is the source of truth for local, CI, release, and platform-ops build behavior.

## Graph And Cache Inspection

Use these checks when changing `turbo.json`, workspace dependencies,
`dev-stack-config.mjs`, build profiles, or cache policy code:

```sh
bun run build -- --dry-run --scope profile:production
node_modules/.bin/turbo run build --dry-run=json --filter=app-shell-app
node_modules/.bin/turbo run build --graph=/tmp/wa-aas-build-graph.html --filter=app-shell-app
node_modules/.bin/turbo run build --summarize --filter=app-shell-app
```

The root dry-run is the required first check because it shows the resolved
scope, targets, exclusions, local cache path, remote cache write policy, and the
delegated `build-workspace.mjs` command. Use Turbo dry-run, graph, or summary
output after that when the task graph, package dependency graph, or cache inputs
are part of the change.

`bun run quality:build-cache-plan` is the automated gate for root build/dev/start
scope drift, CI cache wiring, Bun/Java version drift, Gradle fast/restricted
profile settings, and the expected dry-run target counts.

`bun run build:measure -- --dry-run` prints the build-time measurement command
set. Use `bun run build:measure -- --include-builds` from a clean local shell or
CI runner to record wall-clock timings under `apps/app-shell-app/.turbo/runtime/build-time-measurements/`.

`bun run build:cache-report -- --gradle-dry-run` captures representative Turbo
build output definitions, local output sizes, Next cache directories, and
Gradle configuration-cache/profile report paths without requiring a full
production build.

Cache policy should stay visible in plan output:

- Local builds without remote credentials use `--cache=local:rw`.
- Pull request CI with remote credentials uses remote read-only behavior.
- Trusted `main`/release CI can write to the remote cache.
- App-only build segments stay read-only so app outputs are not archived from
  local developer machines or untrusted PRs.
