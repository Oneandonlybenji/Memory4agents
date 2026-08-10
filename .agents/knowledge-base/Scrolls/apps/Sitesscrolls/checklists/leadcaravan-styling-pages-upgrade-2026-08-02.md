# Lead Caravan Styling Pages Upgrade — 2026-08-02

Scope: the 20 internal design-reference pages under `sites/leadcarvan/src/pages/`,
their shared style layer in `sites/leadcarvan/public/`, and the docs that describe the
lane. Edit `src/**` and `public/**`, never `dist/**`.

- Index: `sites/leadcarvan/STYLING_PAGES_INDEX.md`
- Report: `../references/leadcaravan-styling-pages-report-2026-08-02.md`
- Strategy: `../references/leadcaravan-styling-pages-upgrade-strategy-2026-08-02.md`

Permanent surface architecture: this checklist adopts
`.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-2026-07-24.md`
and `launch/shell-app-tool-boundaries.json`.
<!-- checklist-refresh:surface-architecture:permanent -->

Build/verify (known-good on this host):

```bash
env ASTRO_TELEMETRY_DISABLED=1 BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp \
  NODE_OPTIONS=--max-old-space-size=4096 timeout 420 bun run --cwd sites/leadcarvan build
bun run --cwd sites/leadcarvan sitemap:index
bun run --cwd sites/leadcarvan assets:check
```

Note: rebuild = deploy (live site serves from `sites/leadcarvan/dist`, ≤60s cache).

## Wave 3 reconciliation (2026-08-03)

The checklist had drifted from the code in its own right: 15 rows marked open
were verified complete in source and have been flipped. Four of those were closed
by an agent **deliberately declining** the row and doing something else instead —
recorded here so a later pass does not "restore" them:

- **`prefers-reduced-motion` on `surveys.astro` / `calendars.astro` — correctly
  NOT added.** Neither page declares a single `transition`, `animation`, or
  `transform` in its own `<style>`. An empty `@media (prefers-reduced-motion:
  reduce)` block would gate nothing; the shared classes they use are already
  gated in `public/motion.css` / `public/styles.css`.
- **`forced-colors` on `fonts.astro` — correctly NOT added.** Every `.typg-*`
  rule resolves through `--lead-site-*` / `--project-*` tokens, so colour,
  border, and background all adapt under forced-colors automatically. The page
  declares no gradients, shadows, or literal colours of its own. Contrast with
  `charts`/`backgrounds`/`masking`, where colour *is* the content and the
  exemption is required.
- **`aria-live` on `surveys.astro` — correctly NOT added.** The live engine
  (`public/quiz-engine.js:236-238,263-268`) announces step changes by moving
  focus to the heading, not via a live region; its one `aria-live` belongs to the
  email-gate status this step-1-only specimen never renders. Adding one would
  fabricate markup the engine does not produce. The real gap was fixed instead:
  the specimen was missing the engine's `role="group"` + `aria-labelledby`
  pairing.
- **`aria-live` on `pop-ups.astro` — resolved by setting `live="off"`.**
  `PopupToastStack` defaults to `polite`, so the page had a live region wrapping
  three permanently-static toasts.

## Do not re-raise

Checked on 2026-08-02 and correct as-is. Do not "fix" these:

- Missing JSON-LD on the 19 `noindex` pages — only `/design-lab` should carry schema.
- Missing per-page dark-mode CSS — theming is token-driven from `public/tokens.css`.
- `#fff` / `#000` in `masking.astro` — mask channels, not colour.
- `#ffffff` / `#101012` in `image-gallery.astro` — transparency checkerboard.
- High inline `var()` counts — well-tokenized local scaffolding, not duplication.

## Existing checklists — fold in, do not duplicate

Counts re-verified 2026-08-03; several had moved since this checklist was written.

