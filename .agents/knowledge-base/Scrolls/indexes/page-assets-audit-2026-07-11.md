# Page Asset Inventory Audit — 2026-07-11

Findings derived from the repo-wide page→asset index at `.agents/reports/frontend-and-design/PAGE_ASSET_INDEX_2026-07-11.md` (regen scripts in that report's `scripts-and-tools/`). Scope: static/media assets (image, video, font, icon, lottie) that live in `sites/`, `apps/`, and `tool/`, cross-referenced to the page/layout/component/**CSS** files that reference them. Operating plan: [page-assets-strategy](../strategies/page-assets-strategy-2026-07-11.md). Execution: [page-assets-checklist](../checklists/page-assets-checklist-2026-07-11.md).

**Read the inventory's caveats first.** "No literal reference" ≠ definitively unused — the matcher is basename-literal and misses dynamic/template-string/`import.meta.glob`/`<Image>`-import references. Every finding below is a **hypothesis to verify**, not a delete order. Excludes build output, QA-evidence dirs (`browser-proof/`, `scrolls/`), and template scaffolds (`_starter-template`, `micro-app-template`).

## Snapshot

| Area | Surfaces | Intentional assets | Referenced | No literal ref | Vendored/bundle |
| --- | ---: | ---: | ---: | ---: | ---: |
| sites/ | 6 | 183 | 53 | 130 | 0 |
| apps/ | 3 | 37 | 20 | 17 | 3 |
| tool/ | 3 | 0 | 0 | 0 | 230 |
| **Total** | **12** | **220** | **73** | **147** | **233** |

Of the 147 "no literal ref", **126 are one deliberate case** (yoursolarinfo placeholder diagrams, F1) — so the genuinely actionable orphan/dead surface is **~21 assets**.

> **Resolution status (2026-07-11):** the [checklist](../checklists/page-assets-checklist-2026-07-11.md) closed Lanes A & B — **30 dead/duplicate assets removed** (F2, F3, F4, F5, F6) and **F7 fixed** (yourhvacinfo OG rasterized). Post-cleanup re-run: sites no-ref **130→126** (the 126 = F1 art backlog only), apps no-ref **17→0**. **Every site except yoursolarinfo, and all apps, now have zero orphans.** Remaining: F1 (content-production track) and the F9 favicon gaps below.

## Findings

### F1 — yoursolarinfo: 126 placeholder diagram/media assets awaiting real art (severity: HIGH, but content not code)
`sites/yoursolarinfo` holds 156 intentional assets; only 30 render. `src/lib/site.mjs` → `isRealAsset()` **deliberately skips** everything under `/assets/diagrams/`, the lottie stubs, and the placeholder explainer videos ("auto-generated stencil SVGs … NOT final art, so we skip them rather than ship wireframes"). Only `/assets/sourced/*` plus `solar-rooftop-hero`, `social-preview`, `yoursolarinfo-logo` actually render.
- **This is an art-production backlog, not cleanup.** The site is shipping with structured CSS components (callouts, checklists, tables) carrying the visual load instead of these diagrams.
- 134 svg + 4 webm + a set of lottie stubs, organized by article slug (`article.<slug>.primary-diagram`, `.side-panel-visual`, `.table-support`, `.hero`, …) resolved in `primarySlotFor()`.
- **Verdict:** decide per-article — commission/produce real art (then it renders automatically via the slot registry) OR delete the stencils to stop implying coverage that isn't there.

### F2 — `src/public/` asset dirs are unreachable dead weight (severity: MEDIUM)
Next.js serves **only the app-root `public/`**; assets under `src/public/**` are never served.
- `apps/tech-app/src/public/avatars/*.svg` (6) — duplicate of `apps/tech-app/public/avatars/*.svg` (6); **neither is referenced** anywhere in `apps/tech-app/src`.
- `apps/app-shell-app/src/sandbox/src/public/avatars/*.svg` — duplicate of `src/sandbox/public/avatars/*.svg`.
- **Verdict:** the `src/public/**` copies are dead; delete them. The root-`public/` copies need F3's decision.

### F3 — tech-app ships 12 avatar SVGs, zero referenced (severity: MEDIUM)
`apps/tech-app` has 12 avatar SVGs (6 in `public/avatars/`, 6 duplicated in `src/public/avatars/`) and **not one is referenced** by any `.tsx/.ts/.css` in the app. Either avatars are rendered dynamically by a path this scan can't see, or the whole set is dead.
- **Verdict:** confirm whether tech-app renders avatars at all; if dynamic, document the wiring; if not, remove the set.

### F4 — app-shell-app carries 5 unused Next.js starter SVGs (severity: LOW, easy win)
`apps/app-shell-app/public/{file,globe,next,vercel,window}.svg` are the default `create-next-app` boilerplate icons, **none referenced**. Pure dead boilerplate.
- **Verdict:** delete.

### F5 — Two /sites logos exist but are not wired (severity: MEDIUM — possible missing-logo bug)
`sites/bookwithbenji/public/assets/logo.svg` and `sites/oneandonlybenji/public/assets/logo.svg` have **zero references** (no literal, no dynamic — grep of each site's `src` for `logo` is empty). Compare `sites/leadcarvan`, whose `logo.svg` is referenced by `SiteHeader.astro` + `SiteFooter.astro`.
- **This may mean the header/footer logo isn't rendering on those two sites**, not that the file is junk.
- **Verdict:** verify each site's header — wire the logo if it's supposed to show, else remove the file.

### F6 — Scattered single-asset orphan candidates (severity: LOW)
- `sites/bookwithbenji/public/assets/social-preview.jpg` — no literal ref (OG/social wiring may be dynamic; verify `BaseLayout`/site-config).
- `sites/keystroke-lock/public/assets/sourced/keystroke-lock-wordmark-white.png` — no ref (dark-variant wordmark; verify it's not needed for a dark surface).
- **Verdict:** verify OG/config wiring before removing.

### F7 — Inconsistent social-preview / OG asset conventions across sites (severity: LOW)
`sites/yourhvacinfo` ships `social-preview.svg`; every other site uses `social-preview.jpg`. Most platforms (Facebook/LinkedIn/Twitter) don't reliably render SVG OG images — yourhvacinfo's social card may not preview.
- **Verdict:** standardize on a raster (`.jpg`/`.png`) `social-preview` for OG across all sites.

### F8 — tool/ is 230 vendored imported-prototype assets, none first-party (severity: INFO)
All three `tool/` surfaces with assets (`game`, `roadmap`, `shell-apps`) contain **only** imported Figma-community prototype folders (`… (Community)/…`) — bundler-imported sprites/imports, not authored page art.
- **Verdict:** no action on the assets themselves. Optionally note these prototype trees as vendored (they inflate repo size and any future "asset" metric).

### F9 — Chrome-set audit: favicon gaps across sites (severity: LOW–MEDIUM; surfaced during cleanup)
Auditing each site's core chrome (favicon / logo / raster social-preview / brand font) against the `leadcarvan` template turned up favicon gaps not visible in the raw asset scan:

| Site | Favicon | Logo | Social-preview (raster) | Brand font |
|---|---|---|---|---|
| **leadcarvan** (template) | ✅ `favicon.svg` | ✅ real icon logo, self-theming, header+footer | ✅ real branded raster | ✅ self-hosted Space Grotesk |
| **bookwithbenji** | ✅ `favicon.svg` | ⬛ none by design (text `BW` mark) | ✅ via `booking-hero-v2.png` | ✅ Space Grotesk |
| **oneandonlybenji** | ✅ `favicon.svg` | ⬛ none by design (text `OABJ` mark) | ✅ via `brand-hero-v2.png` | ✅ Fraunces + Space Grotesk |
| **keystroke-lock** | ⚠️ served from `sourced/app-icon.png`; `favicon.svg` exists but is **orphaned** | ✅ `keystroke-lock-logo.png` | ✅ | ⬛ system-font stack |
| **yourhvacinfo** | ❌ **missing** (no file, no `<link rel="icon">`) | ⚠️ JSON-LD `Organization.logo` only; header is text `HVAC` | ✅ (fixed this pass) | ⬛ system-font stack |
| **yoursolarinfo** | ❌ **missing** | ⚠️ JSON-LD `Organization.logo` only | ✅ | ⬛ system-font stack |

- **Verdict:** three follow-ups (Lane F in the checklist): resolve the keystroke-lock orphan favicon (switch link to SVG or remove), and add favicons to yourhvacinfo + yoursolarinfo. Font gaps are a deliberate design choice, not defects.

## What's healthy
- `sites/leadcarvan` — 5/5 assets referenced, **zero orphans**. The reference model to copy: favicon + logo + hero-pattern + font + social-preview, all wired (logo via header/footer, hero-pattern + font via `public/styles.css`, social-preview via `BaseLayout` + `site-config.js`).
- `sites/yourhvacinfo` — 2/2 referenced (aside from the SVG-OG format question, F7).
- CSS-referenced assets (woff2 fonts, `hero-pattern.svg`) are correctly wired from `public/styles.css` across sites.

## Deliberately out of scope (owned elsewhere — link, don't fork)
- **Real image production / alt-text / attribution** → `sites-images` + `sites-graphics` skills (this audit finds the *gaps*; those skills fill them).
- **Motion/animation on assets** → `sites-animation` skill + `Scrolls/apps/Sitesscrolls`.
- **Design tokens / CSS** → `sites-design-system` skill.
- **Component-level dedup** → `component-consolidation-strategy-2026-07-11.md`.
