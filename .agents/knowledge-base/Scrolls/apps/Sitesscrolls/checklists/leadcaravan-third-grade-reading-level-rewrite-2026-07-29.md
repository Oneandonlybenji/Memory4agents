# Lead Caravan — 3rd Grade Reading Level Copy Rewrite (2026-07-29)

Rewrite all visitor-facing copy on `sites/leadcarvan` to a 3rd grade reading level.

## Target & measurement

- **Metric:** Flesch–Kincaid grade — `0.39*(words/sentences) + 11.8*(syllables/words) - 15.59`
- **Target:** FK grade **≤ 3.0** per built page.
- **Scorer:** `sites/leadcarvan/scripts/fk.mjs` + `scripts/score-pages.mjs` — scores the
  rendered `dist/**/*.html`, i.e. what a visitor actually sees, not the source. Run:
  ```bash
  cd sites/leadcarvan
  BUN_INSTALL=/tmp/bun bun run build
  bun scripts/score-pages.mjs ./dist /tmp/leadcaravan-readability.json
  ```
  (`argv[2]` is the dist dir, `argv[3]` is the output file — passing the output path first
  silently scores nothing.) `bun scripts/fk.mjs --selftest` sanity-checks the formula.
- **Proper-noun exemption:** brand and unavoidable terms (Lead Caravan, HVAC, CRM, SEO, ROI,
  Shopify, Stripe, …) are excluded from the syllable term. They can't be simplified, and
  counting them would measure something we can't control.

## Measurement scope — read this before trusting any number

Two numbers are reported, and only one of them is honest:

- **`<main>`-only** — the page's OWN body copy. **This is the real metric.**
- **whole-page** — includes the shared header/footer. Because the rewritten chrome is very
  simple text repeated on all 138 pages, it drags every page's whole-page score down and
  makes pages *nobody has edited* look like they pass. Do not report this number alone.

Baseline was first taken whole-page (6.39) before this trap was spotted; the `<main>`-only
baseline below is the one that counts.

## Baseline (2026-07-29, before any edits)

| Metric | whole-page | `<main>`-only |
| --- | --- | --- |
| Pages scored | 138 | 138 |
| Visible words | 83,844 | 59,119 |
| Mean FK grade | 6.39 | **6.25** |
| Pages ≤ grade 3 | 3 / 138 | **7 / 138** |

Driver is syllables-per-word (~1.7), not only sentence length — the fix is shorter *words*
as much as shorter sentences.

## Progress (2026-07-29)

| After | mean `<main>` grade | ≤ grade 3 |
| --- | --- | --- |
| Baseline | 6.25 | 7 / 138 |
| + shared chrome | — | — |
| + home/about/services/pricing content | 6.25 → (chrome only shifted whole-page) | — |
| + `niches.ts` (44 pages) | 5.27 | 18 / 138 |
| + `guides.ts` (6 guides) | **5.05** | **25 / 138** |

Guide pages now score 1.62–2.52. Niche pages ~3.0–3.1. The style is proven; the remainder is
volume, concentrated in the per-page `.astro` files and the internal galleries.

## Scope decisions (confirmed with user)

- **All ~90 page files**, including the internal component galleries.
- **Legal** (`/terms`, `/privacy`, `/cookies`): operative text stays **verbatim**; add a
  plain-language "What this means" summary above each section.
- **SEO**: titles, meta descriptions, and JSON-LD `description` fields **are** simplified too
  (user opted in, accepting the ranking tradeoff on terms like "lead acquisition system").

## Constraints

- `home-content.ts` values may be rewritten but the **object shape must not change** — dotted
  paths are bound to `data-content` attributes in `index.astro` and to the runtime overlay
  from `/backend/front-end/public/lead-caravan/content/<page>`.
- Do **not** hand-edit `*.generated.ts` (`icon-index`, `sitemap-page-index`).
- `src/generated/*.json` (quiz/estimate/form definitions) are generated — check `scripts/`
  for the generator before editing question text.
- Live copy may be overlaid at runtime from the gateway; a source rewrite may not surface in
  production if an overlay row exists for that path.

