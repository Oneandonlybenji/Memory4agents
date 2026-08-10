# Creative App — UI-to-DB CRUD Audit

## Summary

The creative-app owns **47 tables** under `apps/creative-app/db/postgres-schema/` (the "~94" figure double-counts: the 44+1+2 tables in the numbered migrations are re-consolidated verbatim into `3005_creative_999_creative-schema-pack.sql`; there is no `schema_creative/postgres` content). The owning backend is `services/creative/creative-service/creative/`, a Micronaut surface aggregated into chat-gateway and reached only over HTTP via `/backend/creative/*`. The live UI write surface is narrow: a single rich controller (`CreativeController.kt`, 73 endpoints) backed by `CreativeWriteRepository.kt` gives real UI-to-DB CRUD for **campaigns, creatives, landing-page-projects, conversion-events, audiences, assets, uploads** and their child/junction rows. A second large group of tables (reporting summaries, swipe items, writer-room concepts, media initiatives, sync runs, etc.) is **read** by the UI through the aggregate `GET /backend/creative` "model" endpoint (`CreativeFrontendReadService` → `CreativeFrontendRepository`), but their only writer is `CreativeRepository.replaceOrganizationSnapshot(...)`, a bulk snapshot loader that is **invoked only from tests** — the live `POST /sync-airtable` endpoint now returns **410 GONE** ("served from Postgres snapshots only"). A large tail (ab-tests, ad-groups, decks, lead-magnets, campaign junctions, upload errors) has **zero backend references** of any kind. Net: **2** tables with full UI CRUD (conversion-events, landing-page-projects), **9** with partial UI writes, **23** read-only from the UI (16 with no writer at all + 7 whose only writer is the dead snapshot loader), **2** genuinely backend-only (snapshot-written, never UI-read), and **11** orphans with no backend code.

## CRUD Matrix

Legend per cell: ✅ op reachable from `apps/creative-app/` UI · 🟡 backend/snapshot/worker only (no UI) · ❌ no such op in code.
Overall column key: ✅ full UI-to-DB · 🟡 backend-only · ❌ none.

