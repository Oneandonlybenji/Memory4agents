# Lead Caravan Accountants Offer Page - 2026-07-31

Scope: add a Lead Caravan core-site landing page for accountants who want one-off lead-generation packages. Keep source under `sites/leadcarvan`, preserve the dirty worktree, and verify the static Astro route.

- [x] Confirm the owning source tree and page conventions for Lead Caravan.
- [x] Add the `/accountants` Astro offer page with token-driven styling, accessible structure, and one primary contact CTA.
- [x] Add the page to the public site map/discovery surface without hand-editing built `dist/`.
  - Evidence 2026-07-31: `sites/leadcarvan/src/pages/site-map.astro` includes `/accountants`; `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan build` regenerated `src/data/sitemap-page-index.generated.ts`, `src/data/icon-index.generated.ts`, and `public/sitemap.xml`. Readback found `https://leadcaravan.com/accountants` in `public/sitemap.xml`.
- [x] Run focused Lead Caravan static checks and record the result.
  - Evidence 2026-07-31: `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan check-types` exited 0 with 0 errors, 0 warnings, and 11 hints from existing files. `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan build` exited 0, built 144 pages, and rendered `/accountants.html`. `git diff --check` passed for the changed Lead Caravan source/generated files and this checklist. `bun run --cwd sites/leadcarvan dev` started at `http://localhost:4324/`; `curl --max-time 8 --include --silent --show-error http://localhost:4324/accountants` returned HTTP 200.

## Follow-up - Section Order And Missing Blocks

- [x] Reorder `/accountants` sections to hero, how it works, what gets built, why this exists, pricing, about, FAQ, then testimonials.
  - Evidence 2026-07-31: source readback in `sites/leadcarvan/src/pages/accountants.astro` shows Hero at line 226, How it runs at 280, What gets built at 311, Why this exists at 332, Pricing at 351, About at 396, FAQ at 415, and Testimonials at 434.
- [x] Add the missing pricing, about, FAQ, and testimonials content without inventing outcome claims.
  - Evidence 2026-07-31: added pricing notes, about points, FAQ data/schema, and a proof-aware testimonials section that does not fabricate client quotes or outcome claims.
- [x] Run focused Lead Caravan checks and local route proof after the reorder.
  - Evidence 2026-07-31: `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan build`, `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan check-types`, and scoped `git diff --check` exited 0. Fresh `bun run --cwd sites/leadcarvan dev` served `http://localhost:4324/accountants` with HTTP 200, and rendered HTML order positions increased from `For accountants` through `Testimonials will stay real`.

## Follow-up - Home V2 Styling

- [x] Audit the current `/home-v2` visual system and the `/accountants` page structure.
  - Evidence 2026-07-31: `home-v2.astro` owns the route-board hero, signal field, scroll meter, section chrome, route nav, animated cards, system strips, CTA runway, and reduced-motion branch; `/accountants` keeps the requested section order and existing one-off offer content.
- [x] Restyle `/accountants` with the Home V2 visual language while preserving the requested section order and accountant-specific CTA.
  - Evidence 2026-07-31: `sites/leadcarvan/src/pages/accountants.astro` now uses the V2 scroll meter, signal field, route-board hero, sticky route nav, section chrome, animated V2 cards, system strip, CTA runway, and reduced-motion branch while keeping the accountant package CTA at `/contact?offer=accountants-one-off`.
- [x] Run focused Lead Caravan checks and local route proof after the styling pass.
  - Evidence 2026-07-31: `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan build` exited 0, built 144 pages, and rendered `/accountants.html`; `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan check-types` exited 0 with 0 errors and the existing 11 hints. Scoped `git diff --check` exited 0, `rg -n "^\\s*@import" sites/leadcarvan/public` found no active imports, a restarted `bun run --cwd sites/leadcarvan dev` served `http://localhost:4324/accountants` with HTTP 200, and rendered/built HTML assertions found the V2 hooks plus the requested section order.

## Follow-up - Desktop And Mobile Spacing

