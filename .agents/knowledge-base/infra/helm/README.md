# Helm
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../README.md): repo overview and top-level workspace map.
- [README index](../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `env/infra/helm`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- [CHARTS.md](CHARTS.md): related documentation or notes for this folder.
- [OPERATIONS.md](OPERATIONS.md): related documentation or notes for this folder.
- [VALUES.md](VALUES.md): related documentation or notes for this folder.
<!-- readme:auto:folder-contents:end -->
This folder is the operator-facing reference for how Helm should be introduced once Kubernetes becomes a supported runtime target.

## Source of truth

- Kubernetes staging area: [infra/kubernetes/README.md](../kubernetes/README.md)
- Terraform staging area: [infra/terraform/README.md](../terraform/README.md)
- Current deploy path: [services/App-Shell/platform-ops/scripts/deploy/README.md](../../../services/App-Shell/platform-ops/scripts/deploy/README.md)
- Current runtime topology: [infra/networking/README.md](../networking/README.md)

## Folder contents

- [CHARTS.md](CHARTS.md): intended chart boundaries and release shape.
- [VALUES.md](VALUES.md): expected values structure and environment overlay policy.
- [OPERATIONS.md](OPERATIONS.md): entry criteria, validation flow, and migration guardrails.

## Intended use

- Package Kubernetes deployments only after WA-AAS has an active Kubernetes runtime target.
- Standardize deployable release units once container builds, secrets, ingress, and persistence contracts are stable.

## Guardrails

- Do not add placeholder charts that are not backed by real manifests or a real cluster target.
- Keep Helm aligned with `infra/kubernetes`; charts should package real workloads, not invent them.
- Preserve current script entrypoints and Linode deployment behavior until a migration plan is complete.
