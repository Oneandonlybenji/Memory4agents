# Lead Caravan `/site-map` — Header & Footer Report + Strategy

**Page:** `sites/leadcarvan/src/pages/site-map.astro`
**Components:** `src/components/SiteHeader.astro`, `src/components/SiteFooter.astro`
**Styles:** `sites/leadcarvan/public/styles.css` (vendored; `public/` is the nginx web root)
**Date:** 2026-07-10
**Companion doc:** [`leadcarvan-header-footer-strategy.md`](./leadcarvan-header-footer-strategy.md) — the site-wide header/footer spec. This report is a **site-map-specific addendum** to it; fold the strategy below into that doc's decision rules rather than letting the two drift.

---

## Part 1 — Report: what `/site-map` renders today

The page wires the shared chrome with defaults:

```astro
<SiteHeader />                 <!-- no props → variant="full" -->
<SiteFooter variant="legal" /> <!-- grid category, EXPLORE column -->
```

### Header — `variant="full"` (the default)

Rendered chrome: **logo + brand wordmark · 8-link primary nav · theme toggle · Login button.**

- **Category accent:** `/site-map` is not a niche page and isn't matched by the auth/checkout/funnel path classifiers in `classifyPageCategory()`, so it falls through to `marketing` → `data-header-theme="page-marketing"` → the default teal accent (`--header-accent`). The accent shows only on decorative surfaces (2px top rule, current-link dot, scrolled border).
- **Nav links** (`NAV_LINKS`): Services · Niches · Products · Pricing · Tools · Case studies · About · Contact. None match `/site-map`, so no link carries `aria-current="page"`.
- **Login** points at the app subdomain: `https://app.leadcaravan.com/login?returnTo=%2Flaunchpad`.
- **Sticky + frosted:** `position: sticky; top: 0; z-index: 30`, backdrop-blur, and a `.is-scrolled` densify state toggled by `app.js`.

### Footer — `variant="legal"`

`legal` resolves to a **grid** category footer (`isGridCategory`), which renders four regions:

1. **Brand block** — logo, `footer-statement` ("Stop running acquisition in pieces."), positioning paragraph, and a **"Send inquiry" CTA** → `/contact`.
2. **Primary column** — `CATEGORY_COLUMN.legal`, which is **explicitly aliased to `EXPLORE_COLUMN`**: Features · Services · Niches · Pricing · Docs · Integrations · Free tools · Free training · Watch the video · Case studies · About (11 links).
3. **Legal column** — Privacy · Terms · Cookies · Security · Contact · Site map.
4. **Get in touch** — Help · Send inquiry · Status · `mailto:hello@leadcaravan.com`.

Plus the constant **legal bar**: copyright + full marketing disclaimer + "Back to top" (`#top`).

> The `legal: EXPLORE_COLUMN` mapping is **deliberate** — the code comments it "legal/utility pages keep broad wayfinding back into the site." That rule is correct for `/privacy`, `/terms`, `/cookies`, `/security`, whose bodies are long-form policy text with *no* wayfinding of their own. `/site-map` is the one member of that bucket where the rule backfires — see Part 2.

### Responsive behaviour today (anchored to the CSS breakpoints)

The site uses three real breakpoints. Everything below is what already ships — no new thresholds invented.

| Width | Header (`full`) | Footer (`legal` grid) | `.sitemap-grid` body |
|---|---|---|---|
| **> 61.25rem (>980px)** — desktop, iPad landscape | Full 8-link nav + theme + Login | `auto-fit, minmax(min(100%,10rem),1fr)` → 4 fluid columns | 2 columns |
| **52–61.25rem (832–980px)** — the dead zone | Full nav still visible | 2 columns (`footer-grid → 1fr 1fr`) | 2 columns |
| **≤ 52rem (≤832px)** — iPad portrait (768px) & down | **Nav hidden** (`.site-nav-links { display:none }`); header = logo + theme + Login | 2 columns | 1 column (collapses at 61.25rem) |
| **≤ 40rem (≤640px)** — phones | Same; Login button + toggle shrink slightly | 1 column, larger gap | 1 column |

Key facts to keep straight:

