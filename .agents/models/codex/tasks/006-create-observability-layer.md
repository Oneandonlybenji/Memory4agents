# Task 006: create-observability-layer

## Goal

Make platform observability a real ownership layer for shell-visible services, with shared health contracts, log conventions, metrics, traces, alerts, and dashboards.

## Dependencies

- `libraries/contracts/platform/src/control-plane.ts`
- `services/App-Shell/platform/observability/*`
- `services/App-Shell/app-shell`
- `services/chat/chat-gateway`

## Acceptance Criteria

- Shell-visible services declare shared health/readiness metadata.
- Platform observability files define service metrics, trace names, alerts, and dashboard-ready panels.
- Promoted services expose observability ownership in their summaries and tests.
