# Lead Caravan — Category-Aware Header Variants

**Date:** 2026-07-10
**Scope:** `sites/leadcarvan` (standalone Astro marketing site)
**Files touched:** `src/components/SiteHeader.astro`, `public/styles.css`, `src/pages/niches/[slug].astro`
**Status:** ✅ Code-complete, build-verified, screenshot-verified (light + dark)
**Re-verified:** 2026-07-27 — implementation confirmed intact in current source
(`SiteHeader.astro`, `public/styles.css`, `public/tokens.css`, `src/data/niches.ts`,
`src/pages/niches/[slug].astro`). Four drift corrections applied below and marked
`corrected 2026-07-27`; the build/`astro check`/screenshot numbers in §4 were **not**
re-run and are flagged unverified pending a fresh build.

---

## 1. Goal

Give the Lead Caravan site header a variant per **site category**, driven by the
category. After clarification, "category" meant **both** axes that exist on the
site, so both were delivered.

---

## 2. What was found (architecture discoveries)

These are the non-obvious facts that shaped the implementation — worth keeping
for the next person who touches this header or the site's theming.

### 2.1 There are two independent "category" concepts

| Concept | Source of truth | Values |
| --- | --- | --- |
| **Niche category** | `src/data/niches.ts` → `NicheCategory` + `categoryLabels` | `home-services`, `property-finance`, `commerce` |
| **Page-journey category** | Implied by page groupings in `PAGES_INDEX.md` | marketing, funnel, checkout, auth |

They are orthogonal: a niche landing page (`/niches/solar`) is *also* a marketing
page. Precedence had to be defined explicitly — **niche wins where present**.

### 2.2 The header already had a variant system — but keyed to layout, not category

`SiteHeader.astro` shipped 3 variants (`full` / `focused` / `minimal`) keyed to
**journey stage / layout** (how many links render), not to color/category. The
new work is deliberately **orthogonal**: `variant` still owns layout; the new
`niche` / `category` props own *accent only*. Explicit `variant` always wins.

### 2.3 The `--lead-site-teal` token is a misnomer — it resolves to the BRAND primary

This was the pivotal finding. Despite the name, the header "teal" accent resolves
to:

