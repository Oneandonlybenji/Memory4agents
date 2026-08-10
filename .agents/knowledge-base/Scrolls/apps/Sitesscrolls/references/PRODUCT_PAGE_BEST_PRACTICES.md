# Product-Page Best Practices — SaaS · E-commerce PDP · Catalog/Listing

**Scope:** reference guide for building and reviewing product pages on the standalone `/sites` (leadcarvan first). Three distinct page *types* get conflated under "product page"; each has a different job, so each has a different rubric. This doc carries the cited best practices per type, the cross-cutting conversion rules, and a map of which finding applies to which leadcarvan page.

**Sources** are cited inline (Baymard Institute, Nielsen Norman Group, Shopify, plus CRO practitioner sources) and listed at the bottom. Where a source gives a hard number, it's quoted.

---

## 0. First: which page are you building?

| Type | Job | leadcarvan example(s) |
| --- | --- | --- |
| **SaaS / marketing product page** | Convince a visitor this product solves *their* problem and get the click. Sells a *solution*, not a SKU. | `index.astro`, `services.astro`, `pricing.astro`, `launch-kit.astro` (offer page) |
| **E-commerce product detail page (PDP)** | Give a buyer everything needed to commit to *one specific item* and buy it. | `launch-kit.astro` + the `checkout-*` flow behave PDP-like (single item → buy) |
| **Product catalog / listing page** | Help a browser *find and compare* across many offerings and drill down. | `products.astro` (filterable gallery), `tools.astro` |

Pick the rubric that matches the job. Don't build a PDP where you need a landing page, or a wall of feature copy where you need a comparable list.

---

## 1. SaaS / marketing product page

