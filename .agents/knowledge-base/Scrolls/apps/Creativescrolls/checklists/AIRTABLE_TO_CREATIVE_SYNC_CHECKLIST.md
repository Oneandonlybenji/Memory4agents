# Airtable → creative-app live-data sync

Goal: a re-runnable agent/script that imports every table + field from a
reviewed Airtable snapshot, reconciles it against our schema, and populates the
creative app with PostgreSQL data on Docker — modelled on
`sync-airtable-to-projects.mjs` and composing the model-management Airtable
intake agent.

Current retirement source base: `app0dfB94VfFzmnh7`. The sync script is
snapshot-only and does not call the live Airtable API.

- [x] Locate model-management intake agent + projects sync template + creative schema/seed
- [x] Confirm scope with user: existing base + live key; do BOTH stage-raw + fill app tables
- [x] LOAD: read all tables/fields (metadata) + records from reviewed snapshot JSON
- [x] STAGE: upsert table/field metadata + raw records into `creative_airtable` (lossless)
- [x] MATCH: drift report (matched / airtable-only / postgres-only) per mapped creative_* table + full base inventory
- [x] FILL: resolve org/workspace scope, fresh `creative_sync_run`, upsert mapped rows into scoped `creative_*` tables with raw_payload_json safety net
- [x] AGENT HANDOFF: emit agent-prompt for future unmapped-table drift (the "make an agent" piece), optional `--agent-command` launch
- [x] Dry-run + snapshot fixture exercise (no live key needed)
- [x] README for the script
- [x] Local snapshot sync for the real base `app0dfB94VfFzmnh7` on Docker (2026-07-27): staged 7147 raw records (18 tables) into `creative_airtable`; filled all 18 mapped `creative_*` targets under org `9f670186-97c6-4a5e-bebd-699afb1ae046` / workspace `f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3`.

## Mapped today (TARGET_MAP)
- Campaigns → creative_campaigns (19 records; 9 mapped cols; name from `Campagin ID` primary field)
- Assets → creative_asset_catalog_items (1727 records; 80 mapped cols; unique key uses Airtable record id because `Asset ID` is empty)
- Brands → creative_brand_themes (13 records; 5 mapped cols)
- Bundle → creative_experience_bundles (3 records; 40 mapped cols)
- Swipe File → creative_swipe_items (2868 records; 9 mapped cols)
- Concepts → creative_writer_room_concepts (1617 records; 3 mapped cols)
- Media  Plan → creative_media_initiatives (3 records; 1 mapped col)
- Targeting → creative_audiences (2 records; 5 mapped cols)
- Control → creative_control_artifacts (2 records; 36 mapped cols)
- Creatives → creative_creatives (757 records; 4 mapped cols; capitalized CHECK enums)
- Experiment → creative_experiment_definitions (1 record; 32 mapped cols)
- Optimizations → creative_optimization_hypotheses (95 records; 37 mapped cols; unique key uses Airtable record id because `Conversion ID` has duplicates)
- Overides → creative_token_overrides (2 records; 39 mapped cols)
- Profile → creative_token_profiles (21 records; 38 mapped cols)
- Rules → creative_rule_catalog_items (8 records; 62 mapped cols)
- Tests → creative_test_results (1 record; 37 mapped cols)
- Tokens → creative_token_catalog_items (5 records; 36 mapped cols)
- Variants → creative_content_variants (3 records; 43 mapped cols)

## Follow-ups / not yet mapped (staged raw, see agent-prompt.md)
- [x] Decide whether to map/filter the `Assets` table — it now maps to `creative_asset_catalog_items`, with all rows still preserved losslessly in raw staging.
- [x] Map remaining high-value unmapped tables: Optimizations (95), Profile (21), Rules (8), Tokens (5), Bundle (3), Variants (3), Control (2), Overides (2), Experiment (1), Tests (1), plus Assets (1727).
- [ ] Rotate the Airtable PAT (was shared in chat)

## 2026-07-27 Airtable retirement prep
- [x] Re-locate the current Creative backend setup before the next Airtable base comparison: backend source is `services/creative/creative-service/creative/`, compiled into chat-gateway via `services/chat/chat-gateway/build.gradle.kts`; production Creative migrations are `services/chat/chat-gateway/src/main/resources/db/migration/creative`; `apps/creative-app/db/postgres-schema` is a generated/schema-review mirror; `apps/creative-app/scripts/sync-airtable-to-creative.mjs` is snapshot-only and does not call Airtable at app-population time.
- [x] Intake the next Creative Airtable base as a reviewed local snapshot, keeping provider tokens out of committed files.
  - Evidence 2026-07-27: `services/App-Shell/model-management` `airtable:intake --fetch-metadata --fetch-records --plan-only --json` fetched base `app0dfB94VfFzmnh7` into `tool/airtable-intake/app0dfb94vffzmnh7`; generated snapshot `apps/creative-app/scripts/out/airtable-creative-sync/app0dfB94VfFzmnh7.snapshot.json` contains 18 tables, 878 fields, and 7147 records. Provider token values are intentionally omitted from this checklist; token rotation still required because a PAT was shared in chat.
