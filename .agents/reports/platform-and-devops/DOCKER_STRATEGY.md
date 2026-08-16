# DOCKER_STRATEGY.md — container topology that mirrors app-shell → subapp

**Date:** 2026-06-11 · **Companion to:** [DOCKER_WIRING_REPORT.md](./DOCKER_WIRING_REPORT.md)

Goal: make the Docker fleet (images, containers, volumes, networks, compose files)
mirror the product architecture — **one app-shell hosting many subapp surfaces over
shared backend services** — instead of the current sprawl of duplicated infra and
orphaned artifacts.

This is a **strategy + gated cleanup runbook**, not an executed change. Cleanup
commands are for the owner to run after reading; nothing here is auto-pruned.

**Working checklist:** [`.agents/Scrolls/checklists/DOCKER_TOPOLOGY_CHECKLIST.md`](../../Scrolls/checklists/DOCKER_TOPOLOGY_CHECKLIST.md)

## Production authority update — 2026-08-16

This document remains authoritative for local-development layering, shared
backend/platform services, volume safety, and the rule that app-shell/subapps do
not each own duplicate infrastructure. Its June inventory, Docker Desktop host
state, source-mounted runtime, MinIO, and Linode-era production assumptions are
historical and must not be used as the LeadCaravan production deploy procedure.

DigitalOcean production authority is now:

- source repository `launch/digitalocean/ADR-0001-production-topology.md` for the
  accepted Droplet/Compose, Managed PostgreSQL, Cloudflare, and ownership model;
- `launch/digitalocean/compose.apps.prod.yaml` for the source-free, digest-only
  11-app runtime tier;
- `launch/digitalocean/environment.names.json` for the names-only configuration
  contract;
- `launch/digitalocean/RUNBOOK.md` and `OPERATIONS.md` for deploy/rollback and
  incident procedures; and
- `digitalocean-deploy.sh` for the fail-closed immutable deployment entrypoint.

Production images are DOCR digest references and must pass owner readiness,
clean builds, scans, SBOM/provenance, environment validation, population checks,
and public/private verification. Do not apply the cleanup commands below to the
DigitalOcean host; they describe the captured local Docker Desktop inventory.

**Progress (2026-06-11) — Phases 0–3 executed (live cutover + a few items deferred). See
[the checklist](../../Scrolls/checklists/DOCKER_TOPOLOGY_CHECKLIST.md) for the per-item state.**
- **Profiles (§3.1):** applied to `launch/compose.yaml`; all compose-driven scripts pass the
  full profile chains. See the **cross-profile rule** below.
- **Cleanup (Phase 1):** ~3.6 GB reclaimed (8 dead containers, orphan node_modules volume,
  build cache, stale image). 3 hash volumes turned out to be **postgres data dirs** — kept.
- **DB consolidation (full merge):** the live backend ran on `wa-aas-postgres-1` (real CRM
  data), not chat-gateway. Merged = that data **base** + chat-gateway's newer schema (12
  `project_management` workflow tables + drizzle + enum types) imported in. Backups in
  `/home/benjamin/wa-aas-db-backups/2026-06-11/`.
- **Compose reconciled to the live runtime:** added the missing warm `postgres` service,
  bound volumes to the live `wa-aas_wa_aas_*` names (removed a fresh-`up`-mounts-empty-DB
  landmine), fixed redpanda dual listeners, aligned backend env, repointed `dev:backend:deps`
  to the platform, stopped the idle chat-gateway duplicate stack, patched 3 platform-ops scripts.
- **Live platform cutover: DONE in-network** — `--profile platform up -d` recreated all 5
  platform services with clean canonical names on `wa-aas_default` (fixed a network landmine:
  custom `wa-aas` net → project default), adopting the live volumes; backend stayed up on the
  merged DB; tunnel untouched. **Host ports (5432/6379/5435/9092) remain DOWN** — stuck
  Docker-Desktop `pasta` forwarder; worked around via `launch/compose.cutover-noports.override.yml`.
  RECOVERY: restart Docker Desktop, `up -d --profile platform` WITHOUT the override, delete it.
- **Still deferred:** `personal-db` fold; `launch/docker-compose.yml` deletion (blocked by live
  yoursolarinfo → Phase 4); container/prod renames (~2.3 MB of references — cosmetic).
  Never pass `--remove-orphans` during any of this.

---

## 1. What we're actually running today (the audit)

`docker system df`: **Images 8.66GB** (2.75GB reclaimable), **Volumes 17.28GB**,
**Build cache 2.06GB** (1.14GB reclaimable), **Containers 121MB** (94% reclaimable).

