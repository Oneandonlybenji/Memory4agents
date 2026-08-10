# GitHub Actions Workflows

This is the current high-level workflow inventory for WA-AAS.

## Core CI

### `ci.yml`

- Triggered on pull requests, pushes to `main`, and manual dispatch.
- PR path runs changed-build validation and route smoke checks.
- Main path runs broader lint, typecheck, smoke, and `bun run build -- --env release --scope full`.
- Packages and uploads a `wa-aas-release-bundle` artifact on pushes to `main`.

## Production deploy

### `deploy-production.yml`

- Manual `workflow_dispatch` workflow.
- Pulls a previously uploaded `wa-aas-release-bundle` artifact from a CI run.
- Uses GitHub `production` environment secrets.
- Builds a temporary deploy config and calls `services/App-Shell/platform-ops/scripts/deploy/deploy-linode.sh`.
- Supports scoped deploy choices and optional VPS provisioning.

## Security and quality

### `security.yml`

- Runs endpoint inventory checks, secret scanning, dependency review, Bun audit, and Gradle dependency submission.

### `qodana_code_quality.yml`

- Qodana-based code-quality workflow.

## Scoped/product CI

### `project-management-ci.yml`

- Runs targeted lint, typecheck, and build checks for the project-management surface and related dependencies.

## Agent and automation workflows

- `gemini-dispatch.yml`
- `gemini-invoke.yml`
- `gemini-plan-execute.yml`
- `gemini-review.yml`
- `gemini-scheduled-triage.yml`
- `gemini-triage.yml`

These are active repo automation workflows, but they are not the primary infra deploy path.

## Current infra takeaway

- CI artifacts and environment-gated secrets already flow through GitHub Actions.
- The deploy logic itself is still script-owned and repo-local, not encoded fully inside workflow YAML.
