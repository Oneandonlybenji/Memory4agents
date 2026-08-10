---
name: sites-structured-data
description: >-
  Use when adding or changing schema.org JSON-LD, rich-result markup, or product
  ontology on standalone /sites pages.
when_to_use: Before adding/editing structured data, JSON-LD, or rich-result schema on any site under /sites, or when asked to improve product ontology / SEO schema for those sites.
allowed-tools: Read, Edit, Grep, Glob, Bash(node *), WebFetch, WebSearch
verified: 2026-06-19
---

# Structured data for the `/sites` marketing sites

The six standalone sites under `/sites` ship hand-written schema.org JSON-LD.
This skill is the source of truth for **what type each page should declare**,
**when to add a `productontology.org` `additionalType`**, and **how to structure
the JSON-LD as one `@graph`**. Three vocabularies, three jobs — don't blur them:

| Vocabulary | Job | Example |
| --- | --- | --- |
| **schema.org** | the *types* (`WebPage`, `Service`, `FAQPage`, `Article`…) | `"@type": "Service"` |
| **productontology.org** | *specialize* a Product/Service via `additionalType` | `additionalType: ".../id/Heat_pump"` |
| **JSON-LD 1.1** (w3.org) | *serialization* — `@graph`, `@id`, `@context` | one graph, cross-linked by `@id` |

## The three rules

1. **One `@graph` per page, cross-linked by `@id`.** Stop emitting a flat array
   of disconnected objects each with its own `@context`. Emit a single
   `<script type="application/ld+json">` containing one object with `@context`
   + `@graph: [...]`, where nodes reference each other by absolute `@id` IRIs
   with fragment anchors (`#organization`, `#website`, `#webpage`, `#breadcrumb`).
   This is the JSON-LD 1.1 pattern (and the one `wa-aas` already uses correctly).

