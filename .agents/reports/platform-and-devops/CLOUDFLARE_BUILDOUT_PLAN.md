# Cloudflare Buildout Plan — WA-AAS

**Date:** 2026-06-10
**Author:** Claude (Opus 4.8)
**Status:** **Repo artifacts IMPLEMENTED (2026-06-10)** — all three tiers built in-repo via a
9-agent Sonnet workflow. Verified: app tests 12/12 green, no boundary violations, no committed
secrets, no new type errors. **Live application is GATED** on confirming account identity
(precondition #1) — no live Cloudflare DNS/LB/tunnel/zone/Workers state was mutated. See
§6 for the build inventory and the per-area `live_apply_steps`.

---

## 0. Read this first — scope & confidence

**What I inspected:** the repo's Cloudflare integration (app-shell admin API, Terraform,
`cloudflared` configs, deploy scripts) and the **Developer Platform** via the connected
Cloudflare MCP (Workers, KV, R2, D1, Hyperdrive).

**Two preconditions before acting on anything here:**

1. **Account identity is unverified.** The MCP-connected account reports **0 Workers, 0 KV,
   0 D1, 0 Hyperdrive, and R2 not enabled.** I read that as "the developer platform is
   greenfield." **But** the repo shows more than one Cloudflare account in play (the
   `cert.pem` defaulting to the `yoursolarinfo.com` account — see
   `.agents/knowledge-base/infra/cloudflare/TUNNELS.md:82`). The MCP tools are account-scoped
   with no whoami. **Before acting: confirm the MCP token's account == the account that owns
   `wa-aas.com`** (compare its `CLOUDFLARE_ACCOUNT_ID`). If they differ, the "0 resources"
   finding says nothing about production and Tier 3 below must be re-checked against the real
   account.

2. **Zone-level security/performance posture was NOT inspected.** WAF, rate limiting,
   DDoS/bot settings, SSL/TLS encryption mode, cache rules, DNSSEC, page/redirect rules, and
   Zero Trust Access policies are **invisible to the Developer Platform MCP** (it only exposes
   Workers/KV/R2/D1/Hyperdrive). Everything about those in Tier 2 is a **recommendation to
   audit**, not a finding. Audit via the dashboard or a zone-scoped API token.

So: Tier 1 (reliability) is grounded in repo evidence. Tier 2 (security/perf) is a structured
audit checklist. Tier 3 (new capabilities) assumes the greenfield finding holds after
precondition #1.

---

## 1. What we have today (the actual current state)

WA-AAS uses Cloudflare as a **smart DNS + tunnel + load-balancer + SaaS-hostname layer**. It
does **not** use the developer/compute/storage platform at all (no `wrangler.*` anywhere in
the repo; MCP shows zero dev-platform resources).

| Capability | Status | Where it lives |
| --- | --- | --- |
| **DNS** for multiple zones (`wa-aas.com`, `yoursolarinfo.com`, `oneandonlybenji.com`, `bookwithbenji.com`, `leadcarvan.com`) | In use | App-shell admin API + Cloudflare dashboard |
| **Tunnels** (`cloudflared`) routing customer hostnames → local origin ports | In use, **fragile** | `launch/cloudflared/wa-aas.yml`, `cloudflare-tunnel.sh` |
| **Cloudflare-for-SaaS** custom hostnames + Origin CA certs | In use | `caddy/Caddyfile.cloudflare-saas`, deploy scripts |
| **Load Balancing** (blue/green canary, weighted random-steering, `/healthz` monitor) | Codified in Terraform | `launch/env/infra/terraform/cloudflare-lb.tf` |
| **Programmatic edge control** (zones, DNS, tunnel config, sync-core, status) | In use | `apps/app-shell-app/src/lib/cloudflare.ts` + `/api/admin/cloudflare/*` |
| Workers / KV / R2 / D1 / Hyperdrive / Pages | **Unused** | — |
| WAF / rate-limit / bot / Turnstile / Zero Trust Access | **Not inspected** | — |

**The model:** Cloudflare terminates customer TLS → tunnel (or LB → Caddy origin TLS) →
App Shell on `:3000` and per-customer apps on `:3011 / :3012 / :4173`.

---

## 2. Concrete gaps already found (these are real, not hypothetical)

These come straight out of the repo and outage history — they outrank any new-product adoption.

