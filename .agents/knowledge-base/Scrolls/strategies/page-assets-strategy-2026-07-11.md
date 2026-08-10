# Page Asset Hygiene Strategy — 2026-07-11

Operating plan derived from the [Page Asset Inventory Audit](../indexes/page-assets-audit-2026-07-11.md) over the repo-wide asset index (`.agents/reports/frontend-and-design/PAGE_ASSET_INDEX_2026-07-11.md`). Execution tracked in the [checklist](../checklists/page-assets-checklist-2026-07-11.md).

**Deliberately out of scope** (owned elsewhere — link, don't fork): real image/art production and alt-text/attribution (`sites-images` / `sites-graphics` skills), asset motion (`sites-animation`), design tokens/CSS (`sites-design-system`), component dedup (`component-consolidation-strategy-2026-07-11.md`).

## Guiding principle

The baseline is mostly healthy — `sites/leadcarvan` is a clean 5/5-referenced reference model, and the biggest "no-ref" number (126) is a **deliberate** placeholder set, not rot. So this is **hygiene + one content-backlog decision**, not a rescue. Two rules govern every item:

1. **Verify before deleting.** The index is basename-literal and misses dynamic references; an unreferenced asset is a *hypothesis*. For each, check the real render path (header/footer, `site-config`, `BaseLayout`, dynamic slot registry) before acting. A missing reference can mean "dead file" *or* "asset that should be rendering but isn't wired" (F5) — the second is a bug, not cleanup.
2. **Sequence certain wins first.** Do the unambiguous dead-weight removals (boilerplate, non-served `src/public/`) before the judgment calls (orphan logos, avatar sets), and treat the art backlog as its own track.

## Lanes (in priority order)

### Lane A — Dead-weight removal (do first; zero ambiguity, no behavior change)
**Goal:** delete assets that are provably unreachable or unused boilerplate.
- **Delete the 5 Next.js starter SVGs** in `apps/app-shell-app/public/` (`file/globe/next/vercel/window.svg`) — audit F4, default `create-next-app` icons, referenced nowhere.
- **Delete `src/public/**` asset copies** — audit F2. Next serves only the app-root `public/`; `apps/tech-app/src/public/avatars/` and `apps/app-shell-app/src/sandbox/src/public/avatars/` are unreachable duplicates of their `public/` siblings.
- Risk: none — nothing referenced, nothing served. Guard with `bun run check-types` and a site/app build.

### Lane B — Orphan verification (verify each; then wire OR remove)
**Goal:** resolve every remaining "no literal ref" to a verdict — wired, or gone.
- **The two orphan site logos (F5)** are the priority — verify `sites/bookwithbenji` and `sites/oneandonlybenji` headers/footers actually render a logo. If the logo is *supposed* to show (compare `leadcarvan`'s `SiteHeader.astro`/`SiteFooter.astro`), **wire it** — this is likely a missing-logo bug. If genuinely unused, remove.
- **tech-app avatar set (F3)** — confirm whether `apps/tech-app` renders avatars at all (dynamic path?). Document the wiring if dynamic; remove the 12-file set if dead.
- **Single-asset orphans (F6)** — verify OG/config wiring for `bookwithbenji/social-preview.jpg` and the `keystroke-lock` dark wordmark; wire or remove.
- Risk: low, but **the point of the lane is to catch a wiring gap, not to delete fast**. Each item ends in a recorded verdict.

### Lane C — yoursolarinfo art backlog (largest gap; content decision, not code)
**Goal:** stop 126 placeholder assets from implying visual coverage that doesn't ship.
- The stencils are gated off by `isRealAsset()` in `src/lib/site.mjs`; producing real art at the same slot key makes it render automatically via `primarySlotFor()`.
- **Per article**, pick one: (a) produce real diagram/hero art (route through `sites-graphics` for SVG/diagrams, `sites-images` for photos) and drop it at `/assets/sourced/…`, or (b) delete that article's stencils and keep the CSS-component visual load.
- This is a production track — size it, prioritize by traffic/value, and hand each article to the `sites-graphics`/`sites-images` skills. Do **not** unblock `isRealAsset()` on stencils (that ships wireframes).

### Lane D — Consistency & optimization (hygiene; low risk)
**Goal:** every site's chrome assets are present, consistent, and optimized.
- **Standardize OG/social-preview on a raster** (`.jpg`/`.png`) — audit F7; `sites/yourhvacinfo`'s `social-preview.svg` likely won't render as a social card.
- **Confirm the core chrome set per site** (favicon, logo, social-preview/OG, brand font) exists and is wired — use `leadcarvan` as the checklist.
- **Optimize + attribute** raster assets (sharp/svgo, alt text, license) via the `sites-images` skill — link, don't re-solve here.

### Lane E — Keep the inventory alive (maintenance)
**Goal:** the index stays true instead of rotting.
- Record the regen path (grep → `scan_assets.py` → `gen_report.py`, in the report's `scripts-and-tools/`) so any agent can rebuild.
- Optionally surface an "orphan asset count" signal (RYG dashboard / auto-memory) so new orphans are visible.

## Sequencing & guardrails
1. Lane A (delete dead weight) → 2. Lane B logos first, then avatars/singles → 3. Lane D consistency → 4. Lane C art backlog (parallel content track) → 5. Lane E.
- **Guards:** `bun run check-types`; a scoped site build (`bun run --cwd sites/<site> build`) or app build after any delete; re-run the asset index to confirm the orphan count drops as expected.
- **Boundary reminder:** `sites/` public dirs are the nginx web root — never `@import design_system/**` (404s in prod); assets use absolute `/assets/…` paths (`sites-design-system` / `sites-graphics`).
- **Verify-don't-delete** stays in force for every Lane B/C item.

## Definition of done
- No unused boilerplate SVGs and no assets under any non-served `src/public/**`.
- Every "no literal ref" asset outside yoursolarinfo has a recorded verdict (wired / removed) — no open "maybe orphan".
- Every /sites site has a wired favicon + logo + raster social-preview; format is consistent across sites.
- yoursolarinfo has a per-article verdict (art produced / stencils removed) — no article silently shipping placeholder-gated blanks.
- The asset index regen path is documented and reproducible.