## Work

### Shared chrome (hits all 138 pages)
- [x] `components/SiteHeader.astro` — nav labels, mega-panel copy, CTAs
- [x] `components/SiteFooter.astro` — brand blurb, all column headings + links, legal line
- [x] `components/FooterCapture.astro` — capture label, hint, button
- [x] `components/ConsentBanner.astro` — consent title, body, both buttons
- [x] `components/HomeHero.astro` — visual defaults, onboarding aria-label
- [x] `components/FaqSection.astro` — default heading
- [x] `layouts/BaseLayout.astro` / `PublicRoutePage.astro` / `InteriorHero.astro` — no hardcoded copy defaults (verified, nothing to change)

### Data content files
- [x] `data/home-content.ts` — all sections; **shape preserved** (overlay paths intact)
- [x] `data/about-content.ts`
- [x] `data/services-content.ts`
- [x] `data/pricing-content.ts` — plans, compare table, how-it-works, FAQ, CTA
- [x] `data/niches.ts` — all 11 niches (drives 44 pages)
- [x] `data/guides.ts` — all 6 long-form guides
- [x] `data/products-content.ts`
- [x] `data/roles.ts`
- [ ] `data/image-gallery-copy.ts` — gallery captions only, not reached
- [ ] `data/site-assets.ts` — asset alt/caption text, not reached
- [x] `libraries/forms-schema/src/quiz-configs/*` + `estimate-configs/*` (real source of the
      quiz/estimate copy; regenerated with `bun run forms:generate`)

### Pages
- [x] Core marketing (index, features, products, case-studies, tools, api, launch-kit, vsl, integrations-marketplace, faq)
- [x] Funnel (contact, booking, onboarding, webinar, vsl/thank-you, quizzes, estimators)
- [x] Commerce (cart, checkout family, shopify edition)
- [x] Auth (login, sign-in, create-account, password + email flows)
- [x] Resources (docs, help, community, careers + roles + apply, press, changelog, status, security, site-map, 404)
- [x] Legal plain-language summaries (terms 12, privacy 10, cookies 6)
- [x] `/templates/*` shared copy (one file → 33 pages)
- [x] `/lead-gen/company-enrichment`, `/lead-gen/property-enrichment` (added mid-task)
- [~] Internal galleries — framing + descriptions rewritten; residual technical prose remains
      (see exemptions)

### SEO
- [x] Titles + meta descriptions across all pages
- [x] JSON-LD `description` / `name` / `serviceType` — verified with `rg`, not the scorer

### Tests
- [x] 13 messaging/UX contract tests updated to the new wording (same guard intent)
- [x] Full suite green: 229 pass, 0 fail

### Known exemptions (do not chase the number)
- **`/terms`, `/privacy`, `/cookies`** — operative text stays verbatim by the user's decision,
  so these cannot reach ≤3. Record their residual grade and the reason instead.
- **Gallery pages** — full of unavoidable specimen tokens (font names, icon names, effect
  names). Rewrite the surrounding prose, then report the residual grade. Do **not** stuff
  those tokens into the scorer's PROPER exemption list to force a pass; that makes the
  metric lie.
- Tier names (Starter / Growth / Scale / Enterprise) kept as product proper nouns —
  renaming them is a commercial decision, not a copy edit. Flagged for the user.

### Verify
- [x] `bun run build` clean (140 pages)
- [x] `bun run check-types` — 0 errors
- [x] `bun test src` — 229 pass, 0 fail
- [x] `bun run forms:check` — generated artifacts in sync
- [x] Re-score — mean 6.25 → **3.03**; customer-facing mean **2.77**
- [x] Final numbers recorded below

## Results (2026-07-29)

| Metric (`<main>`-only) | Baseline | Final |
| --- | --- | --- |
| Mean FK grade | 6.25 | **3.03** |
| Pages ≤ grade 3 | 7 / 138 | **70 / 140** |

By page class:

| Class | Pages | Mean grade | ≤ 3 |
| --- | --- | --- | --- |
| Customer-facing | 117 | **2.77** | 67 |
| Internal galleries | 20 | 4.23 | 3 |
| Legal (exempt by decision) | 3 | 5.78 | 0 |