### Five compose files, no single source of truth
| File | Project | Owns |
| --- | --- | --- |
| `launch/compose.yaml` (← root `compose.yaml`) | `wa-aas` | **canonical** — cold-postgres, hot-redis, redpanda, minio, backend, app-shell, project-management, 2× cloudflared |
| `services/chat/chat-gateway/docker-compose.yml` | `chat-gateway` | **its own** postgres(5432) + redis + redpanda — *duplicates platform infra* |
| `services/finance/personal-db/docker-compose.yml` | (personal-db) | postgres(5433) — finance subapp data |
| `launch/docker-compose.yml` | (legacy) | postgres(5432) + redis + yoursolarinfo nginx — **redundant** |
| `launch/compose.prod.yaml` | (prod) | frontend / backend / caddy — **different service names than dev** |

### Infra is triplicated, which is the core problem
Postgres runs in **three** projects simultaneously — `wa-aas-cold-postgres` (5435),
`chat-gateway`'s `wa-aas-postgres` (5432), `wa-aas-personal-db` (5433) — plus a legacy
5432 in `docker-compose.yml`. Redis and Redpanda are each doubled (`wa-aas-hot-redis`
+ chat-gateway `wa-aas-redis`; `wa-aas-redpanda` exists in **both** the `wa-aas` and
`chat-gateway` projects under the same container_name). **The duplication hid because
each copy binds a different host port**, so they coexist silently and waste ~1GB of
RAM + ~1GB of duplicated data volumes.

### Running state ≠ declared state (drift)
- Live containers carry default `-1` suffixes (`wa-aas-postgres-1`, `wa-aas-minio-1`)
  while `compose.yaml` declares explicit suffix-less `container_name`s. **The live
  stack was not launched from the canonical file** — at least one running
  `wa-aas-postgres-1` (project `wa-aas`) isn't even defined in the compose we read.
- Lots of dead weight: `app-shell-1` (Exited 1), `backend-1` (Exited 1),
  `project-management-1` (Exited 137), 3× stale dated `cloudflared-*`, a `Created`
  (never-started) cloudflared, a `030b…`-hash leadcaravan project.
- `dev:backend:deps` drives **chat-gateway's** stack (`--cwd services/chat/chat-gateway docker:up`)
  — so consolidating infra means repointing this script or the backend dev path breaks.

### Images
- **3 identical wa-aas dev images** (`wa-aas-app-shell`, `wa-aas-backend`,
  `wa-aas-project-management`) — all 915MB/238MB, all built from the same
  `launch/Dockerfile.dev`. They should be **one** shared dev image.
- Platform: postgres:16 (+ stale `:16-alpine`), redis:7-alpine, redpanda, minio,
  cloudflared, envoy, nginx; `redgate/flyway` (2GB), `rhysd/actionlint` (CI).
- `kindest/node` (1.35GB) + `docker-desktop-*` (~1.2GB) — **likely Docker Desktop's
  own Kubernetes/kind, not this project. Verify before reclaiming.**

---

## 2. Target topology — layers, not replicas

The trap in "match app-shell → subapp" is reading it as *one DB + backend per subapp*.
The code says otherwise: subapps compile into the shell (`dev:frontend` runs the shell
hosting surfaces on 3001–3005) and there is **one real backend** (chat-gateway, per
`[[crm-backend-actual-location]]`). So the target is **layered with shared singletons**:

```
┌─ edge ───────────  cloudflared ×2 (HA connectors, one tunnel)
│
├─ shell ──────────  app-shell  (Next, :3000) ── hosts/routes subapp surfaces
│      └─ subapps ─  project-management (:3002) + any other STANDALONE surface
│                    (most surfaces are compiled into the shell, NOT containers)
│
├─ backend ────────  chat-gateway  (:8080)  ── one runtime, all domain routes
│
├─ platform ───────  postgres · redis · redpanda · minio   ← SHARED SINGLETONS
│                     (today triplicated — this is the consolidation target)
│
└─ tenants ────────  leadcaravan · yoursolarinfo (static nginx + own edge) — separate
```

