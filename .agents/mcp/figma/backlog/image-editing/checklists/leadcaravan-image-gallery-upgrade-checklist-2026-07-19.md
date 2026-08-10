# Lead Caravan `/image-gallery` — Upgrade Checklist

Last updated: 2026-07-20
Status: IMPLEMENTED (2026-07-20) — Phases 1a/1c, 2, 3, 5 done and verified against a real build in
headless Chromium. Phase 1b (wiring the 12 orphan assets into real pages) stays `[!]` owner-gated:
that is a product decision about shipping artwork, not a gallery upgrade. Phase 4 held as scoped-out.
Committed as `b901cea70` on `feature/chat-projects-membership-gate` (not pushed), on Benjamin's call,
to survive the concurrent-agent `git reset --hard` hazard in this checkout.

> **Scope note on that commit:** `image-gallery.astro`, `build-icon-index.mjs`, and both generated
> data files turned out to be **untracked at HEAD** — the icon and sitemap index generators had
> never been committed (HEAD's `package.json` has no `icons:index` script). The commit therefore
> also lands pre-existing uncommitted work from this shared checkout, including the concurrent
> `resolveChrome("gallery")` wiring, preserved verbatim. Stated plainly in the commit message.

> **Concurrency note (2026-07-20):** `image-gallery.astro` was modified by another agent mid-task
> (the `resolveChrome("gallery")` header/footer wiring landed between the read and the rewrite).
> That change was preserved verbatim in the rewrite. Re-read before editing this file.
Target file: `sites/leadcarvan/src/pages/image-gallery.astro` (506 lines)
Siblings: `/section-gallery`, `/hero-sections`, `/header-variants`, `/footer-gallery`, `/pop-ups`, `/icons`, `/backgrounds`
Precedent to copy: `scripts/build-icon-index.mjs` → `src/data/icon-index.generated.ts` → `/icons` (wired as `bun run icons:index`)
Not to be confused with: `leadcaravan-product-gallery-checklist-2026-07-10.md` (that one is `/products`, the offer catalog — COMPLETE, unrelated)

Skills in scope: `sites-graphics` (asset authoring/wiring), `sites-design-system` (vendored tokens — never `@import design_system/**`), `sites-images` (raster population), `accessibility`.

## Status Key

| Status | Meaning |
| --- | --- |
| `[ ]` | Open, not implemented or not decided. |
| `[~]` | Partial — some evidence exists but a named lane remains open. |
| `[!]` | Blocked / awaiting a named owner decision. |
| `[x]` | Complete with evidence attached. |

## Ground truth captured 2026-07-19

Verified by serving `dist/` on localhost:8791 and screenshotting both themes in headless Chromium
(Playwright 1.61, chromium-1232), plus `rg` over `src/`:

- All 17 image assets under `public/assets/` are listed on the page; nothing is missing from the
  inventory, and every `<img>` loads (0 4xx). The "blank product tiles" seen in a first fullPage
  screenshot was a **lazy-load artifact**, not a bug — scrolling the page first renders all six.
- Both themes render correctly (light = blue brand, dark = red brand); the in-file
  `prefers-color-scheme` palettes work.
- **The page's core claim is false for 12 of 17 assets** (see Phase 1).

## Phase 1 — Truth: the `usedOn` / `pairsWith` claims are wrong (HIGHEST VALUE)

The page's own header comment says it "doubles as living documentation of the site's image
inventory" and its source comment instructs: *"Keep `usedOn` honest: name where the file is
actually wired."* It is not honest today. `rg` over `src/` (excluding the gallery itself and the
generated icon index) shows:

| Asset group | Page claims | Reality |
| --- | --- | --- |
| 6× `products/*.svg` | "Pairs with /launch-kit, /products, /services, /pricing, /contact, /booking, /webinar, /vsl, /tools, /quiz/*, /estimate/*" | **5 of 6 used nowhere.** Only `webinar-training.svg` ships — and on `/videos`, not `/webinar` or `/vsl`. |
| 6× `avatars/avatar-*.svg` | "proof cards, attributions, team spots" | **All 6 used nowhere** on the real site. |
| `logo.svg`, `favicon.svg`, `social-preview.jpg`, `hero-pattern.svg` | header / `<link rel=icon>` / OG meta / hero backdrop | Correct. |

