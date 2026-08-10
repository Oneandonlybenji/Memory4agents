# Monitoring Operations

The current monitoring posture is script-first and operator-driven.

## Current operating model

- Local readiness is established through scripted preflight and smoke checks.
- Deploy-time readiness is established through Linode preflight, remote service inspection, and route verification.
- Failures are diagnosed by narrowing from prerequisite checks to runtime probes to service-specific inspection.

## Escalation path

1. Confirm toolchain/runtime prerequisites with `preflight:runtime`.
2. Confirm local surface reachability with `check-local-runtime.mjs`.
3. Confirm route-level behavior with `quality:routes:smoke`.
4. Confirm shell integrity with `quality:shell`.
5. For remote issues, confirm deploy config and SSH with `preflight:linode`, then inspect `systemctl status` on the target host.

## Current limitations

- There is no centralized metrics storage or dashboard system in the repo.
- There is no checked-in alert routing or on-call policy automation.
- Availability is inferred from health probes and runbook checks rather than time-series monitoring.

## Entry criteria for future expansion

- Define the required service-level signals first:
  - public app availability
  - backend health
  - database reachability
  - queue or event-stream health
  - certificate and edge health
- Define who owns dashboards, alerts, and incident response.
- Only then add infra-owned monitoring manifests or vendor configs.
