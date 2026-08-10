# Docker CRM Completion Checklist

## Done

- [x] Make root `compose.yaml` usable from the repository root.
- [x] Remove fixed dependency container names that conflicted with older WA-AAS containers.
- [x] Stop publishing dependency service ports unless the app needs them from the host.
- [x] Add a Docker-focused CRM frontend startup path.
- [x] Run only the app shell and CRM frontend for the Docker CRM frontend profile.
- [x] Publish the app shell on `127.0.0.1:3010`.
- [x] Publish CRM on `127.0.0.1:3002`.
- [x] Install root workspace dependencies inside Docker volumes.
- [x] Install filtered app-shell and CRM workspace dependencies from the root lockfile.
- [x] Bridge nested workspace `node_modules` into the outer Next project directories.
- [x] Clear stale app-shell and CRM `.next` output before Docker frontend startup.
- [x] Preserve package-local `node_modules` during Docker Next startup.
- [x] Bypass Turbo for the Docker CRM frontend launch so bind-host env is preserved.
- [x] Bind both Next dev servers to `0.0.0.0` inside Docker.
- [x] Verify app shell returns HTTP 200 from Docker.
- [x] Verify direct CRM route returns HTTP 200 from Docker at `http://127.0.0.1:3002/crm`.
- [x] Fix duplicate Flyway migration version by moving the app-shell auth throttle migration from `V104` to `V106`.
- [x] Clear stale generated KSP output before backend Docker startup.
- [x] Run focused checks for files touched by the Docker changes.
  - Evidence: 2026-08-03. Touched-file set resolved against the current tree —
    `launch/compose.yaml` (root `compose.yaml` is a symlink to it), `launch/compose.apps.yaml`
    (where the `crm` service now lives), `launch/Dockerfile.dev`, the renamed migration
    `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V106__add_auth_public_throttle_buckets.sql`,
    and the Next startup path `scripts/dev/run-next-subapp.mjs` / `apps/app-shell-app/scripts/run-next.mjs`.
    Checks run and their exits: `docker compose -f compose.yaml config -q` → `0`;
    `docker compose -f launch/compose.apps.yaml config -q` → `0`;
    `bun run db:migrations:check-duplicates` → `0` ("no duplicate Flyway versions across 2 migration root(s)");
    `node --check` on all three startup `.mjs` files → parse OK.
    `bun run db:migrations:doctor` → exit `1`, but on three pre-existing problems unrelated to the
    Docker files (missing source `V269`, missing `V288`–`V291`, applied `V202` with no source);
    it reports `Duplicate versions: 0` and `Pending source migrations: 0`.
    Caveat: `bun run check:repo-structure` did **not** complete — killed at `420s` with no output
    (exit `124`). That is a repo-wide gate, not a focused check for these files; root cause is
    diagnosed under "Repo Defects Found In Passing" and it remains an unmet gate for this change.
- [x] Review the migration rename with existing environments in mind before committing, because already-applied Flyway versions cannot be renamed safely on a shared database without a migration plan.
  - Evidence: 2026-08-03, analysis complete — see "Migration Rename Decision" below.
    Path-agnostic history search `git log --all --name-status --diff-filter=AR -- '*auth_public_throttle*'`
    gives the file's full lineage: added as
    `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V98__add_auth_public_throttle_buckets.sql`
    in `fa97bce7c`, renamed `R100` to `V106` in `33930e360`, and `R100` path-moved into `platform/`
    in `6d395f2d3`. **`V104` never appears at any path for this file** — that number was a
    working-tree-only stage, so the Done row above names it imprecisely; the committed rename was
    `V98 → V106`. Direct `wa-aas-postgres` readback of `wa_aas.public.flyway_schema_history` shows
    neither pre-rename number ever carried this migration: `V98` is applied as
    `add creative landing page projects` and `V104` as `allow multi channel contact chats` (both
    chat-gateway, both success=`t`, 2026-06-02), while the throttle migration is applied only at
    `version=106`, `success=t`, installed 2026-06-02 19:12:55.

## Remaining