| Table | C | R | U | D | Overall | Notes |
|---|---|---|---|---|---|---|
| creative_campaigns | ✅ | ✅ | ✅ | ❌ | ✅ | C `POST /campaigns`; R model; U `PUT`/`/status`/`/duplicate`. **No hard delete**: `@Delete /campaigns/{k}` → `archiveCampaign` → status UPDATE (soft delete); no `DELETE FROM creative_campaigns`. Also snapshot-seeded. |
| creative_creatives | ✅ | ✅ | ✅ | ❌ | ✅ | `POST /creatives`, `PUT`, `/status`, `/submit-review`, `/archive`. No delete (archive = status update). |
| creative_landing_page_projects | ✅ | ✅ | ✅ | ✅ | ✅ | Full CRUD via `CreativeLandingPageProjectRepository`/`WriteRepository`: create/update/delete + publish/republish/unpublish/domains. |
| creative_conversion_events | ✅ | ✅ | ✅ | ✅ | ✅ | Full CRUD. `POST/PUT/DELETE /conversion-events`, `/status`. |
| creative_audiences | ✅ | ✅ | ✅ | ❌ | ✅ | `POST/PUT /audiences`. Also snapshot-seeded. No delete. |
| creative_marketing_assets | ✅ | ✅ | ✅ | ❌ | ✅ | `POST /assets`, `/status`, `/campaigns` (attach). U via `updateStatus(...)` dynamic-table helper (`UPDATE $tableName SET status...`). Also snapshot-seeded. No delete. |
| creative_uploaded_assets | ✅ | ❌ | ✅ | ❌ | ✅ | `POST /uploads`, `POST /uploads/{k}/status`. Not surfaced in the read model; no delete. |
| creative_creative_previews | ✅ | ✅ | ✅ | ❌ | ✅ | `upsertPreview` (C+U) inside creative create/update; read in model. |
| creative_creative_placements | ✅ | ✅ | ❌ | ✅ | ✅ | Insert + `DELETE FROM` (replace-on-write) inside creative relations; read in model. |
| creative_creative_campaigns | ✅ | ✅ | ❌ | ❌ | ✅ | Junction written by `recordCreativeRelations` on creative write; read in model. |
| creative_audit_entries | ✅ | ✅ | ❌ | ❌ | ✅ | Append-only audit log: inserted as side-effect of UI mutations (Write/VideoEditor/ProjectsDirectory sinks); read in model. |
| creative_reporting_snapshots | 🟡 | ✅ | ❌ | ❌ | ✅ | Read by UI (model). C cell 🟡: written only by `replaceOrganizationSnapshot` (snapshot loader, test-invoked; no live trigger). Read-only from UI. |
| creative_reporting_campaign_summaries | 🟡 | ✅ | ❌ | ❌ | ✅ | Read by UI (model); write = dead snapshot loader only. Read-only from UI. |
| creative_reporting_templates | 🟡 | ✅ | ❌ | ❌ | ✅ | Read by UI (model); write = dead snapshot loader only. Read-only from UI. |
| creative_sync_runs | 🟡 | ✅ | ❌ | ❌ | ✅ | Snapshot-run bookkeeping; read by UI (model); write = dead snapshot loader only. Read-only from UI. |
| creative_swipe_items | 🟡 | ✅ | ❌ | ❌ | ✅ | Read by UI (swipe-file model); write = dead snapshot loader only. Read-only from UI. |
| creative_writer_room_concepts | 🟡 | ✅ | ❌ | ❌ | ✅ | Read by UI (model); write = dead snapshot loader only. Read-only from UI. |
| creative_media_initiatives | 🟡 | ✅ | ❌ | ❌ | ✅ | Read by UI (model); write = dead snapshot loader only. Read-only from UI. |
| creative_media_channels | 🟡 | ❌ | ❌ | ❌ | 🟡 | Inserted by snapshot loader; not read by the live model. Write-only/dead. |
| creative_object_library_items | 🟡 | ❌ | ❌ | ❌ | 🟡 | Inserted by snapshot loader; not read by the live model. Write-only/dead. |
| creative_brand_themes | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via model (`loadBrandThemes`). No writer in code. |
| creative_content_templates | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via model. No writer in code. |
| creative_pixel_validation_events | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via model (conversions/pixel UI). No writer in code. |
| creative_team_members | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via model. No writer in code. |
| creative_api_keys | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via model (developer/API settings). No writer. |
| creative_api_endpoints | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via model. No writer. |
| creative_api_key_permissions | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via model. No writer. |
| creative_api_usage_hourly | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via model (usage charts). No writer. |
| creative_reporting_attribution_rows | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via model. No writer in code (seeded externally). |
| creative_reporting_cohorts | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via model. No writer. |
| creative_reporting_daily_metrics | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via model. No writer. |
| creative_reporting_demographic_breakdowns | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via model. No writer. |
| creative_reporting_device_breakdowns | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via model. No writer. |
| creative_reporting_funnel_stages | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via model. No writer. |
| creative_airtable.base_tables | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via `CreativeAirtableDataController` `GET /airtable-tables`. Metadata pack; no app writer. |
| creative_airtable.base_fields | ❌ | ✅ | ❌ | ❌ | ✅ | Read-only via `GET /airtable-tables/{slug}/records`. No app writer. |
| creative_ab_tests | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan: no backend reference (schema-only). |
| creative_ab_test_variants | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan: no backend reference. |
| creative_ad_groups | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan: no backend reference. |
| creative_campaign_activity_entries | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan: no backend reference. |
| creative_campaign_audiences | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan junction: no backend reference. |
| creative_decks | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan: no backend reference. |
| creative_deck_folders | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan: no backend reference. |
| creative_lead_magnets | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan: no backend reference. |
| creative_lead_magnet_folders | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan: no backend reference. |
| creative_media_wins | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan: no backend reference. |
| creative_uploaded_asset_errors | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan: upload-error child table never written/read. |

## Gaps & observations

**Full UI CRUD (all 4 SQL ops, incl. real `DELETE FROM`) — 2 tables:** `creative_conversion_events`, `creative_landing_page_projects`. Note `creative_campaigns` is *not* here: its "delete" endpoint soft-deletes via a status UPDATE (`archiveCampaign`), so no row is ever physically deleted.

