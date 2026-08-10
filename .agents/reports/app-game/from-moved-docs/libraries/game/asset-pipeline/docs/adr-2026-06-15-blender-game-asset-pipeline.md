# ADR: Blender as the game asset build tool

Date: 2026-06-15

Status: Accepted

## Context

The `game` surface (`apps/game-app`, `services/game/game-service`, `libraries/game/client-engine`)
needs authored 3D and 2D art. The repo had no asset-authoring tooling, no Python, and
no Blender precedent. The game asset catalog stores *references* (a `platform_asset_id`
or a `source_url`) plus `metadata`; it does not produce or store bytes.

## Decision

Introduce a build-time asset pipeline at `libraries/game/asset-pipeline`
(`@wa-aas/game-asset-pipeline`) that authors assets in **Blender headless**
(`blender --background --python`) and emits a `PipelineManifest` of produced files.

- **Blender is a build tool, not a runtime dependency.** It is invoked only by the
  pipeline orchestrator and CI — never imported by app/service runtime code.
- **Blender is version-pinned** to a downloaded release tarball (4.2.x LTS), not
  `apt-get install blender`. The `bpy` API drifts across versions; pinning keeps the
  Python export scripts deterministic. Resolution order: `$BLENDER_BIN` → managed
  `.cache/blender` install → `blender` on PATH (warns).
- **Sprite rendering uses Cycles on CPU**, because CI runners have no GPU/display and
  the GL rasterizers (EEVEE/Workbench) need one.
- **The producer is decoupled from the publisher.** This package only produces local
  files + a manifest; it never calls a service. R2 upload and catalog registration are a
  separate phase (see Consequences) so the producer stays fully verifiable offline.

## Placement / boundaries

Lives under `libraries/game/**` (build tooling), satisfying `launch/boundaries.yml`:
`apps/**` must not own pipeline/service code. The Python `bpy` scripts live in
`blender/`; the orchestrator is Bun/TS in `src/`.

## Consequences

- New language surface: Python (`bpy`) under `libraries/game/asset-pipeline/blender/`.
  This is the first Python in the repo; it runs only inside Blender, not the Bun toolchain.
- Build output (`dist/`) and the Blender download (`.cache/`) are gitignored.
- GLB maps to the catalog `asset_type` `SCENE` because the enum has no dedicated 3D
  `MODEL` type yet. Adding `MODEL` is a tracked follow-up (contract `asset-catalog.ts` +
  Kotlin `GameAssetModels` enum + a new `V###` migration — additive).
- **Publisher phase is designed but not yet implemented.** The two blockers below are
  now resolved (see "Publisher design"); building it is the next change.
- Closing the loop to a *running* 3D game is out of scope: `apps/game-app`'s frontend is
  deferred and `client-engine` is 2D (no GLB decoder). This ADR covers producing and
  cataloging assets, not rendering them in-game.

## Publisher design (blockers resolved 2026-06-15)

The producer emits files + a `PipelineManifest`. The publisher uploads the files to R2 and
registers them in the game asset catalog. Two questions blocked its design; both are resolved
against existing repo precedent.

### Blocker 1 — CI → gateway auth (RESOLVED)

`POST /backend/game/assets` is session-only, but the repo already has a non-interactive
**ingest-token** pattern: `FinanceController.upsertSnapshot` authenticates via an
`X-Finance-Ingest-Token` header compared (constant-time) against `finance.ingestion.token`,
and is driven from CI in `.github/workflows/finance-snapshot-ingest.yml` using a GitHub secret
against the deployed gateway (`DEV_API_HOST` / `PROD_API_HOST`).

**Decision:** add a parallel token-auth **system ingest** endpoint to the game asset controller
(e.g. `POST /backend/game/assets/_system`), guarded by `X-Game-Ingest-Token`
(`game.ingest.token` config / `GAME_INGEST_TOKEN` CI secret). It performs an **idempotent
upsert** keyed on `(organization_id, asset_key)` and stamps rows to the system org (Blocker 2).
The write must run with the platform-admin RLS context explicitly set (set the
`wa_aas.platform_admin` / `wa_aas.current_organization_id` GUCs for that unit of work) — it must
**not** lean on the table-owner RLS bypass, which is being retired in the `TenantAwareDataSource`
role cutover. CI calls the endpoint after the R2 upload, passing the manifest.