All five remaining rows are container-runtime proof rows and are blocked by the foreign-checkout
environment blocker recorded in `CRM.final.md`; see "Isolation Assessment" below for why a
this-checkout stack cannot be stood up alongside the running one without destructive changes.

- [ ] Let the backend Docker container finish its Gradle/Micronaut startup after the KSP cleanup.
- [ ] Verify `http://127.0.0.1:8080/backend/session/check` returns a non-500 response.
- [ ] Confirm CRM can reach the backend from Docker using `INTERNAL_API_BASE_URL=http://backend:8080`.
- [ ] Re-run the full Docker command from a clean-ish state: `docker compose -f compose.yaml up --build -d app-shell`.
- [ ] Confirm final container status shows `app-shell` up and `backend` healthy or at least serving `/backend/session/check`.

## Migration Rename Decision (2026-08-03)

**Recommendation: keep `V106`. No migration plan, repair script, or `flyway repair` is needed, and
nothing here blocks committing.**

Rationale, in the order the row asked for it:

1. **No environment ever applied this migration under its pre-rename version, so there is nothing to
   protect.** The committed rename was `V98 → V106` (`V104` was a transient working-tree number that
   never reached a commit). `flyway_schema_history` shows `V98` applied as chat-gateway's
   `add creative landing page projects` and `V104` applied as chat-gateway's
   `allow multi channel contact chats` — the throttle DDL appears only at `V106`. The hazard this row
   was written to guard against — renaming a version a shared database has already recorded — never
   materialised for this file.
2. **The collision was cross-service, not intra-service.** App Shell and chat-gateway migrate into
   the *same* database with a *single* `public.flyway_schema_history`. chat-gateway already owned the
   low-hundreds range, so an app-shell `V98`/`V104` would have been a duplicate version in one shared
   history. Moving to `V106` was the correct fix, not a cosmetic one.
3. **The shared database agrees.** `wa_aas` has 312 applied rows, max version `319`, and
   `V106 | add auth public throttle buckets | success=t`. `bun run db:migrations:doctor` reports
   `Duplicate versions: 0` and `Pending source migrations: 0`, so source and history are converged.
4. **The one leftover — `V109` in chat-gateway carrying byte-identical DDL — is intentional and
   already governed.** `services/chat/chat-gateway/src/main/resources/db/migration/platform/V109__add_auth_public_throttle_buckets.sql`
   is an exact `diff`-clean copy of the app-shell `V106`, and both are applied
   (`V109`, success=`t`, 2026-06-03). It is registered in
   `apps/app-shell-app/platform-ops/scripts/db/migration-duplicate-body-allowlist.json` under
   `duplicateMigrationBodies` with owner "App Shell and chat-gateway backend migration owners" and
   the reason "Compatibility copy across active service migration roots; both use guarded DDL and
   must remain explicit until one runtime owner is collapsed." Both bodies are idempotent
   (`CREATE TABLE IF NOT EXISTS` / `CREATE INDEX IF NOT EXISTS`), so the second application was a
   no-op. **Do not delete or renumber `V109` to "clean this up"** — it is applied checksum history.
5. **If a future rename ever does hit an applied version, use the existing mechanism, not a rename.**
   The repo's documented pattern is to leave the applied version absent from source and record it in
   `migration-duplicate-body-allowlist.json` (`allowedVersionGaps` /
   `allowedMissingAppliedMigrations`), which already carries four such precedents (V169, V179, V189,
   V202). That is the migration plan this row was asking to be written; it already exists.

## Isolation Assessment For The Remaining Runtime Rows (2026-08-03)

A this-checkout Docker stack **cannot** be brought up beside the running one without destructive
changes, so rows 26–30 stay open rather than being closed on foreign evidence.

