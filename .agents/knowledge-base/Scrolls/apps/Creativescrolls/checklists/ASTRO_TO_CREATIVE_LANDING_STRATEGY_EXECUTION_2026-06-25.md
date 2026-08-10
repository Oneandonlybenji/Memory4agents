# Execution checklist — Astro inventory → Creative-app landing pages

Drives [`ASTRO_TO_CREATIVE_LANDING_STRATEGY.md`](../../../reports/frontend-and-design/ASTRO_TO_CREATIVE_LANDING_STRATEGY.md)
to done. Source inventory: [`ASTRO_FILES_INDEX.md`](../../../reports/frontend-and-design/ASTRO_FILES_INDEX.md).
Sub-checklist for the completed first slice: [`ASTRO_IMPORT_REPOINT_TO_CANONICAL_SITES_2026-06-25.md`](./ASTRO_IMPORT_REPOINT_TO_CANONICAL_SITES_2026-06-25.md).

Burn-down discipline: flip a box `- [x]` the moment that item is verified done, not in a batch.

---

## Track A — Hygiene (make the import source unambiguous)

- [x] **Repoint the import sync to canonical `sites/*`** — all 4 `htmlPath`s in `apps/creative-app/scripts/sync-client-success-sites.ts` + doc references in `registry.ts`/`htmlToBuilder.ts`/README. _(done; snapshots regenerated; verified by yoursolarinfo import)_
- [ ] **Decide the stray `sites/sites/wa-aas`** — untracked botched copy, referenced by nothing. _(user chose: leave flagged for now. Revisit: delete once confirmed unneeded — NOT git-recoverable.)_
- [ ] **Retire `apps/customer-success-app/Active/*`** — repoint remaining deployments (yoursolarinfo, wa-aas templates still in `docker-compose.yml`) off `Active/*` → `sites/*`; then remove the stale tree. leadcarvan already repointed (2026-06-23).
- [ ] **Remove leftover `sources/leadcarvan.generated.ts.bak`** in the clientSuccessSites snapshots dir (stale, pre-existing).
- [ ] **Refresh memory/index** after Active retirement — `bun run memory:refresh`; regenerate `ASTRO_FILES_INDEX.md` so counts drop the ~148 Active duplicates + 47 stray.

## Track B — Turn the index into a template catalog the builder can use

- [ ] **Generate a machine-readable template catalog** (site → pages → role) from the inventory, reconciled with `sites/wa-aas/templates/templates.manifest.json`, as the picker source. Output under `.agents/reports/data-exports/`.
- [ ] **Extend `htmlToBuilder` single-page → multi-page** — the builder model already supports `pages: Page[]`; the importer only emits one page. Walk a site's full route set (not just `dist/index.html`) into multiple builder pages.
- [ ] **Extend the sync script beyond `index.html`** — snapshot each site's full page set (or read `src/pages/**`) so multi-page import has source.
- [ ] **Raise import fidelity** — carry section grouping + key styles (currently content-only, drops CSS). Map common section classes → richer builder element types (hero, features, pricing, FAQ, testimonial) instead of generic heading/text.
- [ ] **Surface the catalog in the builder UI** — "Import a site" picker reads the catalog; add a template/section gallery entry point.
- [ ] Add/extend tests for multi-page + higher-fidelity conversion (peer of `htmlToBuilder.test.ts`).

## Track C — Make landing pages in the creative app

- [x] **Import-existing-site → editable project (proof the loop closes)** — yoursolarinfo → 91 editable elements, valid structure, sensible project name. _(done)_
- [ ] **Persist an imported project to the backend** — run the loop against a live chat-gateway so the imported project saves to `creative_landing_page_projects` and reopens (`/backend/creative/landing-page-projects/{recordKey}`). Capture a linkage entry (pattern: `data/your-solar-info-project-linkage.ts`).
- [ ] **New page from a niche template (Solar)** — seed a builder project from the converted `Template - Solar` so a vertical lander starts on-brand.
- [ ] **Wire builder↔site linkage** for each imported/seeded site (builder project ↔ live URL ↔ source root), like the yoursolarinfo linkage.
- [ ] **(Stretch) Convert the 11 pending niche templates to Astro** per `NICHE_TEMPLATES_ASTRO_CONVENTION.md` (`templates.manifest.json` → flip `astro:true`). Large, separate effort — only Solar is done today.

## Verification (run per slice, widen when shared surfaces change)

- [x] Converter unit tests — `bun test .../clientSuccessSites/htmlToBuilder.test.ts` (9/9)
- [x] Lint changed files — biome clean
- [ ] `bun run check-types` (creative-app) green — _full tsc is a multi-minute op; in progress for the repoint slice_
- [ ] Re-run smallest relevant checks after each Track B/C slice; no committed secrets
- [ ] Update nearest README + this strategy doc when behavior/ownership changes
