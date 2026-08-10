# Docker container hosting cost model — 2026-07-24

Checkout: `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/15a6000949ce1ab2a2c46176783abcc633657ecbaa7b70e9816c1b143a3b0f00`

Scope: local Docker runtime inventory plus a reusable cost formula for Linode + Cloudflare versus local Docker + Cloudflare. No containers were restarted, stopped, rebuilt, or deployed. No Docker env vars were dumped.

## Executive result

The local Docker environment currently represents a development/full-surface runtime, not a cost-safe production shape. The snapshot has 81 running containers in the detailed inventory, with Docker Compose reporting these main groups:

| Compose group | Compose-reported running containers | Role |
| --- | ---: | --- |
| `wa-aas` | 24 | core platform, backend, data, edge tunnels, observability, dev scaffolds |
| `apps` | 11 | routed app containers |
| `sites` | 6 | standalone static site nginx containers |
| `tools` | 39 | tool micro-app containers and previews |

The detailed Docker stats snapshot measured:

- total running container RSS: about 6.38 GiB;
- total sampled CPU: about 50.14 Docker CPU percent in the detailed sample;
- local Docker storage footprint: 15.22 GB images, 2.019 GB containers, 43.26 GB local volumes, and 3.034 GB build cache;
- host capacity exposed to Docker Desktop: 32 CPUs and about 62.75 GiB memory.

The important conclusion: if everything currently running locally were hosted as always-on containers, the tools and dev-only surfaces would drive a large share of recurring cost while contributing little production value. The cost-controlled hosted model should run only promoted runtime surfaces, move static sites to Cloudflare static hosting, keep tools on-demand, and allocate database/backup costs explicitly.

## Pricing anchors checked

Official public prices checked on 2026-07-24:

| Provider | Price anchor used in formulas |
| --- | --- |
| Akamai/Linode | Shared CPU 8 GB example: US$48/month, 4 vCPU, 8 GB RAM, 160 GB storage, 5 TB transfer. Nanode 1 GB example: US$5/month. G8 Dedicated examples include 4 GB / 2 vCPU at US$45/month and 8 GB / 2 vCPU at US$70/month. Standard egress overage: US$0.005/GB. NodeBalancer: US$10/month. |
| Cloudflare Workers | Workers Paid minimum: US$5/month. Example formulas show 10M included requests, then US$0.30/million requests; 30M included CPU ms, then US$0.02/million CPU ms. Static asset requests can be free/unlimited when served as static assets rather than dynamic Worker invocations. |
| Cloudflare R2 | Standard storage: US$0.015/GB-month; Class A operations: US$4.50/million; Class B operations: US$0.36/million; free tier: 10 GB-month, 1M Class A, 10M Class B; egress to Internet free. |
| Cloudflare free plan/add-ons | Free plan exists for basic site acceleration/security. Load Balancing starts at US$5/month. Rate Limiting is priced on total HTTP traffic. Argo/Smart Shield starts at US$5/month. Advanced Certificate Manager starts at US$10/month. |

Sources:

- https://www.akamai.com/cloud/pricing
- https://developers.cloudflare.com/workers/platform/pricing/
- https://developers.cloudflare.com/r2/pricing/
- https://www.cloudflare.com/plans/free/

## Formula set

Use two formulas: one for capacity planning and one for allocating a known monthly bill across containers/groups.

### 1. Capacity formula

This decides which host plan can run a set of containers.

```text
required_ram_gib =
  (sum(container_rss_gib) * RAM_HEADROOM)
  + OS_RESERVE_GIB
  + BUILD_RESERVE_GIB

required_cpu_vcpu =
  max(
    p95_sum_container_cpu_vcpu * CPU_HEADROOM,
    minimum_runtime_vcpu
  )

required_disk_gb =
  docker_images_gb
  + docker_container_writable_gb
  + persistent_volumes_gb
  + build_cache_gb
  + backup_staging_gb
  + DISK_HEADROOM_GB

required_transfer_gb =
  public_egress_gb
  + origin_to_edge_egress_gb
  + backup_transfer_gb
```

Recommended starting variables:

