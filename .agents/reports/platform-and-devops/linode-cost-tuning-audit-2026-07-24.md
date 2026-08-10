# Linode cost tuning audit — 2026-07-24

Checkout: `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/15a6000949ce1ab2a2c46176783abcc633657ecbaa7b70e9816c1b143a3b0f00`

Scope: source/config/report audit of WA-AAS apps, tools, sites, deploy scripts, runtime profiles, and existing ops docs for Linode sizing and cost-per-user control. No remote Linode mutation, public host proof, production metrics pull, or load benchmark was performed.

## Executive conclusion

The repo already has the right idea for a cost-controlled Linode footprint: the production runtime profile is narrow (`shell`, `crm`, `backend`) and static marketing sites/tools are separate from the core app. The main cost risk is that some deploy/runtime paths can still expand into every frontend app, every sandbox/internal tool, or always-on static nginx containers if they are used without discipline.

The cost-safe target is:

1. Run only the production profile on the app node: App Shell public routes, CRM, and chat-gateway backend.
2. Keep all tool micro-app containers off production unless a named tool is promoted, metered, and quota-controlled.
3. Serve static marketing sites from edge/static hosting where possible; only keep live cutover fallback sites on Linode.
4. Use shared Redis for rate limits in production.
5. Add hard runtime budgets, production billing telemetry, and a load-test sizing gate before treating any Linode plan as final.

## 2026-07-24 follow-up: source guardrails landed

The audit recommendation for tools/sites/runtime budgets is now encoded in
repo-owned source, but no live Linode deploy or reprovision was performed.

- `launch/compose.prod.yaml` now declares env-overridable CPU/memory ceilings
  for backend, frontend, and Caddy; it also sets frontend `NODE_OPTIONS` and
  backend `GATEWAY_JVM_*` heap defaults.
- `apps/app-shell-app/Dockerfile` carries the frontend heap default for image
  runs outside compose.
- `services/App-Shell/platform-ops/scripts/deploy/provision-vps.sh`,
  `provision-vps-manual.sh`, and `systemd/*` examples now include systemd
  MemoryMax, CPUQuota, TasksMax, LimitNOFILE, frontend heap, backend JVM heap,
  and a Caddy budget drop-in.
- `.agents/Scrolls/architecture/adrs/adr-2026-07-24-linode-runtime-budget-and-tool-hosting-policy.md`
  records the rule that tools stay local/on-demand until product-owned,
  quota-controlled, and metered, while static sites prefer edge/static hosting
  unless they are named live fallback/cutover origins.

## Current Linode-facing runtime surfaces

| Surface | Current repo state | Cost implication |
| --- | --- | --- |
| Production stack profile | `dev-stack-config.mjs` defines `production` as `shell`, `crm`, `backend`. | Good default. This is the profile to preserve for Linode. |
| Generic deploy-all path | `deploy-all.sh` selects packages, backend, and all frontend apps when no app/backend/package/site flag is passed. | High risk. A no-flag deploy can build/restart far more than the production bill of material. |
| `compose.prod.yaml` | One app node: Caddy, frontend, backend; assumes external managed Postgres via env files. | Clean production container topology, but no explicit CPU/memory limits yet. |
| VPS provisioner/systemd path | Provisions frontend/backend systemd services and also local Podman Postgres/Redis containers. | Needs a single DB strategy. Managed DB and local DB are currently both represented in the provisioning path. |
| Local compose stack | Includes Postgres, Redis, Redpanda, MinIO, optional backend/app-shell scaffolds. | Local/dev bill of material only; do not map directly to Linode production. |
| Routed app compose stack | One container per routed app. | Keep off production by default. The production profile does not require every routed app. |
| Sites compose stack | One-shot build containers plus persistent nginx containers for standalone sites. | Only live/cutover sites should stay always-on; non-live/external/degraded static sites should not consume Linode compute. |
| Monitoring compose stack | Prometheus, Grafana, exporters, Loki, Tempo, Alloy, blackbox; single instance, not per blue/green color. | Useful, but not free. Run one small monitoring stack with retention/sampling caps, not one per app node. |
| Tool fleet | Generated tools have stable ports and container wrappers; docs describe one container per tool. | Treat as local/internal/on-demand. Do not run `tools-all` as an always-on production fleet. |