- [x] Compare every Airtable table, field, and row from that snapshot against `creative_airtable.*` and the normalized `creative_*` targets before deleting the base.
  - Evidence 2026-07-27: `node apps/creative-app/scripts/sync-airtable-to-creative.mjs --snapshot-json=apps/creative-app/scripts/out/airtable-creative-sync/app0dfB94VfFzmnh7.snapshot.json` wrote Postgres staging + fill. Script verification returned `creative_airtable.records=7147`, `creative_airtable.base_tables=18`, `creative_campaigns=19`, `creative_brand_themes=13`, `creative_swipe_items=2868`, `creative_writer_room_concepts=1617`, `creative_media_initiatives=3`, `creative_audiences=2`, `creative_creatives=757`.
  - Direct Postgres readback for base `app0dfB94VfFzmnh7`: aggregate `creative_airtable` counts are 18 tables / 878 fields / 7147 records. Per-table raw records: Assets 1727; Brands 13; Bundle 3; Campaigns 19; Concepts 1617; Control 2; Creatives 757; Experiment 1; Media  Plan 3; Optimizations 95; Overides 2; Profile 21; Rules 8; Swipe File 2868; Targeting 2; Tests 1; Tokens 5; Variants 3.
- [ ] Extend `TARGET_MAP`, Postgres migrations, or read models only where fields need first-class Creative behavior; otherwise preserve raw fields losslessly in `creative_airtable.records`.
- [ ] Prove parity with row counts, field drift report, scoped normalized-table counts, backend compile/tests, and runtime/API readback before retiring Airtable.
  - Evidence 2026-07-27: row counts, field counts, drift report, and scoped normalized-table Postgres counts are proven locally for org `9f670186-97c6-4a5e-bebd-699afb1ae046` / workspace `f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3`. Runtime/API proof remains open: unauthenticated `/backend/creative/status` returns expected `401 Unauthorized`, and the running `wa-aas-backend` container is mounted to a different checkout (`/f7cc...`), so it is not valid current-source runtime proof.

## 2026-07-27 first-class remaining-table mapping
- [x] Inspect remaining Airtable fields and choose existing vs new `creative_*` targets for Assets, Optimizations, Profile, Rules, Tokens, Bundle, Variants, Control, Overides, Experiment, and Tests.
  - Decision 2026-07-27: add additive sync-owned `creative_*` tables for all 11 raw-only Airtable tables instead of forcing catch-all rows into existing UI tables. `Assets.Asset ID` is empty for all rows and `Optimizations.Conversion ID` has duplicates, so those two use Airtable record IDs as their unique sync keys while retaining the source IDs as columns.
- [x] Add additive Creative migration(s) for remaining first-class targets; do not edit applied migrations.
  - Added `services/chat/chat-gateway/src/main/resources/db/migration/creative/V309__create_creative_airtable_first_class_tables.sql` with 11 additive sync-owned tables and no edits to applied migrations.
- [x] Extend `sync-airtable-to-creative.mjs` `TARGET_MAP` so all 18 Airtable tables fill normalized `creative_*` targets while retaining raw payloads.
  - Added mappings for Assets, Bundle, Control, Experiment, Optimizations, Overides, Profile, Rules, Tests, Tokens, and Variants. Dry-run drift now reports 18 mapped / 0 unmapped tables.
- [x] Regenerate/sync Creative schema-pack mirrors and docs.
  - `bun run --cwd apps/creative-app/src/app schema:postgres` generated `3005_creative_021_creative_airtable_first_class_tables.sql` in both Creative schema-pack mirrors and refreshed the schema catalogs/README files.
- [x] Run dry-run + Postgres fill proof and update counts in this checklist.
  - Evidence 2026-07-27: local Postgres sync from `app0dfB94VfFzmnh7.snapshot.json` verified `creative_airtable.records=7147`, `creative_airtable.base_tables=18`, `creative_campaigns=19`, `creative_asset_catalog_items=1727`, `creative_brand_themes=13`, `creative_experience_bundles=3`, `creative_swipe_items=2868`, `creative_writer_room_concepts=1617`, `creative_media_initiatives=3`, `creative_audiences=2`, `creative_control_artifacts=2`, `creative_creatives=757`, `creative_experiment_definitions=1`, `creative_optimization_hypotheses=95`, `creative_token_overrides=2`, `creative_token_profiles=21`, `creative_rule_catalog_items=8`, `creative_test_results=1`, `creative_token_catalog_items=5`, `creative_content_variants=3`.
- [x] Run focused source/DB/secret checks and record any runtime/API gaps honestly.
  - Passed: `node --check apps/creative-app/scripts/sync-airtable-to-creative.mjs`; `node --check apps/creative-app/scripts/generate-postgres-schema-pack.mjs`; `bun run quality:postgres-only-app-data --json` (`ok: true`, 0 violations); `bun run --cwd launch db:sql:ownership-guard`; strict PAT-pattern scan over touched artifacts found no committed Airtable token.
  - Local DB proof: V309 applied cleanly to `wa-aas-postgres` and the snapshot sync filled all 18 mapped targets under org `9f670186-97c6-4a5e-bebd-699afb1ae046` / workspace `f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3`.
  - Guard gaps/failures: root `db:migrations:source-check` and `db:sql:naming-guard` aliases are absent; `launch db:migrations:source-check` recognizes V309 as latest with 0 duplicate versions but fails on pre-existing missing source versions V269 and V288-V291; `launch db:sql:naming-guard` fails on a stale Phase 2 mapping manifest that already misses many V283+ migrations and now also lists V309/new schema-pack mirrors; `check:repo-structure` was stopped after more than two minutes with no output; `launch quality:app-service-boundaries` / `quality:backend-boundaries` point at missing scripts; `bun run security:secrets` timed out after 120s; `bun run test:changed` expanded to 1,942 changed files and was stopped after unrelated lint failures in `@wa-aas/content-email-templates`.
