# Task 001: bootstrap-shell

## Goal

Stabilize `apps/app-shell-app` as the shell-visible operator workspace with shared navigation, control-plane summaries, health checks, and admin route conventions.

## Dependencies

- `services/App-Shell/platform/app-registry`
- `services/App-Shell/app-shell`
- `services/App-Shell/identity`
- `libraries/contracts/platform/src/control-plane.ts`

## Acceptance Criteria

- Shell bootstraps registry-backed workspaces without sub-app direct imports.
- `/api/admin/control-plane` and `/api/admin/search` return contract-backed operator responses.
- Shell healthcheck script succeeds against the promoted runtime.
