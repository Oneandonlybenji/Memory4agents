# Lead Caravan Styling Pages — Content Report (2026-08-02)

What is actually on each of the 20 internal design-reference pages, read from source.
Index: `sites/leadcarvan/STYLING_PAGES_INDEX.md`.
Strategy: `leadcaravan-styling-pages-upgrade-strategy-2026-08-02.md` (this folder).

All facts below were extracted from `sites/leadcarvan/src/pages/*.astro`,
`src/lib/chrome.ts`, `src/data/**`, and `public/{tokens,styles,motion}.css`.

**Scope:** read from source only. No page was rendered, loaded, or screenshotted in
this pass, so this is a structural and correctness review — not a visual audit. A
rendered-appearance review of the lane is a separate pass (`runtime-prover` /
`webapp-testing`).

## Lane-level readback

- **20 pages, 14,106 lines, 6,041 of them inline `<style>`** — 43% of the lane is CSS
  written into the page rather than shared.
- **Chrome is uniform.** 19 resolve `gallery` (`full` header + `minimal` footer);
  `/design-lab` resolves `core`. No page hand-picks chrome any more — this was fixed
  on 2026-07-19 and has held.
- **`noindex` is uniform and correct.** All 19 gallery pages pass
  `robots="noindex, follow"`; none appear in `public/sitemap.xml`. `/design-lab` is
  the single indexable entry point and the only page carrying JSON-LD `schema`.
- **Theming is inherited, not re-declared.** `tokens.css:332/356/446` carry the dark
  and light layers; 18 of 20 pages correctly declare no theme CSS of their own.
- **No client-side framework anywhere.** Zero `client:*` directives across the lane.
  Seven pages carry a plain `<script>`; the rest are fully static.

## Per-page content

### Layout

**`/section-gallery`** — 876 lines (212 CSS). H1 "Section gallery — every reusable
section shape, in one place." 25 H2 / 17 H3. Renders 9 `content-band` variants plus
`split-band`, `niche-logos`, `cta-band`, `cta-band--feature`, `fallback-band`, and
`checkout-band`. Imports and renders the **real** `HomeHero`, `InteriorHero`,
`MediaCarousel`, and `FaqSection` components rather than mock-ups. Inline CSS scopes
shared classes under `.hg-*`-style wrappers via `is:global`, so specimens display
without leaking. The lane's most faithful page: it shows shipped components, not
reproductions.

**`/hero-sections`** — 708 lines (159 CSS). H1 "Hero sections — every above-the-fold
template, in one place." Ten hero shapes: the two shipped heroes (`HomeHero`,
`InteriorHero`) plus eight adoption candidates, each with demo copy. Redeclarations
of `.hero-band`, `.hero-centered`, `.hero-capture-copy` etc. are properly scoped
(`.hg-page .hg-item > .hero-band`, `.hg-page :is(...) > .hg-hero-h`) — override, not
duplication. Honours `prefers-reduced-motion`. Status `Adoption`: shipped vs candidate
shapes are labelled separately, which is the correct pattern for this lane.

### Forms

**`/forms`** — 660 lines (194 CSS). Ten forms — nine sharing `.lead-form` / `.field` /
`.form-*` classes plus the footer capture. Sections: contact inquiry, footer capture,
book a call, webinar registration, login, password recovery, checkout. Imports the
real `SmartFieldsPanel` and `FooterCapture`. One `<script>`.

**`/surveys`** — 417 lines (189 CSS). Three question-driven surveys sharing the
`.quiz-*` markup that `public/quiz-engine.js` draws. Uses `aria-disabled`. Imports
`SmartFieldsPanel`. Backed by the generated quiz JSON in `src/generated/`.

**`/calendars`** — 487 lines (176 CSS). Five sections: booking scheduler, "good fit",
"probably not a fit", add-to-calendar exports. Uses `aria-pressed` and `aria-disabled`.
Contains one hardcoded hex, `#b8860b` — the only non-token colour in the lane that
is not a mask/transparency demo.

**`/pop-ups`** — 752 lines (288 CSS). H1 "Pop-ups that sort people, not bug them."
Renders 7 real popup components (`PopupBanner`, `PopupDialog`, `PopupFrame`,
`PopupPanel`, `PopupSpecimen`, `PopupToast`, `PopupToastStack`) with prop variables
and named slots. Four bands: `pu-api`, `pu-live`, `pu-shipped`. Richest ARIA surface
in the lane (`aria-haspopup`, `aria-controls`, `aria-disabled`). Documents honestly
that the chat button is the only *live* pop-up, env-gated by
`LEADCARAVAN_CHAT_WIDGET_ENABLED`. **Declares no `prefers-reduced-motion`** despite
being the lane's overlay/transition page.