## App inventory relevant to Linode

The app manifest has many routed surfaces, but only a subset should be in the low-cost Linode baseline.

| App/surface | Status from manifest/catalog | Linode stance |
| --- | --- | --- |
| App Shell | promoted | Always-on production frontend. |
| CRM | promoted | Always-on in current production profile. |
| Backend / chat-gateway | active | Always-on production API. |
| Chat | live/session-required, but not in production profile | Promote only when active user demand and backend cost controls are proven. |
| Projects | live/session-required, but not in production profile | Same as Chat. |
| Finance / Customer Success | seeded/transitional/degraded depending catalog path | Keep out of baseline until production owner/data path is proven. |
| Creative / Product / Legal | mock/transitional | Keep off baseline; static/mock surfaces should not drive recurring compute. |
| Tech / Game / Sandbox / Model Management | sandbox/experimental/internal | Never always-on public Linode by default. |
| Public `front-end` / `sites/wa-aas` | compatibility/degraded public route path | Needs live route resolution work before it is counted as a production surface. |

## Site inventory relevant to Linode

Source: `apps/app-shell-app/platform-ops/scripts/config/sites.registry.json`.

| Site | Registry deployment status | Edge/runtime | Linode stance |
| --- | --- | --- | --- |
| `yoursolarinfo` | live | compose-nginx | If it must remain on Linode, keep it as static nginx only; otherwise move to static edge hosting. |
| `leadcarvan` | live | dedicated Cloudflare tunnel fallback | Keep only if fallback role is still needed. Do not mix with WA-AAS platform routes. |
| `wa-aas` | degraded | WA-AAS Cloudflare tunnel/front-end | Fix/prove separately; do not size baseline from stale/degraded public route behavior. |
| `oneandonlybenji` | degraded | Cloudflare Pages | Should not need Linode compute. |
| `bookwithbenji` | degraded | Cloudflare Pages | Should not need Linode compute. |
| `yourhvacinfo` | non-live | unattached | Do not run in production. |
| `keystroke-lock` | external | Wix | Do not run in production. |

## Current official pricing anchors checked

Official Akamai pricing/docs checked on 2026-07-24:

- Shared CPU starts at US$5/month for 1 vCPU, 1 GB RAM, 25 GB SSD; the pricing page lists Shared CPU examples including Nanode 1 GB at US$5/month and Linode 8 GB at US$48/month.
- Dedicated CPU examples on the pricing page include G8 dedicated compute 4 GB / 2 vCPU at US$45/month and G8 dedicated general 8 GB / 2 vCPU at US$70/month.
- NodeBalancers are listed at US$10/month.
- Egress overage is listed at US$0.005/GB for standard regions.
- Object Storage is listed at US$0.02/GB-month, with a documented minimum/first-tier behavior on the object storage pricing docs.
- Managed PostgreSQL pricing is cluster/node based and should be priced through the Akamai calculator or Cloud Manager for the selected region and node count.

Pricing sources:

- https://www.akamai.com/cloud/pricing
- https://techdocs.akamai.com/cloud-computing/docs/shared-cpu-compute-instances
- https://techdocs.akamai.com/cloud-computing/docs/dedicated-cpu-compute-instances
- https://techdocs.akamai.com/cloud-computing/docs/object-storage-pricing

## Recommended Linode posture

### Phase 0: lowest-cost production pilot

Use one app node for Caddy, frontend, backend, Redis, and optionally local Postgres only if the database is still small and restore drills are proven.

Recommended constraints:

- Production profile only: `profile:production` / `shell + crm + backend`.
- No all-app compose stack.
- No always-on tool fleet.
- No remote full monorepo build on the app node unless the node is sized as a build worker.
- Static sites served at the edge or from a single existing Caddy/static path, not one persistent nginx per non-live site.
- Redis-backed API rate limits enabled with `API_RATE_LIMIT_STORE=redis`.

For cost modeling, a Shared CPU 8 GB anchor is currently US$48/month on Akamai's pricing page. That gives this rough floor before DB/backups/provider costs:

`monthly app-node cost per active user = 48 / monthly_active_users`

Examples:

| Monthly active users | US$48 app node only |
| ---: | ---: |
| 50 | US$0.96/user/month |
| 100 | US$0.48/user/month |
| 500 | US$0.096/user/month |
| 1,000 | US$0.048/user/month |

This is not the complete gross margin number. Add database, backups, storage, egress, monitoring, email/SMS/AI/API providers, and support tooling.

### Phase 1: predictable small production

Use one dedicated app node if CPU steal or p95 latency becomes visible under load. Official current anchors are US$45/month for a small G8 dedicated compute shape and US$70/month for a small G8 dedicated general shape. Whether shared or dedicated is cheaper depends on the measured bottleneck:

- If RAM is the bottleneck, Shared 8 GB may be the better first step.
- If CPU/p95 stability is the bottleneck, Dedicated CPU is the better step.
- If builds are the bottleneck, do not solve that by permanently oversizing the production app node; move builds to CI/a temporary builder.

### Phase 2: HA / blue-green

Run two app nodes only when uptime or release safety justifies doubling the app-node compute line item. The repo's blue/green docs expect shared Postgres and migration compatibility. Treat warm blue/green as a deliberate cost multiplier, not the default cheap baseline.

## Concrete tuning work needed in the repo

1. Make the Linode deploy default cost-safe.

   `deploy-all.sh` should not default to all frontend apps for ordinary Linode production deploys. Add either:

   - `--production-profile` that maps to `shell + crm + backend`, and make Linode wrappers use it, or
   - an explicit `--all` requirement so no-flag deploys fail closed.

2. Add runtime resource budgets.

   Add resource controls to the chosen production lane:

   - systemd path: `MemoryMax`, `CPUQuota`, `RestartSec`, `LimitNOFILE`, and explicit frontend/backend env budget files.
   - compose path: `mem_limit`/`cpus` or deploy-equivalent limits, depending the Docker Compose target mode.
   - frontend: carry over the local `NODE_OPTIONS=--max-old-space-size=384` idea into Linode env, then tune from real RSS/p95.
   - backend: set a JVM heap policy such as `JAVA_TOOL_OPTIONS` with `MaxRAMPercentage` or an explicit `-Xmx`, then tune from GC/RSS/p95.

3. Separate build cost from runtime cost.

   The repo has evidence that Next/app builds can need multi-GB heaps. Keep app nodes small by deploying prebuilt artifacts/images where possible:

   - Prefer CI-built images/digests for `compose.prod.yaml`.
   - Use `--local-jar` or artifact deployment for backend if using systemd.
   - Use `--skip-remote-build` only when the synced artifacts are known-current.
   - If remote builds are unavoidable, use a temporary larger build worker, not a permanently oversized production node.

4. Choose one database topology per environment.

   `compose.prod.yaml` says Postgres is external managed DB. The VPS provisioner still creates local Postgres/Redis containers. For Linode, make the choice explicit:

   - cheapest early path: local Postgres + offsite backups + restore proof;
   - safer production path: managed PostgreSQL + app node(s) only;
   - no ambiguous path where local Postgres is provisioned but unused.

