---
status: active
source-report: .agents/reports/platform-and-devops/INFRA_DRIFT_GAP_REPORT_2026-07-02.md
source-basename: INFRA_DRIFT_GAP_REPORT_2026-07-02.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/INFRA_DRIFT_GAP_REPORT_2026_07_02_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# INFRA_DRIFT_GAP_REPORT_2026_07_02 — execution checklist

Source report: `INFRA_DRIFT_GAP_REPORT_2026-07-02.md` (`.agents/reports/platform-and-devops/INFRA_DRIFT_GAP_REPORT_2026-07-02.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Infra Drift Gap Report — Docker / Kubernetes / Cloudflare (2026-07-02) — sections: 1. Docker (local Docker Desktop); 2. Kubernetes; 3. Cloudflare; Priority fix order; Evidence commands (rerunnable); Resolution addendum (same day, ~16:00 UTC).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/INFRA_DRIFT_GAP_REPORT_2026-07-02.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Priority fix order

- [ ] Assess & close: Identify the live origin behind oneandonlybenji.com / bookwithbenji.com
- [ ] Assess & close: Start the `edge` profile connectors (user-gated) → clears the three 530s;
- [ ] Assess & close: Decide the two 🟡 domain launches (yourhvacinfo DNS+ingress, keystrokelock
- [ ] Assess & close: Consolidate monitoring definitions; rotate minio creds; clean the dead

### Phase 3 — Evidence commands (rerunnable)

- [ ] Assess & close: Defined-vs-running: `docker compose -f launch/compose.yaml --profile <all> config --services` vs `docker ps --filter label=com.docker.compose.project=wa-aas`
- [ ] Assess & close: Public probes: `curl -s -o /dev/null -w "%{http_code}" https://<host>/`
- [ ] Assess & close: Origin identification: `curl -sI https://<host>/ | grep -iE "server|cf-"`
- [ ] Assess & close: K8s: `kubectl get nodes` (connection refused = disabled)
- [ ] Assess & close: Workers: Cloudflare MCP `workers_list` → `{"count":0}`

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/INFRA_DRIFT_GAP_REPORT_2026-07-02.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
