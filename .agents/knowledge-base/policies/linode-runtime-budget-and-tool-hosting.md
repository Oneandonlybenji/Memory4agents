# Linode Runtime Budget And Tool Hosting Policy

Date: 2026-07-24

Tracked companion to the local ADR:
`.agents/Scrolls/architecture/adrs/adr-2026-07-24-linode-runtime-budget-and-tool-hosting-policy.md`.

## Policy

The low-cost Linode production bill of material is deliberately narrow: Caddy,
App Shell/frontend, CRM-visible shell routes, and the chat-gateway backend.
Tools, sandbox surfaces, all-app compose stacks, and static-site fleets are not
always-on production containers by default.

Tools stay local/internal/on-demand until each tool has:

- a named product owner;
- tenant/accountability boundaries;
- quotas and rate limits;
- metering, billing, or cost attribution;
- abuse controls;
- production observability and rollback/runbook coverage.

Static marketing sites should use edge/static hosting where possible. Linode
compute is reserved for the core app node and explicitly named live fallback or
cutover origins. Non-live, external, degraded, detached, and mock/static sites
must not consume recurring Linode runtime by default.

Every production runtime lane must declare budgets for:

- frontend Node heap;
- backend JVM heap;
- systemd or compose CPU and memory ceilings for frontend, backend, and edge
  proxy services.

Build cost stays separate from runtime cost. Production app nodes should run
digest-pinned images or prebuilt artifacts where possible; remote build work
must not justify permanently oversizing the serving node.

## Source Defaults

- `launch/compose.prod.yaml`: CPU/memory limits for backend, frontend, and
  Caddy; frontend `NODE_OPTIONS`; backend `GATEWAY_JVM_*`.
- `apps/app-shell-app/Dockerfile`: frontend image default
  `NODE_OPTIONS=--max-old-space-size=384`.
- `apps/app-shell-app/platform-ops/scripts/deploy/provision-vps.sh`: generated
  `/etc/wa-aas/*.env`, app service units, and Caddy drop-in carry heap,
  MemoryMax, CPUQuota, TasksMax, and LimitNOFILE defaults.
- `apps/app-shell-app/platform-ops/scripts/deploy/systemd/*`: copyable systemd
  examples show the same budgets.
- `launch/env/infra/helm/wa-aas-platform/values.yaml`: production-shaped chart
  defaults mirror the frontend/backend heap and resource budgets.

## Live-Proof Boundary

This policy is source-level. Live effect requires redeploying
`compose.prod.yaml`, reprovisioning/updating systemd units, or applying the
future Helm lane. Final Linode sizing still requires production-profile load
tests and metrics for RSS, heap/GC, CPU, p95/p99 latency, restart counts,
active users, and provider pass-through costs.