The page answers four questions **above the fold**: *Is this for me? Can it do what I need? Is it worth it? Can I trust this company?* NN/g finds users spend ~57% of viewing time above the fold, so the fold has to carry the value proposition, not just a logo. ([genesysgrowth](https://genesysgrowth.com/blog/designing-b2b-saas-product-pages))

**Best practices**

1. **Outcome-first headline, not a feature list.** Lead with the result the customer gets. Features are proof, not the promise.
2. **Primary CTA above the fold, in action language.** "Start free" / "Get the kit" beats "Submit." Position it where it's visible without scrolling. Consider a dual CTA — a low-commitment path (free trial / free tool) *and* a high-intent path (book a call) — since ready-to-buy and needs-guidance visitors convert differently. ([genesysgrowth](https://genesysgrowth.com/blog/designing-b2b-saas-product-pages))
3. **Social proof next to the CTA, not buried at the bottom.** Trust in the logos/quote transfers to confidence in the button beside them. Prefer *specific, metric-driven* customer stories ("cut CPL 38%") over generic praise ("great product!"). ([genesysgrowth](https://genesysgrowth.com/blog/designing-b2b-saas-product-pages))
4. **Show, don't just tell.** A product screenshot, short demo video, or annotated UI shot answers "can it do what I need" faster than a paragraph.
5. **Time-to-value is a UX metric.** Surface the fastest path to a first win (a free tool, a 1-minute quiz, an instant-access kit). Feature-heavy pages that delay value lose people. ([genesysgrowth](https://genesysgrowth.com/blog/designing-b2b-saas-product-pages))
6. **One page, one primary action.** Secondary links are fine; competing primary CTAs split intent.
7. **Personalize the CTA where you can.** Personalized CTAs have been reported to outperform generic ones substantially — segment by niche/stage when the infrastructure exists. ([group107](https://group107.com/blog/conversion-rate-optimization-best-practices/))

**Anti-patterns:** hero that's all brand and no value prop; "we/our" -centric copy instead of "you"; social proof stranded in the footer; a wall of features with no hierarchy; the only CTA is "Contact sales."

---

## 2. E-commerce product detail page (PDP)

Baymard's benchmark: **only 49% of e-commerce sites deliver a good PDP experience** — 51% are mediocre or worse. Shoppers bail when specs, sizing, or social proof are missing. ([Baymard](https://baymard.com/research/product-page), via 2025 benchmark)

**Best practices**

1. **Imagery is the single most influential element.** ~67% of shoppers cite image quality as the top factor in a buying decision. Provide multiple high-res images, zoom, and in-context/in-scale shots. ([Baymard](https://baymard.com/research/product-page))
2. **Add video.** Shoppers who watch a product video are reported ~144% more likely to add to cart. ([Baymard](https://baymard.com/research/product-page))
3. **Include buyer-generated visuals.** Baymard's 2025 benchmark found 67% of sites *lack* customer photos — a differentiation gap. Reviews with photos beat star ratings alone.
4. **Use vertical, collapsed sections — not horizontal tabs.** Baymard: horizontal tabs cause **27% of users to miss important details**. Prefer collapsible vertical sections or one long scannable page so specs/shipping/returns aren't hidden behind a tab. ([Baymard](https://baymard.com/research/product-page); [Shopify](https://www.shopify.com/blog/what-is-pdp-in-ecommerce))
5. **Complete the spec/trust set:** clear price, availability/stock, sizing or dimensions, shipping cost + delivery estimate, and a visible returns policy. Missing any of these is a top abandonment cause.
6. **Sticky add-to-cart / buy control** so the primary action is always reachable on long pages.
7. **Mobile-first.** Mobile is >57% of e-commerce sales; mobile shoppers scroll faster, tap less precisely, and abandon more quickly — big tap targets, fast images, no hover-only affordances. ([Baymard/Shopify](https://www.shopify.com/blog/what-is-pdp-in-ecommerce))
8. **Structured data:** `Product` + `Offer` (+ `AggregateRating`/`Review` when real) JSON-LD for rich results. On `/sites`, follow the `sites-structured-data` skill.

**Anti-patterns:** one small photo; specs behind horizontal tabs; no shipping/returns until checkout; price or stock hidden; star rating with no written/photo reviews.

---

## 3. Product catalog / listing page

The job is *find + compare + drill down* across many items. This is what leadcarvan's `products.astro` is. NN/g and Baymard converge on these:

**Best practices**

1. **Vertical/sidebar filters on desktop, full-screen modal on mobile.** Usability testing warns *against* horizontal filter bars — they're clean-looking but easily overlooked when scanning down. ([NN/g](https://www.nngroup.com/articles/ecommerce-homepages-listing-pages/); [wisepim](https://wisepim.com/blog/ecommerce-product-filters-ux-best-practices))
   - *Caveat for small catalogs:* a handful of category **tabs/pills** across the top (the leadcarvan pattern) is acceptable when the taxonomy is tiny and flat — the "don't use a horizontal bar" rule targets *many* facets (color/size/price/brand…) that need a persistent sidebar. Match the control to the number of facets.
2. **Show result counts per filter value**, updating live, to prevent zero-result dead ends. ([NN/g](https://www.nngroup.com/reports/ecommerce-ux-search-including-faceted-search/); [thegood](https://thegood.com/insights/ecommerce-product-filters/))
3. **Filter logic: OR within a facet, AND across facets.** Red + Blue under color → red OR blue; then + Medium → (red OR blue) AND medium. ([NN/g](https://www.nngroup.com/reports/ecommerce-ux-search-including-faceted-search/))
4. **Surface subcategories separately, above the listing**, distinct from filters — increases discoverability and cuts choice overload. ([NN/g](https://www.nngroup.com/articles/ecommerce-homepages-listing-pages/))
5. **Scannable list entries.** Each card carries the few attributes people decide on (name, key differentiator, price/meta, one visual). Don't make every card a wall of text. ([NN/g](https://www.nngroup.com/articles/list-entries/))
6. **Avoid infinite scroll for product lists** — it breaks footer access (shipping, returns, contact). Prefer pagination or a "load more" button. ([NN/g](https://www.nngroup.com/reports/ecommerce-ux-search-including-faceted-search/))
7. **Deep-linkable filtered views** (`?filter=…`) so a filtered state is shareable/bookmarkable.
8. **Keyboard + SR support:** if filters are tabs, implement the WAI-ARIA tabs pattern (roving tabindex, arrow-key nav, `aria-selected`, `aria-controls`).
9. **Structured data:** `CollectionPage` + `ItemList` (+ `BreadcrumbList`) JSON-LD.

**Anti-patterns:** horizontal filter bar for a large facet set; filters that lead to zero-result dead ends with no counts; mixed unlike items with no way to narrow; cards so dense nothing is comparable; infinite scroll that hides the footer.

---

## 4. Cross-cutting (applies to all three)

- **Trust near the action.** Payment badges, guarantees, security/returns, and real social proof placed adjacent to the CTA — not only in the footer.
- **Never fabricate social proof.** Logos, testimonials, counts, and ratings must be real or a clearly-labelled placeholder. Fake "trusted by 500 teams" is both an ethics and a schema-spam problem.
- **Accessibility is not optional and not fully lintable.** Keyboard operability, focus management, and contrast aren't caught by structural a11y lint — verify manually (see the repo `accessibility` skill).
- **Performance = conversion.** LCP image weight, render-blocking CSS/JS, CLS on cards/filters. On `/sites` keep motion token-driven and reduced-motion-safe (`sites-animation`).
- **Mobile-first everything.** Majority of traffic; test tap targets, filter modals, and sticky CTAs on a phone viewport.
- **One clear primary action per page**, restated near the bottom (the closing CTA band).

---

## 5. How the findings map onto leadcarvan pages

| Finding cluster | Where it applies in this repo | Status |
| --- | --- | --- |
| Catalog/listing (§3) | `products.astro`, `tools.astro` | **Applied** — `products.astro` per-filter counts; `tools.astro` full uplift |
| SaaS landing (§1) | `index.astro`, `services.astro`, `pricing.astro`, `about.astro` | **Applied** — interior hero + above-fold CTA, accented cards, process rail, feature CTA (2026 uplift) |
| PDP (§2) — imagery/video/reviews, sticky buy | `launch-kit.astro` + `checkout-*` | **Applied** to `launch-kit` (hero/panel/assurance/process); **imagery still a real-asset gap** (labelled placeholder, not fabricated) |
| Cross-cutting trust (§4) | every page's closing CTA band | **Applied** — honest assurance strips reusing the site's no-fabrication stance; real testimonials still need human input |

> **2026 uplift note:** the interior-page visual language (`.interior-hero`, `.panel-flow`, `.process-rail`, `.assurance-row`, `.card-accent`, `.cta-band--feature`) is a frozen, reusable CSS layer at the end of `sites/leadcarvan/public/styles.css`, consuming semantic `--lead-site-*` tokens (dark-mode-safe) and the existing `[data-reveal]` motion contract. Reuse it for future interior pages rather than authoring new one-off section CSS.

### `products.astro` — assessment against §3

**Already good (don't churn):**
- WAI-ARIA tabs filtering with roving tabindex + arrow keys + `aria-selected`/`aria-controls` (§3.8 ✅)
- `?filter=` deep-linking with `replaceState` (§3.7 ✅)
- Empty-state message wired (partial §3.2)
- Scannable cards: category pill + icon + kind + title + one line + meta + CTA (§3.5 ✅)
- `BreadcrumbList` + `CollectionPage` + `ItemList` JSON-LD present (§3.9 ✅)
- Tabs (not a heavy horizontal facet bar) are appropriate here — tiny, flat 4-value taxonomy (§3.1 caveat ✅)

**Gaps worth closing:**
1. **No per-filter result counts** → §3.2 dead-end prevention. Cheap, structural, cited. **← implemented.**
2. **No trust element near the closing CTA band** → §4. Add a real trust line (payment badges already exist via `AcceptedCards.astro`; a specific metric/testimonial needs human sign-off — flagged, not fabricated).
3. **Mixed unlike items (products + services + free tools) in one grid** is intentional wayfinding here, and the filter mitigates it — acceptable given the page's "find where to start" job.

**Recommendations needing human input (not silently added):** a real customer proof point for the trust band; product/offer imagery on the paid-product cards.

---

## Sources

- Baymard Institute — Product Details Page UX research & 2025 benchmark: https://baymard.com/research/product-page
- Shopify — Product Detail Pages (PDP) in Ecommerce, 2025 guide: https://www.shopify.com/blog/what-is-pdp-in-ecommerce
- Nielsen Norman Group — UX Guidelines for Ecommerce Homepages, Category & Product Listing Pages: https://www.nngroup.com/articles/ecommerce-homepages-listing-pages/
- Nielsen Norman Group — Ecommerce Search UX incl. Faceted Search (report): https://www.nngroup.com/reports/ecommerce-ux-search-including-faceted-search/
- Nielsen Norman Group — The Anatomy of a List Entry: https://www.nngroup.com/articles/list-entries/
- Genesys Growth — Best Practices for Designing B2B SaaS Product Pages (2026): https://genesysgrowth.com/blog/designing-b2b-saas-product-pages
- The Good — Ecommerce Product Filters UX best practices: https://thegood.com/insights/ecommerce-product-filters/
- WisePIM — Fixing E-Commerce Product Filters, 2026 UX best practices: https://wisepim.com/blog/ecommerce-product-filters-ux-best-practices
- Group107 — Conversion Rate Optimization best practices 2025: https://group107.com/blog/conversion-rate-optimization-best-practices/

*Related repo skills: `copywriting` (headline/CTA rubric), `sites-structured-data` (JSON-LD), `sites-animation` (motion), `accessibility` (a11y audit), `saas-page-review` (four-lens app-page review).*