- Mount reality is worse than `CRM.final.md` records. `docker inspect` shows the four relevant
  containers bind-mount **four different** trees at `/workspace`, none of which is this checkout
  (`…/Ubuntu/5ad7bfa3ee11d73840e7953f55dfbddbabd9a6fa93ea7fe03e7932038aee626b`):
  `wa-aas-app-shell` → `…/f52571e0ca12f5866d0780d5b42223489121b1eee40ca363999d3ccd09ad495e`;
  `wa-aas-backend` → `…/f03bf72e2b1b248e2bf4c819a5e9b9fc206043c61ae20a7da8bd66e4000b930a`;
  `wa-aas-crm` → `…/15a6000949ce1ab2a2c46176783abcc633657ecbaa7b70e9816c1b143a3b0f00`;
  `wa-aas-front-end` → `/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send`.
  The master record's claim that app-shell and backend share `f03bf72e…` is stale.
- **`container_name:` is hardcoded on every service** (`wa-aas-app-shell` at `launch/compose.yaml:307`,
  `wa-aas-backend` at `:186`, `wa-aas-crm` at `launch/compose.apps.yaml:100`). `container_name` is
  **not** scoped by `docker compose -p <project>`, so a parallel stack fails immediately on
  "container name is already in use" unless the running containers are removed.
- Host ports collide: the running stack holds `127.0.0.1:3000` (app-shell), `127.0.0.1:8080`
  (backend), `127.0.0.1:3002` (crm). This one is *solvable* — all three are parameterised
  (`APP_SHELL_HOST_PORT`, `CRM_HOST_PORT`, and `BACKEND_HOST_PORT` at
  `"127.0.0.1:${BACKEND_HOST_PORT:-8080}:8080"`) — so ports are not the binding constraint; the
  hardcoded `container_name` and the shared image tag are.
- `up --build` (row 29) is actively unsafe here: every app service shares `image: wa-aas-dev:latest`.
  A rebuild retags that shared tag, so the *running* foreign-checkout containers would pick up this
  checkout's image on their next restart. This is a cross-contamination hazard, not just a conflict.
- Cost if the owner ever authorises it: remove the four containers, `up -d` the `platform`,
  `backend`, and `shell` profiles from this checkout, then the `apps` project — a full Gradle/KSP
  backend cold start plus Next installs. Multi-tens-of-minutes, and it takes the other session's
  runtime down. That is a human-gated decision, not one to make from this lane.

## Current Known State

- The Docker CRM frontend is working and returns `HTTP/1.1 200 OK` at `http://127.0.0.1:3002/crm`.
- The app shell is working at `http://127.0.0.1:3010/`.
- The backend no longer fails on the duplicate `V104` Flyway error or the stale KSP hash error, but it was still compiling during the last check.

> **Stale as of 2026-08-03.** The three bullets above describe the checklist-era stack. Today
> `wa-aas-app-shell` publishes `127.0.0.1:3000` (not `3010`; `3010` is now `wa-aas-game`), and none of
> the serving containers mount this checkout — so those URLs, if they answer, answer for another
> tree.

## Repo Defects Found In Passing (2026-08-03)

- `bun run check:repo-structure` does not complete: killed at `420s` (exit `124`) with no output.
  **Root cause found:** the walker's skip set in
  `apps/app-shell-app/platform-ops/scripts/quality/check-repo-structure.mjs` (lines ~50–65:
  `.kotlin`, `.next`, `.venv`, `build`, `coverage`, `dist`, `kotlin-js-store`, `node_modules`,
  `out`, `venv`) does **not** include `.claude`, so it recurses into `.claude/worktrees` — currently
  **21 nested full checkouts**, each with its own `services/`, `apps/`, and Flyway trees. Concrete
  fix: add `.claude` to that skip set. Same cause makes bare `find .` and `git status` exceed 120s
  in this checkout.
- `bun run db:migrations:doctor` exits `1` on three unallowlisted findings that predate this
  checklist: missing source `V269`, missing source `V288`–`V291`, and applied `V202`
  ("add customer success escalations") with no source file. `V202` *is* listed under
  `allowedVersionGaps` in `migration-duplicate-body-allowlist.json` but not under
  `allowedMissingAppliedMigrations`, so the allowlist and the checker disagree.
- `scripts/dev/check-mount-parity.mjs` documents its entrypoint as `bun run docker:doctor:mounts`,
  but no such script exists in `package.json` (only `docker:doctor`). The stale-mount detector the
  environment blocker most needs has no wired run command.
