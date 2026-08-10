# Lead Caravan Lead Gen Enrichment Pages Checklist - 2026-07-29

- [x] Locate Lead Caravan site-map/page routing ownership.
- [x] Add the company-enrichment page as a static Lead Caravan route.
- [x] Add the sitemap card labeled "Lead Gen - Company Enrichment".
- [x] Run scoped validation/build and report residual risk.
- [x] Rename the sitemap card from "Lead Gen - Company Enrichment" to "Lead Gen".
- [x] Add the property-enrichment page as a static Lead Caravan route.
- [x] Add property enrichment under the Lead Gen sitemap card.
- [x] Regenerate the site page index and sitemap XML.
- [x] Run scoped validation/build and verify public route/sitemap behavior.
- [x] Add the prospect-map page as a static Lead Caravan route.
- [x] Add Prospect map under the Lead Gen sitemap card.
- [x] Regenerate the site page index and sitemap XML for the new route.
- [x] Run scoped validation/build and report public-runtime boundaries.
- [x] Add a permissioned browser GPS input/tool to the prospect-map page.
- [x] Keep GPS capture client-only with explicit status/error messaging and map/contact links.
- [x] Run focused Lead Caravan validation and record the GPS update evidence.
- [x] Remove the below-hero prospect map card sections so the GPS tool is the page focus.
- [x] Clean up unused prospect-map source data/styles after removing those sections.
- [x] Run focused Lead Caravan validation and record the simplification evidence.
- [x] Add compact CRM inquiry forms at the top of the company and property enrichment pages.
- [x] Wire the enrichment forms to the existing Lead Caravan inquiries endpoint that forwards into CRM.
- [x] Run focused source/build verification for the new enrichment forms.
- [x] Remove below-fold enrichment sections from the company and property enrichment pages.
- [x] Remove broken below-page CTA/anchor paths after the section cleanup.
- [x] Run focused verification for the simplified enrichment pages.

Evidence 2026-07-29:

- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan check-types` passed with 0 errors.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan build` passed; Astro built 139 pages including `/lead-gen/company-enrichment.html`; `public/sitemap.xml` and ignored local `dist/sitemap.xml` list `https://leadcaravan.com/lead-gen/company-enrichment`.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan sitemap:check` passed: sitemap XML is up to date with 60 indexable URLs.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun test sites/leadcarvan/src/sitemap-parity.test.ts` passed: 4 tests, 126 expects.
- `git diff --check -- ...` over the touched Lead Caravan source/generated files passed with no whitespace errors.

Evidence 2026-07-29 property-enrichment update:

- `sites/leadcarvan/src/pages/site-map.astro` now names the card "Lead Gen" and lists both `/lead-gen/company-enrichment` and `/lead-gen/property-enrichment`.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan check-types` passed with 0 errors and 11 pre-existing hints.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan build` passed; Astro built 140 pages including `/lead-gen/company-enrichment.html` and `/lead-gen/property-enrichment.html`; `public/sitemap.xml` and ignored local `dist/sitemap.xml` list 61 indexable URLs.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan sitemap:check` passed: sitemap XML is up to date with 61 indexable URLs.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun test sites/leadcarvan/src/sitemap-parity.test.ts` passed: 4 tests, 128 expects.
- `curl --max-time 8 --include --silent --show-error http://127.0.0.1:3014/lead-gen/property-enrichment` returned HTTP 200 from nginx with the property page.
- `curl --max-time 8 --include --silent --show-error https://leadcaravan.com/lead-gen/property-enrichment` returned HTTP 200 from Cloudflare with the property page.
- `curl --max-time 8 --silent --show-error --output /tmp/leadcaravan-site-map-property.html https://leadcaravan.com/site-map` plus `rg` proof showed the public sitemap contains the "Lead Gen" card, "Company enrichment", "Property enrichment", and both lead-gen links.

Evidence 2026-07-29 prospect-map update:

- `sites/leadcarvan/src/pages/lead-gen/prospect-map.astro` adds the static Lead Gen prospect map page with an accessible inline SVG map, proof/review guardrails, route workflow, and Lead Caravan chrome.
- `sites/leadcarvan/src/pages/site-map.astro` now lists `/lead-gen/prospect-map` as "Prospect map" under the existing "Lead Gen" card before Company enrichment and Property enrichment.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan check-types` passed with 0 errors and 11 existing hints.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan build` passed twice; the second pass indexed 141 pages, built 141 pages including `/lead-gen/prospect-map.html`, and regenerated `public/sitemap.xml`/`dist/sitemap.xml` with 62 indexable URLs.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan sitemap:check` passed: sitemap XML is up to date with 62 indexable URLs.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun test sites/leadcarvan/src/sitemap-parity.test.ts` passed: 4 tests, 130 expects.
- `curl --max-time 8 --include --silent --show-error http://127.0.0.1:3014/lead-gen/prospect-map` returned HTTP 200 from nginx with the new page.
- Public HTTPS proof required escalation after sandbox DNS failed; `curl --max-time 8 --silent --show-error --output /tmp/leadcaravan-public-prospect-map.html --write-out "%{http_code}\n" https://leadcaravan.com/lead-gen/prospect-map` returned `200`, and `rg` proof found the page title, H1, and map title.
- Public `/site-map` returned `200`, and `rg` proof found the "Lead Gen" card with "Prospect map", `/lead-gen/prospect-map`, "Company enrichment", and "Property enrichment".
- `git diff --check -- ...` over the touched source/generated/checklist files passed with no whitespace errors.

Evidence 2026-07-29 prospect-map GPS update:

- `sites/leadcarvan/src/pages/lead-gen/prospect-map.astro` now includes a "Your GPS start" control under the map sample with a labeled coordinate input, a `Use my GPS` button, `aria-live` status messaging, and hidden map/contact links that appear only after valid coordinates are available.
- The GPS script runs client-side only inside the page layout. It calls `navigator.geolocation.getCurrentPosition` only after the visitor presses `Use my GPS`; it does not post or store the location automatically.
- Manual coordinate input validates `latitude, longitude`, marks invalid input with `aria-invalid`, hides action links when invalid, and restores the links when coordinates are valid.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan build` passed after the GPS script was moved inside the layout body; Astro built 141 pages including `/lead-gen/prospect-map.html`, and regenerated `public/sitemap.xml`/`dist/sitemap.xml` with 62 indexable URLs.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan sitemap:check` passed: sitemap XML is up to date with 62 indexable URLs.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun test sites/leadcarvan/src/sitemap-parity.test.ts` passed: 4 tests, 130 expects.
- `curl --max-time 8 --include --silent --show-error http://127.0.0.1:3014/lead-gen/prospect-map` returned HTTP 200 from nginx with the updated GPS page.
- Headless Chromium GPS smoke passed outside the sandbox after sandboxed Chromium failed on process shutdown: mocked coordinates `33.749, -84.388` filled the input as `33.749000, -84.388000`, updated status to `GPS linked`, exposed the Google Maps search link, and built the `/contact?source=prospect-map-gps&gpsStart=...` handoff link.
- Public HTTPS proof required escalation after sandbox DNS failed; `https://leadcaravan.com/lead-gen/prospect-map` returned `200`, and `rg` proof found "Your GPS start", "Use my GPS", "Open in Maps", "Send this location", `navigator.geolocation`, and `gpsStart`.
- Public `/site-map` returned `200`, and `rg` proof found the "Lead Gen" card with "Prospect map", `/lead-gen/prospect-map`, "Company enrichment", and "Property enrichment".

Evidence 2026-07-30 prospect-map simplification update:

- `sites/leadcarvan/src/pages/lead-gen/prospect-map.astro` now ends the main page content after the hero map/GPS tool, removing the below-hero "Map layers", "Route workflow", "Outreach guardrails", and bottom CTA card sections.
- The now-unused `mapLayers` and `routeSteps` page data and `.prospect-rail` / `.prospect-proof-band` / `.prospect-assurance` CSS were removed from the source file.
- `rg` over `sites/leadcarvan/src/pages/lead-gen/prospect-map.astro` found no remaining `mapLayers`, `routeSteps`, old section headings, old section selectors, or `prospect_map_bottom_cta`.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan check-types` passed with 0 errors and 11 existing hints.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan build` passed; icon usage dropped to 76 unique inline icons / 187 usage sites, Astro built 141 pages including `/lead-gen/prospect-map.html`, and regenerated sitemap XML with 62 indexable URLs.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan sitemap:check` passed: sitemap XML is up to date with 62 indexable URLs.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun test sites/leadcarvan/src/sitemap-parity.test.ts` passed: 4 tests, 130 expects.
- Local `curl` required escalation after sandbox socket access failed; `http://127.0.0.1:3014/lead-gen/prospect-map` returned `200`.
- Headless Chromium smoke passed outside the sandbox: the removed section headings were absent, mocked GPS coordinates still filled the input, status updated to `GPS linked`, and the Google Maps/contact handoff links were still built.
- Public `https://leadcaravan.com/lead-gen/prospect-map` returned `200`, and HTML proof showed the GPS tool text/scripts while the removed below-hero section headings were absent.

