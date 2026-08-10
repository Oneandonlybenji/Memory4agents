# Creative Landing Builder Site-Derived Improvements

Date: 2026-07-30

Scope: compare the Creative landing page builder with the repo's current site fleet and starter-template catalog, then identify the improvements that would make the builder better match what the existing sites already do.

Checklist: `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_LANDING_BUILDER_SITE_DERIVED_IMPROVEMENTS_2026-07-30.md`

## Current Import Surface

The builder already has the broad element vocabulary needed for a real landing-page system: hero, features, forms, CTAs, testimonials, pricing, FAQ, footer, stats, gallery, legal, popup, countdown, booking, checkout, collection, locale switcher, table, tabs, and chart.

The site importer is much narrower. `htmlToBuilder.ts` parses built static HTML and walks it into a flat document. It emits high-confidence navbar/footer blocks, then leaf-level headings, paragraphs, buttons, images, list items as text, and dividers. The importer README explicitly calls this a best-effort content import that does not carry bespoke CSS, custom JS, images/icons, or visual fidelity.

The current registered client-success snapshots cover six sites and 205 built pages:

| Site | Pages | Source Snapshot |
| --- | ---: | --- |
| Lead Caravan | 137 | `sites/leadcarvan/dist` |
| Book With Benji | 3 | `sites/bookwithbenji/dist` |
| OneAndOnlyBenji | 8 | `sites/oneandonlybenji/dist` |
| Your Solar Info | 39 | `sites/yoursolarinfo/dist` |
| Your HVAC Info | 12 | `sites/yourhvacinfo/dist` |
| Keystroke Lock | 6 | `sites/keystroke-lock/dist` |

The starter-template registry is also connected to Creative through `sync-starter-templates-to-builder.ts`, but it currently creates template records/cards from manifests. It does not yet create full editable project seeds with page routes, source variables, asset slots, or proof/readiness metadata wired into the builder state.

## Highest-Value Improvements

1. Add semantic section import.

The biggest gap is not missing public renderer support; it is that source sections lose meaning during import. Source pages contain FAQ accordions, pricing blocks, CTA bands, media galleries, comparison tables, lead forms, hero sections, proof/stat sections, and footer capture forms. The importer should map common source classes and structures to builder section elements instead of flattening everything into headings and paragraphs.

Recommended first slice: extend `htmlToBuilder.ts` to detect `section`, `article`, `details`, `table`, `form`, `figure`, and known source classes such as `hero`, `faq`, `pricing`, `cta`, `media-slot`, `comparison-table`, `footer-capture`, and `tool-panel`. Emit `hero`, `faq`, `pricing`, `cta`, `gallery`, `table`, `form`, or `stats` where there is enough data, then keep the existing leaf fallback.

2. Import page SEO and route metadata.

The sites already carry canonical URLs, descriptions, robots/noindex, Open Graph, Twitter card, structured data, breadcrumbs, and sitemaps. The builder has SEO editing, but site import currently builds page elements only. Imported multi-page projects should keep each source route's title, description, slug, canonical, noindex status, and social image so imported pages are not divorced from their publishing intent.

Recommended first slice: extend imported page records to include SEO metadata, then either add per-page SEO storage or explicitly document/project-map how route metadata is preserved until per-page SEO exists.

3. Add unsupported-feature diagnostics.

Several source pages are intentionally JS-driven: Lead Caravan booking, quizzes, calculators, checkout, chat widgets, consent banner, sound/theme toggles, and portal-style flows; Book With Benji booking; Your Solar/HVAC estimators; Keystroke Lock checkout. Today those pages import as inert shells without a visible explanation in the resulting project. The builder should surface an import report listing each route's unsupported behaviors and the replacement builder block to use.

Recommended first slice: generate route diagnostics during `htmlToBuilderElements` or in the registry project build, with counts for forms, scripts, `data-tool`, booking/checkout/quiz/estimate markers, and dropped asset slots.

4. Promote recurring site behaviors into typed builder blocks.

The existing builder supports `booking`, `checkout`, `form`, `chart`, `table`, and `tabs`, but the importer does not hydrate them from real site pages. Estimators/calculators and quizzes/surveys are common enough across the site fleet to justify either first-class element types or typed configurations under existing form/chart blocks.

Recommended first slice: start with booking and checkout because element types already exist, then add calculator and quiz as either new element types or typed composites after the conversion fixtures are stable.

5. Preserve asset slots and design signals.

The source sites use logos, social previews, sourced images, image captions, `data-asset-slot`, and source CSS tokens. The starter templates also expose manifest `variables` and `slots`. Import should preserve safe image paths, captions, slot names, favicon/social preview candidates, and high-level design signals so imported projects start closer to the real page instead of a default-styled text copy.

Recommended first slice: import non-logo `img` plus `figure > figcaption` into gallery/image props, carry `data-asset-slot` as metadata, and attach source colors/fonts only as editable token suggestions.

6. Turn starter-template sync into project seed sync.

`sync-starter-templates-to-builder.ts` currently converts starter manifests into Creative template cards. The next useful step is to create builder seed definitions that understand starter-template pages, `variables`, `slots`, proof status, and public paths. That lets the builder create an editable project that starts from a real starter template rather than a generic runtime-generated section stack.

Recommended first slice: add generated source metadata beside `STARTER_LANDING_PAGE_TEMPLATE_SOURCES`, then make template application populate custom values, slot bindings, and launch-operation QA metadata from manifest fields.

## Implementation Order

1. Converter semantic section mapping and fixture tests.
2. Page SEO/route metadata preservation.
3. Import diagnostics for unsupported JS/interactive behaviors.
4. Booking/checkout hydration from existing source pages.
5. Calculator/quiz/survey model work.
6. Starter-template project seeds with variables, slots, and proof metadata.
7. Asset slot and design-token extraction.
8. Browser proof for one imported multi-page site saved through backend persistence.

## Evidence Notes

- `apps/creative-app/src/app/features/landing-page-builder/components/builder/types.ts` shows the builder already supports the rich element families.
- `apps/creative-app/src/app/features/landing-page-builder/clientSuccessSites/htmlToBuilder.ts` shows the current importer maps only a small subset of those families.
- `apps/creative-app/src/app/features/landing-page-builder/clientSuccessSites/sources/manifest.generated.ts` shows six registered client-success sites with 205 built pages.
- `sites/leadcarvan/src/components` and `sites/leadcarvan/src/pages` contain booking, checkout, quiz, estimate, chat, consent, video, carousel, FAQ, popup, chart, form, and footer-capture patterns.
- `sites/bookwithbenji/src/components/BookingScheduler.astro` supplies a compact booking fixture.
- `sites/keystroke-lock/src/components` supplies compact product, pricing, FAQ, CTA, checkout, and structured-data fixtures.
- `sites/yoursolarinfo/src/lib/site.mjs` and `sites/yourhvacinfo/src/lib/site.mjs` supply article/SEO, FAQPage, estimator, comparison-table, and referral-flow fixtures.
- `sites/_starter-template/templates/registry/templates.index.json` and package `template.manifest.json` files expose starter-template sources, stacks, variables, slots, and proof status.
