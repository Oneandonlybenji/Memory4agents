# Cloudflare Domain Strategy — Review & Improvement Plan

_Reviewed: 2026-06-13 · Branch: `cleanup/app-shell-structure`_

## Scope

How WA-AAS routes its public domains through Cloudflare, where the strategy is
fragmented, and what to fix. Covers the tunnel(s), Terraform IaC, the edge-router
Worker, the Cloudflare Pages migration, and the app-shell middleware
(`proxy.ts`).

Domains in play: `leadcaravan.com` (primary platform host), retired `wa-aas.com`,
`yoursolarinfo.com`, `oneandonlybenji.com`, `bookwithbenji.com`.

---

## TL;DR

The domain strategy is spread across **four control planes** that partly
contradict each other. The single most useful lens is **what is actually running**
vs **what is checked in but inert**:

- **Live (hand-run):** one named tunnel (`008f829b-…`) driven by a static local
  file `launch/cloudflared/wa-aas.yml`, a second dedicated tunnel (`be9ca09b-…`)
  for leadcaravan, and the real per-request logic in `apps/app-shell-app/src/app/proxy.ts`.
- **Inert (checked in, no evidence of apply):** the Terraform suite under
  `launch/env/infra/terraform/` (no state backend configured), the `edge-router`
  Worker (placeholder KV id, routes commented out), and the Pages migration
  (`MIGRATION_RUNBOOK.md`, all steps `[GATED]`).

Most "improvements" below are really **"finish or delete a parallel thing that was
already started."** The two highest-leverage fixes are **(1)** collapse the three
competing tunnel-config writers to one, and **(2)** extend security hardening
beyond the single zone it covers today.

---

## What's actually running

| Plane | File / location | Role | State |
| --- | --- | --- | --- |
| Tunnel (main) | `launch/cloudflared/wa-aas.yml` (id `008f829b-…`) | Static ingress map: hostnames → docker services (`app-shell:3000`, `yoursolarinfo:80`, …) | **Live**, hand-run Docker `cloudflared` container |
| Tunnel (leadcaravan) | dedicated id `be9ca09b-…` (per Pages runbook) | leadcaravan.com → `127.0.0.1:3012` | **Live**, separate connector |
| App middleware | `apps/app-shell-app/src/app/proxy.ts` | `wa-aas.com/* → leadcaravan.com/*` 308 redirect; custom-hostname tenant routing; session-gated app routing | **Live** |
| Tenant registry | `apps/app-shell-app/src/config/tenants.ts` + generator in `src/lib/cloudflare.ts` | Source of truth for tenant hostname → origin; `buildManagedTunnelHostnames`/`buildCoreTunnelConfig` generate a tunnel config | **Live code**, but generated config has drifted from the live file |

Your own `TUNNELS.md` describes the live connector as "a live recovery path until
it is promoted into a durable service with a restart policy and non-`/tmp`
config." The production path is currently the least-managed one.

## What's checked in but inert

| Plane | Location | Intended role | Why inert |
| --- | --- | --- | --- |
| Terraform IaC | `launch/env/infra/terraform/` | Nodes + LB blue/green + tunnel ingress + DNS + security + healthchecks + R2/KV | No remote state backend (commented out); no evidence `apply` has run |
| Edge Worker | `launch/cloudflare/workers/edge-router/` | R2 asset serving, KV tenant routing, blue/green steering, signed URLs | `wrangler.jsonc` KV id is a placeholder; routes commented out; not deployed |
| Pages migration | `launch/cloudflare/pages/` + `MIGRATION_RUNBOOK.md` | Move 3 brand sites off the tunnel onto Cloudflare Pages | All steps `[GATED]`, in flight |

---

## Findings (priority order)

### 1. Three writers fight over one tunnel's ingress config — HIGH

A cloudflared connector reads **either** a local config file **or** Cloudflare's
remote-managed config — never both. Three sources try to own it:

- **Live local file** `launch/cloudflared/wa-aas.yml` — origins are docker service
  names over plain HTTP (`app-shell:3000`, `yoursolarinfo:80`). This is what the
  running connector actually uses.