- **G1 — The production connector is not durable.** `wa-aas.com` was last restored by hand
  via a Dockerized `cloudflared` for tunnel `008f829b-7d67-4192-a904-9bb30328bfb7`, running
  from `/tmp` with **no restart policy and no persistent config** — the repo itself flags it
  as "a live recovery path until promoted into a durable service"
  (`OPERATIONS.md:95`, `TUNNELS.md:83`). The outage history (Cloudflare `530` / error `1033`
  = "no healthy connector") proves this has already caused downtime. **This is the
  single highest-priority item.**

- **G2 — Per-customer tunnel origins are hardcoded.** `cloudflare.ts:17-21` hardcodes
  `yoursolarinfo → :3011`, `leadcarvan → :3012`, brand sites → `:4173`, and the hostnames are
  baked into `buildBrandTunnelHostnames()` / `buildYourSolarInfoTunnelHostnames()`. Onboarding
  a new SaaS customer currently means **editing and redeploying TypeScript.** This is the
  scaling bottleneck for the SaaS product.

- **G3 — Single tunnel = single point of failure.** One named tunnel
  (`008f829b…`) fronts every hostname (`launch/cloudflared/wa-aas.yml`). One connector dies →
  every customer domain returns 1033 simultaneously, as already happened.

- **G4 — Two parallel ingress paths.** The LB/Caddy/Origin-CA path (Terraform) and the
  Tunnel path (`cloudflared`) both exist and partly overlap (`edge.wa-aas.com` appears in
  both). It's unclear which is authoritative in production. Pick one as primary; document the
  other as fallback.

---

## 3. The plan — three tiers, pick what you want

### Tier 1 — Reliability & operability (do first; grounded in §2)

| # | Action | Why | Effort |
| --- | --- | --- | --- |
| 1.1 | **Promote the connector to a durable service.** Add `cloudflared` to `launch/compose.yaml` (or a systemd unit) with `restart: unless-stopped`, a persistent `/etc/cloudflared` config + credentials mount, and a log target. Kill the `/tmp` Docker hack. | Closes G1 — the actual cause of past downtime. | S |
| 1.2 | **Run ≥2 connector replicas** for the same tunnel (Cloudflare HA tunnels support multiple connectors). | Closes G3 — survives a single connector death with no DNS change. | S |
| 1.3 | **Data-drive SaaS hostname→origin mapping.** Move the hardcoded ports/hostnames out of `cloudflare.ts` into config (DB table `cloudflare_dns` already exists — `db/postgres/init/001_cloudflare_dns.sql` — or a tenants table) and have `sync-core` build tunnel ingress from it. | Closes G2 — onboard a customer via data, not a code deploy. | M |
| 1.4 | **Decide the canonical ingress: Tunnel vs LB+Caddy.** Document one as primary in the cloudflare README; make the other an explicit, tested fallback. Reconcile the duplicate `edge.wa-aas.com`. | Closes G4 — removes "which path is live?" ambiguity. | S |
| 1.5 | **Add synthetic uptime checks + alerting** on each customer hostname (Cloudflare Health Checks / Notifications, or external) so 1033/530 pages you before customers do. | The last outage was found by manual probing. | S |
| 1.6 | **Codify what's hand-managed.** DNS records and tunnel config are currently mutated via the admin API at runtime; the LB is in Terraform. Bring tunnel config + customer DNS under the same IaC (Terraform `cloudflare_*` resources) so state is reviewable and recoverable. | Removes config drift; makes recovery a `terraform apply`. | M |

### Tier 2 — Security & performance posture (audit first — NOT inspected)

Each of these needs a dashboard/zone-token audit before action. Listed in rough value order.