| Variable | Pilot value | Production value |
| --- | ---: | ---: |
| `RAM_HEADROOM` | 1.5 | 2.0 |
| `CPU_HEADROOM` | 2.0 | 3.0 |
| `OS_RESERVE_GIB` | 1.0 | 2.0 |
| `BUILD_RESERVE_GIB` | 0 if builds happen in CI; 4+ if remote builds happen on host | 0; production nodes should not be build workers |
| `DISK_HEADROOM_GB` | 20 | 50+ |

For the current local full-surface snapshot:

```text
required_ram_gib with pilot headroom ~= 6.38 * 1.5 + 1.0 = 10.57 GiB
```

That means the full current local runtime is not a clean fit for an 8 GB Linode if hosted as-is with sane headroom. The promoted production baseline is much smaller.

### 2. Cost allocation formula

This divides a known monthly hosting pool across groups or containers.

```text
cpu_weight_i     = avg_cpu_pct_i / sum(avg_cpu_pct_all)
ram_weight_i     = rss_gib_i / sum(rss_gib_all)
storage_weight_i = persistent_storage_gb_i / sum(persistent_storage_gb_all)
egress_weight_i  = egress_gb_i / sum(egress_gb_all)

allocation_weight_i =
  (CPU_SHARE * cpu_weight_i)
  + (RAM_SHARE * ram_weight_i)
  + (STORAGE_SHARE * storage_weight_i)
  + (EGRESS_SHARE * egress_weight_i)

allocated_host_cost_i =
  allocation_weight_i * monthly_host_pool_cost

total_container_cost_i =
  allocated_host_cost_i
  + dedicated_provider_cost_i
  + dedicated_storage_cost_i
  + dedicated_cloudflare_cost_i
  + dedicated_backup_cost_i
```

Recommended default weights:

```text
CPU_SHARE     = 0.35
RAM_SHARE     = 0.35
STORAGE_SHARE = 0.20
EGRESS_SHARE  = 0.10
```

For the illustrative tables below, storage attribution per container was not measured, so the per-container allocation uses a simpler runtime-only split:

```text
allocated_cost_i = HOST_MONTHLY * (0.50 * cpu_weight_i + 0.50 * ram_weight_i)
```

The host pool used for the examples is Akamai/Linode Shared CPU 8 GB at US$48/month. This is only an allocation anchor; it is not a claim that the full local stack should be deployed to a single 8 GB node.

### 3. Local Docker + Cloudflare formula

For local hosting behind Cloudflare, the host bill is not zero. Use:

```text
local_host_monthly =
  ((average_watts / 1000) * 730 * electricity_cost_per_kwh)
  + (hardware_purchase_price / depreciation_months)
  + incremental_isp_or_static_ip_cost
  + local_backup_cost
  + local_monitoring_cost
  + cloudflare_edge_cost
```

Example only:

```text
average_watts = 150
electricity_cost_per_kwh = 0.17
hardware_purchase_price = 1200
depreciation_months = 36
incremental_isp_or_static_ip_cost = 0
R2 backup storage example for 43.26 GB standard storage:
  max(0, 43.26 - 10 free GB) * 0.015 = about US$0.50/month before operation charges

local_host_monthly ~= (0.150 * 730 * 0.17) + (1200 / 36) + 0.50
local_host_monthly ~= US$52.45/month
```

If the hardware is already sunk and you only care about incremental cash cost:

```text
incremental_local_monthly ~= power + backup + Cloudflare add-ons
incremental_local_monthly ~= US$19.12/month in the example above
```

### 4. Linode + Cloudflare formula

```text
linode_cloudflare_monthly =
  app_node_plan_cost
  + db_cost
  + redis_cost
  + object_storage_cost
  + backup_cost
  + nodebalancer_or_lb_cost
  + cloudflare_workers_cost
  + cloudflare_r2_cost
  + cloudflare_addons_cost
  + overage_egress_cost
```

For a static site moved to Cloudflare Pages/static assets:

```text
static_site_cloudflare_cost =
  cloudflare_zone_plan_cost
  + workers_cost_if_dynamic
  + r2_storage_and_ops_if_assets_live_in_r2
  + paid_addons_if_enabled
```

For a dynamic app container kept on Linode:

```text
dynamic_container_linode_cost =
  allocated_app_node_cost
  + app_specific_storage
  + app_specific_provider_costs
  + app_specific_cloudflare_costs
```

## Current group allocation snapshot

Illustrative allocation against a US$48/month host pool:

