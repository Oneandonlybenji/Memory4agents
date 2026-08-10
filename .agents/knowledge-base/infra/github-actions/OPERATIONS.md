# GitHub Actions Operations

Use this page to understand the current GitHub Actions operational posture.

## Current CI-to-deploy flow

1. `ci.yml` runs validation.
2. On pushes to `main`, CI packages `wa-aas-release-bundle` and uploads it as an artifact.
3. `deploy-production.yml` is manually dispatched with the source CI run id.
4. The deploy workflow downloads the artifact, creates a temporary deploy config from secrets, and invokes `deploy-linode.sh`.

## Current properties

- Deploys are artifact-driven, not branch-state-driven at runtime.
- Production deploy remains manual through `workflow_dispatch`.
- The workflow does not replace the checked-in deploy scripts; it orchestrates them.

## When adding infra-specific workflows

- Define the trigger clearly: push, pull request, schedule, or manual dispatch.
- Define the artifact or input contract clearly.
- Define secret source and environment scoping clearly.
- Define rollback or failure handling clearly.

## Validation expectations

- New workflows should map back to an existing operator runbook or script contract.
- Any deploy-affecting workflow should use environment protections and explicit approvals when targeting production.
- Any artifact handoff should be deterministic about which build produced the deployable input.

## Current limitations

- There is no separate infra-only workflow directory beyond `.github/workflows`.
- The repo does not currently use GitHub Actions as the sole source of deploy truth; deploy scripts remain canonical.
