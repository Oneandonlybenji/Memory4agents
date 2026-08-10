# Terraform
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../README.md): repo overview and top-level workspace map.
- [README index](../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `env/infra/terraform`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- [OPERATIONS.md](OPERATIONS.md): related documentation or notes for this folder.
- [SCOPE.md](SCOPE.md): related documentation or notes for this folder.
- [STATE.md](STATE.md): related documentation or notes for this folder.
<!-- readme:auto:folder-contents:end -->
This folder is the operator-facing reference for how Terraform should be introduced once WA-AAS has a real infrastructure-as-code target.

## Source of truth

- Current deploy path: [services/App-Shell/platform-ops/scripts/deploy/README.md](../../../services/App-Shell/platform-ops/scripts/deploy/README.md)
- Deploy config contract: [services/App-Shell/platform-ops/scripts/deploy/deploy.local.example.sh](../../../services/App-Shell/platform-ops/scripts/deploy/deploy.local.example.sh)
- Kubernetes staging area: [infra/kubernetes/README.md](../kubernetes/README.md)
- Helm staging area: [infra/helm/README.md](../helm/README.md)
- Current networking posture: [infra/networking/README.md](../networking/README.md)

## Folder contents

- [SCOPE.md](SCOPE.md): intended provider resources and what Terraform should own.
- [STATE.md](STATE.md): expected state, environment, and secret-handling posture.
- [OPERATIONS.md](OPERATIONS.md): adoption gates, validation expectations, and migration guardrails.

## Intended use

- Provision provider-side infrastructure such as Linode resources, DNS, edge configuration, or equivalent cloud resources once those surfaces are stable enough to codify.
- Act as the infrastructure ownership layer that runtime deploy scripts and, later, Kubernetes/Helm can rely on.

## Guardrails

- Do not add placeholder modules or state backends with no real owner or apply workflow.
- Keep Terraform aligned with the live hostname, edge, and deploy contracts instead of inventing a second infrastructure model.
- Preserve current script entrypoints until a migration plan makes Terraform the clear source of truth for the resources it owns.
