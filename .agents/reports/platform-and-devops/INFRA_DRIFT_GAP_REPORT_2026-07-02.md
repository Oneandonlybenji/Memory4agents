# Infra Drift Gap Report — Docker / Kubernetes / Cloudflare (2026-07-02)

Live-state audit of the three infra surfaces against what the repo declares.
Evidence gathered 2026-07-02 ~15:45 UTC. Related:
`.agents/knowledge-base/Scrolls/strategies/docker-volumes-images-improvement-strategy-2026-07-02.md`,
`launch/DOCKER_APP_PORT_STABILITY_REVIEW_2026-06-29.md`.

Flags follow the guardrails convention: 🟢 converged · 🟡 drift, low risk · 🔴 drift, customer-visible or blocking.

## 1. Docker (local Docker Desktop)

State: 28 containers across 3 compose projects (`wa-aas`, `apps`, `sites`);
data tier healthy, backend healthy, all app/site ports serving, mount doctor
reports 17/17 OK.

| Flag | Gap | Fix |
| --- | --- | --- |
| 🔴 | All 4 tunnel connectors (`cloudflared`, `cloudflared-2`, `cloudflared-leadcaravan`, `cloudflared-leadcaravan-2`, profile `edge`) are defined but NOT running — this is the direct cause of every public 530 below | `docker compose -f launch/compose.yaml --profile edge up -d` once origins are confirmed (they are, as of today) — **user-gated: re-publishes public hostnames** |
| 🟡 | `cloudflared-dev-leadcaravan` (profile `edge-dev`) sits Exited(127) from the stale-mount incident; its config `dev-leadcaravan.yml` targets `host.docker.internal:3000` | `docker rm` it, or recreate under `--profile edge-dev` if dev.leadcaravan.com is still wanted |
| 🟡 | Monitoring exists TWICE and runs NOWHERE: `compose.yaml` `monitoring` profile (prometheus/grafana/loki/tempo/alloy/blackbox/exporters, local) AND `launch/compose.monitoring.yaml` (8 services, for prod nodes). Neither stack has ever run here | Decide the local lane: either `--profile monitoring up` the local stack or delete one of the two definitions and document which is canonical |
| 🟡 | `minio` still on default `minioadmin` credentials (pinned image ✔, buckets ✔) | Set `MINIO_ROOT_USER/PASSWORD` in untracked env; recreate |

## 2. Kubernetes

State: kubectl context `docker-desktop` exists but the API server refuses
connections (`127.0.0.1:65043`) — Kubernetes is disabled or broken in Docker
Desktop. The repo contains **zero** k8s manifests or charts; `rg 'kind: Deployment'`
finds nothing.

| Flag | Gap | Fix |
| --- | --- | --- |
| 🟢 | No drift: `.agents/knowledge-base/infra/helm/CHARTS.md` explicitly states "There are no active Helm charts in this repo today" and defines *intended* boundaries only. Docs are honest | none needed |
| 🟡 | Dead `docker-desktop` kubectl context invites confusion (tools half-work) | Either enable Kubernetes in Docker Desktop settings (only if actually wanted) or `kubectl config delete-context docker-desktop` |

## 3. Cloudflare

Live public probes vs repo intent (`launch/cloudflared/*.yml`, `launch/cloudflare/workers/*`):

| Hostname | Live | Repo intent | Flag |
| --- | --- | --- | --- |
| wa-aas.com | **530** (tunnel down), DNS → Cloudflare | tunnel 008f829b → `app-shell:3000` | 🔴 fixed by starting connectors — origin verified 200 locally |
| leadcaravan.com | **530** | same tunnel → `app-shell:3000` (platform-host migration) | 🔴 same fix |
| yoursolarinfo.com | **530** | tunnel → `yoursolarinfo:80` | 🔴 same fix |
| oneandonlybenji.com | **200 via Cloudflare (DYNAMIC)** | tunnel → `oneandonlybenji:80` (connectors DOWN) | 🔴 **unexplained origin** — something else answers (another connector elsewhere, or a different tunnel: 3 tunnel credential files exist in `~/.cloudflared`: 008f829b, 11c3cee9, be9ca09b). Identify before starting our connectors, or two origins will serve different content |
| bookwithbenji.com | **200 via Cloudflare (DYNAMIC)** | tunnel → `bookwithbenji:80` | 🔴 same unexplained origin |
| yourhvacinfo.com | **no DNS record** (000) | container exists; NO ingress entry in `wa-aas.yml` (known gap) | 🟡 add DNS + ingress (`yourhvacinfo:80`) when ready to launch |
| keystrokelock.com | **Wix** (`server: Pepyaka`, 185.230.63.107, 301→www) | repo site containerized on :4176; no ingress entry | 🟡 domain currently hosted on Wix — decide cutover (DNS → Cloudflare zone + tunnel ingress) or accept Wix as live |

Account-level:

| Flag | Gap | Fix |
| --- | --- | --- |
| 🟡 | Repo carries `launch/cloudflare/workers/turnstile-siteverify` but the MCP-authenticated Cloudflare account lists **0 workers**. CAVEAT: the MCP session may be a different account than the zones' owner | Verify account identity, then `wrangler deploy` the worker or mark it not-yet-deployed in its README |
| 🟡 | Stale-content risk on 200-sites: `oneandonlybenji`/`bookwithbenji` serve from an unidentified origin, so the freshly-rebuilt local containers are NOT what customers see | Resolve the unexplained-origin item above |

## Priority fix order

1. Identify the live origin behind oneandonlybenji.com / bookwithbenji.com
   (check Cloudflare dashboard → Zero Trust → Tunnels → connector list per
   tunnel ID; three local credential files hint at parallel tunnels).
2. Start the `edge` profile connectors (user-gated) → clears the three 530s;
   origins already verified healthy today.
3. Decide the two 🟡 domain launches (yourhvacinfo DNS+ingress, keystrokelock
   Wix cutover).
4. Consolidate monitoring definitions; rotate minio creds; clean the dead
   kubectl context and `edge-dev` container.

## Evidence commands (rerunnable)

- Defined-vs-running: `docker compose -f launch/compose.yaml --profile <all> config --services` vs `docker ps --filter label=com.docker.compose.project=wa-aas`
- Public probes: `curl -s -o /dev/null -w "%{http_code}" https://<host>/`
- Origin identification: `curl -sI https://<host>/ | grep -iE "server|cf-"`
- K8s: `kubectl get nodes` (connection refused = disabled)
- Workers: Cloudflare MCP `workers_list` → `{"count":0}`

## Resolution addendum (same day, ~16:00 UTC)

The 4-step priority fix was executed and verified — burn-down record with
per-item evidence:
`.agents/knowledge-base/Scrolls/checklists/infra-drift-priority-fix-checklist-2026-07-02.md`

Post-fix live state: wa-aas.com / leadcaravan.com / yoursolarinfo.com **200**
(4 connectors healthy); benji domains confirmed as Cloudflare Pages (not
tunnel) and unaffected; yourhvacinfo ingress generated (inert pending DNS);
keystrokelock cutover decision recorded (stays on Wix); minio creds rotated;
monitoring lane split documented; dead kubectl context and edge-dev container
cleaned. Remaining manual items: yourhvacinfo DNS record, keystrokelock
cutover scheduling, and the `my-app` tunnel (02f6f922) has no local
credentials/config — identify its purpose in the Cloudflare dashboard.
