# Server Launcher Live-Proof Attempt — Incident Note (2026-06-18)

**Goal:** Complete the launcher's live `full` proof (backend Flyway repair confirmation + delivery checks) without taking the live edge down, per user approval.

## What was attempted

To avoid downtime, started **backend-only (8080)** + **CRM (3002)** via `bun run dev:backend`
and `bun --cwd apps/crm-app/src/app run dev`, intending to verify `full` against the already-running
live App Shell on 3000. Logs:
- `.agents/reports/evidence-and-runs/launcher-backend-proof-20260618.log`
- `.agents/reports/evidence-and-runs/launcher-crm-proof-20260618.log`

## Findings

1. **Flyway blocker already resolved.** `wa_aas.flyway_schema_history` checksums for V70/126/129/130/131
   now equal the current files' "resolved" values (post-`flyway repair` state). 171 migrations present; data intact.

2. **Backend does not compile on this branch (`cleanup/app-shell-structure`).** The live proof is
   blocked *before* Flyway by a Kotlin compile failure:
   `services/chat/chat-gateway/src/main/kotlin/chat/gateway/tools/ChatToolRunService.kt` (new file, +515 lines,
   added in snapshot commit `33930e36`, NOT on `main`) has ~30 unresolved references to types that live in
   the `:app-shell` module (`chat.gateway.serviceruns.*`, `auth.session.AuthenticatedSession`,
   `http.api.ApiForbiddenException`). All are `public`; `:chat-gateway` declares `implementation(project(":app-shell"))`.
   The in-flight app-shell-structure cleanup has desynced this cross-module reference. `:compileKotlin FAILED` (15m20s).
   => The live full/all-apps proof CANNOT complete on this branch until the backend compiles.

3. **INCIDENT — live edge disrupted.** `bun run dev:backend` runs `dev:backend:deps` =
   `docker compose -f launch/compose.yaml --profile platform up -d`. Run from this checkout against the
   SHARED `wa-aas` compose project, it **recreated `wa-aas-postgres` and `wa-aas-cold-postgres`**
   (data preserved — named volumes). The live `wa-aas-app-shell` container (which bind-mounts a DIFFERENT
   checkout, `…/Ubuntu/61c89deb…` via `/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send`) restarted and now
   500s: `ENOENT … /workspace/apps/app-shell-app/.next/server/middleware.js` — its built `.next` output is
   incomplete at that path. Public domains routed through cloudflared to `app-shell:3000`
   (`wa-aas.com`, `www.wa-aas.com`, `leadcaravan.com`, `www.leadcaravan.com`) are therefore returning 500.

## Environment hazard (root lesson)

This Docker host is shared across at least three checkouts running concurrently:
- `f52571e0…` — this checkout (cleanup/app-shell-structure)
- `030b4058…` — another session (crm-pipeline-kanban backend build/tests)
- `61c89deb…` — the checkout the live app-shell container actually serves (via WA-AAS_Sales_send)

`docker compose up -d` and `dev:ports:clear` operate on the shared `wa-aas` project and are NOT safe /
read-only here — they reconcile shared containers to the invoking checkout's spec.

## Restore needed (NOT done — needs owner decision)

The live `app-shell` 500 requires a complete `.next` build for the `61c89deb` / WA-AAS_Sales_send checkout
(its own deploy/build path), then `docker restart wa-aas-app-shell` (or `docker compose -f
<that checkout>/launch/compose.yaml up -d app-shell`). Not performed here to avoid colliding with the other
active sessions / making the production checkout worse blind.

## Background procs left: none of mine (backend build exited on failure; CRM dev stopped). Postgres/cold-postgres healthy, data intact.