| # | Action | Why |
| --- | --- | --- |
| 2.1 | **Confirm SSL/TLS mode is Full (Strict)** on every zone. With Origin CA certs on Caddy, anything less than Full(Strict) is a downgrade/MITM gap. | Correctness/security baseline. |
| 2.2 | **Enable WAF managed rulesets + a rate-limiting rule** on auth/admin routes (`/api/auth/login`, `/api/admin/*`). | The admin Cloudflare API is internet-reachable; rate-limit it. |
| 2.3 | **Put Cloudflare Access (Zero Trust) in front of `/api/admin/*`.** Today admin is "must have admin access" at the app layer only. Access adds an identity gate at the edge before traffic reaches origin. | Defense in depth for the most sensitive surface. |
| 2.4 | **Turnstile on public forms / login.** A skill (`turnstile-spin`) and managed siteverify Worker pattern are already available in this environment. | Bot/abuse protection on signup/login/lead forms (esp. leadcarvan). |
| 2.5 | **Enable DNSSEC** on each zone; verify **bot fight mode** and **DDoS managed rules** are on. | Standard hardening; cheap. |
| 2.6 | **Cache rules + Tiered Cache** for static/Next assets; confirm `cache-control` from origin is honored. | Offload origin; faster global TTFB. |
| 2.7 | **Review API token scopes.** `CLOUDFLARE_API_TOKEN` needs Zone:DNS + Account:Load Balancing + Tunnel edit. Confirm it's least-privilege and rotated (a `SECRET_ROTATION.md` runbook exists). | Blast-radius reduction. |

### Tier 3 — New capabilities (assumes greenfield holds after precondition #1)

Adopt selectively where it removes origin load or risk — not for its own sake.

| # | Capability | Concrete fit in WA-AAS | Pull |
| --- | --- | --- | --- |
| 3.1 | **R2** (enable first — currently off) | Object storage for uploads/assets/creative-app media, **zero egress fees** vs. origin disk. Strong fit if any app stores files. | High if you store blobs |
| 3.2 | **Workers** | Edge auth-gate, redirects, signed-URL minting, A/B at edge, lightweight per-tenant routing (could replace some hardcoded routing in G2). | Medium |
| 3.3 | **KV** | Edge config for the per-tenant hostname→origin map (3.2 + 1.3 together): tenant routing as edge data, no redeploy. | Medium |
| 3.4 | **Turnstile** | (also in 2.4) bot protection — lowest-effort, highest-immediate-value new product. | High |
| 3.5 | **Pages** | Host the static marketing/brand sites (oneandonlybenji, bookwithbenji) directly on Pages instead of tunneling `:4173` to a local origin — removes those from the connector's failure domain entirely. | High for brand sites |
| 3.6 | **Hyperdrive** | Only if a Worker ever needs to reach the Postgres backend with pooled, accelerated connections. Not needed yet. | Low (later) |
| 3.7 | **D1 / Workers AI / Vectorize / Queues** | No current driver in the repo. Skip until a concrete need appears. | None now |

---

## 4. Suggested sequencing

1. **Verify precondition #1** (account identity) — 10 min, unblocks everything.
2. **Tier 1.1 + 1.2** (durable HA connector) — stops the recurring outage. Highest ROI.
3. **Tier 2 audit pass** (one sitting in the dashboard) — turns "not inspected" into findings;
   most fixes are toggles.
4. **Tier 1.3 + 1.6** (data-driven SaaS routing under IaC) — unblocks customer onboarding.
5. **Tier 3.5 + 3.1 + 3.4** (Pages for brand sites, R2 for blobs, Turnstile) — the
   highest-value new-product adoptions, each shrinking the connector's failure domain or
   adding protection.
6. Everything else as need arises.

## 5. What I need from you to go further

