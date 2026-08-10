---
name: release-runtime
description: >-
  Use for deployments, rollback, backups, release workflows, edge IaC, or runtime
  ops; verifies which automation is live versus gated.
when_to_use: Before deploying, or editing deploy/backup/release-workflow/edge-IaC paths.
allowed-tools: Bash(bun run *), Bash(bash *), Read, Grep, Glob
verified: 2026-06-19
---

# Release & runtime ops

Operator-driven and mostly **gated** — treat automation as off unless proven on.
Source of truth: `.agents/knowledge-base/guardrails/RELEASE-AND-RUNTIME-OPS.md` and
`.agents/knowledge-base/infra/` (cloudflare, docker, monitoring).

## What's live vs gated (🟡/🔴 — verify before relying)

- **Cloudflare edge security IaC** (WAF, rate-limits, DNSSEC) is **declared but
  live-apply gated** on operator account-identity + an open tunnel-vs-LB ADR. May
  not be in prod.
- **Auto-promote staging / preview envs / SLO freeze gates** are **opt-in** behind
  `vars.*_ENABLED` and off by default. Prod stays human-gated.
- **DR drill** runs weekly but is **not proven against the real prod DB** (defaults
  to the compose `postgres` service + local artifacts).
- **Rollback** is partial — `release-rollback.yml` is dispatch-only; the default
  `cloudflare-dns` strategy is a single SLO-gated flip, not an auto-rolling-back canary.
- **Observability is catalogs only** — typed signal/alert contracts, **no metrics
  backend, no paging.** Live monitoring = health probes + `systemctl status` +
  external HTTPS checks (`infra/monitoring/SIGNALS.md`).

## Common commands

| Task | Command |
| --- | --- |
| Preflight a Linode deploy | `bun run preflight:linode` |
| Deploy backend / frontend / edge | `deploy:linode` · `deploy:cloudflare` · `deploy:edge-router` |
| Backup + verify | `backup:scheduled:plan` → `backup:scheduled` → `backup:verify` |
| Post-restart smoke | `bun run smoke:restart-p0:plan` then `smoke:restart-p0` |
| Tunnel / edge health | `cf:tunnel:check` · `shell:healthcheck` |

Run `*:plan` / `preflight` variants first. Deploying or rolling back prod is
outward-facing — confirm before executing unless explicitly authorized. When you
change release wiring, update the flag via the **update-guardrail-flag** skill and
record runtime/data-flow decisions as an ADR.
