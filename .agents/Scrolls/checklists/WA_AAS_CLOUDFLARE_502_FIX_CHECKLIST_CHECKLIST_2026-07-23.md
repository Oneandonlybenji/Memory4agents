---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/WA_AAS_CLOUDFLARE_502_FIX_CHECKLIST.md
source-basename: WA_AAS_CLOUDFLARE_502_FIX_CHECKLIST.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/WA_AAS_CLOUDFLARE_502_FIX_CHECKLIST_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# WA_AAS_CLOUDFLARE_502_FIX_CHECKLIST — execution checklist

Source report: `WA_AAS_CLOUDFLARE_502_FIX_CHECKLIST.md` (`.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/WA_AAS_CLOUDFLARE_502_FIX_CHECKLIST.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS Cloudflare 502 Fix Checklist — sections: 0) Preconditions; 1) Configuration Sanity (Non-invasive); 2) Tunnel Runtime Baseline; 3) Diagnose current managed-tunnel state; 4) Force corrective sync (required for stale/stuck ingress); 5) Validate external behavior; 6) Prevent recurrence (Code-path hardening tasks).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/WA_AAS_CLOUDFLARE_502_FIX_CHECKLIST.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Confirm admin access to `/api/admin/cloudflare/*` is available on the running App Shell instance.
- [ ] Confirm Cloudflare DNS route and ingress are synced, or if not, plan manual sync in the next section.
- [ ] Call authenticated status endpoint and save output:
- [ ] For each required hostname (`wa-aas.com`, `www.wa-aas.com`):
- [ ] `hostnameHealth.status === "healthy"`
- [ ] record `content === <CLOUDFLARE_TUNNEL_ID>.cfargotunnel.com`
- [ ] record `proxied === true`
- [ ] Verify returned `tunnelConfig.config.ingress` includes:
- [ ] Host-specific mappings for WA-AAS + mapped brand domains
- [ ] Final `http_status:404` catch-all
- [ ] If any host is missing, wrong target, not proxied, or stale in tunnel config:
- [ ] `curl -sS -X POST https://wa-aas.com/api/admin/cloudflare/sync-core`
- [ ] Re-run status:
- [ ] `wa-aas.com` and `www.wa-aas.com` remain healthy
- [ ] Optional: verify other mapped hosts are healthy when intentional.
- [ ] Immediate smoke checks (each should return a non-502 and valid TLS):
- [ ] `curl -I https://wa-aas.com`
- [ ] `curl -I https://www.wa-aas.com`
- [ ] If still 502, capture tunnel/response metadata:
- [ ] `curl -i https://wa-aas.com` body headers for first visible Cloudflare error page
- [ ] Cloudflare connector logs around failures and timestamps
- [ ] Confirm frontend actually answers direct path at the mapped origin:
- [ ] `curl -i http://127.0.0.1:3000/` from host running `bun run deploy:cloudflare`
- [ ] Pending: add production proof entry after live verification on deployed host.
- [ ] Execute authenticated live validation and clear all remaining items in Sections 3–5.
- [ ] Verify `https://wa-aas.com` and `https://www.wa-aas.com` no longer return 502 and record the results here.
- [ ] Add dated evidence links/outputs to `APP_SHELL_NEXT_WORKING_CHECKLIST.md` and then mark this checklist complete.

### Phase 3 — 3) Diagnose current managed-tunnel state

- [ ] Assess & close: `curl -sS -H "Cookie: ...session..." https://wa-aas.com/api/admin/cloudflare/status`

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/WA_AAS_CLOUDFLARE_502_FIX_CHECKLIST.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