- **Light mode:** `--color-blue-600` (#2563eb) — via `--lead-auth-light-primary`
  (`public/tokens.css:470` → `:115` → `:39`)
- **Dark mode:** `--lead-brand-primary` (#e50914) — via `--lead-auth-dark-primary`
  (`public/tokens.css:380` → `:133` → `:100`) *(corrected 2026-07-27: this said
  `--color-red-500`. It is not — `--color-red-500` is #ef4444 at `tokens.css:53`,
  and the comment at `tokens.css:93-96` records that the brand tokens deliberately
  stopped overwriting the `--color-red-*` primitives so `var(--color-red-500)`
  error text renders error-red, not brand-red. The dark accent is brand red #e50914.)*

So the site's real brand accent is **blue (light) / red (dark)**, not teal. The
`--lead-site-teal` name is historical *(corrected 2026-07-27: the old "lines ~197,
~311, ~389" pointer is stale; the alias now lives in three `tokens.css` blocks —
`:247-255` root, `:380-383` dark, `:470-473` light, where `--lead-site-brand*` is
the canonical name and `--lead-site-teal*` is a thin alias over it)*.

### 2.4 Consequence: you cannot safely recolor the CTA *fill* per category

The primary button fill is a gradient of `--lead-site-teal` → `-strong` with
**white text always** (`--project-action-text` = `--color-white`). The site's
base palette (`public/tokens.css`) only carries blue, teal, amber, green, red at
a few stops — most are too light to back white text (amber-400/500, green-400,
teal-400 all fail WCAG for white-on-fill).

**Design decision:** keep the primary CTA on the brand token (brand-consistent
*and* contrast-safe), and express category only on **decorative surfaces** that
never carry text: a top accent rule, the current-link dot, the scrolled border
tint, and the eyebrow pill's border/tint (its *label* stays in the readable
foreground `--lead-site-text`).

### 2.5 `--lead-site-ring` does NOT derive from `--lead-site-teal`

`--lead-site-ring` = `--project-glow-action` (a separate chain), so redefining
teal scoped to the header would **not** bleed into the focus ring. This made a
clean scoped-override mechanism possible without side effects. (In the end an
explicit `--header-accent` var was used instead — clearer intent — but the
non-bleed property still holds.)

### 2.6 Path shape

Site builds with `output: "static"`, `build.format: "file"` → clean URLs, no
trailing slash. `Astro.url.pathname` is the file path (`/pricing.html`); the
header already normalizes it to clean form for `aria-current`. The new page
classifier reuses that same normalized `currentPath`.

---

## 3. What was built

### 3.1 Single resolved theme token

Both axes collapse to ONE `data-header-theme` attribute in `SiteHeader.astro`, so
CSS keys every accent off a single selector and the cascade never arbitrates:

```
pageCategory = category ?? classifyPageCategory(currentPath)
headerTheme  = niche ? `niche-${niche}` : `page-${pageCategory}`
```

### 3.2 Auto-classification = complete coverage, no per-page wiring

`classifyPageCategory(path)` maps the URL to a page category (most-specific
first): auth → checkout → funnel → else marketing. This guarantees **every one of
the ~40 pages** gets a category accent without editing 36 `<SiteHeader/>` call
sites, and puts every ambiguous call (`/launch-kit` = funnel, `/onboarding` =
auth, `/shopify/*` = checkout) in one reviewable place. Pass `category=` to
override.

Only niche pages need explicit wiring (they require the data lookup):
`src/pages/niches/[slug].astro` now passes `niche={niche.category}`.

### 3.3 Accent map (all contrast-safe; decorative surfaces only)

| `data-header-theme` | Accent | Strong |
| --- | --- | --- |
| `page-marketing` | brand (default) | brand |
| `page-funnel` | `--lead-brand-accent` (#2b7fff) | `--color-blue-600` |
| `page-checkout` | `--color-teal-400` | `--color-teal-500` |
| `page-auth` | `--lead-site-muted` (grey, understated) | — |
| `niche-home-services` | `--color-green-400` | `--color-teal-500` |
| `niche-property-finance` | `--lead-brand-accent` (#2b7fff) | `--color-blue-700` |
| `niche-commerce` | `--color-amber-400` | `--color-amber-500` |

*(Accent column corrected 2026-07-27 for `page-funnel` and `niche-property-finance`:
both read `--lead-brand-accent` (#2b7fff, `tokens.css:103`), not `--color-blue-500`
(#3b82f6, `tokens.css:38`) — see `public/styles.css:997` and `:1013`. The Strong
column was re-checked and is unchanged/correct.)*

Plus a **niche eyebrow pill** (e.g. "Home services") beside the brand, from
`categoryLabels`.

### 3.4 CSS mechanism

One `--header-accent` var on `.site-header` (defaults to the brand token → an
un-themed header is unchanged). Six `[data-header-theme="…"]` blocks re-point only
that var. Accent drives: a top accent rule (`.site-header::before` — the one
signal visible on *every* variant, since focused/minimal have no nav dot), the
current-link dot, the scrolled border, and the eyebrow pill.

---

## 4. Verification

> **Status of this section as of 2026-07-27:** all four items below are the
> *original 2026-07-10* results and were **not** re-run during the re-verification
> pass. The page count, the built-HTML check, the screenshots, and the `astro check`
> error count are therefore **unverified against today's tree** — the site has grown
> since, so 104 in particular is expected to be stale. Re-establishing any of them
> requires a fresh `sites/leadcarvan` build (the checklist's proof rule: `dist/`
> freshness is proven by a current build, never by reading built HTML). The
> *implementation* those checks covered was re-confirmed in source on 2026-07-27
> and is intact.

- `bun run build` → ✅ 104 pages. *(2026-07-10 figure; stale pending rebuild.)*
- `data-header-theme` confirmed correct in built HTML for all 7 categories +
  edge paths (`/cart`, `/shopify/editions/winter2026`, `/vsl`, `/onboarding`,
  `/estimate/roi`).
- Playwright screenshots, one page per category, **light + dark** — accents
  render distinct and contrast-safe; eyebrow labels correct; brand CTA preserved.
- `astro check` → the 3 touched files are clean. (8 pre-existing errors live in
  `pricing.astro` + `hero-scene.ts`, untouched by this change.)

---

## 5. Known trade-off / open question

In **light mode**, `page-marketing` (brand blue-600) and `page-funnel`
(blue-500) are both blue-family, so their top accent rules look similar. The
strong page-category differentiator there is the **layout variant** (full nav vs
focused), not the accent. If a more distinct funnel signal is wanted in light
mode, shift funnel to a non-blue hue (e.g. amber/gold). Left as brand-consistent
by default; flagged to the user.

---

## 6. Pointers

- Component contract + classifier: `sites/leadcarvan/src/components/SiteHeader.astro`
- Theme CSS: `public/styles.css` → search `Category-aware header theming`
- Niche data / labels: `sites/leadcarvan/src/data/niches.ts`
- Token resolution (why "teal" = brand): `sites/leadcarvan/public/tokens.css`
- Design-system rule (never cross-repo `@import design_system/**`; sites vendor
  tokens into `public/`): skill `sites-design-system`

---

## 7. Follow-up (Phases 3–5, completed 2026-07-10)

The strategy/checklist companion phases were executed the same day:

- **Phase 3 — niche accent past the header.** `/niches/[slug]` now tints its
  "what's included" checkmark icons with the niche category hue via a
  page-scoped `data-niche-accent` + `--niche-accent` var (uses the `-strong`
  hue so light colours stay visible on the light bg). Eyebrow text and CTA stay
  on brand — same contrast rule as the header. The `/niches` hub keeps the brand
  default (all-categories gallery). Verified with light+dark screenshots of the
  detail list for solar / supplement / real-estate.

- **Phase 4 — sibling `/sites` port: assessed N/A.** The strategy originally
  named `yoursolarinfo`/`yourhvacinfo` as first targets — but recon showed those
  are **config-driven catch-all sites** (`[...route].astro`, no header
  component), so the named target was invalid. `bookwithbenji` (2 pages) and
  `oneandonlybenji` (portfolio) have **bespoke, unrelated** `SiteHeader`s with
  their own token layers and too little category structure to justify a variant
  system. Decision: generalize the *pattern* (the strategy's Governing
  Principles), not the code. No sibling code was changed.

- **Phase 5 — token-naming debt: foundation landed.** Added canonical
  `--lead-site-brand` / `-strong` and aliased `--lead-site-teal*` → brand in all
  three `tokens.css` theme blocks. **Zero visual delta proven**: the 14-shot
  header harness was re-run before vs after — 13/14 byte-identical, and the 1
  outlier (`niche-commerce-light`) was proven a render flake (differs between
  two shots of the *identical* dist). The full ~140-reference migration off the
  alias is tracked in its own lane:
  `.agents/knowledge-base/Scrolls/checklists/leadcaravan-token-teal-rename-checklist-2026-07-10.md`.