So 12 of 17 assets are **orphans the gallery presents as shipped**. Two ways to close this, and the
plan must pick one — they are not mutually exclusive:

- [x] **1a. Make usage grepped, not asserted.** Done. `usedOn`/`pairsWith` are gone. Each tile now
      renders a **Referenced by** row listing the real files from the sweep, or "Nothing. This file
      ships to the server and is loaded by no page." Assets with zero usages carry a **Not wired**
      badge, and the page header states the count (12 of 16). Evidence: built
      `dist/image-gallery.html` contains 13 `Not wired` strings (12 badges + the summary note).
- [!] **1b. Actually wire the orphans** — owner call: Benjamin. Unchanged and deliberately not
      attempted: shipping the six product illustrations into offer-card slots and the six avatars
      into proof cards is a product/design decision, not a gallery upgrade. The gallery now states
      the situation plainly instead of hiding it, which is the whole prerequisite for making that
      call.
- [x] **1c. Fix the one specific mis-claim.** Superseded by 1a and stronger than planned: the sweep
      shows `webinar-training.svg` is used on **no** page — `/videos` only mentions its path inside
      a `<code>` block as prose, it never renders the file. The old caption ("/webinar, /vsl") and
      my own first-pass correction ("/videos") were both wrong; the generated row says "Nothing."

## Phase 2 — Generate the inventory instead of hand-typing it

The three arrays (`BRAND_ASSETS`, `AVATARS`, `PRODUCT_IMAGES`) plus one hardcoded `hero-pattern`
tile are hand-maintained, and the group count is literally `BRAND_ASSETS.length + 1` — a smell that
proves the hardcoded tile escaped the model. The site already has this exact pattern solved twice
(`build-icon-index.mjs`, `build-sitemap-index.mjs`).

