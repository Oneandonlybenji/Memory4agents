# Lead Caravan Header Category-Theming Strategy

Last updated: 2026-07-10
Status: operating strategy; all phases resolved 2026-07-10 — implementation verified, funnel kept blue, niche accent extended to niche pages, sibling port assessed N/A (pattern generalized), token-rename foundation landed with the full sweep tracked separately
Owner lane: `/sites` site-builder + Lead Caravan frontend
Source report: `.agents/reports/frontend-and-design/LEADCARAVAN_HEADER_CATEGORY_VARIANTS_2026-07-10.md`
Companion checklist: `.agents/knowledge-base/Scrolls/checklists/leadcaravan-header-category-theming-checklist-2026-07-10.md`
Related: `.agents/knowledge-base/Scrolls/strategies/leadcaravan-site-completion-strategy-2026-07-01.md`, skill `sites-design-system`

## Goal

Give the Lead Caravan header a category-appropriate accent driven by *where a
visitor is* — both the industry family (niche) and the journey stage (page
category) — without breaking brand consistency, contrast, or the existing
layout-variant system. Establish the pattern as reusable so the sibling `/sites`
(bookwithbenji, oneandonlybenji, yoursolarinfo, yourhvacinfo, wa-aas) can adopt
it, and record the token-naming debt it exposed.

## Current State

Confirmed source implementation (`sites/leadcarvan`):

- `src/components/SiteHeader.astro` accepts two accent props orthogonal to
  `variant`: `niche` (`home-services` | `property-finance` | `commerce`) and
  `category` (`marketing` | `funnel` | `checkout` | `auth`).
- Both axes collapse to ONE `data-header-theme` attribute (niche wins where
  present). CSS keys every accent off that single attribute — no cascade race.
- `classifyPageCategory()` auto-derives page category from the URL path, so all
  ~40 pages are covered with zero per-page wiring; `category=` overrides.
- Niche pages (`src/pages/niches/[slug].astro`) pass `niche={niche.category}`
  and render a labelled eyebrow pill from `categoryLabels`.
- `public/styles.css` carries one `--header-accent` var (defaults to brand) +
  six `[data-header-theme]` override blocks; accent drives only decorative
  surfaces (top accent rule, current-link dot, scrolled border, eyebrow pill).
- Verified: `bun run build` (104 pages), `data-header-theme` correct for all 7
  categories + edge paths, Playwright light+dark screenshots, `astro check`
  clean on the 3 touched files.

Resolved trade-off:

- In light mode, `page-marketing` (brand blue-600) and `page-funnel` (blue-500)
  read as the same blue family. **Owner decided 2026-07-10: keep blue.** The
  layout variant (focused vs full nav) is the primary page-category signal, so
  the subtle accent overlap is accepted. `page-funnel` stays blue-500/blue-600.

## Governing Principles (the reusable rules)

These are the durable decisions future header/theming work must honor.

1. **Accent is orthogonal to layout.** `variant` owns which links render;
   `niche`/`category` own accent only. Explicit `variant` always wins. Never
   collapse the two — a checkout page can be any layout.

2. **The primary CTA stays on the brand token.** Do NOT recolor the CTA fill per
   category. The header "brand" token resolves to blue (light) / red (dark) with
   **white text always**, and the vendored palette lacks enough dark stops to
   back white text in most hues. Category shows only on surfaces that never carry
   text (top rule, dot, border, pill border/tint). Pill *labels* stay in
   `--lead-site-text`.

3. **One resolved theme token, not two competing selectors.** Resolve niche-vs-
   page precedence in the component (`data-header-theme`), never in CSS
   specificity. Niche wins where present.

4. **Coverage by classification, not by hand-wiring.** Page category is derived
   from the path in one place. Every ambiguous route (`/launch-kit`→funnel,
   `/onboarding`→auth, `/shopify/*`→checkout) is decided in
   `classifyPageCategory()`, the single reviewable seam. Only data-dependent
   accents (niche) get explicit props.

5. **Vendored tokens only.** Per `sites-design-system`: never cross-repo
   `@import design_system/**` (public/ is the nginx root → 404 in prod →
   unstyled). All accents reference tokens already vendored in
   `public/tokens.css`.

## Category → accent contract

| `data-header-theme` | Accent | Notes |
| --- | --- | --- |
| `page-marketing` | brand (default) | marketing = brand voice; unchanged |
| `page-funnel` | blue-500 / blue-600 | kept blue (decided 2026-07-10); layout variant carries the distinction |
| `page-checkout` | teal-400 / teal-500 | reads "secure" |
| `page-auth` | muted grey | understated; minimal variant shows little accent |
| `niche-home-services` | green-400 / teal-500 | + "Home services" eyebrow |
| `niche-property-finance` | blue-500 / blue-700 | + "Property & finance" eyebrow |
| `niche-commerce` | amber-400 / amber-500 | + "Commerce / DTC" eyebrow |

## Next Phases (concrete, gap-oriented)

### Phase 1 — Close the light-mode funnel ambiguity — DONE (keep blue)
- [x] Decided 2026-07-10: keep funnel blue; layout variant carries the page
      category. No `[data-header-theme="page-funnel"]` change; Phase 1
      screenshots stand.

### Phase 2 — Deepen the niche signal — DONE
- [x] Niche accent carried onto `/niches/[slug]` via page-scoped
      `data-niche-accent` + `--niche-accent`, tinting the "what's included"
      checkmark icons (graphic, contrast-safe; uses the `-strong` hue so light
      colours stay visible). Eyebrow text + CTA stay on brand.
- [x] `/niches` hub keeps the brand default — it is the all-categories gallery,
      so no single niche accent fits; per-filter theming rejected as noise.

### Phase 3 — Generalize to sibling `/sites` — DONE (pattern, not code)
- [x] Assessed: no sibling warrants a code port. `yoursolarinfo`/`yourhvacinfo`
      are headerless catch-all sites (`[...route].astro`); `bookwithbenji`
      (2 pages) and `oneandonlybenji` (portfolio) have bespoke, unrelated
      `SiteHeader`s and too little category structure to justify a variant system.
- [x] Generalized the PATTERN instead: the "Governing Principles" above are the
      reusable, site-agnostic rules any future site follows. Sites stay
      self-contained (each keeps its own accent map in its own `public/styles.css`).

### Phase 4 — Pay down the token-naming debt — FOUNDATION DONE, migration tracked
- [x] Canonical `--lead-site-brand` / `-strong` added + `--lead-site-teal*`
      aliased to it in all three `tokens.css` blocks; zero-visual-delta proven.
- [ ] Full ~140-ref migration off the `teal` alias tracked in its own lane:
      `.agents/knowledge-base/Scrolls/checklists/leadcaravan-token-teal-rename-checklist-2026-07-10.md`.

## Verification lane (for any change in this area)

1. `bun run build` in `sites/leadcarvan` (must stay green; ~104 pages).
2. `grep data-header-theme` across `dist/` for the affected routes.
3. Playwright header screenshots, **light + dark**, one page per touched
   category (contrast-safe, labels readable, brand CTA preserved).
4. `astro check` — no new errors in touched files (8 pre-existing errors in
   `pricing.astro` + `hero-scene.ts` are unrelated).
