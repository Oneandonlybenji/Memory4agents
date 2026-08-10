# Monitoring And Checks
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../README.md): repo overview and top-level workspace map.
- [README index](../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `env/infra/monitoring`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- [COMMANDS.md](COMMANDS.md): related documentation or notes for this folder.
- [OPERATIONS.md](OPERATIONS.md): related documentation or notes for this folder.
- [SIGNALS.md](SIGNALS.md): related documentation or notes for this folder.
<!-- readme:auto:folder-contents:end -->
This folder is the operator-facing reference for the current WA-AAS monitoring surface, which is based on readiness checks, smoke tests, and manual service inspection rather than a dedicated observability stack.

## Source of truth

- Runtime preflight: [services/App-Shell/platform-ops/scripts/dev/preflight-runtime.mjs](../../../services/App-Shell/platform-ops/scripts/dev/preflight-runtime.mjs)
- Local runtime diagnostics: [services/App-Shell/platform-ops/scripts/dev/check-local-runtime.mjs](../../../services/App-Shell/platform-ops/scripts/dev/check-local-runtime.mjs)
- Linode deploy preflight: [services/App-Shell/platform-ops/scripts/deploy/linode-preflight.sh](../../../services/App-Shell/platform-ops/scripts/deploy/linode-preflight.sh)
- User testing runbook: [services/App-Shell/platform-ops/scripts/deploy/user-testing-runbook.md](../../../services/App-Shell/platform-ops/scripts/deploy/user-testing-runbook.md)
- Root script surface: [package.json](../../../package.json)

## Folder contents

- [SIGNALS.md](SIGNALS.md): current health signals, probes, and what they actually confirm.
- [COMMANDS.md](COMMANDS.md): operator commands for preflight, smoke, shell, and service checks.
- [OPERATIONS.md](OPERATIONS.md): monitoring posture, escalation path, and future observability entry criteria.

## Current posture

- Readiness is validated through scripts and manual operator checks.
- Remote service health is primarily confirmed through `systemctl status`, route smoke checks, and deploy/runbook verification.
- A self-hosted Grafana observability stack **is** checked in at `launch/monitoring/` +
  `launch/compose.monitoring.yaml` (prod) and the `monitoring` profile in `launch/compose.yaml`
  (dev) — Prometheus + Grafana + Loki + Tempo + Alloy + blackbox, covering metrics, logs, traces,
  and synthetic uptime. See `launch/monitoring/README.md`. Production rollout still needs node IPs
  and secrets filled in, and alert→paging routing is not yet wired (see SIGNALS.md).

## Guardrails

- Treat script-based checks as the current source of truth for runtime health.
- Do not document a metrics or alerting stack that is not actually owned in this repo.
- Future observability additions should start by naming required signals and response expectations before adding tools.