**The structural win is dedupe + profiles, not multiplication.** One canonical compose
with [Compose profiles](https://docs.docker.com/compose/profiles/) maps these tiers so
you start exactly the layer you need.

### Profiles (on `launch/compose.yaml`)
| Profile | Services | `bun` script that should drive it |
| --- | --- | --- |
| `platform` | cold-postgres, hot-redis, redpanda, minio | `cold:up`/`hot:up`/`events:*` |
| `backend` | chat-gateway (backend) | `dev:backend:deps` → `--profile platform,backend` |
| `shell` | app-shell | `docker:dev` |
| `subapps` | project-management, … | `docker:projects` |
| `edge` | cloudflared ×2 | `tunnel:up` |
| `tenants` | leadcaravan, yoursolarinfo | (new) `tenants:up` |

So `dev:frontend` work = `--profile platform,backend,shell`; a full local prod-like
run = all profiles. No more "which of three postgres am I talking to."

> **Cross-profile rule (learned applying this).** Compose v5.1.3 does **not**
> transitively auto-enable a dependency's profile. Activating `--profile backend`
> alone fails (`backend depends_on cold-postgres`, which is in `platform`). So every
> invocation must enable the **full `depends_on` chain's** profiles, even when it
> targets a single service by name — and even for read-only `ps`/`logs`, which
> validate the whole project. The updated scripts encode this:
> `docker:projects` → `platform,backend,subapps`; `tunnel:*` and `docker:dev` →
> their full chain up to `edge`/`shell`. Services with **no** `depends_on`
> (`cold:up`, `hot:up`, `events:*`) still work when named directly with no profile.

### Naming convention (mirrors the layer; align dev **and** prod)
`wa-aas-<layer>-<name>` →
`wa-aas-platform-postgres`, `wa-aas-platform-redis`, `wa-aas-platform-redpanda`,
`wa-aas-platform-minio`, `wa-aas-backend`, `wa-aas-shell`,
`wa-aas-subapp-projects`, `wa-aas-edge-cloudflared-{1,2}`, `wa-aas-tenant-leadcaravan`.
`compose.prod.yaml` (`frontend`/`backend`/`caddy`) should adopt the same names so the
strategy fixes the whole fleet, not just dev. Renaming is cosmetic — do it last.

---

## 3. Consolidation plan (the substance)

1. **`launch/compose.yaml` is the single source of truth.** Add `profiles:` to every
   service per the table above.
2. **Kill duplicate infra.** `chat-gateway/docker-compose.yml` and
   `finance/personal-db/docker-compose.yml` **stop owning** postgres/redis/redpanda.
   Either (a) fold them into `launch/compose.yaml` as the `platform` profile and point
   the services at it, or (b) keep them as thin overrides that `depends_on` the shared
   platform. Finance keeps a **separate database** (different data domain) but on the
   **shared postgres instance**, not a second container.
3. **Repoint `dev:backend:deps`** from `--cwd services/chat/chat-gateway docker:up` to
   `docker compose -f launch/compose.yaml --profile platform,backend up -d`. Without
   this, consolidating breaks the backend dev path.
4. **Delete `launch/docker-compose.yml`** (legacy postgres/redis/yoursolarinfo) — fully
   redundant once platform profile + tenants profile exist.
5. **One dev image.** Collapse the 3 identical `wa-aas-*:latest` images into a single
   `wa-aas-dev:latest` built once from `launch/Dockerfile.dev`; services differ only by
   `command`, not image.
6. **Re-launch from canonical to clear drift.** After consolidation, `docker compose
   -f launch/compose.yaml down` then `up` so live container names match declarations
   and the rogue `wa-aas-postgres-1` is gone.
7. **Formalize or retire tenants** (decision branch in §5).

---

## 4. Volume strategy — classify by PURPOSE, never by link count

⚠️ **`LINKS=0` does NOT mean safe to delete.** `wa_aas_personal_db_data` (48MB) and
`wa_aas_finance_airtable_raw_db_data` (49MB) show 0 links but are **live finance
databases** — detached only because their container is stopped. A by-link-count prune
destroys finance data.

| Class | Volumes | Policy |
| --- | --- | --- |
| **Data — NEVER auto-prune** | `*_cold_postgres_data` (1.12GB), `*_postgres_data` (434MB), `chat-gateway_postgres_data` (106MB), `personal_db_data` (48MB), `finance_airtable_raw_db_data` (49MB), `*_redpanda_data` (×2), `*_redis_data`, `minio_data` | back up before any consolidation; dedupe the postgres/redpanda copies only after confirming which holds canonical data |
| **Rebuildable cache — safe** | `*_node_modules` (backend 2.4GB, projects 1.96GB, shell 1.75GB, crm/front_end/app_shell), `bun_cache` (3.23GB), `gradle_cache` (1.09GB), `*_next_cache` | safe to drop; regenerated on next install/build |
| **True orphans — verify then prune** | `wa_aas_node_modules` (1.95GB, 0 links), `b1920980…` (1.44GB), `20d1154…` (83MB), `e8730d…` (81MB), `0b5942…` (81MB), `service_artifacts` (0B), `ac561c…` (0B) | hash-named anonymous; confirm not attachable then remove |

**Reclaimable from the safe + orphan buckets only: ~3.6GB of orphans
(`wa_aas_node_modules` + 4 hash volumes) + 1.14GB build cache**, with caches on top if
you're willing to pay a reinstall. Data volumes are explicitly out of scope.

---

## 5. Open decision (don't block the strategy on it)

**leadcaravan / yoursolarinfo** are static nginx sites with their own cloudflared,
currently running as orphan / hash-project containers. Two branches:
- **Formalize** as a `tenants` profile in canonical compose (`wa-aas-tenant-*`), if
  they're real hosted tenants of the platform.
- **Retire** if they're leftover experiments. The `030b…`-hash leadcaravan project and
  the dated `cloudflared-2026…` containers are almost certainly disposable either way.

---

## 6. Gated cleanup runbook (owner runs these — review first)

```bash
# 0. SAFETY: snapshot the data volumes before touching anything
#    (cold-postgres holds 1.1GB; finance DBs are live despite 0 links)
docker run --rm -v wa-aas_wa_aas_cold_postgres_data:/v -v "$PWD/_vol_backup":/b alpine \
  tar czf /b/cold_postgres_$(date +%F).tgz -C /v .   # repeat per data volume

# 1. Remove dead/exited containers (NOT the healthy running stack)
docker rm wa-aas-app-shell-1 wa-aas-backend-1 wa-aas-project-management-1 \
          wa-aas-leadcaravan-marketing-1 \
          wa-aas-cloudflared-20260603160935 wa-aas-cloudflared-20260603160815 \
          wa-aas-cloudflared-20260603160752

# 2. Reclaim TRUE orphan volumes (verify each is detached first)
docker volume inspect wa_aas_node_modules            # confirm not in use, then:
docker volume rm wa_aas_node_modules \
  b1920980d6cebc2100368421048f2dfa9f1e0b8ddb13b893a48c4bc185c848f8 \
  20d1154aa6c2ca96ebbb92560511f26abc222637c48232ce3378c760efb0c816 \
  e8730d6983ac4f7a6d1c170e79ec89685e2308a7fe817f2bf13635a6c57afe1f \
  0b5942ad225c1271b9125f496371ff96cc6bd64901bf3549f457d1df3a717fb7

# 3. Reclaim build cache (rebuildable)
docker builder prune -f          # ~1.14GB

# 4. Stale image tag (kept :16-alpine while :16 is canonical)
docker image rm postgres:16-alpine   # if nothing references it

# 5. kind / docker-desktop-* images (~2.5GB): VERIFY these are not Docker
#    Desktop's own Kubernetes feature before removing. If you don't use the
#    Docker Desktop K8s/kind cluster:
# docker image rm kindest/node:v1.34.3 docker/desktop-cloud-provider-kind:v0.5.0 \
#                  docker/desktop-containerd-registry-mirror:v0.0.3

# ❌ Do NOT run `docker volume prune` or `docker system prune --volumes` —
#    they delete the live finance/postgres data volumes (LINKS=0 ≠ unused).
```

---

## 7. Sequencing

1. **Cleanup first** (§6 steps 1–4) — safe, immediate ~5GB reclaim, no code change.
2. ~~**Add profiles** to `launch/compose.yaml` (§3.1)~~ — **DONE 2026-06-11**; the 5
   compose-driven scripts now pass profile chains (see Progress note + Cross-profile rule).
   Still TODO: the `platform-ops/scripts/dev/*.mjs` (P0 smoke, postgres backup) need the
   same profile chains **and** carry the pre-existing `postgres`/`cold-postgres` naming
   bug — fix together (checklist Phase 2).
3. **Consolidate infra** (§3.2–3.4) — dedupe chat-gateway/personal-db, repoint
   `dev:backend:deps`, delete legacy `docker-compose.yml`. Verify backend dev path.
4. **One dev image + rename** (§3.5, §2 naming) — cosmetic, do last.
5. **Tenant decision** (§5) — formalize or retire.
6. Update `.agents/knowledge-base/infra/docker/SERVICES.md` (currently drifted:
   says `wa-aas-shell-redpanda`, compose says `wa-aas-redpanda`) and run
   `bun run memory:refresh`.