| Group | Containers | CPU % sample | RSS GiB | Net out GiB | Allocated host cost |
| --- | ---: | ---: | ---: | ---: | ---: |
| `tools/tool-microapps` | 39 | 20.31 | 3.58 | 0.02 | US$23.21 |
| `apps/routed-apps` | 11 | 0.52 | 0.95 | 0.00 | US$3.84 |
| `wa-aas/data-plane` | 7 | 7.16 | 0.60 | 4.67 | US$5.70 |
| `wa-aas/core-runtime` | 5 | 1.04 | 0.56 | 0.03 | US$2.60 |
| `wa-aas/observability` | 6 | 2.54 | 0.40 | 0.12 | US$2.71 |
| `wa-aas/edge-tunnels` | 5 | 18.57 | 0.14 | 0.28 | US$9.41 |
| `sites/static-sites` | 6 | 0.00 | 0.14 | 0.00 | US$0.52 |
| `wa-aas/dev-scaffold` | 2 | 0.00 | 0.00 | 0.00 | US$0.01 |

Short three-sample CPU averaging showed the same broad conclusion: tools, data-plane polling/services, and edge tunnel containers dominate sampled CPU; memory is dominated by the two large preview containers plus tool/app runtimes.

## Current per-container allocation snapshot

Illustrative allocation against a US$48/month host pool:

| Group | Container | Service | CPU % | RSS MiB | Net out MiB | Allocated host cost |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| `apps/routed-apps` | `wa-aas-legal` | `legal` | 0.04 | 146.4 | 0.0 | US$0.56 |
| `apps/routed-apps` | `wa-aas-crm` | `crm` | 0.05 | 91.3 | 0.7 | US$0.36 |
| `apps/routed-apps` | `wa-aas-project-management` | `project-management` | 0.05 | 90.7 | 0.1 | US$0.36 |
| `apps/routed-apps` | `wa-aas-creative` | `creative` | 0.04 | 90.3 | 0.4 | US$0.35 |
| `apps/routed-apps` | `wa-aas-game` | `game` | 0.04 | 89.0 | 0.0 | US$0.35 |
| `apps/routed-apps` | `wa-aas-finance` | `finance` | 0.05 | 88.6 | 0.7 | US$0.35 |
| `apps/routed-apps` | `wa-aas-tech` | `tech` | 0.05 | 80.0 | 0.0 | US$0.32 |
| `apps/routed-apps` | `wa-aas-product` | `product` | 0.05 | 79.4 | 0.0 | US$0.32 |
| `apps/routed-apps` | `wa-aas-chat` | `chat` | 0.05 | 75.9 | 0.0 | US$0.30 |
| `apps/routed-apps` | `wa-aas-customer-success` | `customer-success` | 0.05 | 74.2 | 0.0 | US$0.30 |
| `apps/routed-apps` | `wa-aas-front-end` | `front-end` | 0.05 | 69.9 | 0.0 | US$0.28 |
| `sites/static-sites` | `wa-aas-yourhvacinfo` | `yourhvacinfo` | 0.00 | 25.0 | 0.0 | US$0.09 |
| `sites/static-sites` | `wa-aas-yoursolarinfo` | `yoursolarinfo` | 0.00 | 24.1 | 0.4 | US$0.09 |
| `sites/static-sites` | `wa-aas-leadcaravan-marketing` | `leadcaravan-marketing` | 0.00 | 23.0 | 0.0 | US$0.08 |
| `sites/static-sites` | `wa-aas-keystroke-lock` | `keystroke-lock` | 0.00 | 23.0 | 0.0 | US$0.08 |
| `sites/static-sites` | `wa-aas-bookwithbenji` | `bookwithbenji` | 0.00 | 23.0 | 0.0 | US$0.08 |
| `sites/static-sites` | `wa-aas-oneandonlybenji` | `oneandonlybenji` | 0.00 | 22.9 | 0.0 | US$0.08 |
| `tools/tool-microapps` | `figma-plugin-preview` | `figma-plugin-preview` | 1.46 | 1598.5 | 8.0 | US$6.58 |
| `tools/tool-microapps` | `video-plugin-preview` | `video-plugin-preview` | 1.98 | 1581.1 | 8.3 | US$6.76 |
| `tools/tool-microapps` | `airtable-intake-review` | `airtable-intake-review` | 4.98 | 69.5 | 0.0 | US$2.64 |
| `tools/tool-microapps` | `game-tool` | `game` | 0.31 | 45.3 | 0.0 | US$0.31 |
| `tools/tool-microapps` | `event-management-tool` | `event-management` | 0.39 | 11.5 | 0.0 | US$0.23 |
| `tools/tool-microapps` | `creative-builder-tool` | `creative-builder` | 0.36 | 11.0 | 0.0 | US$0.21 |
| `tools/tool-microapps` | `prototype-library-tool` | `prototype-library` | 0.40 | 10.9 | 0.0 | US$0.23 |
| `tools/tool-microapps` | `micro-app-template-tool` | `micro-app-template` | 0.28 | 10.9 | 0.0 | US$0.17 |
| `tools/tool-microapps` | `metahuman-studio-tool` | `metahuman-studio` | 0.47 | 10.9 | 0.0 | US$0.27 |
| `tools/tool-microapps` | `characters-tool` | `characters` | 0.23 | 10.9 | 0.0 | US$0.15 |
| `tools/tool-microapps` | `voice-assistant-tool` | `voice-assistant` | 0.33 | 10.9 | 0.0 | US$0.20 |
| `tools/tool-microapps` | `screen-recording-tool` | `screen-recording` | 0.32 | 10.9 | 0.0 | US$0.19 |
| `tools/tool-microapps` | `world-builder-tool` | `world-builder` | 0.31 | 10.9 | 0.0 | US$0.19 |
| `tools/tool-microapps` | `workflow-builder-tool` | `workflow-builder` | 0.19 | 10.9 | 0.0 | US$0.13 |
| `tools/tool-microapps` | `direct-mail-tool` | `direct-mail` | 0.18 | 10.9 | 0.0 | US$0.13 |
| `tools/tool-microapps` | `hiring-signal-monitor-tool` | `hiring-signal-monitor` | 0.32 | 10.9 | 0.0 | US$0.19 |
| `tools/tool-microapps` | `ubuntu-server-access-tool` | `ubuntu-server-access` | 0.39 | 10.8 | 0.0 | US$0.23 |
| `tools/tool-microapps` | `short-key-tool` | `short-key` | 0.30 | 10.8 | 0.0 | US$0.18 |
| `tools/tool-microapps` | `roadmap-tool` | `roadmap` | 0.48 | 10.8 | 0.0 | US$0.27 |
| `tools/tool-microapps` | `macro-recorder-tool` | `macro-recorder` | 0.28 | 10.8 | 0.0 | US$0.17 |
| `tools/tool-microapps` | `dev-tool` | `dev` | 0.29 | 10.8 | 0.0 | US$0.18 |
| `tools/tool-microapps` | `airtable-crm-sync-tool` | `airtable-crm-sync` | 0.16 | 10.8 | 0.0 | US$0.12 |
| `tools/tool-microapps` | `sandbox-apps-tool` | `sandbox-apps` | 0.20 | 10.8 | 0.0 | US$0.14 |
| `tools/tool-microapps` | `camera-tool` | `camera` | 0.28 | 10.8 | 0.0 | US$0.17 |
| `tools/tool-microapps` | `utilities-status-tool` | `utilities-status` | 0.18 | 10.8 | 0.0 | US$0.13 |
| `tools/tool-microapps` | `shell-apps-tool` | `shell-apps` | 0.17 | 10.8 | 0.0 | US$0.12 |
| `tools/tool-microapps` | `housing-analyzer-tool` | `housing-analyzer` | 0.32 | 10.8 | 0.0 | US$0.19 |
| `tools/tool-microapps` | `hook-test-tool` | `hook-test` | 0.36 | 10.8 | 0.0 | US$0.21 |
| `tools/tool-microapps` | `front-end-tool` | `front-end` | 0.42 | 10.8 | 0.0 | US$0.24 |
| `tools/tool-microapps` | `currency-commodities-tool` | `currency-commodities` | 0.17 | 10.8 | 0.0 | US$0.12 |
| `tools/tool-microapps` | `trigger-links-tool` | `trigger-links` | 0.29 | 10.8 | 0.0 | US$0.18 |
| `tools/tool-microapps` | `crypto-analyzer-tool` | `crypto-analyzer` | 0.36 | 10.5 | 0.0 | US$0.21 |
| `tools/tool-microapps` | `ai-studio-tool` | `ai-studio` | 0.35 | 10.5 | 0.0 | US$0.21 |
| `tools/tool-microapps` | `agent-builder-tool` | `agent-builder` | 0.22 | 10.4 | 0.0 | US$0.14 |
| `tools/tool-microapps` | `social-accounts-tool` | `social-accounts` | 0.67 | 10.3 | 0.0 | US$0.36 |
| `tools/tool-microapps` | `lead-scoring-tool` | `lead-scoring` | 0.41 | 10.3 | 0.0 | US$0.23 |
| `tools/tool-microapps` | `finance-tool` | `finance` | 0.42 | 10.3 | 0.0 | US$0.24 |
| `tools/tool-microapps` | `video-editor-tool` | `video-editor` | 0.73 | 10.2 | 0.0 | US$0.39 |
| `tools/tool-microapps` | `tokeneyesyou-com-tool` | `tokeneyesyou-com` | 0.35 | 10.2 | 0.0 | US$0.21 |
| `wa-aas/core-runtime` | `wa-aas-backend` | `backend` | 0.18 | 450.3 | 5.8 | US$1.74 |
| `wa-aas/core-runtime` | `wa-aas-app-shell` | `app-shell` | 0.48 | 90.4 | 0.0 | US$0.56 |
| `wa-aas/core-runtime` | `wa-aas-leadcaravan-fallback` | `leadcaravan-fallback` | 0.04 | 15.9 | 22.5 | US$0.08 |
| `wa-aas/core-runtime` | `wa-aas-site-content` | `site-content` | 0.34 | 14.6 | 1.5 | US$0.22 |
| `wa-aas/core-runtime` | `sandbox` | `app-shell` | 0.00 | 0.4 | 0.0 | US$0.00 |
| `wa-aas/data-plane` | `wa-aas-postgres` | `postgres` | 0.01 | 223.9 | 2088.5 | US$0.83 |
| `wa-aas/data-plane` | `wa-aas-redpanda` | `redpanda` | 0.41 | 185.2 | 1325.6 | US$0.88 |
| `wa-aas/data-plane` | `wa-aas-minio` | `minio` | 5.34 | 113.5 | 0.0 | US$2.97 |
| `wa-aas/data-plane` | `wa-aas-cold-postgres` | `cold-postgres` | 0.01 | 51.3 | 0.0 | US$0.19 |
| `wa-aas/data-plane` | `wa-aas-postgres-exporter` | `postgres_exporter` | 0.00 | 24.2 | 1192.1 | US$0.09 |
| `wa-aas/data-plane` | `wa-aas-redis-exporter` | `redis_exporter` | 0.96 | 11.8 | 63.0 | US$0.50 |
| `wa-aas/data-plane` | `wa-aas-hot-redis` | `hot-redis` | 0.43 | 7.0 | 115.4 | US$0.23 |
| `wa-aas/dev-scaffold` | `dev` | `dev` | 0.00 | 2.9 | 0.0 | US$0.01 |
| `wa-aas/dev-scaffold` | `production` | `production` | 0.00 | 0.4 | 0.0 | US$0.00 |
| `wa-aas/edge-tunnels` | `wa-aas-cloudflared-leadcaravan-2` | `cloudflared-leadcaravan-2` | 0.56 | 61.6 | 64.8 | US$0.49 |
| `wa-aas/edge-tunnels` | `wa-aas-cloudflared-leadcaravan-1` | `cloudflared-leadcaravan` | 0.72 | 23.7 | 71.4 | US$0.43 |
| `wa-aas/edge-tunnels` | `wa-aas-cloudflared-2` | `cloudflared-2` | 8.34 | 19.5 | 49.9 | US$4.06 |
| `wa-aas/edge-tunnels` | `wa-aas-cloudflared-1` | `cloudflared` | 0.45 | 19.3 | 50.8 | US$0.29 |
| `wa-aas/edge-tunnels` | `wa-aas-cloudflared-dev-leadcaravan` | `cloudflared-dev-leadcaravan` | 8.50 | 18.7 | 53.8 | US$4.14 |
| `wa-aas/observability` | `wa-aas-prometheus` | `prometheus` | 0.92 | 142.1 | 46.0 | US$0.96 |
| `wa-aas/observability` | `wa-aas-alloy` | `alloy` | 0.66 | 93.2 | 48.9 | US$0.66 |
| `wa-aas/observability` | `wa-aas-loki` | `loki` | 0.44 | 69.0 | 3.4 | US$0.46 |
| `wa-aas/observability` | `wa-aas-grafana` | `grafana` | 0.06 | 63.0 | 0.6 | US$0.26 |
| `wa-aas/observability` | `wa-aas-tempo` | `tempo` | 0.02 | 23.5 | 0.0 | US$0.10 |
| `wa-aas/observability` | `wa-aas-blackbox` | `blackbox` | 0.44 | 16.2 | 25.3 | US$0.27 |