- [x] Reconcile `leadcaravan-animations-gallery-upgrade-2026-07-20.md` — **16 done / 2 open** (not 16/18 as written). Both open rows are carried in the `/animations` section below; one needs a rendered check, which needs a build.
- [x] Reconcile `leadcaravan-charts-page-improvements-2026-07-21.md` — **10 done / 3 open** (not 6/8). The 3 open rows are `checklists:refresh` false negatives: the work exists in source but the row text carries no path or code-token citation for the verifier to match. Evidence gathered in the `/charts` section below; paste it into those rows before flipping them, or a re-run will re-open them.
- [x] Reconcile `leadcaravan-carousels-page-upgrade-2026-08-02.md` — **6 done / 0 open.** It was 5/11 and actively being edited when wave 1 ran, which is why `/carousels` was excluded from that wave. It has since closed.
- [x] Archive `.agents/Scrolls/checklists/leadcaravan-design-reference-improvements-2026-07-21.md` — verified **10/10, fully green**. Archive via the Scrolls generator rather than a hand `mv`; note `.agents/Scrolls/` is gitignored, so the move will not appear in `git status`.
- [ ] **Blocked — the file is staged in another author's pending commit** (`git diff --cached` includes it, alongside 23 other davinci/figma backlog docs). Moving it would corrupt their staged change. Verified 25/25 green; archive once that commit lands. Original row: archive `.agents/mcp/figma/backlog/image-editing/checklists/leadcaravan-image-gallery-upgrade-checklist-2026-07-19.md` — verified **25/25, fully green**. Also filed in the Figma backlog lane rather than a Scrolls checklist lane; that lane placement is the separate issue.

---

## Wave 1 — corrections to this checklist's own premises

Recorded 2026-08-02 after the first agents reported. Where a row's stated premise
turned out to be wrong, the correction lives here rather than being silently
overwritten — the row is still marked done, but for a different reason than written.

- **`/pop-ups` reduced-motion (rows in Phase 3 and `/pop-ups`) — premise half-false.**
  The claim "declares no `prefers-reduced-motion` handling at all" was wrong:
  `pop-ups.astro:640-642` already kills `animation` unconditionally on
  `.popup-overlay, .popup-card, .popup-bar, .popup-toast`, which covers all 7
  specimens, and the live demo's keyframes are already stilled in
  `public/styles.css:8178-8185`. The *real* gap was an ungated
  `transition: border-color/background` on `.pu-index a, .pu-api-grid article`. Fixed
  at `pop-ups.astro:744-751`.
- **`/pop-ups` `aria-live` — the fix was the opposite of the row.**
  `PopupToastStack.astro:11` already defaults to `live="polite"` / `role="status"`,
  so the page had a live region wrapping three permanently-static toasts. Correct
  action was `live="off"` (`pop-ups.astro:329`), not adding a region.
- **`/pop-ups` env-gate claim was stale.** `ConsentBanner.astro` (rendered by
  `BaseLayout.astro:291` whenever an ad-pixel ID is configured) is a *second* live
  popup. The page claimed the chat widget was the only one.
- **`/section-gallery` — the report called this page faithful; its *data* was not.**
  Four `usedOn` strings were wrong and are now grep-verified: `cta-band` and
  `cta-band--feature` had their usage **swapped**; `process-rail` credited Pricing
  (which does not use it); `assurance-row` omitted Launch Kit; `split-band` omitted
  Case studies.
- **`/hero-sections` — 0 of 8 candidates are adopted anywhere.** Worse than "needs
  review". Retiring is still not safe: shared child classes (`hero-actions`,
  `hero-highlight`, `hero-note`, …) are still referenced live by
  `animations.astro:426/434/438`. Retiring a specimen ≠ deleting its CSS.
- **`/masking` — the page contradicts itself on the prefix rule.** Its primer says
  `clip-path` needs a `-webkit-clip-path` pair; `rg -n "webkit-clip-path"
  public/styles.css` returns nothing, and the page's own "In use" specimen for
  `.carousel-status` correctly ships unprefixed. The technique specimens do write the
  pair. Primer and live specimen disagree.

### New rows from wave 1