- **Account confirmation** (precondition #1) — the only thing genuinely blocked on you.
- **Which tier(s)** you want me to turn into implementation work. Tier 1 is code/IaC in this
  repo (I can do it directly); Tier 2 is mostly dashboard toggles (I can script the
  API/Terraform pieces and give you a click-list for the rest); Tier 3 is new scaffolding.

---

## 6. Build inventory (what now exists in the repo — 2026-06-10)

Built by a 9-agent Sonnet workflow. Verify pass: `pass_with_warnings` (warnings closed).

**Tier 1 — Reliability**
- `launch/compose.yaml` + `launch/cloudflared/.gitignore` + README — **2 durable HA `cloudflared`
  connectors** (`cloudflared`, `cloudflared-2`, `restart: unless-stopped`, credentials mounted
  read-only via `$CLOUDFLARED_CREDENTIALS_FILE`, never committed). Also promotes the broken
  self-referential `launch/compose.yaml` symlink into the real canonical file. *(G1, G3)*
- `apps/app-shell-app/src/config/tenants.ts` (+README) and refactored `src/lib/cloudflare.ts`
  + tests — **data-driven tenant registry** (6 hostnames); adding a customer is now a config
  edit, not a code change. Public signatures preserved; 12/12 tests green. *(G2)*
- `launch/env/infra/terraform/cloudflare-tunnel.tf`, `cloudflare-dns.tf`,
  `cloudflare-healthcheck.tf` — **tunnel ingress + customer DNS + health-check/alerting as IaC**
  (provider pinned `~> 4.40`, resources coded against v4.40 docs). *(1.5, 1.6)*

**Tier 2 — Security**
- `launch/env/infra/terraform/cloudflare-security.tf` — SSL Full(Strict), Always-HTTPS,
  min-TLS-1.2, DNSSEC, WAF managed ruleset, rate-limiting on `/api/auth` + `/api/admin`.
- `.agents/knowledge-base/infra/cloudflare/SECURITY_AUDIT_CHECKLIST.md` — per-zone dashboard
  click-list for the non-IaC toggles + token least-privilege table.
- `launch/cloudflare/scripts/cf-audit.sh` — **read-only** zone-posture audit (GET only).
- `launch/cloudflare/workers/turnstile-siteverify/` + `apps/app-shell-app/src/components/turnstile/`
  — **Turnstile** verify Worker + React widget + `verifyTurnstile()` server helper.

**Tier 3 — New capabilities**
- `launch/env/infra/terraform/cloudflare-storage.tf` — **R2 bucket** `wa-aas-assets` + **KV
  namespace** `wa-aas-edge-config` (gated: enable R2 in dashboard first).
- `launch/cloudflare/workers/edge-router/` — **Worker** with R2 (zero-egress asset serving +
  signed URLs), KV tenant-routing read path, auth-gate stub, vitest suite.
- `launch/cloudflare/pages/{oneandonlybenji,bookwithbenji,leadcarvan}/` + `MIGRATION_RUNBOOK.md`
  — **Pages** configs to move brand sites off the tunnel (leadcarvan ships `_worker.js` to proxy
  its inquiry API). Removes brand sites from the connector failure domain. *(3.5)*
- Root `package.json` scripts: `tunnel:up|logs|ps`, `cf:audit`, `deploy:edge-router`.

### Gated live-apply steps (require account confirmation first — none auto-run)
1. **Confirm account identity** — `CLOUDFLARE_ACCOUNT_ID` == the account owning `wa-aas.com`.
2. **Token scope** — expand `CLOUDFLARE_API_TOKEN`: + Zone:Settings, Account:Zero-Trust(Tunnel),
   Account:Notifications, Account:Workers-KV, Account:R2 (Terraform needs these).
3. **Terraform** — `cd launch/env/infra/terraform && terraform init && fmt -check && validate &&
   plan && apply` (binary not available here — operator must validate; agent C flagged the
   notification_policy `status` enum + Pro-plan requirement for WAF/healthcheck as verify-before-apply).
4. **DNSSEC** — add the DS record at each registrar (`terraform output dnssec_ds_record`).
5. **R2** — enable in dashboard, then `terraform apply -target=cloudflare_r2_bucket.assets
   -target=cloudflare_workers_kv_namespace.edge_config`; paste the KV id into edge-router `wrangler.jsonc`.
6. **Workers/Turnstile** — create Turnstile widget; `wrangler secret put TURNSTILE_SECRET` /
   `URL_SIGNING_KEY`; `wrangler deploy` each worker.
7. **Pages** — per `MIGRATION_RUNBOOK.md`; after each brand site is verified, remove its entry
   from `tenants.ts` + tunnel ingress.
8. **Connector** — ensure credentials JSON on host, `bun run tunnel:up`, verify 2 healthy connectors.
9. **Security audit** — run `bun run cf:audit`, then work the `SECURITY_AUDIT_CHECKLIST.md` per zone.

### Known follow-ups / open decisions
- **ADR needed:** Tunnel vs LB as the canonical path for `edge.wa-aas.com` (currently split —
  LB owns `edge`, tunnel owns the apexes). Don't `terraform apply` the DNS until decided.
- `yoursolarinfo.com` security hardening is not yet wired (only `wa-aas.com` zone); duplicate or
  `for_each` the security resources if it's in scope.
- `MIGRATION_RUNBOOK.md` references removing constants from `cloudflare.ts`; post-refactor those
  live in `tenants.ts` (the per-site READMEs point to the right place).

---
*No live DNS / LB / tunnel / zone / Workers settings were modified. All changes are repo artifacts.*
