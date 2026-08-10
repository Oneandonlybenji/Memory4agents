# Monitoring Signals

These are the current health and readiness signals available in the repo.

## Local runtime signals

### `bun run preflight:runtime`

- Confirms local prerequisites for root runtime flows such as Bun, Node, Turbo, and optionally Java.
- Useful before `build`, `dev`, `start`, or verification workflows.

### `bun scripts/dev/check-local-runtime.mjs`

- Probes expected local ports and route health URLs.
- Reports whether shell, backend, model-management, and routed sub-app surfaces are reachable.
- Produces both human-readable and JSON output.

### `bun run dev:smoke`

- Repo-level smoke check for the local runtime surface.

### `bun run quality:routes:smoke`

- Validates route-level frontend reachability.

### `bun run quality:shell`

- Runs the app shell guard checks:
  - boundary enforcement
  - manifest validation
  - CSS ownership
  - route generation

### `bun run shell:healthcheck`

- App-shell-specific health probe through `apps/app-shell-app/scripts/healthcheck.mjs`.

## Deploy and remote signals

### `bun run preflight:linode`

- Confirms deploy prerequisites, deploy config validity, required binaries, key files, and optional Cloudflare and provisioning inputs.

### Remote `systemctl status`

- Current production-style service status checks:
  - `sudo systemctl status wa-aas-frontend --no-pager`
  - `sudo systemctl status wa-aas-backend --no-pager`

### External route checks

- HTTPS route verification through:
  - `https://<PUBLIC_APP_HOST>/`
  - `https://<PUBLIC_APP_HOST>/chat`
  - `https://<PUBLIC_APP_HOST>/crm`

## Observability stack (checked in)

A self-hosted Grafana stack lives at `launch/monitoring/` (config) + `launch/compose.monitoring.yaml`
(prod) and the `monitoring` profile in `launch/compose.yaml` (dev, `bun run dev:monitoring`).
See `launch/monitoring/README.md`. It covers:

- **Metrics** — Prometheus scrapes chat-gateway `/prometheus` (micrometer), plus postgres/redis/
  redpanda/node exporters. Alert rules in `launch/monitoring/alerts/wa-aas.rules.yml`.
- **Logs** — Loki, fed by Grafana Alloy scraping container stdout (parses the structured-log fields
  from `services/App-Shell/platform/observability/production-logging.ts`).
- **Traces** — Tempo, via OTLP from Alloy; chat-gateway exports spans over OpenTelemetry.
- **Uptime** — blackbox-exporter probes public hostnames + app `/healthz` / `/health/readiness`.

Verified in dev (2026-06-18): all six containers come up, Prometheus config + 6 alert rules valid,
Loki ingests parsed logs, Grafana auto-provisions the Prometheus/Loki/Tempo datasources.

## What is still not wired

- **Production deploy is parameterized, not live**: `launch/monitoring/prometheus.yml` still has
  `NODE_BLUE_PRIVATE_IP` / `NODE_GREEN_PRIVATE_IP` placeholders, and the stack needs
  `/etc/wa-aas/monitoring.env` secrets before `up`.
- **Alert routing / paging**: rules exist but are not yet routed to a pager (the `notify-alert.sh`
  wrapper is unproven). No "test alert proof" recorded.
- **Trace export** is configured but only runtime-confirmable with the backend running.
- No SLO/SLA enforcement layer in repo-owned tooling.