**Architectural call — extend the existing generator, do not add a second sweep.**
`build-icon-index.mjs` *already* walks `public/**/*.svg` and already records `usedIn` per file
(that's why every asset above shows `icon-index.generated.ts` as a "usage"). A new
`build-image-index.mjs` would re-walk the same tree with the same logic. Instead:

- [x] Extended `scripts/build-icon-index.mjs` with a third pass emitting
      `fileAssets: { path, ext, kind, isImage, width, height, bytes, title, themeAware, usedIn,
      shownIn }` over **all** of `public/assets/`. Dimensions are parsed from SVG attrs/viewBox and
      from PNG IHDR / JPEG SOFn headers, so `social-preview.jpg` is covered by the same source of
      truth. Referrers include `public/*.css|js` — that's how `hero-pattern.svg` is found, since
      `styles.css` reaches for it via a relative `url()`.
- [x] `usedIn` vs `shownIn` split: design-reference pages *display* specimens, which is not the same
      as an asset being wired. A curated `REFERENCE_PAGES` set routes those into `shownIn` so they
      can't inflate real usage. Curated rather than derived from `noindex`, which also covers
      login/cart/checkout — ordinary product surfaces.
- [x] Prose split into `src/data/image-gallery-copy.ts` (name, group, blurb, alt, `intendedFor`),
      joined on `path`. An asset with no entry still renders — uncaptioned and flagged — so silence
      reads as an omission, not as a missing asset. Nothing in that file may assert usage;
      `intendedFor` is explicitly labelled "Drawn for" and sits next to the grepped truth.
- [x] Rewrote `image-gallery.astro` to render from the joined index. The hardcoded `hero-pattern`
      tile and the `BRAND_ASSETS.length + 1` count are gone; groups, counts, per-group weight, and
      the path glob are all derived. `renderAs: "tile"` keeps the pattern previewing as it repeats.
- [x] Added `bun run assets:index` as an alias for the same script (`package.json`). No README rows
      referenced the generator or this page, so nothing else needed updating; the header comments in
      both `image-gallery.astro` and `build-icon-index.mjs` now state the /icons boundary.
- [x] Regenerated `src/data/sitemap-page-index.generated.ts` (`bun run sitemap:index`), since the
      page's headline/subheadline feed it.

> **Trap found while wiring this, worth keeping:** the first regeneration reported **0 orphans**.
> `image-gallery-copy.ts` names every asset path in order to caption it, so the sweep counted the
> caption file itself as a usage and marked all 12 orphans as wired — silently restoring the exact
> lie the sweep exists to catch. It is now in the generator's `EXCLUDED` set alongside
> `pages/icons.astro` and the generated index. Any future file that enumerates asset paths needs the
> same treatment.

**Boundary between `/icons` and `/image-gallery`** (state it in both pages' header comments):
`/icons` = **inline SVG icon markup** pasted in source, deduped by markup.
`/image-gallery` = **shipped files** under `public/assets/`, with inventory metadata (weight,
dimensions, alt, real usage). One generator, two views.

## Phase 3 — Make it a usable reference tool (small, real wins)

- [x] **Copy-path button per tile.** Added, progressively enhanced: inert markup until the script
      runs, the path stays selectable either way. On failure (insecure origin, denied permission, no
      Clipboard API) it *selects* the path and says so rather than reporting nothing. Success is
      announced through an `aria-live="polite"` status region. Verified in Chromium: clipboard reads
      back `/assets/favicon.svg`, label flips to "Copied", live region reads
      "Copied /assets/favicon.svg", button is focusable.
      The site had no screen-reader-only utility class (`.visually-hidden` doesn't exist; ChatWidget
      scopes its own `.lc-chat__sr-only`), so the page scopes `.ig-sr` the same way.
- [x] **Fixed the path word-break** — `overflow-wrap: anywhere` replaces `word-break: break-all`,
      which was chopping `avatar-route.svg` mid-token.
- [x] **File weight + real dimensions shown** on every tile (`640×420 · SVG · 2.0 KB · theme-aware`),
      plus per-group and whole-inventory totals in the header stat row (16 images, 182 KB).
      `theme-aware` is derived from the file actually containing a `prefers-color-scheme` block.
- [x] **Alt text surfaced** as its own labelled row, so weak alt text is reviewable. Assets with no
      authored alt say so explicitly and name the file to fix it in.
- [x] **Dual light/dark swatch per tile.** Each specimen renders twice in adjacent frames, each
      forcing its own `color-scheme`, tagged LIGHT / DARK. **This immediately earned its keep:** it
      exposes that the product illustrations' dark palette is close to unreadable — `#18181b` panel
      on `#101012` background with dark-red cells — a defect that was invisible while you could only
      ever see one theme at a time. Logged below as follow-up, not fixed here.
- [x] **Fixed the letterboxed frames** — `aspect-ratio: 4 / 3` with `max-height: 100%` replaces the
      `min-height: 11rem` flex box, so tiles no longer read as mostly-empty panels.

### Follow-up this surfaced (not in the original plan)

- [x] **Fixed the six product illustrations' dark palette** (2026-07-20). All six shared a
      byte-identical `<style>` block, so one edit covered them. Measured before → after:

      | Check | Before | After |
      | --- | --- | --- |
      | border vs bg (structure lines) | 1.82 | **3.60** |
      | soft@0.55 on panel (highlights) | 1.46 | **3.60** |
      | soft@0.35 on bg (decor dots) | 1.22 | **2.38** |
      | primary vs bg | 3.96 | **5.54** |
      | strong vs panel ($1 text) | 5.03 | **7.04** |
      | panel vs bg | 1.07 | 1.27 |

      **The measurement corrected the diagnosis twice, and that's the reusable lesson.** First, the
      *light* palette scores just as badly on panel-vs-bg (1.09) and border-vs-bg (1.31) while
      looking fine — this illustration style deliberately leans on the border for the boundary, so
      "panel vs bg" was never the defect and is left low on purpose. Second, the real regression was
      the `soft` token's *role*: in light it's a pale tint (`#93c5fd`) that sits lighter than the
      white panel; in dark it had been set to a **darker** red (`#b20710`) than the surface it fills,
      which is what collapsed the detail into mud. Dark now mirrors light's structure — pale fill
      (`#ffb3b8`) plus one saturated highlight (`primary`) — rather than inverting it.
      Verified by eye against the light half in the paired swatches, on two different drawings.

- [!] Residual: the composited cells read as a warm mauve rather than clearly red, because a pale
      tint at 0.5 alpha over a neutral dark panel desaturates. Fixing that properly means changing
      per-file `fill-opacity` values across six different drawings; not worth it unless Phase 1b
      ships these. Legibility — the actual defect — is resolved.

## Phase 4 — Explicitly NOT doing (scoped out, do not add)

Recorded so this doesn't get re-proposed as "missing":

- **Lightbox / zoom.** 16 assets, all vector, all legible at tile size. Cost > value.
- **Search / filter / tag facets.** Three groups of ≤6. The existing jump index is sufficient
  until the inventory grows past ~40 assets.
- **Reveal-on-scroll / motion choreography.** This is a `noindex` internal design reference; the
  site's `[data-reveal]` engine exists but adding motion here buys nothing and adds a
  reduced-motion surface to maintain (see `sites-animation`).
- **Real photography.** The "never fake a photo" rule is correct and should stay; sourcing licensed
  imagery is a separate `sites-images` lane, not an upgrade to this page.

## Phase 5 — Verify

- [x] `bun run assets:index` regenerates cleanly: "49 unique inline icons (134 usage sites), 15 svg
      assets, 18 file assets (12 images wired nowhere)".
- [x] `bun run build` green — "127 page(s) built in 12.55s, Complete!". Asset count reconciles:
      `find public/assets -type f` = 18, and `dist/image-gallery.html` renders 18 `.ig-tile` /
      16 `.ig-swatches` (18 files − 2 non-images) / 19 `data-copy-path` (18 buttons + the selector
      in the inlined script).
- [x] `bun run check-types`: **9 errors, zero in anything this work touched.** All pre-existing, in
      `CheckoutShell.astro` (3), `DynamicForm.astro` (2), `pricing.astro` (3), `chrome.test.ts` (1).
- [x] Headless-Chromium check against the built `dist/` served on localhost, full-page scrolled
      first. **31 images, 0 broken, in both light and dark** — before *and* after scrolling back to
      top. Re-confirmed deliberately: an earlier run reported 18 broken images, which was a race in
      the check script itself, the same class of phantom as the lazy-load one below.
- [x] Both themes screenshotted; every tile renders in both. Mobile (390×844) checked too.
- [x] Horizontal overflow: **0 px** at 1440 and at 390.
- [x] Copy button: keyboard-focusable, `:focus-visible` styled, announced via `role="status"`, and
      clipboard content verified by reading it back.
- [x] No `@import` of `design_system/**` introduced; all styling is page-scoped CSS on existing
      `--lead-site-*` vendored tokens.
- [x] **`/icons` not regressed** — it consumes the same generator, so it was checked too: 53 SVGs,
      16 asset tiles, 0 broken images, no console/page errors. `assetIcons` kept its original shape
      deliberately; `fileAssets` is additive.
- [x] Header stat reads **"Image weight — 153 KB"**, images only. It briefly said "Total weight —
      182 KB", which folded the webfont and analytics shim into a number sitting between two
      image-scoped stats — a small misrepresentation of the inventory on the one page whose entire
      argument is that it doesn't do that.

> **Phantom-bug warning, keep this:** `loading="lazy"` tiles screenshot **blank** unless the page is
> scrolled through first. During the 2026-07-19 survey this made all six product illustrations look
> broken when they were fine. Any Playwright check against this page must scroll before asserting.

## Files changed (2026-07-20)

| File | Change |
| --- | --- |
| `sites/leadcarvan/scripts/build-icon-index.mjs` | Third pass: full `public/assets/` file inventory with dimensions, weight, `usedIn`/`shownIn`. `EXCLUDED` widened. |
| `sites/leadcarvan/src/data/icon-index.generated.ts` | Regenerated — adds `FileAsset` / `fileAssets`. |
| `sites/leadcarvan/src/data/image-gallery-copy.ts` | **New.** Hand-authored prose, joined on `path`. |
| `sites/leadcarvan/src/pages/image-gallery.astro` | Rewritten to render from the joined index; paired swatches, copy buttons, grepped facts, orphan badges. Preserves the concurrent `resolveChrome` change. |
| `sites/leadcarvan/src/data/sitemap-page-index.generated.ts` | Regenerated. |
| `sites/leadcarvan/package.json` | `assets:index` alias. |

## Effort (actual)

Phases 1a/1c + 2 + 3 + 5 landed together in one pass — the generation work (Phase 2) turned out to
be the cheap way to do Phase 1, not a separate lane, because once usage is swept the honest captions
fall out for free. Phase 1b remains the only unbounded piece, and it is a product decision.