- **Terraform** `cloudflare_zero_trust_tunnel_cloudflared_config.main`
  (`cloudflare-tunnel.tf`) — remote-managed, origins → `https://localhost:443`
  (Caddy/TLS, `no_tls_verify`).
- **App admin API** `POST_SYNC_CORE` / `PATCH_TUNNEL_CONFIG`
  (`apps/app-shell-app/src/app/api/admin/cloudflare_route.ts`) →
  `client.updateTunnelConfig(buildCoreTunnelConfig(...))` — also remote-managed,
  origins from the generator (`127.0.0.1:3011`, …).

Consequences:
- The two **remote-managed** writers (Terraform + admin API) would clobber each other.
- **Both are silently ignored** by the live connector because it runs with a local
  config file.
- They disagree on origin scheme/host. **Running `terraform apply` (or hitting the
  admin sync) would silently re-route live traffic** to an origin shape the running
  stack may not serve.

**Fix:** choose one config mode. Recommended: **remotely-managed**, generated from
the existing `buildCoreTunnelConfig` generator. Make the local file read-only/dev,
and make Terraform's tunnel-config resource either the single writer or remove it
in favor of the app sync — but not both. Document the decision in an ADR.

### 2. Security hardening covers 1 zone of 4 — HIGH

`cloudflare-security.tf` (WAF managed ruleset, DNSSEC, rate-limit on
`/api/auth/login` + `/api/admin/*`, SSL-strict / TLS 1.2+ / TLS 1.3) is scoped to
`var.cloudflare_zone_id` = **leadcaravan only**. `yoursolarinfo.com`,
`oneandonlybenji.com`, and `bookwithbenji.com` get **no WAF, no DNSSEC, no
rate-limiting, no TLS floor**. The file acknowledges this and punts ("duplicate the
resources or extend to `for_each`").

**Fix:** introduce `var.managed_zone_ids` (list) and convert
`cloudflare_zone_settings_override`, `cloudflare_zone_dnssec`, and the two
`cloudflare_ruleset` resources to `for_each` over it. Same change applies to the
audit script (finding #6).

### 3. Tenant/domain identity is duplicated — but the generator already exists — MEDIUM

A generator (`buildManagedTunnelHostnames` + `buildCoreTunnelConfig` in
`apps/app-shell-app/src/lib/cloudflare.ts`) exists and is unit-tested — its test
asserts "a new tenant flows automatically into the tunnel ingress config." But the
**live `wa-aas.yml` is hand-maintained and has drifted** from it (different
origins; it now lists brand domains that the migration runbook's own audit claims
shouldn't be there).

So this is **not** "consolidate N hand-written files." It is **"the generator is
written but not wired into the deploy path — the live config is still hand-edited."**

`tenants.ts` itself names the intended end state: mirror entries into
`local_ops.cloudflare_tunnel_hostnames` so the DB is the runtime source of truth.

**Fix:** wire `buildCoreTunnelConfig` into CI/deploy (generate `wa-aas.yml`, or
push via the admin sync) so the live config is generated, not authored by hand.
Aligns directly with #1.

### 4. `edge.leadcaravan.com` is double-claimed (dead config, not live conflict) — LOW

The LB owns `edge.leadcaravan.com` (`cloudflare-lb.tf`), and DNS deliberately
excludes it (`cloudflare-dns.tf`). But `wa-aas.yml` **also** has an ingress rule
for it. Because DNS sends that host to the LB, the tunnel rule is **unreachable
dead config** — harmless today, but exactly the stale entry that bites during a
cutover.

**Fix:** remove the `edge.leadcaravan.com` rule from `wa-aas.yml`, and write the
tunnel-vs-LB routing ADR the Terraform README already asks for "before the next
apply."

### 5. Two blue/green mechanisms for the same job — MEDIUM

- **LB `random_steering`** (`cloudflare-lb.tf`) — pool weights owned by
  `flip-active-color.sh` / `canary-rollout.sh`.
- **Edge Worker `__bluegreen_routing__` KV key** (`edge-router/src/index.ts`) — the
  Worker comment states it "replaces the DNS/LB flip."

These are mutually exclusive control planes for one problem. Running both is how a
canary ends up steered two different ways at once. (There is **no** tunnel-based
blue/green — only these two.)

**Fix:** pick one as the canonical canary control plane; delete or explicitly
shelve the other.

### 6. Smaller items — LOW

- **Audit script single-zone.** `launch/cloudflare/scripts/cf-audit.sh` audits one
  zone; loop it over all four (same gap as #2).
- **Provider version debt.** Terraform pins `cloudflare ~> 4.40`. The README notes
  v5 "reshaped LB steering and renamed `cloudflare_record` attributes" — standing
  migration debt to clear before any real `apply`. (v5 specifics not verified here;
  cited from the repo's own README.)
- **No remote TF state.** `versions.tf` has a commented backend block; state holds
  secrets and multiple operators would clobber. Configure a locked remote backend
  before treating the IaC as real.
- **Tunnel created out-of-band.** `tunnel_id` is hardcoded and credentials are
  manual; fine, but document it as an explicit boundary of the IaC.
- **Mid-transition brand sites.** Two separate tunnels plus an in-flight Pages
  migration. Finishing the Pages migration removes three domains from the tunnel's
  failure domain and shrinks the overall surface.

---

## Recommended sequence

1. **Pick one tunnel-config mode** (remote-managed, fed by the existing generator)
   and neutralize the other two writers. _Stops the silent-reroute risk (#1, #3)._
2. **`for_each` the security resources across all four zones**, and do the same in
   `cf-audit.sh`. _Closes a real security hole cheaply (#2, #6)._
3. **Write the tunnel-vs-LB ADR** the README asks for, remove the dead
   `edge.leadcaravan.com` tunnel rule, and **finish the Pages migration** to drop
   brand sites off the tunnel. _(#4, brand sites.)_
4. **Decide LB-vs-Worker for blue/green** and delete the loser. _(#5.)_
5. **Bump the Terraform provider v4 → v5** and configure remote state before the
   first real `apply`. _(#6.)_

Items 1 and 2 carry the most leverage.

## Execution checklists

- Pass 1 A/B/C: `.agents/Scrolls/checklists/cloudflare-domain-strategy-pass-1-abc-checklist.md`
- Pass 2 D/E/F: `.agents/Scrolls/checklists/cloudflare-domain-strategy-pass-2-def-checklist.md`

---

## Evidence index (paths)

- Tunnel (live): `launch/cloudflared/wa-aas.yml`
- Tunnel IaC: `launch/env/infra/terraform/cloudflare-tunnel.tf`, `cloudflare-dns.tf`
- LB / blue-green: `launch/env/infra/terraform/cloudflare-lb.tf`
- Security: `launch/env/infra/terraform/cloudflare-security.tf`, `variables.tf` (`yoursolarinfo_zone_id`)
- Storage: `launch/env/infra/terraform/cloudflare-storage.tf`
- Edge Worker: `launch/cloudflare/workers/edge-router/src/index.ts`, `wrangler.jsonc`
- Pages migration: `launch/cloudflare/pages/MIGRATION_RUNBOOK.md`, `launch/cloudflare/pages/{leadcarvan,oneandonlybenji,bookwithbenji}/`
- Generator: `apps/app-shell-app/src/lib/cloudflare.ts` (`buildManagedTunnelHostnames`, `buildCoreTunnelConfig`)
- Admin sync: `apps/app-shell-app/src/app/api/admin/cloudflare_route.ts` (`POST_SYNC_CORE`, `PATCH_TUNNEL_CONFIG`)
- Tenant registry: `apps/app-shell-app/src/config/tenants.ts`
- App middleware: `apps/app-shell-app/src/app/proxy.ts`
- Audit: `launch/cloudflare/scripts/cf-audit.sh`
- Docs: `.agents/knowledge-base/infra/cloudflare/{README,CONFIGURATION,TUNNELS}.md`
