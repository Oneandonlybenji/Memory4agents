# Creative Landing Builder Site-Derived Improvements - 2026-07-30

Purpose: track improvements found by comparing the Creative landing page builder with the in-repo site fleet and starter-template catalog.

Source surfaces inspected:
- `apps/creative-app/src/app/features/landing-page-builder`
- `apps/creative-app/scripts/sync-client-success-sites.ts`
- `apps/creative-app/scripts/sync-starter-templates-to-builder.ts`
- `sites/leadcarvan`
- `sites/bookwithbenji`
- `sites/oneandonlybenji`
- `sites/yoursolarinfo`
- `sites/yourhvacinfo`
- `sites/keystroke-lock`
- `sites/_starter-template/templates`

Companion write-up: `.agents/knowledge-base/Scrolls/apps/Creativescrolls/docs/creative-landing-builder-site-derived-improvements-2026-07-30.md`

Status legend:
- `[x]` Verified by source inspection in this pass.
- `[ ]` Improvement work remains.

## Current Read

- [x] The client-success importer registers six built sites and 205 built pages in `CLIENT_SUCCESS_SITE_MANIFEST`.
- [x] The builder's element model already includes rich public-rendered families such as hero, features, form, testimonial, pricing, FAQ, booking, checkout, table, tabs, chart, popup, stats, gallery, and collection.
- [x] Initial inspection showed the static HTML importer emitted only navbar, footer, heading, text, button, image, and divider semantics from source HTML before the P0 import-fidelity work below.
- [x] The starter-template registry covers Lead Caravan raw/Vite, Lead Caravan Astro, and WA-AAS Astro variants, but the builder sync currently turns manifests into template cards rather than full editable, variable/slot-bound project seeds.

## P0 - Import Fidelity

- [x] Extend `htmlToBuilder` with semantic section mappers for source-site patterns: hero, feature grid, CTA band, FAQ, pricing, testimonial/proof, stats, gallery/media, table, and lead form. _(2026-07-30: source emits existing rich builder element types; covered by `htmlToBuilder.test.ts` rich-section fixture and real Lead Caravan snapshot.)_
- [x] Preserve route/page metadata during import: title, description, slug, canonical URL, noindex/robots, Open Graph image/title/description, and route label. _(2026-07-30: `extractPageMetadata` preserves these fields; registry attaches `metadata`/`seoMetadata`/`sourceMetadata` per page; multi-page project creation copies page SEO/source metadata and seeds project SEO from the first page.)_
- [x] Add unsupported-feature diagnostics to imported projects so JS-driven pages are clearly marked as static shells when they contain booking engines, estimators, quizzes, checkout flows, portals, chat widgets, or consent controls. _(2026-07-30: `extractPageDiagnostics` marks static-shell pages and carries unsupported feature evidence/replacement hints through imported page `sourceMetadata`; covered by synthetic diagnostics fixture.)_
- [x] Add fixture-backed tests for the richer converter using representative pages from Lead Caravan, Your Solar Info, Your HVAC Info, Book With Benji, Keystroke Lock, and starter templates. _(2026-07-30: converter tests now sweep all six generated client-success site snapshots, including OneAndOnlyBenji, and template tests verify every starter-template manifest becomes a builder-ready lander record.)_

## P1 - Site Behaviors As Builder Blocks

- [x] Model estimator/calculator patterns as first-class builder blocks or a typed extension of form/chart/table blocks, using Lead Caravan estimates and Your Solar Info/Your HVAC Info calculators as fixtures. _(2026-07-30: estimator/calculator sections now import as `form` blocks with `mode: "estimator"`, source fields, result copy, calculation review status, and tracking metadata; covered by synthetic fixture and Your Solar Info solar-savings-estimator route.)_
- [x] Model quiz/survey flows as reusable builder blocks with step data, result copy, field validation, and CRM/tracking handoff metadata. _(2026-07-30: quiz/survey sections now import as `form` blocks with `mode: "quiz"`/`"survey"`; embedded `data-quiz-config` JSON enriches Lead Caravan quiz routes with step/options, honeypot, UTM, and flow config metadata.)_
- [x] Upgrade booking import so Book With Benji and Lead Caravan booking pages hydrate the existing `booking` element with schedule/intake props instead of flattening into text and buttons. _(2026-07-30: source sections with booking signals now emit `booking` blocks with provider, booking URL, static-shell flag, intake form name, and intake fields; covered by Book With Benji route fixture.)_
- [x] Upgrade checkout/cart imports so Lead Caravan and Keystroke Lock checkout pages hydrate the existing `checkout` element with product, payment, legal, and confirmation metadata. _(2026-07-30: source checkout/cart/payment sections now emit `checkout` blocks with product name, price, checkout URL, payment provider hint, confirmation URL, owner/legal review status, and static-shell flag; covered by Keystroke Lock checkout route fixture.)_
- [x] Preserve chat, consent, theme, and sound controls as launch-operation integrations or site-level toggles rather than generic text. _(2026-07-30: multi-page source imports seed planned custom-script launch integrations for imported chat, consent, theme, and sound controls; consent also marks privacy review required.)_

