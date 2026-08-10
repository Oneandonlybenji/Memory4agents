# Using `bun run start` in the workspace

`bun run start` launches runtime processes from prebuilt artifacts. It does not build on its own.

- Base script: `scripts/dev/start-workspace.mjs`
- Default behavior: starts the `apps` scope in local environment.

Typical flow:

1. Build the needed scope first.
2. Start the scope you want from the built outputs.

```bash
# Default startup scope: every managed app workspace
bun run build -- --scope apps
bun run start

# Match build and start to frontend-only scope
bun run build -- --scope frontend
bun run start -- --scope frontend

# CI/release style run
bun run build:frontend:ci
bun run start:frontend:ci
```

`bun run start` supports `--` arguments:

- `--scope <value>`: `all`, `apps`, `services`, `full`, `frontend`, `backend`, `profile:<name>`, `units:<ids>`
- `--env <local|ci|release>` (defaults to `local`)
- `--task <start|start:ci>`
- `--services` / `--apps`
- `--skip-build-parity`
- `--skip-preflight`
- `--dry-run`
- `-h, --help`

Notes:

- `apps` starts the public frontend, shell, and every managed routed app. It excludes backend services and model-management.
- `profile:` uses named sets from `scripts/dev/dev-stack-config.mjs` (`STACK_PROFILES`).
- `units:` takes comma-separated unit ids, for example `--scope units:shell,backend,crm`.
- Routed frontend apps usually require the shell to be included automatically.

Recommended commands for other app stacks:

```bash
# Start a specific product profile
bun run start -- --scope profile:tech

# Start a specific routed app and backend dependencies
bun run start -- --scope profile:crm

# Start the promoted frontend/shell/CRM/backend surface
bun run start -- --scope full

# Start just shell + app shell routed app units you list
bun run start -- --scope units:shell,finance,creative
```

If you need frontend-only startup while excluding gateway/build-time checks, use `--scope frontend`
and keep `--skip-build-parity` only if you know the build plan is intentionally incomplete.
