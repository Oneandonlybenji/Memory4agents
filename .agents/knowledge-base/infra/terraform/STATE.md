# Terraform State And Environment Posture

This document defines the expected state-management contract once Terraform is adopted.

## State expectations

- State must live in a defined backend appropriate for the real target environment.
- State ownership, locking, and recovery procedures must be explicit before the first apply workflow is introduced.
- Local-only state files should not become the long-term source of truth for shared infrastructure.

## Environment posture

- Environment naming should match real deployment environments, not speculative ones.
- Variables should align with the repo’s current deploy/runtime contract where practical:
  - `PUBLIC_APP_HOST`
  - `API_HOST`
  - `EVENTS_HOST`
  - `WS_HOST`
  - `ADMIN_HOST`
  - edge-related Cloudflare settings

## Secrets posture

- Provider credentials and sensitive values must not be checked into this repo.
- Secret sources and injection mechanisms must be defined before any real plan/apply workflow is introduced.
- Terraform variables should reference secret inputs and provider credentials, not embed them in committed files.

## What should exist first

- A clear backend choice for state.
- A defined apply actor: local operator, CI environment, or another controlled workflow.
- A clear split between provider-owned data and runtime/app-owned config.
