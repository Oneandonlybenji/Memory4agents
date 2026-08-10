# WA-AAS Data Layer Population Strategy — 2026-07-02

Goal: the `wa-aas` Docker container group is the single **data-holding layer**;
the `apps` and `sites` container groups **populate from it** instead of
carrying their own data.

## Current state (verified against the live stack, 2026-07-02)

Three compose projects now exist (Docker Desktop groups):

| Group | File | Holds |
| --- | --- | --- |
| `wa-aas` | `launch/compose.yaml` | data tier + platform: `postgres` (warm, DB `wa_aas`, **486 tables**: `agencies`, `chat_*`, `creative_*`, `asset_records`, CRM, …), `cold-postgres` (archive subset, DB `wa_aas_cold`), `hot-redis`, `redpanda` (topics `waaas.<app>.app-events.v1` for all 11 surfaces), `minio` (**no buckets — unconfigured**), `backend` (chat-gateway `:8080`, the only API door), `app-shell` (`:3000`), `leadcaravan-fallback`, `dev`/`production` workbenches |
| `apps` | `launch/compose.apps.yaml` | 11 app surfaces (front-end + 10 routed subapps) |
| `sites` | `launch/compose.sites.yaml` | 6 static marketing sites (build one-shot + nginx pairs) |

All three projects share the external network `wa-aas_default`, so
`backend:8080`, `postgres:5432`, `hot-redis:6379` resolve from apps AND from
site build containers.

How population works today:

- **Apps — already populate from wa-aas at runtime.** Every app service sets
  `<PREFIX>_DEV_BACKEND_TARGET=http://backend:8080` and
  `INTERNAL_API_BASE_URL=http://backend:8080` (resolved by
  `apps/app-shell-app/platform/app-shell/src/backendOrigin.ts`). Data flows
  postgres → chat-gateway → app HTTP routes. Nothing app-local persists.
- **Sites — populate from nothing at runtime.** Content is baked at Astro
  build time from in-repo files: `sites/*/src/data/site.ts`,
  `sites/leadcarvan/src/data/niches.ts`, `sites/yourhvacinfo/site-config.mjs`.
  The site build containers sit on `wa-aas_default` but never use it.
- **Repo-side content source.** `libraries/content/*` holds the file-based
  content domains (`landers`, `offers`, `posts`, `email-templates`,
  `site-templates`, …); `@wa-aas/content-site-templates` is already a
  dependency of the front-end app.

## Target model

`wa-aas` group = the data layer, with one door:

| Store | Role | Populates |
| --- | --- | --- |
| `postgres` (`wa_aas`) | canonical structured data | apps (runtime), sites (build-time) |
| `cold-postgres` | archive tier | nothing directly (backend-managed) |
| `hot-redis` | cache/sessions | backend only |
| `redpanda` | change events | rebuild triggers for sites |
| `minio` | binary/media assets | apps + sites asset URLs |
| `backend` (chat-gateway) | **the only read/write door** | everything above |

Hard rule (mirrors `launch/boundaries.yml`): apps and sites never open a
direct DB connection. Population is always over HTTP contracts served by
`backend:8080` (or a future content service in `services/**`).

## Population lanes

### Lane 1 — apps (runtime; exists, keep)

Already correct. Guidance for new data: add the table via the db-change flow
(Flyway + generated contracts), expose a chat-gateway route, consume it in the
app via `<PREFIX>_DEV_BACKEND_TARGET`. Never bypass to `postgres:5432`.
Since the `apps` project cannot `depends_on` the wa-aas backend (cross-project),
start order is: `docker compose -f launch/compose.yaml --profile backend up -d`
first, then the apps project (`launch/package.json` → `docker:projects` shows
the pattern).

### Lane 2 — sites (build-time; new)

Phased so each step ships alone:

1. **Phase 1 — file-canonical (now).** Keep `sites/*/src/data/*` and
   `libraries/content/*` as the editable source. This strategy doc is the
   record that those files ARE the data until Phase 2.
2. **Phase 2 — content API pull at build.** Add read-only
   `/backend/content/sites/<site>` routes to chat-gateway backed by `wa_aas`
   tables (seed them FROM the current `src/data` files so content moves, not
   copies). Site Astro builds fetch during `bun run build`:
   the build containers already resolve `http://backend:8080` on
   `wa-aas_default`. **Fallback requirement:** if the fetch fails, the build
   falls back to the committed `src/data` snapshot — a site build must never
   hard-depend on backend uptime.
3. **Phase 3 — rebuild on change.** Publish content-change events to a
   `waaas.sites.content.v1` redpanda topic from the backend write path; a
   small watcher (cron or consumer) reruns
   `docker compose -f launch/compose.sites.yaml up -d --build <site>` for the
   affected site. Until then, rebuilds are manual with that same command.

### Lane 3 — assets (shared; new)

`minio` is running but empty (compose marks it NEEDS REVIEW, default creds).
Steps: define buckets (e.g. `site-assets`, `app-uploads`) + real creds via
`MINIO_ROOT_USER/PASSWORD` env, wire the existing `asset_records` /
`asset_upload_intents` / `asset_variants` tables in `wa_aas` through
chat-gateway asset routes, and have sites reference published asset URLs at
build time instead of vendoring binaries into `public/`.

## Gaps / cleanup this strategy depends on

- [x] `minio` buckets `site-assets` + `app-uploads` created 2026-07-02. Credential rotation off `minioadmin` still MANUAL (secrets).
- [x] Content door shipped 2026-07-02 as `services/sites/site-content-service` (compose service `site-content`, `127.0.0.1:8090`, GET /sites/<id>) instead of chat-gateway routes; `site_content` table is service-owned bootstrap DDL, promote to a Flyway lane when authoring moves behind the backend.
- [ ] `postgres` carries 11 proof/soak databases (`wa_aas_dualwrite_soak_*`,
      `*_proof`, `wa_aas_crm_*`) beside canonical `wa_aas` — decide
      archive-or-drop so "the data layer" means one canonical DB + cold tier.
- [x] Fetch-with-fallback helper landed + verified on pilot `keystroke-lock` 2026-07-02 (`sites/keystroke-lock/src/data/remote-content.ts`; build logs show data-layer populate in Docker and clean snapshot fallback when unreachable). Remaining 5 sites: copy the same pattern + seed.
- [ ] Cross-project start order is convention, not enforcement — document in
      `launch/README.md` if it bites.

## Verification anchors

- Network reachability from a site build container (**verified 2026-07-02 → HTTP 401**):
  `docker compose -f launch/compose.sites.yaml run --rm --no-deps yoursolarinfo-build bun -e 'const r = await fetch("http://backend:8080/backend/session/check"); console.log(r.status)'` (expect 200/401/403).
- Backend readiness: `curl http://127.0.0.1:8080/backend/session/check`.
- Data inventory used here: `docker exec wa-aas-postgres psql -U postgres -d wa_aas -tc "SELECT count(*) FROM information_schema.tables WHERE table_schema='public';"`.
