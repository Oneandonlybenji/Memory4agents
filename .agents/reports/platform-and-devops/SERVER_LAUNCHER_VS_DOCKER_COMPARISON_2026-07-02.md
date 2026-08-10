# Server Launcher vs Docker — Comparison & Direction Options

**Date:** 2026-07-02
**Scope:** Compare the WA-AAS server launcher (`server-launcher/`) with the Docker/compose runtime (`launch/compose*.yaml`), enumerate the real differences, and lay out strategic directions.
**Related:** `launch/DOCKER_APP_PORT_STABILITY_REVIEW_2026-06-29.md`, `launch/docs/server-launcher-agentic-browser-vm-launch-plan-2026-06-29.md`, `.agents/reports/platform-and-devops/SERVER_LAUNCHER_STATUS_REPORT.md`

---

## 1. What each thing actually is

### Server launcher (`server-launcher/src/app`)
An **Electron desktop cockpit** for the local dev stack. It does not run containers or JVMs itself — it spawns host `bun` processes that invoke the repo's own orchestration script:

- `launcher-core.ts` → `buildLaunchArgs()` always runs `bun --no-install scripts/dev/run-root-dev.mjs --profile <rootProfile> … --frontend-fallback auto` — the same flow as `bun run dev`.
- Profiles come from `scripts/dev/launcher-delivery-manifest.json` (default `full` = App Shell + CRM + backend, resolved by `scripts/dev/dev-stack-config.mjs`).
- The backend (`services/chat/chat-gateway`, Micronaut) runs as a **host JVM process**, not a container.
- Adds value Docker doesn't: delivery progress + `serviceChecks` HTTP health probes (session/domain-management/dns/home endpoints with status allow-lists), log UX, an interactive terminal + command palette, profile CRUD, model-usage throttle dashboards, saved repos, Sites & Domains panel.

### Docker/compose (`launch/`)
The **containerized runtime layer**, split across six compose files:

| File | Role |
| --- | --- |
| `compose.yaml` | Main stack (~29 services, profile-gated): infra (`postgres`, `cold-postgres`, `hot-redis`, `redpanda`, `minio`), app containers (`backend`, `app-shell`, `site-content`), cloudflared tunnels ×5, monitoring (`prometheus`, `grafana`, `loki`, `tempo`, `alloy`, exporters, `blackbox`) |
| `compose.apps.yaml` | One container per subapp (11: front-end, chat, crm, project-management, finance, creative, product, customer-success, legal, tech, game), all `wa-aas-dev:latest` |
| `compose.sites.yaml` | Marketing sites — bun-build + nginx-serve pairs ×6 |
| `compose.prod.yaml` | Production images (`ghcr.io/wa-aas/chat-gateway`, `ghcr.io/wa-aas/app-shell`, `caddy`) |
| `compose.monitoring.yaml` | Standalone monitoring (duplicates compose.yaml's monitoring block) |
| `docker-compose.yml` | Legacy/partial: postgres + redis + a few site builds; overlaps compose.sites.yaml |

Dev images: `Dockerfile.dev` (oven/bun, bind-mounted source → `wa-aas-dev:latest`), `Dockerfile.backend-dev` (temurin-25 JDK + bun → `wa-aas-backend-dev:latest`).

## 2. How they interlock today (the key fact)

**They are not competitors — the launcher already sits on top of Docker for infra.**

`run-root-dev.mjs` → `backendNeedsLocalDockerDeps()` → runs `dev:backend:deps` = `docker compose -f launch/compose.yaml --profile platform up -d`, which starts postgres/redis/redpanda/minio. `scripts/dev/docker-runtime.mjs` (`ensureDockerReadyForDev()`) probes `docker info` and on WSL auto-launches Docker Desktop via `powershell.exe`; if Docker is missing, the launch degrades to frontend-only.

So the effective split is:

```
Server Launcher (Electron UI)
  └─ run-root-dev.mjs (host orchestration)
       ├─ docker compose --profile platform   → postgres / redis / redpanda / minio  (containers)
       ├─ host bun processes                  → App Shell, CRM, other Next surfaces
       └─ host JVM (Gradle)                   → chat-gateway backend
```

The **all-container path** (compose.apps.yaml, `app-shell`/`backend` containers) exists but is a *separate, less-used lane* — and it's the lane the port-stability review found fragile.

## 3. Differences that matter

| Dimension | Server launcher (host-process path) | Docker/compose (container path) |
| --- | --- | --- |
| **Primary job** | Operator UX: launch, verify, observe the dev stack | Runtime packaging: infra, app containers, edge, prod |
| **App tier** | Host bun + host JVM (fast HMR, low overhead) | Containers (`wa-aas-dev:latest` per app) |
| **Infra tier** | Delegates to compose `--profile platform` | Native — this is Docker's core value here |
| **Health semantics** | Real HTTP `serviceChecks` with status allow-lists; phase UI (`Verifying 3/8`) | Container-level health only; cloudflared reports connector (not origin) health; backend publishes :8080 before actually ready (port-stability review findings 3–4) |
| **Reproducibility** | Depends on host toolchain (bun, Java, node); WSL-specific build profiles (`local-safe`) to dodge file locks | Pinned images; much closer to prod parity |
| **Port model** | Ports from `dev-stack-config.mjs` catalog | Ports drift from declared model; `dev:ports:clear` misses remapped Docker ports; stale containers mask the active path (findings 1, 5, 6) |
| **Interchangeability** | — | App Shell container depends on host-side origins that are often absent; host vs container bind-mount visibility differs (findings 2, 7) → the two paths don't cleanly swap |
| **Prod story** | None (dev-only cockpit) | `compose.prod.yaml` + ghcr images + caddy — the only prod path |
| **Windows/desktop story** | Packaged Electron app (`launcher:build:win`) | Docker Desktop dependency (auto-launched on WSL) |

**Structural debt found while comparing:**
- `server-launcher/launch/` is a drifted partial snapshot of root `launch/` (~100 tracked files; its `compose.yaml` is 17.8 KB vs root's 34 KB). The live payload inside it is only `apps/Browser` and `apps/OS` (root `browser:*` scripts point there). The mirrored compose/catalog/lockfiles are reconcilable dead weight — a cleanup checklist already exists (`.agents/Scrolls/archive/checklists/server-launcher-cleanup-checklist-2026-06-17.md`).
- `launch/docker-compose.yml` overlaps `compose.sites.yaml` and looks legacy.
- `compose.monitoring.yaml` duplicates compose.yaml's monitoring block — two sources of truth.

## 4. Directions the server launcher could go

### A. Launcher as the compose control plane (incremental, recommended first)
Keep the hybrid model (host apps + container infra) but make the launcher the honest UI over *both*:
- Surface compose profile state (platform/monitoring/sites) as first-class panels — start/stop profiles, show container health next to the existing serviceChecks.
- Fix the health-signal gaps from the port-stability review inside the launcher: probe origin health behind cloudflared, gate "Ready" on real backend readiness instead of port-open.
- Teach `dev:ports:clear` + the launcher's status view about Docker-remapped ports and stale containers.
- **Cost:** small–moderate; builds on `TERMINAL_PALETTE` which already shells out to `docker ps` / compose.

### B. Containerize the app tier under the launcher (prod-parity direction)
Make the launcher able to launch the `full` profile fully in containers (compose.apps.yaml + `Dockerfile.backend-dev`) as an alternate "container mode" profile:
- Pros: reproducible, kills host-toolchain drift (Java version, bun, WSL file-lock flakiness the `local-safe` profile exists to dodge), one step from `compose.prod.yaml` parity.
- Cons: the port-stability review shows this lane is currently broken-ish (host-origin dependencies, bind-mount visibility, port drift) — those findings are the prerequisite work-list. HMR/dev-loop speed also suffers vs host bun.
- Verdict: worth doing as an *opt-in profile*, not as a replacement for the host path.

### C. Launcher as VM/remote orchestrator (the existing planned direction)
The 2026-06-29 plans (`server-launcher-agentic-browser-vm-launch-plan`, `server-launcher-vm-os-recommendation`) already point here: launcher creates/connects to a Linux VM (Ubuntu 26.04 LTS), starts the stack inside it, and runs the agentic Browser (React shell + Rust WRY/TAO or Tauri native WebView adapter) as a separate launcher-managed process. Open gaps recorded there: native WebView adapter, agent command bus, VM packaging, `launch:linode:vm` not in the active root package.json. This makes the launcher a *machine* orchestrator with Docker as an implementation detail inside the VM.

### D. Retire the launcher's app-launch role, go Docker-first
Opposite pole: make compose the only launch path (dev containers for everything) and shrink the launcher to a thin dashboard, or drop it. Not recommended — the launcher's real differentiators (delivery verification, profile CRUD, model-usage lanes, terminal palette, packaged Windows app) have no compose equivalent, and the dev inner loop is materially faster on host processes.

### E. Hygiene regardless of direction (do these anyway)
1. Reconcile/delete the drifted `server-launcher/launch/` mirror; keep only `apps/Browser` + `apps/OS` (or relocate them) — finish the existing cleanup checklist.
2. Fold `launch/docker-compose.yml` into `compose.sites.yaml`/`compose.yaml` or delete it.
3. De-duplicate `compose.monitoring.yaml` vs compose.yaml's monitoring profile.
4. Execute the "Recommended Work" list in the port-stability review (readiness gating, port catalog truth, stale-container cleanup) — it unblocks B and improves A.

## 5. Recommendation

Treat the launcher and Docker as **layers, not rivals**: Docker owns infra + prod packaging; the launcher owns operator experience. Sequence: **E (hygiene) → A (compose control plane) → B (opt-in container profile) → C (VM/agentic-browser)** — C is already the documented ambition and A/B make the launcher's stack story solid enough to put in a VM.