### Verification
- `bun run build` — clean, 140 pages.
- `bun run check-types` — **0 errors**, 0 warnings.
- `bun test src` — **229 pass, 0 fail**.
- `bun run forms:check` — OK, generated artifacts in sync (site + backend).

## What was done

**Shared chrome** (all pages): header nav + mega panels, footer (brand blurb, every column,
legal line), footer capture, consent banner, hero defaults, FAQ defaults.

**Data modules:** `home-content` (shape preserved — overlay paths intact), `about-content`,
`services-content`, `pricing-content`, `products-content`, `roles`, `niches` (11 niches → 44
pages), `guides` (6 long-form guides, now 1.6–2.5).

**Quiz / estimate copy** — the real source is `libraries/forms-schema/src/{quiz,estimate}-configs`,
NOT the generated JSON. Edited there and ran `bun run forms:generate`, which re-vendors into
`sites/leadcarvan/src/generated/` **and** `services/App-Shell/.../resources/forms/`. These
configs are Lead Caravan-only, so no other consumer is affected. `forms:check` verifies sync.

**Pages:** every customer-facing route — marketing, funnel, commerce, auth, careers, resources,
site-map, 404, the `/templates/*` family (one shared file → 33 pages), and the two new
`/lead-gen/*` pages that appeared mid-task.

**Legal:** 28 "What this means" summaries added above clauses on `/terms` (12), `/privacy` (10),
`/cookies` (6). Operative text is **untouched**. New `.legal-plain` style in `public/styles.css`.

**SEO:** titles, meta descriptions, and JSON-LD `description`/`serviceType` simplified. Verified
by grep, not the page scorer — the scorer strips `<head>`, so SEO text is invisible to it.

**Tests updated, not deleted:** 13 tests asserted the retired vocabulary
("qualification", "CRM handoff", "Request a funnel audit"). Each was rewritten to guard the
SAME intent in the new wording — see the comment in `messaging-contract.test.ts`. One test
caught a genuine bug: the home footer's `aria-label`s still said "Legal"/"Get in touch" while
the visible headings had moved to "Rules"/"Talk to us". Fixed in the component.

## Known exemptions — do not chase these numbers

- **`/terms`, `/privacy`, `/cookies`** (mean 5.78) — operative text stays verbatim by the
  user's decision. The plain-language summaries are the readability win; the clauses cannot
  move without changing legal meaning.
- **Internal galleries** (mean 4.23) — `/animations`, `/masking`, `/icons`, `/backgrounds`
  etc. are CSS/design documentation. Prose was rewritten, but text like `rotateY`,
  `--lc-pointer-x`, `mask-composite`, and token names cannot be simplified.
- **`/icons`** specifically — a GENERATED index of icon names, component names, and file
  paths. After excluding code blocks it has ~600 "words", nearly all identifiers. Its grade
  is not meaningful. Do not tune it.
- **Tier names** (Starter / Growth / Scale / Enterprise) kept as product proper nouns.
  Renaming them is a commercial decision, not a copy edit.

## Scorer note

`scripts/score-pages.mjs` excludes `<code>`/`<pre>`: the icon and image galleries render
escaped SVG markup and asset paths as documentation, and scoring `stroke-linejoin` at a
reading level is noise, not signal. It does NOT exclude anything else, and the PROPER
exemption list in `fk.mjs` was deliberately kept small (brand + unavoidable acronyms + two
tier names) — padding it would make the metric lie.

## Remaining

- Deeper gallery prose (~40 units in `masking`/`animations`) is interleaved with inline
  `<code>`, so it is not contiguous in source and needs hand-editing rather than scripted
  replacement.
- A handful of customer pages sit at 3.0–5.6 (worst: `security` 5.58, `checkout-packages`
  5.21, `help` 5.17). Re-run the scorer for the live list.
- CTA strings got longer ("Request a funnel audit" → "Get a free look at your leads") and
  that button renders in header, footer, and page bands — **check wrapping on narrow
  viewports before shipping.**
