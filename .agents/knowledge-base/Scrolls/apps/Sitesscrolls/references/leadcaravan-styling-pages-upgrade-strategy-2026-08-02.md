# Lead Caravan Styling Pages — Upgrade Strategy (2026-08-02)

How to make the 20-page design-reference lane materially better, in dependency order.

- Index: `sites/leadcarvan/STYLING_PAGES_INDEX.md`
- Evidence: `leadcaravan-styling-pages-report-2026-08-02.md` (this folder)
- Execution: `../checklists/leadcaravan-styling-pages-upgrade-2026-08-02.md`

## The core problem

The lane's stated purpose is to be the **truth** about how the site is styled. But
most of it is a *hand-maintained copy* of that truth. 6,041 of 14,106 lines are inline
CSS, and `backgrounds` + `masking` (1,962 lines) re-state values from
`public/styles.css` by hand, with correctness held together only by comments.

Nothing fails when a reference page and its source disagree. That is the single
structural weakness, and it is what makes the lane decay: every `styles.css` edit
silently ages `/backgrounds`, and no build, test, or CI check notices.

**Everything else in this strategy is downstream of that.** Polish applied to a page
that can silently go wrong buys less than making it unable to go wrong.

### The pattern to copy already exists in this repo

`/icons` cannot drift. It is generated from `src/data/icon-index.generated.ts` by
`bun run --cwd sites/leadcarvan icons:index`; changing it any other way does nothing.
`/image-gallery`, `/image-qa`, `/videos`, and `/design-lab` work the same way off
`src/data/**`. Five of twenty pages are already drift-proof by construction.

The strategy is not to invent a mechanism. It is to **push the Tier A pattern down
into Tier B and Tier C**, hardest cases first.

## Sequencing

Ordered so each phase makes the next cheaper. Do not reorder — Phase 1 is what stops
the later work from rotting.

### Phase 1 — Make the lane describe itself correctly (small, unblocks everything)

Cheap, purely factual, and it stops three documents from disagreeing about what the
lane even is.

- Fix `src/lib/chrome.ts:115-118`: the comment says "the 16 `noindex, follow` internal
  design references" and enumerates 16; 20 pages resolve `gallery`. Better still,
  stop enumerating in prose — point at `design-reference-links.ts`.
- Decide `/home-v2`'s membership. It resolves `gallery` chrome but is absent from the
  registry. Either add it (and accept it as a reference page) or give it its own
  bucket. Right now it is in the lane by accident of chrome.
- Regenerate `PAGES_INDEX.md`. It omits all 20 styling pages and claims 57 static
  files / ~74 built pages against an actual 95 `.astro` / 144 HTML.
- Link `STYLING_PAGES_INDEX.md` from `PAGES_INDEX.md`, `README.md`, and `INDEX.md`.

**Why first:** every later phase needs one agreed list of pages. Three counts in
circulation guarantees partial sweeps.

### Phase 2 — Close the drift hole (the highest-value work in this document)

Give the lane a way to *fail* when a reference stops matching its source.

The realistic mechanism, in ascending cost:

1. **Parity tests** (cheapest, biggest return). `sites/leadcarvan/src/*.test.ts`
   already runs in this site. Add assertions that reference pages match source:
   - every token named on `/backgrounds` and `/charts` exists in `public/tokens.css`;
   - every class a specimen page names in a source-pointer comment still exists in
     `public/styles.css`;
   - the registry in `design-reference-links.ts` and the `gallery` chrome bucket agree
     on membership (allowing the two documented exceptions);
   - **completeness**: where a page claims to show "every" variant of a component, its
     rendered set matches that component's prop union. `/footer-gallery` fails this
     today (12 of 14), and it was found by reading, not by tooling — which is exactly
     the point.
   This catches the failure mode directly and needs no refactor.

   > **Correction (2026-08-02, after wave 1).** Writing the tests is *not*
   > sufficient, and this document originally implied it was. `sites/leadcarvan`
   > is absent from the root `package.json` `workspaces` glob, has no `test`
   > script, and `.github/workflows/ci.yml` runs only `assets:check` for this
   > site — with the explicit comment "No CI job builds `sites/**`". All 18
   > `src/*.test.ts` files are therefore **manual-only**. A parity test nothing
   > executes detects nothing, so **wiring the site's tests into CI is part of
   > step 1, not a follow-up.** Until that lands, Phase 2.1 buys documentation,
   > not enforcement.
   >
   > **Resolved the same day.** `sites/leadcarvan/package.json` gained a `test`
   > script (`bun test src/`), the root gained `site:leadcarvan:test`, and
   > `.github/workflows/ci.yml` gained a blocking **"Standalone site tests
   > (leadcarvan)"** step in the `repo-indexes` job, beside the existing
   > `assets:check` gate. Guardrail entry updated in
   > `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md`.
   >
   > Two caveats that keep this honest. (1) **Coverage is partial**: ~73 of 179
   > files under `sites/leadcarvan/src` are untracked, so a fresh checkout runs
   > 9 of 19 test files (56 assertions) versus 19 files (243) on the working
   > tree. It strengthens as the lane is committed. (2) It does **not** run a
   > build, so it cannot catch rendered-output regressions — the two guards that
   > need a real `dist/` self-skip without one.
2. **Promote `backgrounds` and `masking` to Tier B.** Extract the hand-authored
   swatch markup into a local data array so the page renders from a list. Halves the
   surface a human must keep true, and is a prerequisite for (3).
