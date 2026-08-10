# Lead Caravan Product Gallery — Report / Index

Last updated: 2026-07-10
Scope: the `/products` page only ("Product gallery" in the footer nav).
Source of truth: `sites/leadcarvan/src/pages/products.astro` (single file; the `offerings` array is the catalog).
Method: source-derived. The page was **not** re-rendered live — the public origin is known-flaky (530s) and the Bash sandbox can't reach host dev ports (see memory `bash-sandbox-localhost-unreachable`). Every fact below is grounded in the source file and confirmed with `rg`.
Companion strategy: `.agents/knowledge-base/Scrolls/strategies/leadcaravan-product-gallery-strategy-2026-07-10.md`
Execution checklist: `.agents/knowledge-base/Scrolls/checklists/leadcaravan-product-gallery-checklist-2026-07-10.md`

## What the page is

A single **filterable catalog gallery** of everything Lead Caravan offers, rendered as text cards.

- Route: `/products` (Astro static, `build.format: "file"` → `/products.html`).
- Discoverability: linked from `SiteHeader.astro:77` (label **"Products"**) and `SiteFooter.astro:117` (label **"Product gallery"**). **No in-body cross-link** from any other page funnels into it (home / pricing / services do not deep-link here).
- Layout: intro block → 4 filter tabs → responsive card grid (1 / 2 / 3 columns at 720px / 1040px) → empty-state line → terminal CTA row.
- Terminal CTAs: **"Talk to us" → `/contact`** (primary) and **"See pricing" → `/pricing`** (secondary).
- **Zero images.** Cards are pure text (pill + kind + title + text + meta + CTA). For a surface named "gallery," there is no product/visual imagery.

## The catalog — 14 offerings, 3 categories

Counts verified: `product` ×4, `service` ×4, `lead-magnet` ×6 = **14** (matches the JSON-LD `ItemList`).

### Products (4) — paid, deep-link to checkout
| Title | Kind | Meta / price | Link |
| --- | --- | --- | --- |
| Caravan Launch Kit | Digital product | `$1 · instant access` | `/launch-kit` |
| Starter sprint | Engagement | `$1,500 · one-time` | `/checkout-packages?tier=starter` |
| Growth retainer | Engagement | `$4,500 · monthly` | `/checkout-packages?tier=growth` |
| Scale partnership | Engagement | `$12,000 · monthly` | `/checkout-packages?tier=scale` |

### Services (4) — the four funnel lanes, link to `/services` anchors
| Title | Meta | Link |
| --- | --- | --- |
| Lead capture | `Connected funnel system` | `/services#lead-capture` |
| Campaign operations | `Connected funnel system` | `/services#campaign-operations` |
| Lifecycle automation | `Connected funnel system` | `/services#lifecycle-automation` |
| Measurement | `Connected funnel system` | `/services#measurement` |

All four service cards carry the **identical** meta string ("Connected funnel system") — no per-lane differentiator.

### Lead magnets (6) — free tools, top-of-funnel capture
| Title | Kind | Link |
| --- | --- | --- |
| Lead-Gen Readiness Scorecard | Scorecard | `/quiz/readiness` |
| Which package fits you? | Quiz | `/quiz/package-fit` |
| Find your funnel playbook | Quiz | `/quiz/niche-fit` |
| Lead & Revenue ROI Estimator | Calculator | `/estimate/roi` |
| Cost-Per-Lead Estimator | Calculator | `/estimate/cost-per-lead` |
| Engagement Quote Estimator | Calculator | `/estimate/quote` |

All six carry `Free · ~1 min` and CTA "Start free". All six target routes exist under `src/pages/`.

## Filtering (client-side)

- Tabs: **All / Products / Services / Lead magnets** (`role="tablist"`, each a `role="tab"` button).
- Behavior: inline `<script>` toggles each card's `hidden` by `data-category`; updates `aria-selected` and re-points `aria-labelledby`; shows a hidden "No offerings in this category yet." line when a filter is empty.
- No URL state — the active filter is not reflected in the URL, so a filtered view isn't shareable/deep-linkable.

## SEO / structured data

- JSON-LD `@graph`: `BreadcrumbList` + `CollectionPage` + `ItemList` (the `ItemList` maps all 14 offerings to `ListItem` with absolute URLs). Programmatically derived from `offerings`, so it stays in sync with the cards.
- Full canonical + OpenGraph + Twitter meta via `BaseLayout`.

## Accessibility

- Good: skip-link, `focus-visible` outline on filters, `tablist`/`tab`/`tabpanel` roles wired, `aria-selected` maintained on click.
- Gaps: tablist has **no arrow-key roving-tabindex** keyboard model (WAI-ARIA tabs pattern only partially met); all tabs share one `aria-controls="gallery-grid"`.

## Findings / gaps (feed the checklist)

> Correction (2026-07-10, after reading ground truth): an earlier draft of this
> report listed the `?tier=` deep-link as a "confirmed conversion leak" and the
> card prices as a "drift risk." **Both were wrong** — see #1 and #5. The
> false-positive came from a `rg … | rg -i tier` pipe that dropped the real
> lines. Verify by reading, not filtered grep.

1. **`?tier=` deep-links WORK (verified).** The checkout core's `renderTiers()` reads `?tier=` (and `?package=` as an alias) and preselects the matching tier: `sites/leadcarvan/src/lib/checkout/leadcarvan-checkout.ts:370-388`. The catalog tier IDs are exactly `starter` / `growth` / `scale` (`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanPaymentCatalog.kt:56-75`), matching the hrefs the cards pass. Not a defect — no action needed beyond the standing note.
2. **No product imagery.** Text-only cards under a "gallery" label. Whether to add visuals is a design-direction call (owner-gated).
3. **Weak discoverability.** Reachable only through the shared header/footer nav and the sitemap (`site-map.astro`); no in-body funnel page (home / pricing / services) routes users into the gallery. Fixing this edits *other pages'* live conversion flow → owner-gated.
4. **Positioning nuance (not a hard split).** 14 cards deep-link to self-serve **live Square checkout** while the page's terminal CTA is "Talk to us". The README's "agency-only / no longer links to the booking flow" line is about **bookwithbenji scheduling**, not checkout — so this is a soft dual-motion (self-serve + agency), not a contradiction. The gallery already leads self-serve with "Talk to us" as fallback (≈ strategy Option A). Confirming the primary motion is an owner call; no code contradiction to fix.
5. **Prices match the catalog today (latent duplication, not drift).** Card `meta` strings (`$1,500` / `$4,500` / `$12,000`) equal the server catalog amounts exactly (150000 / 450000 / 1200000 cents, `LeadCaravanPaymentCatalog.kt:56-75`). Astro can't import the Kotlin catalog at build time, so the real fix is a source-of-truth comment in `products.astro`, not a code dedup.
6. **Undifferentiated service cards.** All four services share one meta line ("Connected funnel system") — a copy/product decision (owner-gated).
7. **Partial tablist keyboard semantics** (no arrow-key roving tabindex) and **no shareable filter state** — the two genuinely safe, in-scope-for-this-page fixes.

## Related docs

- Site-wide plan: `.agents/knowledge-base/Scrolls/strategies/leadcaravan-site-completion-strategy-2026-07-01.md`
- Checkout UX lane (current branch): `.agents/Scrolls/checklists/leadcaravan-checkout-ux-improvements-2026-07-10.md`
- Payment wiring memory: `leadcaravan-payment-finance-wiring`, `leadcarvan-authnet-nmi-providers`
