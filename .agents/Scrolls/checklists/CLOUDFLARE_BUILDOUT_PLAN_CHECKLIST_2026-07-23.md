---
status: active
source-report: .agents/reports/platform-and-devops/CLOUDFLARE_BUILDOUT_PLAN.md
source-basename: CLOUDFLARE_BUILDOUT_PLAN.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/CLOUDFLARE_BUILDOUT_PLAN_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CLOUDFLARE_BUILDOUT_PLAN — execution checklist

Source report: `CLOUDFLARE_BUILDOUT_PLAN.md` (`.agents/reports/platform-and-devops/CLOUDFLARE_BUILDOUT_PLAN.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Cloudflare Buildout Plan — WA-AAS — sections: 0. Read this first — scope & confidence; 1. What we have today (the actual current state); 2. Concrete gaps already found (these are real, not hypothetical); 3. The plan — three tiers, pick what you want; 4. Suggested sequencing; 5. What I need from you to go further; 6. Build inventory (what now exists in the repo — 2026-06-10).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/CLOUDFLARE_BUILDOUT_PLAN.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 0. Read this first — scope & confidence

- [ ] Assess & close: **Account identity is unverified.** The MCP-connected account reports **0 Workers, 0 KV,
- [ ] Assess & close: **Zone-level security/performance posture was NOT inspected.** WAF, rate limiting,

### Phase 3 — 2. Concrete gaps already found (these are real, not hypothetical)

- [ ] Assess & close: **G1 — The production connector is not durable.** `wa-aas.com` was last restored by hand
- [ ] Assess & close: **G2 — Per-customer tunnel origins are hardcoded.** `cloudflare.ts:17-21` hardcodes
- [ ] Assess & close: **G3 — Single tunnel = single point of failure.** One named tunnel
- [ ] Assess & close: **G4 — Two parallel ingress paths.** The LB/Caddy/Origin-CA path (Terraform) and the

### Phase 4 — 4. Suggested sequencing

- [ ] Assess & close: **Verify precondition #1** (account identity) — 10 min, unblocks everything.
- [ ] Assess & close: **Tier 1.1 + 1.2** (durable HA connector) — stops the recurring outage. Highest ROI.
- [ ] Assess & close: **Tier 2 audit pass** (one sitting in the dashboard) — turns "not inspected" into findings;
- [ ] Assess & close: **Tier 1.3 + 1.6** (data-driven SaaS routing under IaC) — unblocks customer onboarding.
- [ ] Assess & close: **Tier 3.5 + 3.1 + 3.4** (Pages for brand sites, R2 for blobs, Turnstile) — the
- [ ] Assess & close: Everything else as need arises.

### Phase 5 — 5. What I need from you to go further

- [ ] Assess & close: **Account confirmation** (precondition #1) — the only thing genuinely blocked on you.
- [ ] Assess & close: **Which tier(s)** you want me to turn into implementation work. Tier 1 is code/IaC in this

### Phase 6 — 6. Build inventory (what now exists in the repo — 2026-06-10)

- [ ] Assess & close: `launch/compose.yaml` + `launch/cloudflared/.gitignore` + README — **2 durable HA `cloudflared`
- [ ] Assess & close: `apps/app-shell-app/src/config/tenants.ts` (+README) and refactored `src/lib/cloudflare.ts`
- [ ] Assess & close: `launch/env/infra/terraform/cloudflare-tunnel.tf`, `cloudflare-dns.tf`,
- [ ] Assess & close: `launch/env/infra/terraform/cloudflare-security.tf` — SSL Full(Strict), Always-HTTPS,
- [ ] Assess & close: `.agents/knowledge-base/infra/cloudflare/SECURITY_AUDIT_CHECKLIST.md` — per-zone dashboard
- [ ] Assess & close: `launch/cloudflare/scripts/cf-audit.sh` — **read-only** zone-posture audit (GET only).
- [ ] Assess & close: `launch/cloudflare/workers/turnstile-siteverify/` + `apps/app-shell-app/src/components/turnstile/`
- [ ] Assess & close: `launch/env/infra/terraform/cloudflare-storage.tf` — **R2 bucket** `wa-aas-assets` + **KV

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/CLOUDFLARE_BUILDOUT_PLAN.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
