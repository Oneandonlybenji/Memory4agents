# Kubernetes Operations

Kubernetes is not an active operational target in this repo today. Use this page to define the adoption bar and rollout expectations before manifests are introduced.

## Entry criteria before first manifest

1. A real cluster target exists.
2. Container images are built and published through a stable process.
3. Secret management is defined for cluster workloads.
4. Ingress ownership is defined relative to Cloudflare and the current host model.
5. Persistence, backups, and observability ownership are defined.
6. Helm and Terraform plans are aligned with the intended Kubernetes rollout.

## Validation expectations once Kubernetes is introduced

- Manifests render deterministically for at least one baseline environment.
- Workloads can be rolled out and rolled back without relying on the legacy Linode scripts.
- Networking and ingress behavior are validated against the existing hostname contracts.
- Any stateful workload has an explicit backup and restore posture.

## Migration guardrails

- Kubernetes adoption should be additive first, not an unplanned replacement of the current VPS path.
- The existing Linode deployment remains the active production path until cluster rollout, rollback, and operator ownership are explicit.
- Any future Kubernetes rollout should update `infra/helm`, `infra/terraform`, `infra/networking`, and `infra/backups` together so the platform story stays coherent.

## Current state

- No manifests, overlays, or cluster directories exist in the repo.
- No repo command currently invokes `kubectl`.
- Kubernetes is a future orchestration target, not an active deployment surface.

## Local Docker Desktop exception

- `local-dev/model-runner-shell.yaml` is a local operator utility for the Docker Desktop Kubernetes cluster only.
- It is intentionally scoped to interactive model-access validation from a terminal pod.
- It does not define a production workload, ingress contract, persistence policy, or rollout path for WA-AAS services.
