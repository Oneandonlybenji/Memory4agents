# Bun Run Build

`bun run build` is the root build entrypoint for this monorepo. It validates runtime requirements, resolves the requested scope through the same managed-stack planner as `start`/`dev`, and then delegates to `build-workspace.mjs` to run Turbo builds.

## Quick start

```sh
bun run build
bun run build -- --dry-run
bun run build -- --scope all
bun run build:full
bun run build:production
bun run build:all-apps
bun run build:legacy-full
bun run build:next
bun run build -- --scope profile:all-apps
bun run build -- --env ci --scope profile:production
bun run build -- --prepare --scope packages
```

The wrapper runs Bun with `--no-install`, so install dependencies first with `bun install` or `bun install --frozen-lockfile`.

## Core options

```text
--env <local|ci|release>   Select runtime mode (defaults to local)
--scope <all|full|frontend|backend|packages|apps|services|profile:<name>|units:<ids>>
--services                 Shortcut for `--scope services`
--apps                     Shortcut for `--scope apps`
--prepare                  Run prepare-only path instead of a full build
--wa-aas                   Include @wa-aas/* workspaces in the build
--skip-model-management     Exclude model-management workspace from local build
--skip-preflight           Skip Bun/Node/Turbo prerequisite checks
--plain                    Suppress decorative terminal art
--dry-run                  Print the resolved build plan without executing
--help / -h                Show full help
```

Scope guidance:

- `all` (default): all managed units (including sandbox/model-management targets).
- `full`: public frontend, shell, CRM, and backend production surface (`front-end`, `app-shell-app`, `crm-tool`, `chat-gateway`).
- `frontend`: public frontend + shell + promoted routed frontend runtime (`front-end`, `app-shell-app`, `crm-tool`).
- `backend`: backend-only build (`chat-gateway`).
- `apps`: all managed app build targets.
- `services`: managed services build targets.
- `packages`: only shared built-package artifacts.
- `profile:<name>`: any named profile from `dev-stack-config.mjs` (`profile:app-shell`, `profile:full`, `profile:production`, `profile:all-apps`, `profile:all`, `profile:legacy-full`, `profile:next`, `profile:frontend`, `profile:crm-frontend`, `profile:backend`, `profile:model-management`, or any routed app id).
- `units:<ids>`: explicit comma-separated unit ids (for example `units:shell,chat`).

## Recommended flows

- Build every managed unit:
  - `bun run build`
  - `bun run build -- --scope all`
- Build the promoted local stack:
  - `bun run build:full`
  - `bun run build:production`
  - `bun run build -- --scope full`
- Build every non-sandbox routed app with backend:
  - `bun run build:all-apps`
  - `bun run build -- --scope profile:all-apps`
- Build every Next routed app:
  - `bun run build:next`
- Build every managed unit when you need a full workspace refresh:
  - `bun run build -- --scope all`
- Keep CI/release builds strict and explicit:
  - `bun run build -- --env ci --scope profile:production`
  - `bun run build -- --env release --scope profile:production`
- Build artifacts for default start parity checks:
  - `bun run build -- --scope apps`
  - then `bun run start`
- Validate plan without doing work:
  - `bun run build -- --dry-run`
  - `bun run build -- --scope all --dry-run`

## Notes

- `local` builds may omit restricted Gradle workspaces when local network/sockets are unavailable.
- `ci` and `release` builds are strict and fail fast for restricted or missing required targets.
- `build-workspace.mjs` enforces artifact coverage expectations used by `bun run start` parity checks.
- App build execution is ordered as public `front-end` first, `app-shell-app` second, then the remaining selected app workspaces with `sandbox` after the other apps.
- Use this with the corresponding start scope when you want clean bootstrap parity:
  - `bun run build -- --scope all`
  - `bun run start -- --scope all`

## Related scripts

- [`README.md`](README.md)
- [`BUILD.md`](BUILD.md)
- `bun run start`
- `bun run dev`