- **The full-variant nav disappears at 52rem, via the `.site-nav-links` container** — not at 40rem. The separate `.site-nav .nav-link { display:none }` inside the 40rem query only affects the **`focused`** variant's single inline CTA, which `/site-map` doesn't use.
- **There is no hamburger menu, by design** — the header comment states "no hamburger JS to maintain." Below 52rem the *footer* is the intended wayfinding fallback.
- **Footer columns are fluid** (`auto-fit`), not a hardcoded 4-up — they reflow by available width, then are pinned to 2-up at ≤61.25rem and 1-up at ≤40rem.
- **Dead zone (832–980px):** header nav is already gone while the footer and sitemap body are still multi-column. Narrow-landscape tablets and split-screen windows land here.

---

## Part 2 — Strategy: a site-map-specific header & footer

**Thesis:** `/site-map` is unique — its **body already *is* the complete, grouped index** of every public page (9 groups, ~55 links, each with a description). That single fact should drive both the header and footer choice, and it's what separates `/site-map` from every other page in the `legal` bucket.

### 2a. Header — keep `full`, and it's *already* right on every breakpoint

**Recommendation: no header change. Use the default `full` variant as-is.** But state *why* per breakpoint rather than treating it as "leave it alone":

- **Desktop / iPad landscape (>52rem):** the full 8-link nav is the right top-level wayfinding — it complements the body index without competing with a single page CTA (there is none here).
- **iPad portrait & phones (≤52rem):** the nav collapse is not merely *tolerable* here — it is **ideal**. On most pages the collapse trades away header wayfinding and leans on the footer; on `/site-map` the entire body is the navigation, so losing the header nav costs nothing. This is the one page where "no hamburger" is unambiguously correct.
- **Do not add a hamburger** for this page — it would fight the codebase's stated rule and duplicate content the body already renders in full.

Only optional polish: the header's teal `page-marketing` accent is fine; no per-page override needed.

### 2b. Footer — this is where a site-map-specific variant earns its keep

**Recommendation: give `/site-map` a lighter footer than the `legal` grid — either reuse `variant="minimal"` or add a dedicated `variant="sitemap"`.**

**Why break the `legal: EXPLORE_COLUMN` rule for this one page (and only this page):** the grid footer's whole job is to re-inject wayfinding on pages whose bodies have none. `/site-map`'s body is 55+ links across 9 groups — it *already contains* every link the `EXPLORE`, `Legal`, and `Get in touch` columns would repeat. So on this page the grid footer is pure duplication: it lengthens the mobile scroll, repeats "Privacy/Terms/Cookies/Site map" that are already in the page's own Legal group, and dilutes the page's "this is the index" clarity. The rule stays correct for `/privacy`, `/terms`, `/cookies`, `/security` — `/site-map` is the documented exception, not a repeal.

Two concrete options:

- **Option A — reuse `variant="minimal"` (zero new code).** `minimal` renders the legal bar only (copyright + short disclaimer + inline Privacy/Terms/Cookies + Back-to-top). Cleanest, ships immediately, but the inline legal links slightly duplicate the page's Legal group.
- **Option B — add `variant="sitemap"` (recommended).** A purpose-built shape: **brand blurb + Back-to-top only**, no link columns and no inline legal links at all (the body's Legal group covers them). Roughly:
  - `isSitemap` gets the brand block (logo + one-line positioning) and the standard `.footer-legal` bar, but with `footer-legal-links` suppressed since the body already lists them.
  - Slot it into the decision rule in the companion doc as: *"Is the page itself a full index? → `variant="sitemap"`,"* sitting above the `Else it's a wayfinding page → pick by category` branch.

Either option inherits the existing footer responsive behaviour (2273–2675) unchanged, so it's correct on all three breakpoints for free. Option B is the smaller-footprint, less-redundant result and is the one I'd ship.

### 2c. Optional, out of strict header/footer scope (flag only)

Because the mobile header has no nav and the page is long, an **in-page "jump to group" chip row** at the top of the body (anchor links to the 9 group sections) would make the index itself faster to navigate on phones. This is a *body* enhancement, not header/footer — noted here so it isn't lost, not folded into this deliverable.

---

## Summary of recommended changes

| Element | Today | Recommended | Effort |
|---|---|---|---|
| Header | `variant="full"` (default) | **Unchanged** — already correct on desktop/tablet/mobile; document *why* | none |
| Footer | `variant="legal"` (full grid, duplicates body) | **`variant="sitemap"`** (brand + back-to-top, no duplicated columns) — or reuse `minimal` for a zero-code path | small (Option B: ~15 lines in `SiteFooter.astro` + a line in the strategy doc) |
| Body (optional) | grouped index, no in-page nav | jump-to-group chip row for mobile | small, out of scope |

**Verify (per repo `verify` skill):** `bun run --cwd sites/leadcarvan build`, then eyeball at 640 / 768 / 832 / 980 / 1280px. Visual proof via a running server is optional — the breakpoints above are read directly from the shipped CSS. (Note the known localhost/sandbox friction on this host — a build + width check is the low-friction path.)

---

*This report is analysis + strategy only; no code changed. Say the word and I'll implement Option B (`variant="sitemap"`) and wire `/site-map` to it, or apply the zero-code `minimal` swap.*

---

## Part 3 — Improvement strategy (phased, prioritized)

Goal: make `/site-map` the fastest way to reach any page **on a phone, a tablet (both orientations), and a wide desktop** — by removing chrome that duplicates the page and adding the one thing the page is missing (in-page wayfinding). Everything stays anchored to the shipped breakpoints (40 / 52 / 61.25 / 78rem) and the vendored-CSS / no-hamburger constraints.

### Prioritized backlog (impact × effort)

| # | Improvement | Fixes which breakpoint | Impact | Effort |
|---|---|---|---|---|
| 1 | Footer → `sitemap` variant (kill the duplicated columns) | all, worst on mobile | High | Small |
| 2 | In-page "On this page" jump nav (9 group chips) | mobile + iPad portrait (no header nav) | High | Small–Med |
| 3 | `.sitemap-grid` → 3 columns ≥78rem | wide desktop (long scroll) | Med | XS |
| 4 | Per-group "Back to top" + smooth-scroll offset for the sticky header | mobile/tablet | Low–Med | XS |
| 5 | Header: leave `full` as-is (documented no-op) | — | — | None |

Ship 1–3 together as one PR; they're the whole win. 4 is polish. 5 is a decision, not work.

---

### Phase 1 — Footer: `variant="sitemap"` (removes duplication)

The page body already lists every link the grid footer repeats, so the footer should shrink to a brand line + back-to-top and stop re-printing Explore/Legal/Get-in-touch.

In `SiteFooter.astro`, add the variant to the union and the resolver, then a branch:

```astro
// union: add "sitemap"
const isSitemap = resolved === "sitemap";

{isSitemap && (
  <div class="page-width footer-grid footer-grid-focused" data-reveal-group>
    <div class="footer-brand" data-reveal>
      <a class="brand" href="/" aria-label="Lead Caravan home">
        <img src="/assets/logo.svg" alt="" width="36" height="36" />
        <span>Lead Caravan</span>
      </a>
      <p>Every public page, in one place. Prefer email? <a href="mailto:hello@leadcaravan.com">hello@leadcaravan.com</a></p>
    </div>
  </div>
)}
```

And in the legal bar, treat `sitemap` like the grid footers so the inline `footer-legal-links` are **suppressed** (the body's Legal group already carries Privacy/Terms/Cookies): add `isSitemap` to the `isGrid` set (`const isGrid = isStandardGrid || isHome || isSitemap;`). Then flip the page:

```astro
<SiteFooter variant="sitemap" />
```

Inherits the existing footer responsive rules unchanged → correct at every breakpoint for free. (Zero-code fallback if you don't want a new variant: `variant="minimal"` — but it keeps inline legal links that slightly duplicate the body.)

Add a line to the decision rule in the companion strategy doc, above the category branch:

```
Is the page itself a full index of the site?
  └─ site map ……………………………… variant="sitemap"
```

### Phase 2 — In-page "On this page" jump nav (the real mobile win)

Below 52rem the header has no nav, so on a phone the only way down a 55-link index is a long scroll. Give the page its own wayfinding — a horizontally-scrollable chip row of the 9 groups, sticky just under the header.

The group `<section>`s already have stable ids (`sitemap-${slug}` via `aria-labelledby`), so the anchors are free. In `site-map.astro`, right after `.section-heading`:

```astro
<nav class="sitemap-jump" aria-label="On this page">
  {sitemapGroups.map((group) => {
    const id = `sitemap-${group.title.toLowerCase().replaceAll(" ", "-")}`;
    return <a class="sitemap-jump-chip" href={`#${id}`}>{group.title}</a>;
  })}
