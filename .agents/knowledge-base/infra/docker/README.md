# Docker Runtime
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../README.md): repo overview and top-level workspace map.
- [README index](../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `env/infra/docker`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- [ENVIRONMENT.md](ENVIRONMENT.md): related documentation or notes for this folder.
- [OPERATIONS.md](OPERATIONS.md): related documentation or notes for this folder.
- [SERVICES.md](SERVICES.md): related documentation or notes for this folder.
<!-- readme:auto:folder-contents:end -->
This folder is the operator-facing reference for the active Docker-backed local runtime.

## Source of truth

- Compose stack: [launch/compose.yaml](../../../launch/compose.yaml)
- Dev container image: [launch/Dockerfile.dev](../../../launch/Dockerfile.dev)
- Build context pruning: [launch/.dockerignore](../../../launch/.dockerignore), exposed at the repo root through `.dockerignore`
- Runtime entrypoints: [launch/package.json](../../../launch/package.json)
- App-shell Docker commands: [apps/app-shell-app/package.json](../../../apps/app-shell-app/package.json)
- Local operator guide: [launch/README.md](../../../launch/README.md)

## Folder contents

- [SERVICES.md](SERVICES.md): service-by-service inventory for the current Compose stack.
- [ENVIRONMENT.md](ENVIRONMENT.md): ports, env vars, volumes, and container naming notes.
- [OPERATIONS.md](OPERATIONS.md): startup, shutdown, smoke-check, and troubleshooting commands.

## Stack summary

- `app-shell`: Bun/Node dev container that runs the routed frontend stack.
- `cold-postgres`: local Postgres 16 instance for cold-data workflows.
- `hot-redis`: local Redis 7 instance for hot runtime state.
- `redpanda`: local event-streaming surface.

## Primary commands

- `bun run docker:dev`
- `bun run docker:down`
- `bun run cold:up`
- `bun run cold:backup`
- `bun run cold:down`
- `bun run hot:up`
- `bun run hot:down`
- `bun run dev:backend`

## Guardrails

- Keep executable Docker definitions in `launch/` until script entrypoints are intentionally migrated.
- Keep `.dockerignore` pruning local caches, dependency folders, reports, VCS metadata, and local env files from the dev image context.
- Use this folder for runbooks and inventories, not parallel Compose files that can drift from the real stack.
- Do not commit container-local credentials, database dumps, or copied `.env` files here.
