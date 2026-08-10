# Sites Structured-Data (Product Ontology) Audit — `/sites/*`

- **Date:** 2026-06-18
- **Branch:** `cleanup/app-shell-structure`
- **Scope:** schema.org JSON-LD across all 6 sites under `/sites` (≈113 pages).
- **Method:** read every schema-emitting code path (not every page — the code
  paths are the work-list); researched productontology.org + W3C JSON-LD 1.1.
- **Deliverable:** the `sites-structured-data` skill
  (`.agents/models/claude/skills/sites-structured-data/`). This report is the
  analysis that feeds it.
- **Scope assumption:** this is an **audit + skill**, not an implementation. No
  schema code was changed. Say the word to apply the fixes per the skill.

## Headline finding

**No site uses `additionalType` / productontology.org at all** — zero product-
ontology specialization across 113 pages. Beyond that, four of the five schema
code paths emit disconnected JSON-LD objects instead of a single linked
`@graph`, and page-appropriate types (`FAQPage`, `Service`+`areaServed`,
`HowTo`) are largely missing on pages that clearly warrant them.

## The five schema code paths

| Site | Stack | Where | Current state |
| --- | --- | --- | --- |
| yoursolarinfo | Astro (generated) | `src/lib/site.mjs` `layout()` ~L741 | flat array: `Organization` + `BreadcrumbList` + (`Article`\|`WebPage`\|`CollectionPage`) for every page |
| yourhvacinfo | Astro (generated) | `src/lib/site.mjs` `layout()` | **identical** to solar |
| leadcarvan | Astro | inline `src/pages/*.astro` | `index` = `ProfessionalService` (+`areaServed`,`serviceType`); `pricing` = `Service`+`OfferCatalog`+4×`Offer` |
| oneandonlybenji | Astro | inline `src/pages/*.astro` | minimal single objects: `Person`/`ContactPage`/`ProfilePage`/`CollectionPage`/`WebPage` |
| wa-aas | Next.js | `src/app/publicContent.ts` ~L801 → `layout.tsx` ~L59; home in `FrontendHomePage.tsx` ~L86 | **best**: `@graph` (`Organization`+`WebSite`+`SoftwareApplication`, `@id` cross-links); home adds `SoftwareApplication`+`AggregateOffer`+`AggregateRating` |

## Gaps by site

### yoursolarinfo / yourhvacinfo (identical generator)
- Every page emits the same generic triple regardless of intent. Specifically missing:
  - **`FAQPage`** on the many Q&A pages.
  - **`Service` + `areaServed`** on the 8 state pages (`/solar/california/` …) and the partner/contractor pages (`/partners/solar-installers/*`, `/contractors/`).
  - **`HowTo`** on the checklists (roof readiness checklist, project tracker, document checklist).
  - **`WebApplication`** on the savings estimator.
  - **`WebSite`** site node; **`@graph`/`@id`** consolidation; **`additionalType`** (`Photovoltaic_system`, `Heat_pump`, `Net_metering`, `Lead_generation`…).
- Keep both files in sync — they share the pattern.

### leadcarvan
- Strong `Service`/`Offer` modeling already. Missing: `Organization`, `WebSite`, `BreadcrumbList`, `FAQPage` (pricing page has a visible FAQ section with no schema), `@graph` consolidation, and `additionalType` (`Lead_generation`) on the service nodes.

### oneandonlybenji
- Minimal, unconnected per-page objects; `sameAs` only on the home `Person`; no `WebSite`, no `@graph`, incomplete `ProfilePage.mainEntity`. Consolidate a single `Person` referenced by `@id` across pages. **No `additionalType`** — a person is not a product.

### bookwithbenji
- Only `/` + `/booking`; add `Organization`/`WebSite` and a `Service`-style node for the booking offering.

### wa-aas (reference implementation)
- Already does `@graph` + `@id` well. Two fixes: (1) the home `SoftwareApplication` is declared twice (global layout + client `useEffect`) — merge into the graph; (2) add `additionalType` `Software_as_a_service`. Optional: `FAQPage` on `/help`, `WebSite` `SearchAction`.

## Recommended approach (priority order)

1. **Consolidate to one `@graph` with `@id` cross-links** (JSON-LD 1.1) — the structural fix; wa-aas is the template.
2. **Add page-appropriate types** — `FAQPage`, `Service`+`areaServed`, `HowTo`, `WebApplication` where the page content warrants.
3. **Layer `additionalType`** onto Product/Service nodes only, using verified productontology URIs.

Per-page-type mapping, the `@graph` skeleton, exact wiring locations, the
verified URI catalog, and a pre-launch verification checklist all live in the
skill: `.agents/models/claude/skills/sites-structured-data/`.

## Verified external facts

- **productontology.org** URI scheme: take the English-Wikipedia page URL and
  replace `https://en.wikipedia.org/wiki/` with `http://www.productontology.org/id/`.
  Classes are `rdfs:subClassOf schema.org/Product`; consumed via the schema.org
  `additionalType` property (which exists specifically for this service). A class
  is minted for every Wikipedia article — the only failure mode is a wrong title.
  Confirmed-resolving: `Solar_panel`, `Photovoltaic_system`, `Solar_inverter`,
  `Solar_cell`, `Heating_system`, `Heat_pump`, `Air_handler`, `Central_heating`,
  `HVAC_control_system`, `Net_metering`, `Lead_generation`, `Software_as_a_service`.
- **W3C JSON-LD 1.1** (https://www.w3.org/TR/json-ld11/): `@graph` expresses
  multiple linked nodes in one document; `@id` IRIs cross-reference nodes — the
  basis of the single-graph recommendation.
