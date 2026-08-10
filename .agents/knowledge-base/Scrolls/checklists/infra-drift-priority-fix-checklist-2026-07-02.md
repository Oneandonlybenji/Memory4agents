# Infra Drift Priority Fix — Execution Checklist (2026-07-02)

Source report: `.agents/reports/platform-and-devops/INFRA_DRIFT_GAP_REPORT_2026-07-02.md`
(gitignored report lane). The four priority steps, decomposed.

## Step 1 — identify the live origin behind oneandonlybenji.com / bookwithbenji.com

- [x] 1a. Enumerated: 4 tunnels on the account (008f829b wa-aas, be9ca09b leadcaravan-marketing, 11c3cee9 dev-leadcaravan, 02f6f922 my-app) — **zero live connections on any tunnel** at audit time
- [x] 1b. Identified: NO tunnel serves them — oneandonlybenji.com/bookwithbenji.com are **Cloudflare Pages deployments** (any-path→200 index fallback, content identical to repo builds, 0 workers, 0 tunnel connections)
- [x] 1c. Confirmed safe: benji DNS points at Pages, not tunnel 008f829b; post-start probe shows both still 200 via Pages, unchanged

## Step 2 — start the edge connectors, clear the 530s

- [x] 2a. Pre-flight re-verified: 3000 → 200, 3011 → 200
- [x] 2b. All 4 connectors started (creds staged to `C:\Users\Benjamin\.cloudflared\` because docker.exe cannot mount WSL-home paths; pass `CLOUDFLARED_CREDENTIALS_FILE`/`LEADCARAVAN_CLOUDFLARED_CREDENTIALS_FILE` via WSLENV on future WSL-initiated `up`s)
- [x] 2c. Verified: :20000–:20003 `/ready` all 200; **wa-aas.com 200, leadcaravan.com 200, yoursolarinfo.com 200** (were 530)

## Step 3 — domain-launch decisions (yourhvacinfo, keystrokelock)

- [x] 3a. Done via the canonical generator (NOT hand-edit): tenant added to `apps/app-shell-app/src/config/tenants.ts` + `LOCAL_CLOUDFLARED_TENANT_ORIGINS` in `src/lib/cloudflare.ts`, regenerated with `bun run cf:tunnel:generate`, `cf:tunnel:check` passes. Inert until the DNS record is created (manual dashboard step) and connectors restart
- [x] 3b. DECISION recorded: keystrokelock.com stays on Wix (live: server Pepyaka, 185.230.63.107, 301→www) until the user schedules cutover. Cutover steps when ready: (1) add zone/DNS to Cloudflare or point registrar NS, (2) add tenant to tenants.ts + origin map (`keystroke-lock:80`) and `cf:tunnel:generate`, (3) restart connectors, (4) verify https://keystrokelock.com serves the containerized site on :4176
- [x] 3c. Reflected here + inline comment in tenants.ts for yourhvacinfo; keystroke-lock compose comment already flags the missing ingress

## Step 4 — hygiene batch

- [x] 4a. NOT duplicates — different lanes (compose.yaml profile = local observability; compose.monitoring.yaml = production nodes, single instance). LANE SPLIT note added to both headers; all profiles still `config -q` clean
- [x] 4b. Verified zero consumers of `minioadmin` in services/apps/env; rotated to `wa-aas-minio-admin` + random password in gitignored `launch/.env`; container recreated, healthy, both buckets intact
- [x] 4c. Deleted (`kubectl config delete-context docker-desktop`); dangling current-context reference also unset. CORRECTION discovered later the same day: Docker Desktop Kubernetes is actually PROVISIONING (hidden `desktop-control-plane`/`kind-cloud-provider` kind containers created 15:12 UTC — the earlier "disabled" read came from a stale kubeconfig port). Docker Desktop regenerates the context when the cluster finishes; do not hand-recreate it. RESOLVED 2026-07-02 ~16:50 ET: cluster came up healthy (kind, 1 node, v1.34.3, all kube-system pods Running) — Desktop regenerated the **Windows** kubeconfig only; the WSL `~/.kube/config` kept a dead proxy port (65043 vs live 59145) and pre-reset kind certs, so WSL `kubectl` stayed broken. Fixed by syncing the docker-desktop entries from `/mnt/c/Users/Benjamin/.kube/config`; repeatable via `.agents/knowledge-base/infra/kubernetes/local-dev/sync-kubeconfig-from-windows.sh` (needed again whenever a Desktop restart rotates the proxy port and the WSL rewrite doesn't land). Note: the kind node containers are hidden from `docker ps` (`showSystemContainers=false`); check via Windows-side `docker.exe desktop kubernetes status`
- [x] 4d. Already absent (removed during an earlier cleanup today) — desired state confirmed
