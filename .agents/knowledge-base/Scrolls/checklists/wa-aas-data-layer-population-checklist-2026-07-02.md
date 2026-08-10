# WA-AAS Data Layer Population — Execution Checklist (2026-07-02)

Strategy: [wa-aas-data-layer-population-strategy-2026-07-02.md](../strategies/wa-aas-data-layer-population-strategy-2026-07-02.md)

## Lane 3 — assets (minio)

- [x] Create `site-assets` and `app-uploads` buckets in wa-aas minio
- [ ] Rotate minio credentials off `minioadmin` defaults (MANUAL — secrets; set `MINIO_ROOT_USER/PASSWORD` in untracked env)
- [ ] Wire `asset_records` tables through backend asset routes (future)

## Lane 2 Phase 2 — site content API

- [x] `site_content` table in `wa_aas` (service-owned bootstrap DDL; promote to Flyway lane later)
- [x] Read-only content service in `services/sites/site-content-service` (GET /health, GET /sites/:id)
- [x] `site-content` compose service in the wa-aas data-layer project (`launch/compose.yaml`), port 8090 pattern-compliant
- [x] Seed script: import a site's `src/data` module → upsert payload into `site_content`
- [x] Seed pilot site (keystroke-lock) from `sites/keystroke-lock/src/data/site.ts`
- [x] Fetch-with-fallback helper in pilot site (`sites/keystroke-lock/src/data/remote-content.ts`)
- [x] Pilot site build populates from data layer inside Docker, falls back to committed snapshot on host/offline (verified via build log marker)
- [x] Register new module in `launch/module-catalog.yml`
- [ ] Roll out fetch-with-fallback helper to remaining sites (after pilot sign-off). Seed state 2026-07-02: `keystroke-lock`, `leadcarvan` (niches module), `yoursolarinfo` + `yourhvacinfo` (siteConfig) are held in the data layer; `oneandonlybenji` + `bookwithbenji` keep content inline in components and need a `src/data` extraction before they can seed

## Lane 2 Phase 3 — rebuild on change (future)

- [ ] `waaas.sites.content.v1` redpanda topic + rebuild watcher

## Cleanup / decisions

- [ ] DECISION (user): archive-or-drop 11 proof/soak databases beside `wa_aas`
- [x] Update strategy doc gap checkboxes as items land
