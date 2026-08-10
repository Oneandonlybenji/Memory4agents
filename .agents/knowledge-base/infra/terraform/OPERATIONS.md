# Terraform Operations

Terraform is not an active operational tool in this repo today. Use this page to define the adoption bar and workflow expectations before modules are introduced.

## Entry criteria before first module

1. The provider resources to be managed are stable enough to codify.
2. A real state backend and locking posture are defined.
3. Secret handling for provider credentials and sensitive variables is defined.
4. Ownership is clear for apply, rollback, and incident response.
5. The Terraform scope is aligned with current deploy, networking, and Cloudflare contracts.

## Validation expectations once Terraform is introduced

- Plans are reviewable and deterministic for at least one baseline environment.
- Resource naming and variable contracts map cleanly to the current infrastructure story.
- Terraform-managed resources can be changed without breaking the script-owned runtime deploy path unexpectedly.
- State recovery and drift-handling procedures are documented.

## Migration guardrails

- Terraform adoption should be incremental and resource-scoped, not a blind replacement of the current infrastructure workflow.
- Existing Linode/Cloudflare/deploy script flows remain canonical until Terraform clearly owns a given provider resource.
- Any future Terraform rollout should update `infra/networking`, `infra/cloudflare`, `infra/github-actions`, `infra/kubernetes`, and `infra/helm` together where those contracts intersect.

## Current state

- No modules, providers, or backend definitions exist in the repo.
- No repo command currently invokes `terraform`.
- Terraform is a future IaC target, not an active infrastructure mechanism.
