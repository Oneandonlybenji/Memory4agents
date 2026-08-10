# Kubernetes
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../README.md): repo overview and top-level workspace map.
- [README index](../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `env/infra/kubernetes`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- [CONFIGURATION.md](CONFIGURATION.md): related documentation or notes for this folder.
- [OPERATIONS.md](OPERATIONS.md): related documentation or notes for this folder.
- [WORKLOADS.md](WORKLOADS.md): related documentation or notes for this folder.
<!-- readme:auto:folder-contents:end -->
This folder is the operator-facing reference for how Kubernetes should be introduced once WA-AAS has a real cluster-backed runtime target.

## Source of truth

- Helm staging area: [infra/helm/README.md](../helm/README.md)
- Terraform staging area: [infra/terraform/README.md](../terraform/README.md)
- Current networking posture: [infra/networking/README.md](../networking/README.md)
- Current deploy path: [services/App-Shell/platform-ops/scripts/deploy/README.md](../../../services/App-Shell/platform-ops/scripts/deploy/README.md)

## Folder contents

- [WORKLOADS.md](WORKLOADS.md): intended workload boundaries and cluster-owned responsibilities.
- [CONFIGURATION.md](CONFIGURATION.md): expected config surfaces for namespaces, ingress, secrets, and persistence.
- [OPERATIONS.md](OPERATIONS.md): adoption gates, rollout expectations, and migration guardrails.
- `local-dev/`: Docker Desktop-only operator utilities for local cluster experiments that do not define production app rollout.

## Intended use

- Host WA-AAS application workloads only after the current Linode VPS model is no longer sufficient.
- Provide a single orchestration contract for frontend, backend, ingress, and supporting cluster-owned dependencies.

## Guardrails

- Do not add placeholder manifests with no real cluster target or runtime owner.
- Keep Kubernetes aligned with Helm and Terraform; manifests should reflect real release and infrastructure contracts.
- Preserve the current script-driven deploy path until Kubernetes rollout, rollback, and ownership are explicit.

## Local utilities

The `local-dev/` subtree is reserved for concrete Docker Desktop cluster utilities that help operators validate local integrations without implying a production Kubernetes rollout.

Current utility:

- `local-dev/model-runner-shell.yaml`: creates a `local-model-tools` namespace and a long-lived shell pod for reaching Docker Model Runner from inside the Docker Desktop Kubernetes cluster.
- `local-dev/model-runner-shell.sh`: applies the local manifest, waits for readiness, and provides `shell`, `models`, `prompt`, `status`, and `down` commands for Docker Model Runner access from the Docker Desktop cluster.
- `local-dev/model-runner-coder.sh`: wraps the shell helper, prefers installed coding models, and pretty-prints JSON responses for `models` and `prompt`.