**`/chat-widgets`** — 431 lines (193 CSS). Five chat layouts from the real
`ChatWidget.astro` part, plus a "token layer" section mapping each frame to its
tokens. Static specimens deliberately avoid binding a second live singleton.

### Motion

**`/animations`** — 1,641 lines (801 CSS), the largest page in the lane. 18 H2 covering
13 named motion behaviours (reveal, stagger, ambient, pointer-glow, header-elevation,
micro, underline, disclosure, popups, skeleton, chat, rail, route), each rendered live
from the real primitives in `public/motion.css`. Part one = shipped motion; part two =
candidate collections. Eight `prefers-reduced-motion` references, including both
`no-preference` and `reduce` branches — the most rigorous motion handling in the lane.
Carries 3 inline `style="…"` attributes and 60 raw `px` declarations.

**`/carousels`** — 890 lines (451 CSS). Four specimens (real-page-use, coverflow,
peek strip, unenhanced baseline) plus an "Anatomy" section documenting the three
progressive-enhancement layers against `public/styles.css`, `public/motion.css`, and
`public/app.js` by name. Uses `aria-describedby`. Honours reduced motion. **Actively
being edited** — `leadcaravan-carousels-page-upgrade-2026-08-02.md` is open with 6
unverified rows, and the file grew 16 lines during this survey.

**`/masking`** — 1,170 lines (530 CSS). Nine H2: mask-vs-clip, gradient masks, image
& shape masks, compositing, clip paths, SVG-native masking, text/blend/utility masks,
and a "Before you ship a mask" section with "The prefix rule" and "The token rule".
Contains `#fff` / `#000` — legitimate mask-channel values, not colour. **Tier C**:
built as hand-authored swatch markup.

### Media

**`/image-gallery`** — 866 lines (378 CSS). Every image under `public/assets/` with
file paths, notes, and page ownership, driven by `icon-index.generated.ts` +
`image-gallery-copy.ts`. Four stated rules: absolute paths in markup, theme lives in
the file, never fake a photo, never assert usage. Declares a local theme query and
`#ffffff` / `#101012` — a transparency-checkerboard demo, legitimate.

**`/image-qa`** — 411 lines (187 CSS). One row per source image: copy coverage,
dimensions, theme behaviour, responsive exports. Table-shaped (`iqa-table-band`).
Status `Adoption` — it deliberately keeps QA gaps visible.

**`/videos`** — 272 lines (96 CSS), smallest page in the lane. Both video placements
rendered through the shared `VideoFrame` component, driven by `src/data/site-assets.ts`,
plus a "where video is linked from" section.

### Foundation

**`/backgrounds`** — 792 lines (411 CSS). Six sections: page & hero backdrops, header
& footer chrome, surface fills, accent & interactive, theme foundations. **Tier C and
the lane's highest drift risk**: swatches re-state values from `public/styles.css` by
hand. `backgrounds.astro:171` documents why — "a swatch `<div>` isn't the live
`.site-header` element, so it can't [inherit]". Each swatch carries a source-pointer
comment (`.site-header::before — category accent rule. Reads the SAME …`), which is
good discipline but is not enforced by anything.

**`/fonts`** — 885 lines (406 CSS). Seven sections: typefaces, type ramp, size ladder,
weights, line heights, where it's defined. Covers Space Grotesk display + Inter
body/UI. Font is vendored at `public/assets/fonts/space-grotesk-latin.woff2`.
Samples are drawn from the real token values.

**`/icons`** — 418 lines (151 CSS). Three sections: stroke icons, card brand marks,
standalone SVG assets. Generated from `src/data/icon-index.generated.ts` via
`bun run --cwd sites/leadcarvan icons:index`. States plainly that the site has no icon
pack — each icon is drawn where used. **The lane's model page**: cannot drift, because
regenerating is the only way to change it.

**`/header-variants`** — 541 lines (283 CSS). Three header shapes from the real
`SiteHeader` component, plus an `hv-accent-band` making the point that "accent is
separate from layout": `variant` decides which links render; niche/category decides
only the accent.