Evidence 2026-07-31 enrichment form update:

- `sites/leadcarvan/src/components/EnrichmentCaptureForm.astro` adds a compact top-of-page CRM request form with labeled name, email, company/property target, optional organization, optional notes, honeypot, inline field errors, `aria-invalid` error association, and `aria-live` status.
- `sites/leadcarvan/public/enrichment-capture.js` posts JSON to the existing `/backend/front-end/public/lead-caravan/inquiries` endpoint, includes `serviceNeed`, `sourcePath`, `utm.funnel`, `customFields.enrichment_type`, `company_website` or `property_source`, and fires the `lead` conversion only after `response.ok`.
- `sites/leadcarvan/src/pages/lead-gen/company-enrichment.astro` and `sites/leadcarvan/src/pages/lead-gen/property-enrichment.astro` render the form in the first `.interior-hero` section before the asset pair, with hero buttons jumping to the form.
- Backend source proof remains the existing CRM handoff: `LeadCaravanInquiryService.kt` calls `crmForwarder.forwardInquiry`, and `LeadCaravanCrmForwarder.kt` upserts CRM contact, form submission, activity, and custom fields.
- `node --check sites/leadcarvan/public/enrichment-capture.js` passed.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun test sites/leadcarvan/src/enrichment-capture.test.ts` passed: 4 tests, 31 expects.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan check-types` passed with 0 errors and 11 existing hints.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan build` passed; Astro built 142 pages including `/lead-gen/company-enrichment.html` and `/lead-gen/property-enrichment.html`; the whole-site icon index, sitemap page index, and sitemap XML regenerated, with sitemap XML listing 62 indexable URLs.
- `git diff --check -- ...` over the touched enrichment form, runtime, pages, styles, test, and checklist files passed with no whitespace errors.
- Built HTML proof found `data-enrichment-form`, `Send company to CRM`, `Send property to CRM`, and `/enrichment-capture.js` in the two built lead-gen pages; built runtime proof found `/backend/front-end/public/lead-caravan/inquiries`, `serviceNeed: formKind + "_enrichment"`, `customFields`, `property_source`, and `company_website` in `dist/enrichment-capture.js`.
- Local dev server proof: `bun run --cwd sites/leadcarvan dev` served `http://localhost:4324/`; elevated local `curl` probes for both `/lead-gen/company-enrichment` and `/lead-gen/property-enrichment` returned `200` with `data-enrichment-form`, the matching CRM submit labels, and `/enrichment-capture.js`; `rg` found no direct `method="post"` or backend `action` on the served forms.
- `rg -n "@import" sites/leadcarvan/public` found only comments, no live cross-root CSS import.

Evidence 2026-07-31 below-fold cleanup:

- `sites/leadcarvan/src/pages/lead-gen/company-enrichment.astro` and `sites/leadcarvan/src/pages/lead-gen/property-enrichment.astro` now stop after the first `.content-band`: hero copy, CRM form, and the asset pair remain; workflow, "What gets enriched", offer recommendation, and bottom CTA sections were removed.
- The hero secondary `href="#workflow"` links and `*_bottom_cta` event labels were removed with the deleted sections.
- `rg` over the two page sources found no `#workflow`, `id="workflow"`, `bottom_cta`, `enrichmentSteps`, `dataCards`, `Offer recommendation`, `What gets enriched`, or `cta-band cta-band--feature`.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun test sites/leadcarvan/src/enrichment-capture.test.ts` passed: 5 tests, 49 expects.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan check-types` passed with 0 errors and 11 existing hints.
- `env BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan build` passed; Astro built 143 pages including `/lead-gen/company-enrichment.html` and `/lead-gen/property-enrichment.html`; the whole-site icon index, sitemap page index, and sitemap XML regenerated, with sitemap XML listing 63 indexable URLs from the current dirty site source.
- Built HTML proof found `data-enrichment-form`, the matching CRM submit labels, `/enrichment-capture.js`, and `asset-pair`; built HTML proof found no workflow anchor, bottom CTA event, "What gets enriched", "Offer recommendation", or feature CTA section in either route.
- Fresh local dev proof required restarting the long-running Astro dev server after it served stale compiled HTML; after restart, elevated `curl` probes for both routes returned `200`, found the same kept markers, and found no deleted lower-section markers.
