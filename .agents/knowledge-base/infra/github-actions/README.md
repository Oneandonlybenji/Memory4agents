# Infra GitHub Actions
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../README.md): repo overview and top-level workspace map.
- [README index](../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `env/infra/github-actions`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- [OPERATIONS.md](OPERATIONS.md): related documentation or notes for this folder.
- [SECRETS.md](SECRETS.md): related documentation or notes for this folder.
- [WORKFLOWS.md](WORKFLOWS.md): related documentation or notes for this folder.
<!-- readme:auto:folder-contents:end -->
This folder is the operator-facing reference for the repo's current GitHub Actions surface and how infra-specific automation should be treated.

## Source of truth

- Workflow directory: [.github/workflows](../../../.github/workflows)
- Deploy secret inventory: [.github/DEPLOY_SECRETS.md](../../../.github/DEPLOY_SECRETS.md)
- Current deploy scripts: [services/App-Shell/platform-ops/scripts/deploy/README.md](../../../services/App-Shell/platform-ops/scripts/deploy/README.md)
- Root CI/build commands: [package.json](../../../package.json)

## Folder contents

- [WORKFLOWS.md](WORKFLOWS.md): current workflow classes and what each one owns.
- [SECRETS.md](SECRETS.md): production deploy secrets, environment posture, and approval expectations.
- [OPERATIONS.md](OPERATIONS.md): how the current workflow surface is used and what must be true before adding new infra automation.

## Current state

- GitHub Actions is already active for CI, security, Qodana, deploy orchestration, and Gemini automation workflows.
- The production deployment workflow still delegates the real deployment steps to the checked-in Linode deploy scripts.
- `infra/github-actions` is the documentation and inventory layer; workflow YAML continues to live under `.github/workflows`.

## Guardrails

- Add or change workflows only when trigger, secret source, artifact flow, and rollback/approval posture are explicit.
- Keep Actions automation aligned with the existing deploy/runbook surface instead of creating a parallel undocumented path.
- Do not commit secrets, generated credentials, or copied environment exports into `infra/github-actions`.