</nav>
```

CSS (add to `styles.css` near the `.sitemap-*` block; all tokens already exist):

```css
.sitemap-jump {
  position: sticky;
  top: 4.5rem;                 /* clears the sticky header */
  z-index: 10;
  display: flex;
  gap: var(--space-2);
  overflow-x: auto;
  padding: var(--space-3) 0;
  margin-bottom: var(--space-6);
  scrollbar-width: none;       /* quiet on mobile */
  background: color-mix(in srgb, var(--lead-site-bg) 80%, transparent);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}
.sitemap-jump-chip {
  flex: 0 0 auto;
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--lead-site-border);
  border-radius: var(--corner-radius-pill);
  color: var(--lead-site-muted);
  font-size: var(--typography-font-size-sm);
  font-weight: var(--typography-font-weight-medium);
  text-decoration: none;
  white-space: nowrap;
}
.sitemap-jump-chip:hover,
.sitemap-jump-chip:focus-visible { color: var(--lead-site-text); border-color: var(--lead-site-teal); }

html { scroll-behavior: smooth; }
html { scroll-padding-top: 5rem; }   /* so anchored group titles aren't hidden under the sticky header */
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
```

Per breakpoint: on desktop/iPad landscape it reads as a tidy category rail; on iPad portrait and phones it becomes a swipeable rail that **replaces the missing header nav** — exactly the fallback the no-hamburger design assumes, but scoped to this page.

A11y: it's a real `<nav aria-label="On this page">` of in-page anchors; keyboard-focusable chips; `scroll-padding-top` keeps the target heading visible; reduced-motion disables smooth scroll. (See the repo `accessibility` skill — this is structural + keyboard, both covered here.)

### Phase 3 — Denser desktop grid (`≥78rem → 3 columns`)

Nine groups in 2 columns is a long desktop scroll. Mirror the `tier-grid` pattern already in the file:

```css
@media (min-width: 78rem) {
  .sitemap-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
```

Leaves the existing `≤61.25rem → 1fr` and the default 2-col untouched, so mobile/tablet are unchanged and only wide desktops get the third column.

### Phase 4 — Polish

- **Per-group "Back to top":** a small link at the foot of each group card (`href="#top"`) shortens the return trip on mobile. Optional; the footer already has one global back-to-top.
- **Reduced-motion + sticky:** covered by the `prefers-reduced-motion` rule above; no other motion introduced.

### Phase 5 — Header: explicit no-op

Keep `variant="full"`. It's correct on desktop/tablet-landscape (nav useful), and on tablet-portrait/phones the collapse is *ideal* because Phase 2 now supplies the page's own in-body nav. No hamburger — the codebase forbids it and the jump nav makes it unnecessary.

---

### Rollout & verification

1. One PR: Phase 1 (footer variant + page swap + strategy-doc line) + Phase 2 (jump nav) + Phase 3 (3-col). Phase 4 optional follow-up.
2. `bun run --cwd sites/leadcarvan build`; there are existing `payment-footer.test.ts` / `route-parity.test.ts` suites in `sites/leadcarvan/src` — run them and add a small assertion that `/site-map` renders `footer variant=sitemap` and the jump nav has one anchor per group.
3. Eyeball at **640 / 768 / 832 / 980 / 1280 / 1440px**: confirm (a) footer no longer repeats the body's link columns, (b) the jump rail is swipeable and sticky below the header on phones, (c) 3 columns appear only ≥1248px, (d) anchored group titles aren't hidden under the sticky header.
4. Update the companion `leadcarvan-header-footer-strategy.md` decision rule and flip its Status line to note the `sitemap` variant.

**Estimated size:** Phases 1–3 ≈ small — ~15 lines in `SiteFooter.astro`, ~8 in `site-map.astro`, ~30 lines of CSS, one strategy-doc line. Build + width check is the verify path; a running-server screenshot pass is optional given the CSS-derived breakpoints (and the known localhost/sandbox friction on this host).

*Still analysis only — want me to implement Phases 1–3 as one change and run the site build?*
