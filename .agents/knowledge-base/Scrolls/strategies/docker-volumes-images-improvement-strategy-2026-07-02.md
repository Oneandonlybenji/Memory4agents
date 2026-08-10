# Docker Volumes & Images Improvement Strategy — 2026-07-02

Scope: how images and volumes feed the three compose projects — `wa-aas`
(`launch/compose.yaml`), `apps` (`launch/compose.apps.yaml`), `sites`
(`launch/compose.sites.yaml`). Based on a live audit of all 34 containers on
2026-07-02. Companion docs:
[wa-aas-data-layer-population-strategy-2026-07-02.md](wa-aas-data-layer-population-strategy-2026-07-02.md),
`launch/DOCKER_APP_PORT_STABILITY_REVIEW_2026-06-29.md`.

## Audited current model (what's actually mounted)

- **Images are pure runtimes; code never baked in.** `wa-aas-dev:latest`
  (312MB, oven/bun + bunfig) backs 14 code containers; `wa-aas-backend-dev`
  (1.03GB, +JDK) backs the backend; sites use pinned `oven/bun:1.3.14` (build)
  → `nginx:1.27-alpine` (serve, `dist/` read-only).
- **All code arrives via one whole-repo rw bind** (`A:\…\WA-AAS_Sales_send →
  /workspace`) into 15 containers (`leadcaravan-fallback` ro).
- **Data tier uses name-pinned named volumes** (`wa-aas_wa_aas_postgres_data`
  etc.) — survives project recreation; proven during the 2026-07-02 restack.
- **Caches:** `bun_cache` volume shared across all three projects (works);
  `next_cache` volume mounted at `/workspace/.next` (defective — below).

## Defects found (live-verified)

1. **`next_cache` is dead weight at the wrong path.** Mounted at
   `/workspace/.next` in 12 app/shell services, but Next actually writes
   `/workspace/apps/<app>/.next` (verified inside `wa-aas-chat`). So: no cache
   benefit, every build writes through the slow Windows bind, artifacts land
   in the host repo tree.
2. **Site builds bypass the warm bun cache.** The six `*-build` services set
   `BUN_INSTALL=/tmp/bun` instead of mounting `bun_cache`; every rebuild
   cold-downloads dependencies.
3. **`minio/minio` is unpinned** (`:latest`, image 9 months old) while every
   other data-tier image is version-pinned.
4. **Stale image:** `wa-aas-backend:latest` (915MB) is referenced by no
   container or compose file.
5. **Single-bind blast radius.** One stale Docker Desktop mount event
   crash-loops all 15 code containers at once (happened 2026-07-02:
   `cd: can't cd to /workspace/...` across app-shell/backend-run/fallback).
   No automated detection exists.

## Target model

| Concern | Target |
| --- | --- |
| Build artifacts | Named volume per app at the REAL `.next` path — off the bind mount, off the host tree, cached across recreates |
| Dependency caches | One shared `bun_cache` volume for every bun install, including site builds |
| Images | All third-party images version-pinned; only `wa-aas-dev`/`wa-aas-backend-dev` float as `:latest` local builds |
| Repo mounts | rw only where a process writes to the repo; ro for read-only consumers (`site-content`, fallback already ro) |
| Mount health | A cheap parity probe that distinguishes "mount is stale" from "app is broken" before the crash-loops do |

## Lanes

### Lane A — cache correctness (biggest win, small edits)

1. In `launch/compose.apps.yaml` (11 services) and the `app-shell` service in
   `launch/compose.yaml`: replace `next_cache:/workspace/.next` with a per-app
   volume at the real path, e.g. for chat:
   `chat_next:/workspace/apps/chat-app/.next` (+ matching `volumes:` block
   entries). Delete the shared `next_cache` volume once nothing references it.
   NOTE `apps/<app>/.next` dirs already exist on the host from today's builds —
   first `up` after the change hides them; stale host copies can be deleted.
2. In `launch/compose.sites.yaml` (6 build services): drop
   `BUN_INSTALL=/tmp/bun`, mount `bun_cache:/root/.bun/install/cache`
   (external volume already declared in that file). Site `node_modules` still
   land in the host site dir (bind) — acceptable; the win is the download cache.
3. Verify: `docker exec wa-aas-chat ls /workspace/apps/chat-app/.next` shows
   volume content; second site rebuild logs `[cached]` bun installs and is
   measurably faster.

### Lane B — image hygiene (one-line edits + one removal)

1. Pin minio in `launch/compose.yaml`: `image: minio/minio:RELEASE.2025-xx-xx…`
   (pick current stable at execution time; data lives in `minio_data`, safe).
2. `docker rmi wa-aas-backend:latest` (stale, nothing references it).
3. Convention note in `launch/compose.yaml` header: `wa-aas-dev:latest` is
   shared by 14 services — after rebuilding it, `up -d` each project so
   containers actually adopt the new image.

### Lane C — mount narrowing (do after Lane A)

1. `site-content` service: repo mount → `..:/workspace:ro` (it only reads
   site data modules + its own source; writes go to postgres).
2. `dev`/`production` workbenches and app services stay rw (Next writes
   lockfiles/caches into the tree until Lane A finishes; re-evaluate after).

### Lane D — mount health probe (guards the blast radius)

1. Add `scripts/dev/check-mount-parity.mjs`: for each running code container,
   `docker exec <c> test -f /workspace/launch/compose.yaml` and compare a
   sentinel hash (e.g. first line of `package.json`) against the host copy;
   report per-container OK/STALE. Wire as `bun run docker:doctor:mounts`.
2. Optional compose-level guard: healthchecks on `dev`/`production` that
   `test -f /workspace/package.json` — turns silent stale mounts into
   unhealthy status visible in Docker Desktop.
3. Recovery runbook line (proven 2026-07-02): stale mount ⇒ `docker rm -f`
   affected containers and `up -d` from the repo path — do NOT rebuild images.

## Execution checklist

Tracked in the checklist lane (single burn-down source — update rows there,
not here):
[docker-volumes-images-improvement-checklist-2026-07-02.md](../checklists/docker-volumes-images-improvement-checklist-2026-07-02.md)

## Verification anchors

- Mount map used for this audit:
  `docker inspect <c> --format '{{.Config.Image}} {{range .Mounts}}{{.Type}}:{{.Destination}} {{end}}'`
- Real Next output location (defect 1 evidence):
  `docker exec wa-aas-chat sh -c 'ls /workspace/apps/chat-app/.next'`
- Image inventory: `docker images | grep -E "wa-aas|bun|nginx|postgres|redis|redpanda|minio"`