3. **Promote the token-derived pages to Tier A.** `backgrounds`, `charts`, and `fonts`
   all document `tokens.css`. A generator that emits `src/data/token-index.generated.ts`
   — same shape as `icon-index.generated.ts` — makes all three regenerate rather than
   rot. This is the real fix; do it after (1) is green so the generator is verifiable.

**Why second:** it is the only phase that changes the lane's failure mode. After it,
polish stays polished.

### Phase 3 — Level up rigour to the standard the lane already sets

The lane already contains its own best practice; it just is not applied evenly. Do not
invent new standards — propagate the existing ones.

- **Reduced motion.** `/animations` handles both `no-preference` and `reduce` branches.
  Six pages honour it; `/pop-ups` — the overlay page — does not. Bring `/pop-ups`,
  `/chat-widgets`, `/surveys`, and `/calendars` up to the `/animations` standard.
- **`forced-colors` and `print`.** `/charts` is the only page handling either. Windows
  High Contrast silently breaks swatch-based pages; `/backgrounds`, `/masking`,
  `/icons`, and `/fonts` are exactly the pages where a forced-colors user sees
  nothing meaningful. Extend `/charts`' approach.
- **Live regions.** `/charts` is the only page using `aria-live`. The interactive
  specimens — `/surveys`, `/calendars`, `/carousels`, `/pop-ups` — change content on
  interaction and should announce it.
- **The one hardcoded colour.** `#b8860b` in `calendars.astro` is the lane's only
  genuine non-token colour. Replace with a token.

Deliberately *not* on this list, because they were checked and are correct: per-page
dark-mode CSS (theming is token-driven), JSON-LD on the 19 `noindex` pages, and the
`#fff`/`#000` mask channels in `/masking`.

### Phase 4 — Raise the reference quality itself

Only worth doing once Phases 1–2 stop the results from decaying.

- **Consolidate the scattered per-page checklists.** `animations` 16/18, `charts` 6/8,
  `carousels` 5/11, `image-gallery` 25/25, `design-reference-improvements` 10/10 —
  five documents, no index. Fold open rows into the per-page checklist and archive the
  green ones.
- **Give every page a "what this documents" header.** Tier A pages state their
  generator; Tier B/C pages mostly do not say what source they mirror. One line naming
  the file each page is the reference *for* makes staleness visible to a reader even
  without tooling.
- **Cross-link specimen → shipped.** `section-gallery` does this well ("where it
  ships"); most pages do not. A reference is more useful when it names the live page
  using the pattern.
- **Reduce inline CSS where a shared class already exists.** 43% of the lane is inline
  `<style>`. Much is legitimate specimen scaffolding — do **not** bulk-refactor. Treat
  this as opportunistic cleanup during other work, guided by the Phase 2 parity tests.

## Explicit non-goals

- **Do not bulk-convert inline `<style>` to shared classes.** Spot-checks showed the
  inline CSS is largely well-tokenized page-local scaffolding, and apparent
  redeclarations are scoped overrides (`hero-sections`) or comments (`backgrounds`).
  A sweep here would create risk and buy little.
- **Do not add a client-side framework.** The lane has zero `client:*` directives and
  is fully static. That is an asset — reference pages should not need hydration.
- **Do not restyle for its own sake.** `leadcaravan-saas-style-frontier-audit-2026-07-31.md`
  covers visual-trend adoption for the *marketing* surface. This lane's job is
  accuracy; a prettier `/backgrounds` that is wrong is worse than a plain one that is
  right.
- **Do not make these pages indexable.** The `noindex, follow` posture is deliberate
  and uniform.

## What "better" means here

The lane succeeds when a developer can trust it without checking the CSS. Testable
proxies, in priority order:

1. A `styles.css` or `tokens.css` change that invalidates a reference page **fails a
   check**. (Today: nothing fails.)
2. One list of styling pages exists, and every doc agrees with it. (Today: 16 / 18 / 20.)
3. Tier C is empty, and the three token-derived pages (`backgrounds`, `charts`,
   `fonts`) have reached Tier A. (Today: A=5, B=13, C=2.) `masking` documents CSS
   techniques rather than tokens, so it has no generated source to point at — Tier B
   is its correct end state.
5. No reference page claims coverage it does not have. (Today: `/footer-gallery`
   renders 12 of 14 `SiteFooter` variants while saying "every variant".)
4. Reduced-motion, `forced-colors`, and live-region handling match the `/animations`
   and `/charts` standard across all interactive and swatch pages.

## Cost estimate

| Phase | Scope | Tokens | Wall-clock |
| --- | --- | --- | --- |
| 1 | 4 doc/comment fixes, 1 regeneration | Light (<30k) | Quick, + one site build |
| 2.1 | Parity tests in `src/*.test.ts` | Moderate | Short |
| 2.2 | `backgrounds` + `masking` → Tier B | Moderate–Heavy | Short, + build |
| 2.3 | Token-index generator → Tier A | Heavy | Long |
| 3 | a11y/motion sweep, 8 pages | Moderate | Short per page |
| 4 | Checklist consolidation + headers | Moderate | Short |

Build/verify commands known-good on this host (from the existing lane checklists):

```bash
env ASTRO_TELEMETRY_DISABLED=1 BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp \
  NODE_OPTIONS=--max-old-space-size=4096 timeout 420 bun run --cwd sites/leadcarvan build
bun run --cwd sites/leadcarvan sitemap:index
bun run --cwd sites/leadcarvan assets:check
bun run --cwd sites/leadcarvan icons:index
```

Note: **rebuild = deploy.** The live site serves from `sites/leadcarvan/dist` via the
fallback container with a ≤60s cache. Edit `src/**` and `public/**`, never `dist/**`.