2. **`additionalType` goes only on a Product or Service node — never on
   `WebPage`/`Article`/`Organization`/`Person`.** ProductOntology classes are
   `rdfs:subClassOf schema.org/Product`. Bolting them onto a page node is the
   #1 mistake. If a *page* is about a product, model the product as a `Service`
   (or a `Product`/`Thing` under the page's `about`/`mainEntity`) and put
   `additionalType` there.

3. **Every `additionalType` URI must resolve.** ProductOntology mints a class
   for *every English Wikipedia article*: the URI is the Wikipedia page URL with
   `https://en.wikipedia.org/wiki/` swapped for `http://www.productontology.org/id/`.
   The trap is wrong/redirected titles. **Before using a URI, confirm the exact
   Wikipedia article title exists** (`https://en.wikipedia.org/wiki/<Title>`).
   See `references/productontology-uris.md` for the pre-verified list to use.

## Page-type → schema mapping (apply across all sites)

| Page kind | schema.org `@type` | `additionalType`? | Must-have props |
| --- | --- | --- | --- |
| Home / hub / index | `CollectionPage` (+ site-level `WebSite`) | no | `name`, `url`, `isPartOf`→`#website` |
| Educational guide / blog | `Article` | no (put product specifics under `about`) | `headline`, `description`, `image`, `datePublished`, `dateModified`, `author`, `publisher`, `mainEntityOfPage` |
| Service / state / location page | `Service` | **yes** — on the `Service` | `serviceType`, `provider`→`#organization`, `areaServed` (`{"@type":"State","name":"California"}`) |
| Installer / partner / contractor | `Service` or `ProfessionalService` | **yes** (`Lead_generation` for the lead offering) | `serviceType`, `areaServed`, `provider`, `audience` |
| Pricing | `Service` + `OfferCatalog` + `Offer` | yes (on the Service) | each `Offer`: `name`, `price`, `priceCurrency`, `url` |
| FAQ / any page with Q&A | `FAQPage` | no | `mainEntity`: `Question`→`acceptedAnswer`(`Answer.text`) |
| Step-by-step checklist / how-to | `HowTo` | no | `name`, `step`: `HowToStep[]` |
| Interactive tool / estimator | `WebApplication` (or `SoftwareApplication`) | optional | `name`, `applicationCategory`, `offers` |
| SaaS product (wa-aas) | `SoftwareApplication` | **yes** (`Software_as_a_service`) | `applicationCategory`, `operatingSystem`, `offers`/`AggregateOffer` |
| Personal brand (oneandonlybenji) | `Person` + `ProfilePage` | **no** (a person is not a product) | `name`, `jobTitle`, `sameAs`, `image`, `description` |
| Contact | `ContactPage` | no | `mainEntity`→`#organization` |
| Privacy / terms / cookies / disclosure | `WebPage` | no | `name`, `url`, `isPartOf`→`#website` |

**Site-level nodes that should appear in (almost) every page's `@graph`:**
`Organization` (`#organization`, with `logo`, `contactPoint`, `sameAs`),
`WebSite` (`#website`, `publisher`→`#organization`), and a `BreadcrumbList`
(`#breadcrumb`) on non-home pages. Define them once in the layout, not per page.

## Where each site wires its JSON-LD

Change schema where the page is *built* — for the two generated sites that's a
single function that covers all pages; for the others it's inline per page.

| Site | Stack | Where JSON-LD lives | Notes |
| --- | --- | --- | --- |
| **yoursolarinfo** | Astro (generated) | `src/lib/site.mjs` → `layout()` (the `jsonLd` array, ~L741) | One edit reaches all 39 pages. Drive type off `page.group`/`options`. |
| **yourhvacinfo** | Astro (generated) | `src/lib/site.mjs` → `layout()` | **Identical pattern to solar** — keep the two in sync. |
| **leadcarvan** | Astro | inline per page, `src/pages/*.astro` (`index.astro` ~L18, `pricing.astro` ~L134) | Already has `ProfessionalService` + `Service`/`OfferCatalog`; missing `Organization`/`WebSite`/`BreadcrumbList`/`FAQPage`/`@graph`. |
| **oneandonlybenji** | Astro | inline per page, `src/pages/*.astro` | Minimal single objects. Consolidate the shared `Person` into a `@graph` referenced by `@id`. |
| **bookwithbenji** | Astro | `src/pages/*.astro` | Only `/` + `/booking`; add `Organization`/`WebSite` + a `Service`/`Reservation`-style node for booking. |
| **wa-aas** | Next.js | `src/app/publicContent.ts` → `buildPublicStructuredData()` (~L801), injected in `src/app/layout.tsx` (~L59); home extras in `front_end_pages/FrontendHomePage.tsx` (~L86) | **Reference implementation** — already uses `@graph` + `@id`. Two fixes: (1) the home `SoftwareApplication` is declared twice (layout + client) — merge into the graph; (2) add `additionalType` `Software_as_a_service`. |

## Current state → priority improvements (audit summary)

Full findings: `.agents/reports/frontend-and-design/SITES_STRUCTURED_DATA_AUDIT_2026-06-18.md`.

- **No site uses `additionalType` / productontology at all** — the headline gap.
- **solar + hvac**: every page gets the same generic `Organization`+`Breadcrumb`+`Article|WebPage`. Missing: `FAQPage` on Q&A pages, `Service`+`areaServed` on the 8 state pages and partner/contractor pages, `HowTo` on the checklists, `WebSite`, `@graph`/`@id`.
- **leadcarvan**: good `Service`/`Offer` coverage; missing `Organization`/`WebSite`/`BreadcrumbList`/`FAQPage` and `@graph` consolidation.
- **oneandonlybenji**: minimal, unconnected per-page objects; `sameAs` only on home; no `WebSite`/`@graph`.
- **wa-aas**: best of the set; fix the duplicate `SoftwareApplication` and add `additionalType`.

Priority order: (1) consolidate into `@graph`+`@id`; (2) add the missing
*page-appropriate* types (`FAQPage`, `Service`+`areaServed`, `HowTo`);
(3) layer `additionalType` onto the Product/Service nodes.

## Canonical `@graph` skeleton (Service/location page)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://yoursolarinfo.com/#organization",
      "name": "Your Solar Info", "url": "https://yoursolarinfo.com/",
      "logo": "https://yoursolarinfo.com/logo.svg",
      "sameAs": [],
      "contactPoint": { "@type": "ContactPoint", "contactType": "customer service",
        "url": "https://yoursolarinfo.com/contact/" } },
    { "@type": "WebSite", "@id": "https://yoursolarinfo.com/#website",
      "url": "https://yoursolarinfo.com/", "name": "Your Solar Info",
      "publisher": { "@id": "https://yoursolarinfo.com/#organization" } },
    { "@type": "BreadcrumbList", "@id": "https://yoursolarinfo.com/solar/california/#breadcrumb",
      "itemListElement": [ /* ListItem[] */ ] },
    { "@type": "WebPage", "@id": "https://yoursolarinfo.com/solar/california/#webpage",
      "url": "https://yoursolarinfo.com/solar/california/",
      "isPartOf": { "@id": "https://yoursolarinfo.com/#website" },
      "breadcrumb": { "@id": "https://yoursolarinfo.com/solar/california/#breadcrumb" },
      "about": { "@id": "https://yoursolarinfo.com/solar/california/#service" } },
    { "@type": "Service", "@id": "https://yoursolarinfo.com/solar/california/#service",
      "additionalType": "http://www.productontology.org/id/Photovoltaic_system",
      "serviceType": "Residential solar quote review",
      "provider": { "@id": "https://yoursolarinfo.com/#organization" },
      "areaServed": { "@type": "State", "name": "California" } }
  ]
}
```

For a `FAQPage`, add a node with `mainEntity: [{ "@type": "Question", "name": "...",
"acceptedAnswer": { "@type": "Answer", "text": "..." } }]` and point the page
node's `mainEntity` at it.

## Verify before declaring done

1. **Valid JSON** — the generated/inline block parses (the two info sites have
   `check-static-site.mjs`/`check-site.mjs` harnesses; run the site's own check).
2. **`additionalType` URIs resolve** — `curl -sI http://www.productontology.org/id/<Title>`
   returns 200, and the underlying `https://en.wikipedia.org/wiki/<Title>` is the
   exact (non-redirected) article. Wrong title = silent no-op for crawlers.
3. **`@id` references match** — every `{"@id": "...#x"}` reference has a defining
   node with that same `@id` in the graph.
4. **Validate the rendered page** against Google's Rich Results Test and the
   schema.org validator (`validator.schema.org`) before launch.
5. Keep **solar and hvac `site.mjs` in sync** — they share the pattern.

## Sources

- Product Types Ontology — http://www.productontology.org/ (URI scheme: swap
  `en.wikipedia.org/wiki/` → `www.productontology.org/id/`; use via schema.org
  `additionalType`; classes are `rdfs:subClassOf schema.org/Product`).
- JSON-LD 1.1, W3C Recommendation — https://www.w3.org/TR/json-ld11/
  (`@context`, `@id`, `@type`, `@graph` and node cross-referencing).
- schema.org type reference — https://schema.org/docs/full.html
