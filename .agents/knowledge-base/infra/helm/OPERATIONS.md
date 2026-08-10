# Helm Operations

Helm is not an active operational tool in this repo today. Use this page to define the adoption bar and validation order before charts are introduced.

## Entry criteria before first chart

1. A real Kubernetes cluster target exists.
2. Container images are built and published through a stable process.
3. Secret management is defined for cluster workloads.
4. Ingress, persistence, and observability ownership are defined.
5. `infra/kubernetes` contains real workloads that Helm will package.

## Validation expectations once Helm is introduced

- `helm lint` passes for every chart.
- Rendered manifests are reviewed for at least one baseline environment.
- Values overlays are validated against actual cluster/runtime needs.
- The Helm release boundary is testable without relying on legacy Linode scripts.

## Migration guardrails

- Helm adoption should be additive first, not a blind replacement of the current deploy path.
- The existing Linode/VPS deployment remains the active path until Kubernetes rollout, rollback, and ownership are explicit.
- Any future Helm rollout should update `infra/kubernetes`, `infra/terraform`, and `infra/networking` together so the platform story remains coherent.

## Current state

- No charts exist.
- No `Chart.yaml`, `values.yaml`, or template directories exist in the repo.
- No repo command currently invokes `helm`.