**`/footer-gallery`** — 253 lines (118 CSS). One `SiteFooter.astro` rendering twelve
variants, one per site-map category, side by side with the `variant="…"` label shown.
**Incomplete against its own claim:** `SiteFooter.astro:57-71` declares a *14*-value
`variant` prop union; this page renders 12, omitting `account` and `full`. The H1 says
"every variant, side by side" and the registry description says "Every footer shape".
The two omitted variants are not site-map categories, which likely explains the gap —
but the page does not say so. This is the clearest instance in the lane of a reference
asserting completeness it does not have.

### Proof

**`/design-lab`** — 338 lines (179 CSS). The lane's public index and only indexable
page. Renders `designReferenceLinks` grouped into the six categories with Live /
Specimen / Adoption counts and per-item "Used on" + "Status note". Carries JSON-LD.
The one page using `core` chrome.

**`/charts`** — 1,298 lines (639 CSS). Seven sections: chart palette, stat tiles, line,
bar, stacked bar, donut. Rendered with live site tokens (168 `var()` references — the
densest token usage in the lane). Best media-query coverage anywhere on the site:
`forced-colors: active`, `print`, two breakpoints, and `prefers-reduced-motion`. Only
page in the lane using `aria-live`. Copy deliberately avoids unsourced outcome claims.

## Cross-cutting observations

### Where the lane is genuinely strong

1. **Chrome, `noindex`, and theming are already systematised** — all three were
   one-off-per-page problems that have been fixed and have stayed fixed.
2. **Several pages render real components rather than reproductions** —
   `section-gallery`, `hero-sections`, `pop-ups`, `chat-widgets`, `forms`,
   `footer-gallery`, `header-variants`, `carousels`, `videos`. These cannot lie about
   what ships.
3. **Tier A pages are drift-proof by construction** (`icons`, `image-gallery`,
   `image-qa`, `videos`, `design-lab`).
4. **Honest labelling.** The Live / Specimen / Adoption vocabulary is applied
   consistently, and pages say when something is not live (`pop-ups` on the env gate,
   `hero-sections` on candidate shapes, `image-qa` on open gaps).

### Where it is weak

1. **The lane cannot describe itself consistently.** Four sources, three counts —
   `chrome.ts:115` says 16, `leadcaravan-design-reference-improvements-2026-07-21.md`
   says 18, the registry and the chrome bucket each say 20 (with differing membership).
2. **`PAGES_INDEX.md` omits the lane entirely** and its totals are stale: it claims 57
   static page files and ~74 built pages; actual is 95 `.astro` (88 static + 7 dynamic)
   building 144 HTML files.
3. **Tier C pages mirror values by hand** with nothing enforcing the mirror.
   `backgrounds` and `masking` are 1,962 lines of hand-maintained reference.
4. **At least one page overstates its own coverage.** `/footer-gallery` renders 12 of
   the 14 variants `SiteFooter.astro` declares while claiming "every variant". Nothing
   detects this, and the same class of gap could exist wherever a Tier B page
   hand-lists what it documents.
4. **Motion and a11y rigour is uneven, not absent.** `prefers-reduced-motion` appears
   on 6 pages; `charts` alone handles `forced-colors` and `print`; `charts` alone uses
   `aria-live`. `pop-ups` — the overlay page — declares no reduced-motion handling.
5. **Test coverage is incidental.** Only 5 test files touch the lane
   (`chat-widget`, `footer-ux`, `smart-fields`, `theme-toggle`, `chrome`), covering 7
   of 20 pages, and **none assert that a reference page still matches the source it
   documents**.
6. **Existing per-page checklists are scattered and partly stale** — `animations`
   (16/18), `charts` (6/8), `carousels` (5/11), `image-gallery` (25/25), plus
   `leadcaravan-design-reference-improvements-2026-07-21.md` (10/10) — with no index
   tying them to the lane.

### Non-findings (checked, then dismissed)

Recorded so they are not re-raised:

- **Missing JSON-LD on 19 pages** — correct. They are `noindex`; only `/design-lab`
  should carry schema.
- **Missing dark-mode CSS on 18 pages** — correct. Theming is token-driven from
  `tokens.css`; per-page theme CSS would be the defect.
- **High inline `var()` counts** — not duplication. Spot-checked `hero-sections` and
  `backgrounds`: apparent shared-class redeclarations are either properly scoped
  overrides or, in `backgrounds`, *comments* naming the source rule. High `var()`
  means well-tokenized local scaffolding.
- **`#fff` / `#000` in `masking`, `#ffffff` / `#101012` in `image-gallery`** — mask
  channels and a transparency checkerboard. Legitimate. `#b8860b` in `calendars` is
  the only real hardcoded colour.