## P1 - Assets, Tokens, And Template Seeds

- [x] Import `data-asset-slot`, image captions, logos, favicon/social-preview paths, and non-logo images into builder asset bindings where safe. _(2026-07-30: imported metadata preserves favicon/Open Graph image; gallery/image props now carry `imageBindings` with source asset slots, asset types, captions, and source hook data.)_
- [x] Extract source-site design signals into builder tokens: palette, font families, section spacing, border radius, and high-level theme mode. _(2026-07-30: imports extract color/font/radius/spacing/theme signals from source HTML; multi-page project creation merges those signals into builder design tokens with source colors, fontPrimary/fontSecondary, radii, and spacing.)_
- [x] Convert starter-template manifests into richer builder seed projects: pages, sections, `variables` to custom values, `slots` to template slot bindings, and proof status to template QA metadata. _(2026-07-30: generated starter records now build project seeds with design tokens, custom values, template token/variable overrides, slot bindings, launch operations, SEO metadata, source metadata, and starter QA notes; covered by `templates.test.ts`.)_
- [x] Show source provenance and freshness for site imports and starter seeds: source root, dist path, route count, generated-at/build-at marker, and unsupported-feature count. _(2026-07-30: client-success page metadata now carries site slug/name, dist path, route count, unsupported-feature count, generator path, and generated-at marker; runtime starter templates now expose source root, manifest path, public path, proof status, source count, generator path, and generated-at marker.)_

## P2 - Publish, SEO, And Round-Trip Operations

- [x] Carry structured data candidates from source sites into editable SEO/launch metadata without blindly publishing raw JSON-LD. _(2026-07-30: `extractStructuredDataCandidates` summarizes JSON-LD typed nodes into editable type/id/name/url/description candidates; page provenance stores candidate counts without carrying raw schema blobs.)_
- [x] Preserve source hooks such as `data-content`, `data-event`, `data-tool`, and `data-asset-slot` as optional source bindings so approved edits can be applied back to Astro source intentionally. _(2026-07-30: section and leaf imports now carry matching data attributes in `sourceBindings`; covered by source-hook/asset-slot fixture.)_
- [x] Add a source-site comparison view for imported projects: original route, imported builder page, dropped capabilities, and publish readiness. _(2026-07-30: `ComponentPanel` now has a Source tab that compares source route/path, imported builder route, static-shell status, dropped capabilities, and `validateProjectForPublish` readiness; covered by `templates.test.ts`.)_
- [ ] Prove one full import path in browser with backend persistence: import a multi-page site, save, reopen, edit a rich section, preview, and publish to the public renderer. _(2026-07-30 partial: browser proved `/creative/landing-pages/builder` hydrates after the `creativeBasePath` fix and fits the workspace viewport; Projects > Import a site lists all six client-success sites. The Book With Benji import POST is now 34 KB after compact import thumbnails, but backend persistence remains blocked by unauthenticated `401` responses and Docker containers mounted to the sibling `.../9f380...` checkout rather than this patched `.../b4288...` checkout.)_

## Verification Commands For Implementation Slices

- [x] `bun test apps/creative-app/src/app/features/landing-page-builder/clientSuccessSites/htmlToBuilder.test.ts` _(2026-07-30: 18 pass, 0 fail, 333 expect calls.)_
- [x] `bun test apps/creative-app/src/app/features/landing-page-builder/components/builder/projectManager/projectStorage.test.ts` _(2026-07-30: 2 pass, 0 fail, 10 expect calls.)_
- [x] `bun test apps/creative-app/src/app/features/landing-page-builder/components/builder/templates.test.ts` _(2026-07-30: 5 pass, 0 fail, 42 expect calls; root Bun test discovery now ignores generated `design_system/base/mirrored-components/**` copies so this exact path runs the source test only.)_
- [x] `bun test apps/creative-app/src/app/builder-responsive-styles.smoke.test.ts` _(2026-07-30: 2 pass, 0 fail, 20 expect calls; browser also measured `bodyScrollWidth=1440`, `bodyScrollHeight=960`, and app bounds `1184x896` at a 1440x960 viewport.)_
- [x] `bun test apps/creative-app/src/app/landing-page-thumbnails.smoke.test.ts` _(2026-07-30: 3 pass, 0 fail, 9 expect calls; multi-page site imports use compact fallback thumbnails so writes do not serialize the current canvas.)_
- [x] `bun run --cwd apps/creative-app/src/app check-types` _(2026-07-30: `tsc --noEmit` passed.)_
- [ ] Browser proof for at least one imported multi-page site after any runtime/editor UI changes. _(2026-07-30 partial: Chromium screenshots saved under `output/playwright/`; Book With Benji import request size is 34 KB and reaches `POST /backend/creative/landing-page-projects`, but the write returns `401 Unauthorized` without an authenticated backend session.)_