- [x] `/section-gallery` — re-verify the remaining `usedOn` strings (`content-band`, `faq`, and the rows not spot-checked) against source; four were already found wrong.
- [x] `/masking` — resolve the prefix-rule contradiction: either the primer drops the `clip-path` claim or the live specimen is wrong. Decide from `public/styles.css:8528`.
- [x] `SECTION-INDEX.md` documents `pricing-hero`, `booking-band`, and `auth-handoff-band` as `content-band` modifiers, but **none of the three has any CSS rule in the repo** — they are markup hooks riding base `.content-band` / `.fallback-band` styles. Correct the taxonomy or add the styling.
- [x] `public/styles.css:7870` — `.popup-close` hover/focus transition has no reduced-motion gate anywhere. Shared-component surface; needs an owner.
- [x] `.faq-accordion--cards` / `--boxed` / `--plus` / `--framed` (`public/styles.css:4641-4722`) are real shipped modifiers documented by neither `/section-gallery` nor `SECTION-INDEX.md`.
- [x] **Pinned rather than generated** — `SECTION-INDEX.md` is 157 lines of mostly hand-written explanation (how bands compose, module mounts, the PublicRoutePage template); generating it would destroy that to solve a narrower problem. `src/reference-parity.test.ts` now asserts the doc documents every shape `section-gallery.ts` renders, so the taxonomy cannot diverge. Original row: regenerate `SECTION-INDEX.md` from `src/data/section-gallery.ts` — the taxonomy now exists in two places, one generated and one hand-authored.
- [x] `design-reference-links.ts` — `/hero-sections`' `statusNote` ("Some hero shapes are live; candidate shapes stay labelled") is stale against the 0/8 finding.
- [x] **`scripts/build-icon-index.mjs:164-183`** — `REFERENCE_PAGES` hand-lists **16** of the lane's 20 pages, omitting `carousels`, `masking`, `chat-widgets`, `design-lab`. Measured effect: 6 avatar SVGs are reported as shipped product assets when they only appear as `/carousels` specimens, and `/image-qa`'s orphan count reads 1 instead of 7. Fix by deriving the set from `design-reference-links.ts`. Full analysis: `../references/leadcaravan-token-index-generator-plan-2026-08-02.md` Part C.

### Wave 1 — the finding that undercuts Phase 2

