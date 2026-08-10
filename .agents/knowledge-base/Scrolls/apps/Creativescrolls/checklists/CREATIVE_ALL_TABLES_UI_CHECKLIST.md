# Map all creative tables + bespoke UI with controllers

Goal: map all 18 Airtable tables (base `app0dfB94VfFzmnh7`) into their best
`creative_*` targets, and give each a bespoke creative-app page with interactive
controllers (search/sort/filter/pagination). Tables with no clean entity target
get a bespoke page over the staged raw `creative_airtable` data.

## Foundations
- [ ] UI architecture recipe: how creative-app registers/routes a page, nav wiring, the shared data-grid + control components, one page's data flow
- [ ] Full mapping table: each of 18 Airtable tables → creative_* target + column map + CHECK constraints (from staged base_fields + target schemas)

## Foundations — DONE
- [x] UI architecture recipe (routes.tsx + route-registry.ts + useCreativeData() /overview snapshot; pages hand-build tables w/ CreativePageKit controls)
- [x] Full mapping table (mapping agent; 5 clean entity maps, 10 staged-raw scrap tables, AB-test family FK-blocked)

## Data layer (sync mapping) — DONE + VERIFIED (live, crm scope)
- [x] Campaigns → creative_campaigns (19)
- [x] Creatives → creative_creatives (757)
- [x] Brands → creative_brand_themes (13)  [generalized script: per-target keyColumn theme_key]
- [x] Swipe File → creative_swipe_items (2868)  [item_key]
- [x] Concepts → creative_writer_room_concepts (1617)  [concept_key]
- [x] Media Plan → creative_media_initiatives (3)  [initiative_key]
- [x] Targeting → creative_audiences (2)
- [x] Assets → REVERTED to staged-raw (staging dump; removed 1727 polluting rows)
- [x] 10 scrap tables (Tokens/Profile/Bundle/Control/Overides/Rules/Optimizations/Experiment/Tests/Variants) → STAGED-RAW in creative_airtable.records
- [x] Script generalized: keyColumn per target, conditional sync_run_id/external_id/raw_payload_json/updated_at, varchar(N) truncation, NOT-NULL fallback
- [x] Re-run sync, verify counts per target (rollback-validated at full scale before commit)

## Backend (controllers) — IMPLEMENTED, compile pending
- [x] Generic staged-data endpoints: GET /backend/creative/airtable-tables + /airtable-tables/{slug}/records (new CreativeAirtableDataController/Service/Repository)
- [x] Added brandThemes/swipeItems/concepts to the SPA snapshot (CreativeFrontendModel — the ROOT GET /backend/creative the hook actually reads; NOT /overview) + CreativeFrontendRepository loaders
- [x] Backend tests added (CreativeAirtableDataServiceTest, CreativeFrontendSnapshotModelTest)
- [x] `compileKotlin` GREEN (fixed 3 errors: nested `/*` in KDoc unclosed comment; 2 internal-type-exposed-by-public-fn → made data classes public)
- [ ] `compileTestKotlin` + tests + redeploy BLOCKED: host OOM (123MB free/12GB, swap 87%). processResources failed on `Cannot allocate memory` — environment, not code. Needs memory freed before backend redeploy.

## Frontend — IMPLEMENTED, tsc green
- [x] AirtableDataPage.tsx — generic browser: table picker + grid + global search + click-sort + per-column filter + server pagination; route "airtable-data" + registry entry (utility/operations, Preview)
- [x] SwipeFilePage wired to live useCreativeData().swipeItems (defensive mock fallback) + types.ts swipeItems field
- [x] check-types (tsc --noEmit) passes; route smoke 9/9
- [ ] Verify live in running app on Docker (needs backend rebuild + stack up)