## Linode + Cloudflare versus local + Cloudflare

| Group | Best hosted posture | Linode + Cloudflare | Local Docker + Cloudflare |
| --- | --- | --- | --- |
| `wa-aas/core-runtime` | Keep hosted on Linode app node. | Good fit for one small app node when only promoted surfaces run. Use Cloudflare in front; avoid multiple tunnel containers in production unless needed. | Acceptable for dev or private pilot, but uptime depends on local power/ISP/hardware. |
| `wa-aas/data-plane` | Decide separately: local Postgres for cheap pilot, managed DB for production safety. | Add managed PostgreSQL or explicit local Postgres backup/restore cost. Redis can stay small/local at first. Redpanda/MinIO should not be included unless production features require them. | Good for dev. For real users, count backup storage, restore drills, UPS/power, and disk failure risk. |
| `wa-aas/observability` | One small capped stack, not per app node. | Prometheus/Grafana/Loki/Tempo add measurable overhead. Keep retention/sampling low; consider external managed logs only when cheaper operationally. | Good for dev. For production, local observability does not cover cloud outage from the user’s perspective. |
| `wa-aas/edge-tunnels` | Consolidate. | On Linode, usually prefer Cloudflare -> Caddy/frontend/backend. Do not run five tunnel containers unless each maps to a required distinct edge path. | Cloudflare Tunnel is useful for local/public preview, but duplicated tunnels burn CPU and add debugging complexity. |
| `apps/routed-apps` | Promote one app at a time. | Only CRM is currently in the cost-safe production profile. Hosting all 11 routed app containers adds cost and attack surface. | Fine for integration/dev. Not a production cost model. |
| `sites/static-sites` | Move to Cloudflare Pages/static assets where possible. | Keeping six nginx containers on Linode is technically cheap but operationally wasteful. | Fine locally, but public hosting should be static-edge unless fallback/cutover requires local origin. |
| `tools/tool-microapps` | On-demand or static/serverless; do not always-on all 39. | Always-on tool fleet is the biggest avoidable cost group in this snapshot. Promote tools into product-owned workflows with quotas before hosting. | Good for internal dev. If exposed, put behind access controls and start on demand. |
| `wa-aas/dev-scaffold` | Do not host. | No production value. | Local only. |