**Partial UI writes — 9 tables (✅, some C/U/D + R reachable from UI):** `creative_campaigns` (C,R,U — soft-delete only), `creative_creatives` (C,R,U), `creative_audiences` (C,R,U), `creative_marketing_assets` (C,R,U), `creative_uploaded_assets` (C,U), `creative_creative_previews` (C,R,U via upsert), `creative_creative_placements` (C,R,D via replace-on-write), `creative_creative_campaigns` (C,R junction), `creative_audit_entries` (C as mutation side-effect, R). Common missing op is **DELETE** — the UI archives/sets status instead of deleting; only conversion-events, landing-pages, and the placements junction ever issue `DELETE FROM`. (Status updates for campaigns/creatives/assets/conversion-events go through a shared `updateStatus(tableName, …)` helper that runs `UPDATE $tableName SET status…` — a dynamic-table write that does not show up in a literal-`UPDATE`-grep, so it was confirmed by reading the helper.)

**Read-only from the UI — 23 tables:** *(a)* **16 with no writer anywhere in code** — all `creative_api_*` (4), `creative_team_members`, `creative_brand_themes`, `creative_content_templates`, `creative_pixel_validation_events`, the six `creative_reporting_*` detail tables (attribution/cohorts/daily_metrics/demographic/device/funnel), and the two `creative_airtable.*` metadata tables; populated externally (Postgres snapshot import) or reference/metadata data. *(b)* **7 read by the UI but whose only writer is the dead snapshot loader** — `creative_reporting_snapshots`, `creative_reporting_campaign_summaries`, `creative_reporting_templates`, `creative_sync_runs`, `creative_swipe_items`, `creative_writer_room_concepts`, `creative_media_initiatives`. Reporting analytics is entirely read-only from the app.

**Genuinely backend-only — 2 tables (🟡):** `creative_media_channels`, `creative_object_library_items` — snapshot-inserted but **never read** by the live model endpoint, so no UI reaches them at all (write-only/dead).

**The dead snapshot write path:** the nine snapshot-written tables (the 7 above + the 2 backend-only) have their only writer in `CreativeRepository.replaceOrganizationSnapshot(...)`, which is **invoked only from tests** (`services/chat/chat-gateway/.../CreativeRepositoryTest.kt`). The live ingestion endpoint `POST /backend/creative/sync-airtable` now returns **HTTP 410 GONE** ("Creative Airtable sync has been disabled… served from Postgres snapshots only"). So none of these nine has a live write trigger in this service.

**Orphan tables — 11 (❌, no code at all):** `creative_ab_tests`, `creative_ab_test_variants`, `creative_ad_groups`, `creative_campaign_activity_entries`, `creative_campaign_audiences`, `creative_decks`, `creative_deck_folders`, `creative_lead_magnets`, `creative_lead_magnet_folders`, `creative_media_wins`, `creative_uploaded_asset_errors`. These are defined in `3005_creative_010_creative_core.sql` (the `_015_creative_template_expansion.sql` migration contains 0 `CREATE TABLE`) with no INSERT/SELECT/UPDATE/DELETE in `services/creative`. The creative-app UI has matching feature routes (decks, lead-magnets, A/B tests, ad-groups) evidently served from mock data, not these tables.

**Code tables with no schema in `apps/creative-app/db/` (reverse gap, out of the 47):** `CreativeWriteRepository`, `CreativeVideoEditorRepository`, `CreativeLiveStreamingRepository`, `CreativeAiGenerationRepository`, and `CreativeAiWorkflowRepository` write/read tables that are **not** in the creative-app schema pack: `creative_review_comments`, `creative_approval_history`, `creative_video_editor_projects`, `creative_video_project_assets`, `creative_video_render_jobs`, `creative_live_accounts`, `creative_live_events`, `creative_live_destinations`, `creative_live_stream_jobs`, `creative_live_metrics_snapshots`, `creative_ai_generation_jobs`, `creative_ai_workflows`, and `asset_records`. Several of these (video projects, live-streaming events, AI workflows/generation jobs) have **full UI write surfaces** via `CreativeController`/`CreativeLiveStreamingController` and `write-api.ts`, so the schema-pack under `apps/creative-app/db/` is incomplete relative to the live data model — worth reconciling.

**Wiring confirmation:** the UI talks to the backend through the shared contract package `@wa-aas/creative-contracts/api-contract` (`apps/app-shell-app/contracts/creative/src/api-contract.ts`, `CREATIVE_API_ENDPOINTS` / `CREATIVE_API_ROUTE_TEMPLATES`), consumed by `apps/creative-app/src/app/data/creative-runtime/{api.ts,write-api.ts}` via `fetchBackendData`. Every controller write endpoint has a matching contract entry and write-api caller, so the ✅ rows are genuinely UI-reachable.