Chosen over a Flyway data-migration-per-build because migrations are immutable once applied
(new assets would need an ever-growing V### chain), whereas an idempotent endpoint is
re-runnable every build — the behavior "full CI automation" requires. (A one-off Flyway seed
remains the simpler option for a small, fixed asset set.)

### Blocker 2 — global asset vs. tenant-scoped catalog (RESOLVED)

`game_asset_definitions.organization_id` is `NOT NULL`; RLS (V157) allows a row when
`is_platform_admin() OR organization_id = current_organization_id() OR workspace_id = current_workspace_id()`.
No system-org convention exists today, and the current owner-role RLS bypass is being phased out
(`TenantAwareDataSource` role cutover), so a solution must not depend on it.

**Decision:** reserve a well-known **SYSTEM_ORG UUID** (exported as a versioned constant from
platform contracts; seeded once via an additive migration that inserts a non-joinable system
organization row). Global build-time assets are owned by SYSTEM_ORG, written only by the
platform-admin-context ingest endpoint above.

For the **read path**, expose the manifest via a `SECURITY DEFINER` SQL function (the
`email_public_archive` precedent in V159) rather than mutating the existing RLS policies. This is
the safe choice for two reasons the policy-edit approach gets wrong:

- V157 is a single **`FOR ALL`** policy (`USING` + `WITH CHECK`). Adding
  `OR organization_id = '<SYSTEM_ORG>'` to its `USING` clause would widen **DELETE** (which has no
  `WITH CHECK` guard) — any tenant could delete global assets. The opposite of the intent.
- The manifest reads **three** org-scoped tables (`game_asset_bundles` →
  `game_asset_bundle_items` → `game_asset_definitions`); a global bundle would fail RLS on the
  bundle lookup itself, not just on definitions.

A `SECURITY DEFINER` function bounded to "resolve a SYSTEM_ORG bundle key → ordered assets" reads
all three tables inside one audited surface, mutates no tenant policy, and keeps DELETE/UPDATE
bound by the unchanged `FOR ALL` policy. `GameAssetRepository`'s manifest assembly calls the
function for global bundles. (Acceptable alternative: three *separate, permissive* `FOR SELECT`
policies — one per table — adding the SYSTEM_ORG disjunct; permissive policies OR together so
reads widen without touching DELETE/UPDATE. Do **not** edit the `FOR ALL` policy's `USING`.)

This keeps `organization_id NOT NULL` (no schema rewrite) and survives the role cutover. Rejected:
nullable `organization_id` (breaks NOT NULL + `ON DELETE CASCADE`); per-org duplication (doesn't
scale); and the original "extend the `FOR ALL` `USING`" sketch (opens tenant DELETE of global rows).

### Publisher build steps

1. **DONE (2026-06-15).** Reserved `SYSTEM_ORGANIZATION_ID` constant
   (`@wa-aas/platform-contracts`, `ffffffff-…-ffff`) + chat-gateway migration
   `V162__add_game_system_org_and_manifest_function.sql`: idempotently seeds the system org and
   creates the `game_system_bundle_manifest(text)` `SECURITY DEFINER` reader (hard-bounded to the
   system org; no `FOR ALL` policy edits). Verified: flyway smoke applies the full 162-migration
   chain; a functional test confirmed it resolves a global bundle and returns zero rows for a
   tenant bundle key (no leak). All db-change guards pass; `security:rls` has only pre-existing
   (V159/V161) failures, none from V162.
2. **DONE (2026-06-15, review-verified — chat-gateway compiles only in CI).** Token-auth
   `POST /backend/game/asset-bundles/_system/sync` (`GameAssetController` + `GameIngestionConfiguration`,
   `X-Game-Ingest-Token` constant-time check, fails closed with 503 when unconfigured).
   `GameAssetService.systemSync` idempotently upserts assets by `(system org, asset_key)` and
   full-replaces the bundle membership inside `GameAssetRepository.inSystemTransaction`, which sets
   `wa_aas.platform_admin`/`current_organization_id` GUCs `is_local=true` so writes pass V157's
   `WITH CHECK` and never leak elevated context to the pooled connection. `getManifest` now falls
   back to the V162 `game_system_bundle_manifest` SECURITY DEFINER function so any tenant can read
   global bundles. `game.ingest.token` wired in `application.yml`/`application-dev.yml`; system asset
   keys may be path-like (`props/crate`). Unit tests added (sync, idempotency, global read, bad-type).
3. **DONE (2026-06-15).** Pipeline `publish` (CLI + `src/r2.ts`, `src/registration.ts`,
   `src/publish.ts`): uploads each `dist/` file to R2 (`wrangler r2 object put`
   `wa-aas-assets/game-assets/<bundleKey>/<file>`), resolves `source_url` to the edge-router path
   `<base>/assets/<key>`, and POSTs a `SystemSyncRequest` to the step-2 endpoint with
   `X-Game-Ingest-Token` (env-only; never argv). All config via env
   (`GAME_ASSET_PUBLIC_BASE`/`GAME_BACKEND_URL`/`GAME_INGEST_TOKEN`/`WRANGLER_BIN`); `--dry-run`
   prints the wrangler commands + POST body (token omitted). Verified end-to-end via `--dry-run`
   against a sample manifest; type-clean.
4. `.github/workflows/game-assets.yml`: install pinned Blender → `bun run build` → `publish`.
   Touches data model/RLS/security — verify per the `db-change` + `security-secrets` skills; the
   Kotlin/migration pieces are CI-only-verified.
