# `bun run start` Guide

> **Source of truth for command definitions:** [`bun-run-scripts.md`](./bun-run-scripts.md).
> This file explains *how start works*; that file lists *what every script maps to*.

This repo uses the root start planner for normal runtime starts. Do not call Turbo directly for start flows unless a task explicitly asks for a low-level debugging command.

## What `bun run start` Does

At the root, `bun run start` delegates to:

```bash
bun --no-install scripts/dev/start-workspace.mjs --scope full
```

The repo root uses the promoted local `full` scope by default. `start:all` is the exhaustive local managed-unit scope, and `start:legacy-full` is a compatibility name for that broad `all` scope. The launch package can keep a broader launcher default separately, but root `build` and root `start` should name the same default intent.

For local starts, the planner runs the matching build phase unless `--skip-build` is passed. It then validates that the matching build plan includes the runtime targets, checks required artifacts, and launches the Turbo persistent runtime task.

## Build First

Use the same environment and scope for build and start.

Local default:

```bash
bun run build
bun run start
```

Exhaustive local managed-unit run:

```bash
bun run build:all
bun run start:all
```

Legacy broad compatibility run:

```bash
bun run build:legacy-full
bun run start:legacy-full
```

CI or production profile:

```bash
bun run build -- --env ci --scope profile:production
bun run start:ci
```

Frontend only:

```bash
bun run build -- --scope frontend
bun run start:frontend
```

Public frontend focus:

```bash
bun run build:front-end
bun run start:front-end
```

Backend only:

```bash
bun run build -- --scope backend
bun run start:backend
```

## Start Environments

Use `--env` when the start mode should be explicit:

```bash
bun run start -- --env local --scope full
bun run start -- --env ci --scope profile:production
bun run start -- --env release --scope profile:production
```

Environment behavior:

- `local` runs the local `start` task and uses developer-friendly artifact checks.
- `ci` runs `start:ci` and expects strict CI build artifacts.
- `release` runs `start:ci` and expects release-grade build artifacts.

Root CI aliases already pass `--env ci`:

```bash
bun run start:ci
```

## Scopes

Common scopes:

- `full`: default repo-root promoted local runtime surface.
- `all`: exhaustive locally available managed runtime target set.
- `start:legacy-full`: compatibility alias for the older broad default; it resolves to the current `all` scope in this checkout.
- `frontend`: public Frontend, App Shell, and promoted routed frontend apps.
- `backend`: backend runtime targets.
- `profile:production`: promoted production runtime surface.
- `profile:<name>`: a named profile such as `profile:chat`, `profile:projects`, or `profile:finance`.
- `units:<ids>`: explicit unit ids when a focused low-level start is needed.

Selected app start filters are ordered public `front-end` first, App Shell second, then the remaining apps in manifest order.

## Dry Run First

Use `--dry-run` to inspect the resolved start command without launching processes:

```bash
bun run start -- --scope full --dry-run
bun run start:all -- --dry-run
bun run start:legacy-full -- --dry-run
bun run start -- --env ci --scope profile:production --dry-run
```

The dry run should show the environment, scope, Turbo task, filters, targets, cache path, and final command.

## Failure Meaning

If start fails before Turbo launches, read the planner message first. The hardened start path reports:

- Missing package or unit from the matching build plan.
- Missing Next runtime artifacts.
- Missing chat-gateway backend artifacts.
- The next build command that should produce the expected artifacts.

Most start failures should be fixed by running the matching build command, not by weakening the start check.

## Rule Of Thumb

Build and start should name the same intent:

```bash
bun run build -- --env ci --scope profile:production
bun run start -- --env ci --scope profile:production
```

If those do not match, the start planner is expected to fail rather than launch a partially built stack.