## Practical scenarios

### Scenario A — full local snapshot hosted as-is on Linode

This is not recommended.

```text
runtime_rss = 6.38 GiB
pilot_required_ram = 10.57 GiB
docker_storage = about 63.53 GB before application data growth
```

The 8 GB / US$48 anchor is useful for allocation math, but with headroom it is too tight for the full current local Docker stack. The full stack would also carry unnecessary tools, static sites, preview containers, duplicate tunnels, observability, Redpanda, MinIO, and dev scaffolds.

### Scenario B — production baseline on Linode + Cloudflare

Recommended first hosted shape:

- App Shell frontend
- backend/chat-gateway
- CRM
- Redis-backed rate limits
- one edge path through Cloudflare
- database selected explicitly: local Postgres with restore proof or managed PostgreSQL
- static sites on Cloudflare static hosting
- tools off/on-demand
- observability capped or externalized

This is the shape that can plausibly use the US$48/month Shared 8 GB anchor while remaining operationally sane. Exact sizing still needs a production-profile load test.

### Scenario C — local Docker + Cloudflare

Good for internal previews and early validation when reliability risk is acceptable. Use the local formula, not “free”:

```text
local_monthly = power + hardware depreciation + ISP/static IP + backup + Cloudflare add-ons
```

With the example 150 W / US$0.17 per kWh / US$1200 hardware over 36 months:

- incremental cash cost, ignoring hardware depreciation: about US$19/month plus Cloudflare paid add-ons;
- full economic cost, including depreciation: about US$52/month plus Cloudflare paid add-ons.

If real users depend on it, add UPS, replacement disk budget, backup restore time, and operator time. Those usually erase the apparent savings versus a small Linode.

### Scenario D — Cloudflare-first static/tool split

Best for static sites and thin tools:

- static HTML/assets: Cloudflare Pages/static assets, usually no always-on container;
- asset-heavy sites: Cloudflare R2 formula applies;
- thin dynamic tools: Workers Paid starts at US$5/month with request/CPU overages;
- heavy preview/dev tools: keep local/on-demand or redesign before hosting.

## Spreadsheet-ready formulas

Assume columns:

| Column | Meaning |
| --- | --- |
| `A` | group |
| `B` | container |
| `C` | avg_cpu_pct |
| `D` | rss_gib |
| `E` | persistent_storage_gb |
| `F` | monthly_egress_gb |
| `G` | dedicated_provider_cost |
| `H` | dedicated_cloudflare_cost |

Shared cells:

| Cell | Meaning |
| --- | --- |
| `$K$1` | monthly_host_pool_cost |
| `$K$2` | CPU_SHARE |
| `$K$3` | RAM_SHARE |
| `$K$4` | STORAGE_SHARE |
| `$K$5` | EGRESS_SHARE |

Spreadsheet formulas:

```text
cpu_weight              = IF(SUM($C:$C)=0,0,C2/SUM($C:$C))
ram_weight              = IF(SUM($D:$D)=0,0,D2/SUM($D:$D))
storage_weight          = IF(SUM($E:$E)=0,0,E2/SUM($E:$E))
egress_weight           = IF(SUM($F:$F)=0,0,F2/SUM($F:$F))
allocation_weight       = ($K$2*cpu_weight)+($K$3*ram_weight)+($K$4*storage_weight)+($K$5*egress_weight)
allocated_host_cost     = allocation_weight*$K$1
total_container_cost    = allocated_host_cost+G2+H2
cost_per_active_user    = total_container_cost/monthly_active_users
cost_per_active_org     = total_container_cost/monthly_active_orgs
```

For local hosting:

```text
local_pool_cost =
  ((average_watts/1000)*730*electricity_cost_per_kwh)
  +(hardware_purchase_price/depreciation_months)
  +incremental_isp_cost
  +backup_cost
  +cloudflare_addons_cost

local_container_cost = allocation_weight * local_pool_cost + dedicated_provider_cost
```

For Linode:

```text
linode_pool_cost =
  app_node_plan_cost
  +db_cost
  +redis_cost
  +object_storage_cost
  +backup_cost
  +lb_cost
  +cloudflare_addons_cost
  +egress_overage_cost

linode_container_cost = allocation_weight * linode_pool_cost + dedicated_provider_cost
```

## Required next measurements before this becomes a billing model

- 24-hour or 7-day Prometheus sample for CPU p95, RSS p95, request counts, and egress by route/container.
- Persistent volume size by owning service, not just global Docker volume total.
- Real public traffic per domain and per app.
- Provider costs per org/user: AI, email, SMS, WhatsApp, browser automation, transcription, image/video generation.
- Decision on whether production DB is local Postgres, managed PostgreSQL, or a separate DB node.
- Decision on whether tools are internal-only, Cloudflare Access protected, or productized.

## Immediate cost-control moves

1. Do not host `tools` as 39 always-on production containers.
2. Do not host non-live/degraded/external static sites as persistent nginx containers when Cloudflare static hosting can serve them.
3. Do not run duplicate Cloudflare tunnel containers unless each has a documented owner and route.
4. Keep only promoted apps in the production profile.
5. Move builds off the production host.
6. Attribute storage and provider spend by organization/user before scaling.

## Proof gaps

- Docker stats were sampled locally and briefly; they are not production p95 metrics.
- Local Docker has mixed checkout mounts, so this is a cost/resource snapshot, not a clean deploy provenance report.
- No Cloudflare or Linode account-specific bill was queried.
- No exact managed PostgreSQL quote was pulled because DB cost depends on region, node size, node count, and availability target.
- No public traffic logs or provider usage ledgers were available in this checkout.