- [x] Audit available browser tooling and responsive spacing risks on `/accountants`.
  - Evidence 2026-07-31: Node Playwright, Python Playwright, Chromium, Firefox, and `wkhtmltoimage` are unavailable in this checkout, so screenshot proof would require adding a browser dependency. Source audit found desktop deliverables grid placement and mobile card top padding as concrete spacing risks to fix.
- [x] Patch responsive spacing so desktop sections use the intended width and mobile cards do not retain desktop-only top gaps.
  - Evidence 2026-07-31: `sites/leadcarvan/src/pages/accountants.astro` now gives `.accountants-deliverables` full-section grid width, adds sticky-nav-safe `scroll-margin-top` for section headings across desktop/tablet/mobile, and reduces mobile card top padding after card indexes become inline.
- [x] Run focused Lead Caravan checks and rendered HTML/CSS assertions after the spacing patch.
  - Evidence 2026-07-31: `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan build` exited 0, built 144 pages, and rendered `/accountants.html`; `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan check-types` exited 0 with 0 errors and the existing 11 hints. Scoped `git diff --check` exited 0, `rg -n "^\\s*@import" sites/leadcarvan/public` found no active imports, the built `/_astro/accountants.*.css` contains the full-width deliverables grid, desktop/tablet/mobile scroll margins, and mobile card padding fix, and `http://localhost:4324/accountants` returned HTTP 200 with the V2 hooks and requested section order.

## Follow-up - Hero Redesign

- [x] Audit the current `/accountants` hero structure and Home V2 styling constraints.
- [x] Redesign the `/accountants` hero only while preserving the CTA, requested section order, reduced-motion branch, and V2 page system.
  - Evidence 2026-07-31: `sites/leadcarvan/src/pages/accountants.astro` now opens with `One accounting offer. / One launch-ready lead path.`, adds service-line tags, preserves the `/contact?offer=accountants-one-off` primary CTA, and replaces the generic route board with a ledger-style `Build sheet` board using the existing `data-v2-stop` and `data-v2-panel` hooks.
- [x] Run focused Lead Caravan checks and route/render assertions after the hero redesign.
  - Evidence 2026-07-31: `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan build` exited 0, built 144 pages, and emitted `/accountants.html`; `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan check-types` exited 0 with 0 errors and the existing 11 hints. Scoped `git diff --check` exited 0. A Node public-CSS scan found no active `@import`. Built HTML/CSS assertions passed for the redesigned hero hooks, section ID order, `.accountants-hero-board`, `.accountants-board-total`, `.accountants-board-ledger`, `.accountants-hero-tags`, the 64rem `grid-template-columns: 1fr` stack, and the compact hero diagram rule. Fresh Astro dev proof used `http://localhost:4322/accountants` after the existing `:4324` process served stale content; the route returned HTTP 200 and served hero assertions passed.

## Follow-up - Low Reading Grade Copy

- [x] Extract the visible `/accountants` page copy and identify long words, long sentences, and jargon that push the page above the requested reading level.
- [x] Rewrite the page copy in simple short lines while preserving the offer, one-off scope, honest proof rules, and primary accountant package CTA.
- [x] Run focused Lead Caravan checks plus a rendered-text readability assertion below grade 3.
  - Evidence 2026-07-31: `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan build` exited 0, built 144 pages, and emitted `/accountants.html`; `BUN_INSTALL=/tmp/bun BUN_TMPDIR=/tmp bun run --cwd sites/leadcarvan check-types` exited 0 with 0 errors and the existing 11 hints. Scoped `git diff --check` exited 0. Rendered `dist/accountants.html` copy assertions found `One offer.`, `One simple lead path.`, `Ask for a package`, `How it works`, and `Real quotes only.` and rejected stale complex lines. A block-aware Flesch-Kincaid check over the rendered `<main>` text returned `grade=-0.52`, `words=1049`, `sentences=223`, `avgWords=4.7`, and `avgSyllables=1.12`. A fresh direct Astro dev server at `http://127.0.0.1:4335/accountants` returned HTTP 200 and served the simple-copy assertions.
