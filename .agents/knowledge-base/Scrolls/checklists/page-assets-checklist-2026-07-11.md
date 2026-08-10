# Page Asset Hygiene Checklist — 2026-07-11

Status: Lanes A/B done · C/D/E advanced · 3 follow-ups (Lane F) open
Source strategy: [`page-assets-strategy-2026-07-11.md`](../strategies/page-assets-strategy-2026-07-11.md)
Source audit: [`page-assets-audit-2026-07-11.md`](../indexes/page-assets-audit-2026-07-11.md)
Inventory: `.agents/reports/frontend-and-design/PAGE_ASSET_INDEX_2026-07-11.md`
Lane C worklist: [`Sitesscrolls/references/yoursolarinfo-art-backlog-2026-07-11.md`](../apps/Sitesscrolls/references/yoursolarinfo-art-backlog-2026-07-11.md)

**Result of this pass (2026-07-11):** 30 dead/duplicate assets removed, 1 OG image rasterized + rewired. Every /sites site except yoursolarinfo now has **zero orphans**; apps have **zero actionable orphans**. Re-run index confirms sites no-ref 130→126 (the 126 = yoursolarinfo art backlog only) and apps no-ref 17→0. Verify-before-delete held on every item — each deletion has recorded evidence in the agent reports.

## Snapshot

| Lane | Open items | Theme |
| --- | ---: | --- |
| A — Dead-weight removal | 0 | ✅ done — 23 files removed |
| B — Orphan verification | 0 | ✅ done — all resolved (delete/keep w/ evidence) |
| C — yoursolarinfo art backlog | 2 | enumerate ✅ · production track open |
| D — Consistency & optimization | 1 | raster ✅ · chrome audit ✅ · optimize open |
| E — Inventory upkeep | 1 | regen ✅ · re-run ✅ · RYG signal open |
| F — Follow-ups surfaced this pass | 3 | favicon gaps + orphans found while auditing |

## Lane A — Dead-weight removal ✅

- [x] Deleted 5 unused Next.js starter SVGs in `apps/app-shell-app/public/` (`file/globe/next/vercel/window.svg`) — grep-verified zero references (audit F4).
- [x] Deleted `apps/tech-app/src/public/avatars/` (6 svgs) — `diff` confirmed byte-identical to the served `public/avatars/`, non-served path unreferenced (audit F2).
- [x] Deleted `apps/app-shell-app/src/sandbox/src/public/avatars/` (6 svgs) — non-served duplicate; confirmed the sandbox's dynamic `sandboxPublicAssetPath('avatars/…')` resolves through the *served* `public/avatars/`, which was preserved (audit F2).

## Lane B — Orphan verification ✅ (verified → wired OR removed)

- [x] `sites/bookwithbenji` logo — **removed** `logo.svg`. Header uses a deliberate token-styled text `"BW"` brand-mark (not a stub); the orphan logo was hardcoded-dark with no `prefers-color-scheme` block, so wiring it would have shipped a bug (audit F5).
- [x] `sites/oneandonlybenji` logo — **removed** `logo.svg`. Same intentional text `"OABJ"` brand-mark pattern; logo was unused scaffolding (audit F5).
- [x] `apps/tech-app` avatars — **removed** all 12 (verdict: genuinely dead). `User.avatar` is never populated; real avatars come from `ui-avatars.com` (`src/lib/auth.ts`); the 6 filenames don't map to tech-app's 4 users — generic sandbox copies (audit F3).
- [x] `sites/bookwithbenji/public/assets/social-preview.jpg` — **removed**. Byte-identical stale leadcarvan scaffolding copy; real OG is wired to `booking-hero-v2.png` via `BaseLayout` + `site-config.js` (audit F6).
- [x] `sites/keystroke-lock/…/keystroke-lock-wordmark-white.png` — **removed**. Dark mode is solved in `public/styles.css` via a white-plate treatment of the full-colour wordmark; the white-text PNG was never adopted (audit F6).
- [x] _(symmetric follow-through)_ `sites/oneandonlybenji/public/assets/social-preview.jpg` — **removed**. Same byte-identical stale leadcarvan copy; real OG wired to `brand-hero-v2.png` (verified `md5` + `BaseLayout.astro`).

## Lane C — yoursolarinfo art backlog (content track; do NOT unblock the gate)

- [x] Enumerated the 139 gated placeholders (129 diagram SVG + 6 lottie + 4 video) by page group into the worklist → [`yoursolarinfo-art-backlog-2026-07-11.md`](../apps/Sitesscrolls/references/yoursolarinfo-art-backlog-2026-07-11.md). (15 real photos already render.)
- [x] Prioritized by value: Home+Hubs → 9 evergreen articles → CTA/contact → 10 state pages → debt/partner funnels → lottie/video (order + rationale in the worklist).
- [ ] **[production track — not code]** Per prioritized page: produce real art (route to `sites-graphics`/`sites-images`, drop at `/assets/sourced/…`) OR delete that group's stencils. Recorded per-page verdict in the worklist as done.
- [ ] **[production track — not code]** After producing art, confirm it renders via `isRealAsset()`/the slot registry — never relax `isRealAsset()` to ship stencils.

## Lane D — Consistency & optimization

- [x] Standardized yourhvacinfo OG to raster — rasterized `social-preview.svg`→`.jpg` (1200×630, `sharp` from the site's own node_modules), rewired `site-config.mjs`, deleted the SVG; `dist/index.html` `og:image` now resolves to the `.jpg` (audit F7).
- [x] Chrome-set audit across all 6 sites (favicon / logo / raster social-preview / brand font) produced — table in the [audit](../indexes/page-assets-audit-2026-07-11.md#f9); gaps filed as Lane F below.
- [ ] Optimize + attribute raster assets (sharp/svgo, alt text, width/height, license) — broad hygiene, route through the `sites-images` skill.

## Lane E — Inventory upkeep

- [x] Confirmed the asset-index regen path runs end-to-end (grep → `scan_assets.py` → `gen_report.py` in `.agents/reports/frontend-and-design/scripts-and-tools/`) — re-ran it this pass.
- [x] Re-ran the index after Lanes A/B/D and updated the report + audit Snapshot; orphan count dropped as expected (sites 130→126, apps 17→0).
- [ ] Optionally surface an "orphan asset count" signal in the RYG dashboard / auto-memory so new orphans are visible.

## Lane F — Follow-ups surfaced during the chrome-set audit

- [ ] `sites/keystroke-lock/public/assets/favicon.svg` is an **orphan** — the served favicon is `assets/sourced/app-icon.png` (via `<link rel="icon">`). Decide: switch the favicon link to the SVG (preferred — crisper), or remove the orphan.
- [ ] `sites/yourhvacinfo` has **no favicon** at all (no file, no `<link rel="icon">` in `<head>`) — real gap vs the leadcarvan template. Add one (`sites-graphics`).
- [ ] `sites/yoursolarinfo` has **no favicon** at all — same gap. Add one (`sites-graphics`).

## Verify (smallest relevant checks) — run this pass

- `bun run --cwd apps/app-shell-app/src/app check-types` + `apps/tech-app/src/app` → clean.
- `bun run --cwd sites/{bookwithbenji,oneandonlybenji,keystroke-lock,yourhvacinfo} build` → all built; `dist/` greps confirm deleted assets absent and yourhvacinfo `og:image` → `.jpg`.
- Re-ran the asset index (Lane E) — Snapshot diff confirms each closed item removed exactly the intended asset, no collateral.