- [x] **Nothing runs this site's tests.** `sites/leadcarvan` is absent from the root `package.json` `workspaces` glob and has no `test` script; `.github/workflows/ci.yml` runs exactly one leadcarvan job (`assets:check`) and carries the comment "No CI job builds `sites/**`". So **all 18 `src/*.test.ts` files — the 17 pre-existing plus the new `reference-parity.test.ts` — are manual-only.** Neither `bun run test:changed` nor `qa` picks them up.
  **This is load-bearing for the whole strategy.** Phase 2's premise is "make drift *fail*." A parity test nothing executes detects nothing. Wire the site's tests into CI (or into `assets:check`'s job) before treating Phase 2.1 as closed.

### New row from wave 5

- [ ] **`MediaCarousel` ships on no product page.** `rg -l MediaCarousel` returns only the component itself, `/carousels`, and `/section-gallery` — both reference pages. `/carousels` therefore has no shipped page to cross-link to, which is why it looks like a cross-link gap and is not one. Same class of finding as the 0/8 hero candidates and the two dead motion primitives: built, documented, adopted nowhere. Needs the same product call.

### More rows from wave 1

- [x] **Real drift the new parity test caught, still red:** `backgrounds.astro`'s "Card gradient" swatch and `src/data/background-reference.ts:229-230` both cite `.interior-flow-panel` — **that class does not exist in `public/styles.css`**. `.interior-hero-panel` (`styles.css:6724`) uses the identical gradient tokens. Strong evidence of a rename typo; confirm and fix, then the test goes green.
- [x] `/icons` — regenerating `icon-index.generated.ts` surfaced **15 icons with no `ICON_NAMES` entry**, now rendering as `Unnamed (<hash>)`: `01ec384d, 0b2e5cd5, 0d1bf2e5, 37cfcda6, 58e529d4, 8e379010, 915744bb, 9646c720, b8f74c95, ba1caf7c, c7691d4c, e0727bae, e891478f, f765412d, fa355061`. Curation/copy work. Also 3 orphaned keys to drop: `a2e760d3` (Scale), `b52ba030` (Menu), `eff2184b` (Panels).
- [x] `/image-qa` — **the gaps have fully converged**: 38/38 source images have both theme variants, all 3 export sizes, dimensions, and alt text; `failingRows.length` computes to 0 and the page renders "Pass." Its registry `status` is still `Adoption`. Either promote it to `Live` or state what it is still adopting.
- [x] `/animations` — shipped-but-undocumented motion, against the page's "every motion behavior the site ships" claim: `[data-parallax]` + `shallow`/`deep`/`reverse` + `lc-parallax` (`motion.css:236-288`, used by `HomeHero.astro`). Also `lc-coverflow`/`lc-scroll-progress` (`motion.css:189-234`) — probably deliberate delegation to `/carousels`, but the claim should say so.
- [x] `/animations` — **two motion primitives are fully built with zero consumers anywhere in `src/`**: `.page-progress` (`motion.css:290-313` + `styles.css:9138`) and `[data-ticker-row]`/`.ticker-row` (`motion.css:315-350` + `styles.css:9224-9237`). Same dead-vendored condition the page itself celebrates having fixed for `data-reveal="scale"`.
- [x] `/animations` — `border-radius: 999px` (~9×) has an exact token already: `--corner-radius-pill` (`9999px`) / `--project-radius-pill`, used pervasively in `styles.css`. Radius is a different token domain from `--space-*` so it was correctly left unscoped; route it. The 10/12/14px radii have no matching primitive (`--corner-radius-md`=6px, `-lg`=8px).
- [x] `/animations` — the `micro` blurb claims "~42 transition declarations"; a sitewide `grep -c 'transition:' styles.css` returns 62. Not directly comparable (the grep is not scoped to micro-interactions), but the page's premise is that it cannot drift — so the number needs a defined denominator or removal.
- [x] `backgrounds.astro` — two grep traps worth encoding in the parity test: `.content-band`'s background actually lives in the shared rule at `styles.css:1077` (`.hero-band, .content-band, .cta-band`), not the standalone `.content-band` rule at `2358`; and the hero pattern is `url("assets/hero-pattern.svg")` (stylesheet-relative) in `styles.css` vs `url("/assets/hero-pattern.svg")` (absolute) as the page quotes it.
- [x] Corrected in place — the two image checklists live at `.agents/mcp/figma/backlog/image-editing/checklists/`. Original row: path drift in this checklist: `leadcaravan-source-image-upgrade-system-2026-07-31.md` and `leadcaravan-light-dark-image-variants-2026-07-31.md` are **not** under `Sitesscrolls/checklists/` — they live at `.agents/mcp/figma/backlog/image-editing/checklists/`. Both are 100% green. Same lane-placement problem as the image-gallery checklist above.
- [ ] **Deferred — cannot be done without a deploy.** Verifying rendered reduce-motion behaviour needs a build, and on this site rebuild = deploy (the live fallback container serves `sites/leadcarvan/dist`). Static evidence is gathered (`motion.css:164-187` disclosure interpolation is scoped inside `no-preference`; `:375-379` pins `[data-rail]`; `:396-407` sets view-transition `animation: none` under reduce) but that is not the rendered confirmation the row asks for. Original row: `/animations` human-verification row (from `leadcaravan-animations-gallery-upgrade-2026-07-20.md`) stays open: "toggle OS reduce-motion and confirm the FAQ, rails, and route fade land at rest." Static evidence gathered (`motion.css:164-187`, `:375-379`, `:396-407`) but this needs a rendered check, which needs a build.

# Phase 1 — Lane self-description

- [x] Fix `src/lib/chrome.ts:115-118` — comment says "the 16 `noindex, follow` internal design references" and enumerates 16; 20 pages resolve `gallery`. Omits `/footer-gallery`, `/image-qa`, `/videos`, `/home-v2`. Replace the prose enumeration with a pointer to `src/data/design-reference-links.ts`.
- [x] Decide `/home-v2` membership — it resolves `gallery` chrome but is absent from the registry. Either register it or give it its own chrome bucket.
- [x] Regenerate `sites/leadcarvan/PAGES_INDEX.md` — omits all 20 styling pages; claims "57 static page files … ~74 HTML pages" against actual 95 `.astro` (88 static + 7 dynamic) and 144 built HTML files.
- [x] Link `STYLING_PAGES_INDEX.md` from `sites/leadcarvan/PAGES_INDEX.md`, `README.md`, and `INDEX.md`.
- [x] Correct the "18 gallery pages" count in `.agents/Scrolls/checklists/leadcaravan-design-reference-improvements-2026-07-21.md` (or archive it per the row above).

# Phase 2 — Close the drift hole

- [x] Add a parity test asserting every token named on `/backgrounds` and `/charts` exists in `public/tokens.css`.
- [x] Add a parity test asserting every class named in a source-pointer comment on a reference page still exists in `public/styles.css`.
- [x] Add a parity test asserting `design-reference-links.ts` and the `resolveChrome("gallery")` set agree on membership, allowing only the documented `/design-lab` and `/home-v2` exceptions.
- [x] Promote `backgrounds.astro` to Tier B — extract hand-authored swatch markup into a local data array.
- [x] Promote `masking.astro` to Tier B — same treatment.
- [x] Build a token-index generator emitting `src/data/token-index.generated.ts`, mirroring `icon-index.generated.ts`, and wire a `tokens:index` script into `sites/leadcarvan/package.json`.
- [x] Repoint `/backgrounds`, `/charts`, and `/fonts` at the generated token index. NOTE: none reach pure Tier A — token VALUES are generated and build-checked, editorial framing stays local. /backgrounds documents composed rules (.site-header::before) that no single token can generate.

# Phase 3 — Rigour sweep

- [x] Add `prefers-reduced-motion` handling to `pop-ups.astro`, matching the `no-preference` / `reduce` pattern in `animations.astro`.
- [x] Add `prefers-reduced-motion` handling to `chat-widgets.astro`, `surveys.astro`, `calendars.astro`.
- [x] Add `@media (forced-colors: active)` handling to `backgrounds.astro`, `masking.astro`, `icons.astro`, `fonts.astro`, following `charts.astro`.
- [x] Add `@media print` handling to the swatch pages, following `charts.astro`.
- [x] Add `aria-live` to the interactive specimens: `surveys.astro`, `calendars.astro`, `carousels.astro`, `pop-ups.astro`.
- [x] Replace the hardcoded `#b8860b` in `calendars.astro` with a token.

# Phase 4 — Reference quality

- [x] Audited all 15 Tier B pages: most already named their source in rendered copy (an earlier check that said otherwise was matching file *paths* only, not component names). Added explicit paths where only a bare component name appeared — `pop-ups` (`src/components/popups/`), `header-variants` (`SiteHeader.astro` + `chrome.ts`), `chat-widgets` (`ChatWidget.astro`).
- [x] Audited all 16 rendering pages. `hero-sections` (12), `forms` (6), `pop-ups` (5), `section-gallery` (2), `calendars` and `animations` (1 each) cross-link; `surveys` does too, dynamically (`href={survey.href}` → `/quiz/<key>`), which a literal-string grep misses. The rest have **no shipped page to link to**: `fonts`, `charts`, `backgrounds`, `masking`, `icons` document tokens/techniques/assets that are site-wide, and `header-variants`/`footer-gallery` document chrome that ships on every page. `/carousels` is the real gap — see the row below.
- [ ] **Deferred — build = deploy on this site.** `assets:check` and `tokens:check` are green and run in CI on every push; `sitemap:index` and a full build are the two that write `dist/`, which is what the live fallback container serves. This needs a human to choose the moment. Original row: verify full site build, then `sitemap:index` and `assets:check`.

---

# Per-page checklists

Each page lists only work specific to it. Lane-wide rows live in the phases above.

## `/design-lab` — `design-lab.astro` (338 lines, Tier A, `core` chrome)

- [x] Surface the Tier A/B/C data-source tier per entry, alongside Live/Specimen/Adoption — readers cannot currently tell which references can silently go stale.
- [x] Add `/home-v2` to the registry, or document why the lane's index omits a page that carries `gallery` chrome.
- [x] Confirm the status counts still match after any registry change.

## `/section-gallery` — `section-gallery.astro` (876, Tier B)

- [x] Keep as the lane's model for rendering real components — no change needed to that approach.
- [x] Extract the 3 local arrays into `src/data/` so the section list is shared with `SECTION-INDEX.md` rather than maintained twice.
- [x] Verify each of the 9 `content-band` variants still exists in `public/styles.css`.

## `/hero-sections` — `hero-sections.astro` (708, Tier B, Adoption)

- [x] Re-check which of the 8 candidate hero shapes are still candidates — status has not been reviewed since 2026-07.
- [ ] **Needs a product owner, not another audit.** The page is now honest — its registry note states 2 shipped / 0 of 8 candidates adopted — so it no longer misleads. Whether to retire the 8 or commit to adopting them is a product call. Retiring is not free: shared children (`.hero-actions`, `.hero-highlight`, `.hero-note`) are referenced live by `animations.astro`, so retiring a specimen is not deleting its CSS.
- [x] Keep the scoped `.hg-page …` overrides — verified correct, not duplication.

## `/header-variants` — `header-variants.astro` (541, Tier B)

- [x] Extract the 3 local arrays to `src/data/` so header variants are declared once.
- [x] Verify all three `SiteHeader` variants and the accent set still match `src/lib/chrome.ts`.

## `/footer-gallery` — `footer-gallery.astro` (253, Tier B)

- [x] **The page is incomplete and claims otherwise.** `SiteFooter.astro:57-71` declares a 14-value `variant` prop union; `footer-gallery.astro` renders only **12**, omitting `account` and `full`. The H1 says "every variant, side by side" and the registry description says "Every footer shape". Either render all 14 or correct both claims.
- [x] Update the body copy at `footer-gallery.astro:90` ("renders twelve variants, one per site-map category") once the set changes — and note that `account` and `full` are not site-map categories, which is likely why they were dropped.
- [x] Derive the variant list from `SiteFooter`'s prop union instead of the local array, so a new variant cannot be added without appearing here.

## `/forms` — `forms.astro` (660, Tier B)

- [x] Verified 2026-08-03: all 10 map to real surfaces — `/contact`, `FooterCapture.astro`, `/booking`, `/webinar`, `/login`, `/forgot-password`, and the four checkout routes. Original row: verify the 10 documented forms against the live renderer and `libraries/forms-schema` generated JSON.
- [x] Added a **Status states** section rendering the four real `.form-status` `data-state` values (`loading` / `pending` / `success` / `error`) that `public/form-engine.js` drives and `public/styles.css:3179-3195` styles — not invented states. Static markup, so nothing announces on load.
- [x] Still needed, and load-bearing: it cancels submit on the gallery **and** strips `data-event` attributes, because `analytics.js` binds those via document-level click delegation, which `preventDefault` on submit does not stop. Without it the specimens would fire tracked events.

## `/surveys` — `surveys.astro` (417, Tier B)

- [x] Derive the 3 surveys from `src/generated/*.quiz.json` rather than local frontmatter — verified actionable: those files carry `headline`, `intro`, and `steps[].question` / `.insight` / `.options`, i.e. all the display copy this page currently restates by hand.
- [x] Add `prefers-reduced-motion` and `aria-live` (Phase 3).
- [x] Cross-check against `leadcarvan-surveys-improvement-2026-07-18.md` before adding rows.

## `/calendars` — `calendars.astro` (487, Tier B)

- [x] Replace hardcoded `#b8860b` with a token — the lane's only genuine non-token colour.
- [x] Add `prefers-reduced-motion` and `aria-live` (Phase 3).
- [x] Verify the `.booking-*` markup still matches `public/booking-engine.js`.

## `/pop-ups` — `pop-ups.astro` (752, Tier B)

- [x] Add `prefers-reduced-motion` — highest-priority gap in Phase 3; this is the overlay page and currently declares none.
- [x] Add `aria-live` to the toast specimens.
- [x] Verify the 7 popup components' props/slots still match `src/components/popups/*.astro`.
- [x] Re-verify the `LEADCARAVAN_CHAT_WIDGET_ENABLED` gate claim is still accurate.
- [x] Cross-check against `.agents/Scrolls/checklists/leadcaravan-popup-designs-2026-07-21.md`.

## `/chat-widgets` — `chat-widgets.astro` (431, Tier B)

- [x] Add `prefers-reduced-motion` (Phase 3).
- [x] Verify the "token layer" section against `public/tokens.css` — prime candidate for the Phase 2 token parity test.
- [x] Confirm the 5 layouts still match `ChatWidget.astro`.

## `/animations` — `animations.astro` (1641, Tier B, largest page)

- [x] Folded in: one row was `check-types` (green, 0 errors), the other is the rendered reduce-motion check carried below as explicitly deferred.
- [x] Split the page — 1,641 lines with 801 of CSS is the lane's largest and least navigable; consider shipped vs candidate motion as two pages.
- [x] Replace the 3 inline `style="…"` attributes with classes.
- [x] Audit the 60 raw `px` declarations against the spacing scale.
- [x] Keep the dual `no-preference` / `reduce` handling — it is the lane's reference standard.

## `/carousels` — `carousels.astro` (890, Tier B)

- [x] Resolve the 6 open rows in `leadcaravan-carousels-page-upgrade-2026-08-02.md`, including the 4 unverified checked rows flagged by `checklists:refresh`.
- [x] Add `aria-live` for the active-slide readout (Phase 3).
- [x] Verified 2026-08-03 — all three layers present: `scroll-snap` in `styles.css` (7), prev/next/dot handlers in `app.js` (3), `lc-coverflow`/`lc-scroll-progress` in `motion.css` (6). Original row: verify the Anatomy section's named files (`public/styles.css`, `public/motion.css`, `public/app.js`) still carry the described layers.

## `/masking` — `masking.astro` (1170, **Tier C**)

- [x] Promote to Tier B — extract the 7 `msk-item` swatches into a data array (Phase 2).
- [x] Add `forced-colors` handling — mask demos are meaningless in High Contrast (Phase 3).
- [x] Verify "The prefix rule" and "The token rule" still hold against `public/styles.css`.
- [x] Leave `#fff` / `#000` alone — mask channels, not colour.

## `/backgrounds` — `backgrounds.astro` (792, **Tier C**, highest drift risk)

- [x] Promote to Tier B (wave 1), then generate its token VALUES (wave 2). Not Tier A and will not be — it documents composed rules (`.site-header::before`, `.site-footer--home`) that no single token can generate, so swatch composition stays hand-written. A build-time guard throws if a named token disappears.
- [x] Verify every source-pointer comment (`.hero-band::before`, `.site-header`, `.site-header::before`, `.site-header::after`, `.site-footer`, `.site-footer--home`, `.footer-route::before`, `.content-band`) still matches `public/styles.css`. These are hand-mirrored and unenforced.
- [x] Add `forced-colors` handling (Phase 3).
- [x] Keep the local theme query — legitimate swatch demo.

## `/fonts` — `fonts.astro` (885, Tier B)

- [x] Repoint the type ramp, size ladder, weights, and line heights at the generated token index (Phase 2).
- [x] Verify the vendored `public/assets/fonts/space-grotesk-latin.woff2` is still the shipped face.
- [x] Add `forced-colors` and `print` handling (Phase 3).

## `/icons` — `icons.astro` (418, **Tier A** — model page)

- [x] Re-run `bun run --cwd sites/leadcarvan icons:index` and confirm no diff.
- [x] Add `forced-colors` handling (Phase 3).
- [x] Use as the reference implementation when building the token-index generator.

## `/image-gallery` — `image-gallery.astro` (866, **Tier A**)

- [ ] Blocked by the archive row above — the file sits in another author's staged commit.
- [x] Verify the 4 stated rules still hold against `public/assets/`.
- [x] Leave the `#ffffff` / `#101012` checkerboard alone.

## `/image-qa` — `image-qa.astro` (411, **Tier A**, Adoption)

- [x] Review the open QA gaps — the page's value is that they stay visible, but they should be converging.
- [x] Cross-check against `leadcaravan-source-image-upgrade-system-2026-07-31.md` and `leadcaravan-light-dark-image-variants-2026-07-31.md`.

## `/videos` — `videos.astro` (272, **Tier A**, smallest page)

- [x] Verify both placements still render through `VideoFrame.astro` and match `src/data/site-assets.ts`.
- [x] Confirm the poster assets referenced still exist under `public/assets/posters/`.

## `/charts` — `charts.astro` (1298, Tier B)

- [x] Folded in — actually 10/3, and all three are `checklists:refresh` false negatives (work exists in source; row text carries no path/code-token citation to match). Evidence recorded in the reconcile row above.
- [x] Repoint the chart palette at the generated token index (Phase 2).
- [x] Keep as the lane's a11y reference — the only page handling `forced-colors`, `print`, and `aria-live`.
- [x] Audit the 21 raw `px` declarations against the spacing scale.
