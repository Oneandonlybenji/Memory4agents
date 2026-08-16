---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/user-testing-runbook.md
source-basename: user-testing-runbook.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/USER_TESTING_RUNBOOK_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# USER_TESTING_RUNBOOK — execution checklist

Source report: `user-testing-runbook.md` (`.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/user-testing-runbook.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** App Shell + Chat + CRM Test Release Runbook — sections: 1) Local/QA run (fastest path for validation); 2) Production-style deployment (VPS path already in-repo); 3) Runtime behavior notes for testing; 4) If only app shell/chat/crm are failing.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/user-testing-runbook.md` and confirm which findings are still true in the current repo
- [x] Decide scope: retain local/QA guidance; replace the stale production section with the DigitalOcean authority and readiness gates

### Phase 2 — 1) Local/QA run (fastest path for validation)

- [ ] Assess & close: Install dependencies once:
- [ ] Assess & close: `bun install`
- [ ] Assess & close: Build frontends you want to serve:
- [ ] Assess & close: `bun run build:frontend:ci`
- [ ] Assess & close: Start backend dependencies (Postgres/Redis/RedPanda):
- [ ] Assess & close: `bun run dev:backend`
- [ ] Assess & close: Start frontend apps:
- [ ] Assess & close: Full local dev with HMR:

### Phase 3 — 2) Production-style deployment (VPS path already in-repo)

- [x] Assess & close: Legacy local config is not the DigitalOcean production authority; protected Droplet env files and names-only audits replace it.
- [x] Assess & close: Retire `cp .../deploy.local.example.sh .../deploy.local.sh` from the LeadCaravan production path.
- [x] Assess & close: Canonical hosts and DigitalOcean inputs are documented in `launch/digitalocean/ADR-0001-production-topology.md` and `RUNBOOK.md`.
- [x] Assess & close: DigitalOcean infrastructure, edge, and operations docs are linked from the runbook.
- [x] Assess & close: Provisioning is import-first Terraform plus the existing host provisioner, not a Linode command.
- [x] Assess & close: `bun run preflight:linode --provision` is legacy-only for this target.
- [x] Assess & close: `bun run deploy:linode --provision --local-jar` is legacy-only for this target.
- [x] Assess & close: Deploy through the tested `digitalocean-deploy.sh --revision <sha>` entrypoint after readiness/registry approval.

### Phase 4 — 3) Runtime behavior notes for testing

- [ ] Assess & close: Route proxying is done by app shell at `/chat` and `/crm`, so public traffic only needs shell port exposure.
- [ ] Assess & close: `/backend` traffic is proxied by the shell; your API host must match shell/backend connectivity.
- [ ] Assess & close: `crm` is currently marked `maturity: mock` in manifest, so some data surfaces can behave as mock-backed.
- [ ] Assess & close: Authentication is session-gated; testers should have valid accounts and session cookies.

### Phase 5 — 4) If only app shell/chat/crm are failing

- [ ] Assess & close: `bun run quality:shell`
- [ ] Assess & close: `bun scripts/dev/check-local-runtime.mjs`
- [ ] Assess & close: `bun run quality:routes:smoke -- --host localhost`

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/user-testing-runbook.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
