# Docker Volumes & Images Improvement — Execution Checklist (2026-07-02)

Strategy: [docker-volumes-images-improvement-strategy-2026-07-02.md](../strategies/docker-volumes-images-improvement-strategy-2026-07-02.md)
(live-audit evidence and rationale live there; this file is the burn-down record).

## Lane A — cache correctness

- [x] A1a. `launch/compose.apps.yaml`: replace `next_cache:/workspace/.next` with a per-app volume at the real build path in all 11 services (`chat_next:/workspace/apps/chat-app/.next`, `crm_next:/workspace/apps/crm-app/.next`, `projects_next:/workspace/apps/project-management-app/.next`, `finance_next`, `creative_next`, `product_next`, `success_next:/workspace/apps/customer-success-app/.next`, `legal_next`, `tech_next`, `game_next`, `front_end_next:/workspace/apps/front-end/.next`) + matching top-level `volumes:` entries
- [x] A1b. `launch/compose.yaml` `app-shell` service: same treatment (`app_shell_next:/workspace/apps/app-shell-app/.next`)
- [x] A1c. Remove the now-unreferenced `next_cache` volume declaration from `launch/compose.yaml` (name `wa-aas_wa_aas_next_cache`); delete the orphaned Docker volume after the last consumer is recreated
- [x] A1d. Clean stale host-tree artifacts once volumes are live: remove `apps/<app>/.next` dirs from the host checkout (they are hidden by the volume mounts from then on)
- [x] A2. `launch/compose.sites.yaml`: in all 6 `*-build` services drop `BUN_INSTALL: /tmp/bun` and mount `bun_cache:/root/.bun/install/cache` (external volume `wa-aas_wa_aas_bun_cache` is already declared in that file)
- [x] A3a. Verified: writes to `/workspace/apps/chat-app/.next` land in named volume `apps_chat_next` (probe file visible via `docker run -v apps_chat_next:/v alpine ls /v`)
- [x] A3b. Verify sites: time two consecutive `docker compose -f launch/compose.sites.yaml run --rm --no-deps keystroke-lock-build sh -c "bun install && bun run build"` runs — second run's install phase must hit cache (no downloads in log)

## Lane B — image hygiene

- [x] B1. Pin minio in `launch/compose.yaml`: `image: minio/minio:RELEASE.<current-stable>` (data safe in `minio_data`; recreate container after edit)
- [x] B2. `docker rmi wa-aas-backend:latest` (915MB, referenced by no container/compose file — confirm with `docker ps -a --filter ancestor=wa-aas-backend:latest` first)
- [x] B3. Add rebuild-adoption note to `launch/compose.yaml` header: `wa-aas-dev:latest` backs 14 services across the wa-aas + apps projects; after `docker compose build app-shell` (or any dev-image rebuild) run `up -d` on BOTH projects so containers adopt it

## Lane C — mount narrowing (after Lane A lands)

- [x] C1. `site-content` service in `launch/compose.yaml`: repo mount → `..:/workspace:ro`; verify seed script still works (writes go to postgres, not the tree) and `/health` stays green
- [x] C2. DECISION 2026-07-02: workbenches stay **rw** (their purpose is mutating the repo). App services stay **rw** for now — Next dev servers write beyond `.next` (`node_modules/.cache`, dev lockfile touches, generated route types), so ro would break dev mode; revisit only for `start`-mode services (front-end, app-shell) if they prove write-free in practice

## Lane D — mount health probe

- [x] D1. Add `scripts/dev/check-mount-parity.mjs` (per running code container: `docker exec <c> test -f /workspace/launch/compose.yaml` + sentinel hash of `package.json` vs host copy; print OK/STALE table) and register `docker:doctor:mounts` in `launch/package.json`
- [x] D2. Add healthchecks to `dev` and `production` workbench services: `test -f /workspace/package.json` so a stale bind mount shows as *unhealthy* in Docker Desktop instead of a silent crash-loop
- [x] D3. Add the recovery runbook line to `launch/README.md`: stale `/workspace` mount ⇒ `docker rm -f` affected containers, then `up -d` per project from the repo path — never rebuild images for this failure (proven 2026-07-02)

## Verification gate (before calling the checklist done)

- [x] All three compose files pass `docker compose -f <file> [--profile <p>] config -q` for every profile
- [x] Full port map verified 2026-07-02: shell 3000, apps 3001–3010/3013, sites 3011/3014/4173–4176, backend 8080, site-content 8090 — all present, all loopback
- [x] Update the strategy doc's Execution checklist section to point at this file (single burn-down source)

## Rollout incident notes (2026-07-02)

- `start`-mode services (app-shell, front-end) crash-looped after the volume
  swap: fresh empty `.next` volumes masked their production builds. Fixed by
  host `bun run --cwd apps/<app>/src/app build` + syncing `.next` into the
  volumes (`docker run -v <src .next>:/src:ro -v <vol>:/dst alpine cp -a`) and
  restarting. Dev-mode apps self-heal (they compile on demand).
- Deleting host `apps/<app>/.next` while containers run orphans the in-container
  volume mountpoints (bind-underlay deletion) — recreate containers after any
  such cleanup. Docker recreates the host mountpoint dirs ROOT-owned, which
  blocks host builds with EACCES; `docker exec dev chown -R 1000:1000 ...` opens
  them back up.

## Volume consolidation follow-up (2026-07-02, user-requested)

- [x] Deleted 7 unused volumes (~2.8GB): `wa-aas_wa_aas_backend_node_modules`
  (2.4GB legacy cache), `chat-gateway_postgres_data` (262MB, pre-merge DB),
  `chat-gateway_redis_data`, `chat-gateway_redpanda_data`,
  `wa_aas_finance_airtable_raw_db_data` (49MB), `wa_aas_personal_db_data`
  (48MB), 1 anonymous orphan
- [x] Data-bearing volumes archived BEFORE deletion to
  `.agents/reports/data-exports/volume-archives/*_2026-07-02.tar.gz`
  (68M + 6.8M + 6.5M, tar-verified). Restore: create volume, `tar xzf` into it
- [x] `wa-aas_wa_aas_gradle_cache` (1.1GB) NOT deleted — re-adopted: mounted at
  `/root/.gradle` + `GRADLE_USER_HOME` on the `backend` service (applies on
  next natural recreate; warm cache should cut the 9–16 min cold start)
- [x] Kept: `wa-aas_wa_aas_tempo_data` (declared by the monitoring profile) and
  2 anonymous volumes that turned out to belong to Docker Desktop's
  provisioning kind/Kubernetes containers (`desktop-control-plane`)

## Image consolidation follow-up (2026-07-02, user-requested)

- [x] Removed 4 unused image tags: `minio/minio:latest` (untag only — same ID
  as the pinned RELEASE tag), `oneandonlybenji/default:latest` (6kB junk
  artifact), `alpine/socat:latest`, `alpine:latest` (utility images, re-pull
  on demand)
- [x] Pruned build cache: **2.833GB reclaimed** (109 → 21 entries; cost is a
  slower next `wa-aas-dev`/`backend-dev` image rebuild, nothing else)
- [x] Deliberately KEPT despite no compose/container reference:
  `envoyproxy/envoy` (kind cloud-provider LB component),
  `kindest/node` + `docker/desktop-*` (Docker Desktop Kubernetes, in use by
  hidden containers), `temporalio/temporal_docker_extension` (Desktop
  extension — remove via the Desktop Extensions UI, not `rmi`)
- [x] End state: images 8.9GB → 6.8GB, build cache 3.95GB → 1.12GB (0B
  reclaimable), all 32 project containers up, wa-aas.com still 200