5. Keep production rate limits on a shared store.

   The backend has startup validation requiring a shared rate-limit store in prod unless explicitly bypassed. Set:

   - `API_RATE_LIMIT_STORE=redis`
   - `API_RATE_LIMIT_REDIS_URL=redis://...`
   - review whether outage behavior should remain `fail-open` for early launch or move to `fail-closed` for abusive endpoints.

   Also align Cloudflare edge rate-limit paths with actual backend paths before relying on edge rate limits for cost protection.

6. Add cost-per-user telemetry.

   Existing billing/entitlement code gates plan capabilities, but it does not yet provide a full infra cost ledger. Add a nightly rollup by organization and active user:

   - request count by route/app;
   - p50/p95 latency by route/app;
   - backend CPU/RSS sampled from Prometheus;
   - DB query duration/count or pg_stat_statements rollup;
   - storage bytes and object count;
   - egress estimate;
   - provider pass-through units: AI tokens/images, email, SMS, WhatsApp, transcription, browser automation, etc.

   Target formula:

   `cost_per_active_user = (app_compute + database + redis + monitoring + backups + storage + egress + provider_costs) / active_users`

   For product margin, compute this by organization/workspace as well as globally.

7. Keep sites static and tools on-demand.

   Static marketing sites should be built once and served cheaply. Tool micro-apps should graduate into product-owned workflows with quotas before production hosting. Do not pay for one always-on container per sandbox tool.

8. Finish production monitoring before scaling decisions.

   The monitoring stack is present, but production placeholders, alert routing, and SLO enforcement are not proven from this audit. Minimum Linode sizing dashboard:

   - frontend RSS, CPU, event-loop lag, p95 route latency;
   - backend RSS, heap/GC, CPU, request rate, p95 route latency;
   - Redis memory/ops;
   - Postgres connections, cache hit ratio, slow queries, dead tuples, DB size;
   - Caddy request/egress;
   - per-service restart count;
   - monthly active users and active organizations.

9. Add a sizing benchmark gate.

   Before choosing a final Linode plan, run a production-profile load test against representative flows:

   - public page/health;
   - login/session check;
   - CRM list/create/update;
   - chat message send if Chat is promoted;
   - project collaboration if Projects is promoted.

   Capture p50/p95/p99, CPU, RSS, GC, DB connections, Redis ops, and error rate. Use the result to decide Shared vs Dedicated CPU and 4 GB vs 8 GB+.

## Cost controls to enforce operationally

- Production deploy command must name the target profile/apps explicitly.
- Blue/green second node should be off unless release/HA window requires it.
- Build containers and one-shot site builders should exit after producing artifacts.
- Non-live, external, degraded, mock, seeded, and sandbox surfaces should not run as always-on Linode services.
- Monitoring retention should stay capped; current Prometheus retention is 15 days.
- Trace sampling should stay capped; app config recommends 10% root traces.
- Per-tenant provider quotas should be hard limits, not dashboard-only alerts.
- Backups must have a restore proof before local Postgres is accepted for real customers.

## Immediate action plan

1. Add a `deploy:linode:production-profile --dry-run` path and make it print only shell, CRM, backend, and required packages.
2. Add systemd/compose resource budgets for frontend and backend.
3. Decide managed Postgres vs local Postgres for the next Linode target; document the decision in `deploy.local.example.sh` and provisioning docs.
4. Add a cost ledger/rollup table and first Prometheus/Grafana dashboard for cost-per-active-user.
5. Run a production-profile load test and record the smallest passing plan.

## Proof gaps

- No live Linode VM, Cloudflare, DNS, database, or public route was changed or probed.
- No production resource metrics were available in this checkout.
- No load test was run.
- No current Cloud Manager/API quote was pulled for the exact `g6-standard-2` default in `launch-linode-vm.sh`; official pricing anchors were checked from Akamai public pricing/docs instead.
- Managed Database exact cost depends on selected region, node size, and node count.
- The repo still has both systemd/provisioner and `compose.prod.yaml`
  production lanes. Source defaults now exist in both, but live effect requires
  an operator deploy/reprovision and post-change runtime measurements.
