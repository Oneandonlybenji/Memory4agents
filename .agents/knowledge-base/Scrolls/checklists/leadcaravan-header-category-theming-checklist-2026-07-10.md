# Lead Caravan Header Category-Theming Checklist

Last updated: 2026-07-10
Status: complete - source implementation verified; funnel-hue decision closed (keep blue); Phase 3 (niche-page accent) done; Phase 4 (sibling port) assessed N/A with reasons; Phase 5 (token rename) foundation done + tracked in its own checklist
Source report: `.agents/reports/frontend-and-design/LEADCARAVAN_HEADER_CATEGORY_VARIANTS_2026-07-10.md`
Companion strategy: `.agents/knowledge-base/Scrolls/strategies/leadcaravan-header-category-theming-strategy-2026-07-10.md`

Burn-down discipline: mark `- [x]` only when the item has evidence attached. Leave decision/rollout rows open with the exact owner or blocker.

> Git lane:
> Checklist: `.agents/knowledge-base/Scrolls/checklists/leadcaravan-header-category-theming-checklist-2026-07-10.md`
> Branch: `leadcaravan/checkout-ux-improvements`
> Base: `origin/main@pending`
> Worktree: current checkout
> PR: `pending`
> Merge status: `open` (site tree is gitignored/local; changes uncommitted)

## Status Key

| Status | Meaning |
| --- | --- |
| `[ ]` | Open, not implemented or not decided. |
| `[~]` | Partial, some evidence exists but a named lane remains open. |
| `[!]` | Blocked / awaiting a named owner decision. |
| `[x]` | Complete with evidence attached. |

## Phase 0 - Artifact Chain

- [x] Status: Complete - Preserve the source report.
  - Evidence: `.agents/reports/frontend-and-design/LEADCARAVAN_HEADER_CATEGORY_VARIANTS_2026-07-10.md`.
- [x] Status: Complete - Create the companion operating strategy.
  - Evidence: `.agents/knowledge-base/Scrolls/strategies/leadcaravan-header-category-theming-strategy-2026-07-10.md`.
- [x] Status: Complete - Create this execution checklist with backlinks.
  - Evidence: this file.

## Phase 1 - Source Implementation (done)

- [x] Status: Complete - Add orthogonal `niche` + `category` props (accent only; `variant` still owns layout, explicit variant wins).
  - Evidence: `sites/leadcarvan/src/components/SiteHeader.astro`.
- [x] Status: Complete - Resolve both axes to ONE `data-header-theme` token (niche wins where present).
  - Evidence: `SiteHeader.astro` `headerTheme` computation.
- [x] Status: Complete - Auto-classify page category from the path so all ~40 pages are covered without per-page wiring.
  - Evidence: `classifyPageCategory()` in `SiteHeader.astro`.
- [x] Status: Complete - Render niche eyebrow pill from `categoryLabels`; wire niche pages.
  - Evidence: `SiteHeader.astro` eyebrow markup; `src/pages/niches/[slug].astro` passes `niche={niche.category}`.
- [x] Status: Complete - Add `--header-accent` var + 6 `[data-header-theme]` blocks; accent drives decorative surfaces only (top rule, dot, scrolled border, pill).
  - Evidence: `sites/leadcarvan/public/styles.css` (search "Category-aware header theming").
- [x] Status: Complete - Keep primary CTA on the brand token (contrast-safe; brand-consistent).
  - Evidence: `.site-header .button.primary` unchanged in `public/styles.css`.

## Phase 1 verification (done)

- [x] Status: Complete - `bun run build` green (104 pages).
  - Evidence: build log 2026-07-10.
- [x] Status: Complete - `data-header-theme` correct for all 7 categories + edge paths (`/cart`, `/shopify/editions/winter2026`, `/vsl`, `/onboarding`, `/estimate/roi`).
  - Evidence: `grep` over `dist/`.
- [x] Status: Complete - Playwright header screenshots, light + dark, one page per category (accents distinct, labels readable, brand CTA preserved).
  - Evidence: 14 screenshots captured 2026-07-10.
- [x] Status: Complete - `astro check` clean on the 3 touched files (8 pre-existing errors in `pricing.astro` + `hero-scene.ts` are unrelated).
  - Evidence: `astro check` run 2026-07-10.

## Phase 2 - Close light-mode funnel ambiguity (owner decision)

- [x] Status: Complete - Decide funnel accent. Owner decided 2026-07-10: **keep blue** (blue-500 / blue-600). The layout variant (focused vs full nav) is the primary page-category differentiator; the blue-on-blue similarity vs marketing in light mode is accepted.
  - Evidence: user decision "keep it", 2026-07-10.
- [x] Status: N/A - Shift funnel hue: not needed; keeping blue means no `[data-header-theme="page-funnel"]` change.
- [x] Status: N/A - Re-screenshot funnel vs marketing: not needed; no accent change. Existing Phase 1 screenshots stand.

## Phase 3 - Deepen the niche signal (optional polish)

- [x] Status: Complete - Carry the niche accent past the header onto `/niches/[slug]`. Contrast-safe: tints the "what's included" checkmark icons via a page-scoped `data-niche-accent` + `--niche-accent` var, using the `-strong` hue so light colours stay visible; eyebrow text + CTA stay on brand.
  - Evidence: `src/pages/niches/[slug].astro` (`data-niche-accent`), `public/styles.css` ("Niche-page accent (Phase 3)"); screenshots nichedetail-{solar,supplement,real-estate}-{light,dark} 2026-07-10.
- [x] Status: Complete - `/niches` hub decision: keep brand default (no per-filter theming). It is the all-categories gallery, so no single niche accent fits; per-filter-state theming would be motion noise for little gain.
  - Evidence: decision documented here + in strategy Phase 2.

## Phase 4 - Generalize to sibling `/sites`

- [x] Status: N/A (assessed) - Port the mechanism to a sibling site. **No sibling warrants a code port.** The named targets `yoursolarinfo`/`yourhvacinfo` are config-driven catch-all sites (`[...route].astro`, no header component). `bookwithbenji` (2 pages) and `oneandonlybenji` (portfolio) have bespoke, unrelated `SiteHeader` components with their own token layers and too little journey/category structure to justify a variant system. Building one for 2 pages is exactly the low-value work to avoid.
  - Evidence: `find sites/*/src -iname "*header*"`; sibling header recon 2026-07-10.
- [x] Status: Complete - Generalize the PATTERN instead of the code. The reusable rules (accent orthogonal to layout; CTA stays brand; one resolved theme token; coverage by classification; vendored tokens only) live in the strategy's "Governing Principles" for any future site to follow.
  - Evidence: strategy "Governing Principles" section.
- [x] Status: N/A - Per-site accent map / per-port screenshot lane: not applicable (no port performed).

## Phase 5 - Pay down token-naming debt

- [x] Status: Complete - Introduce canonical `--lead-site-brand` / `--lead-site-brand-strong` and alias `--lead-site-teal*` → brand in ALL three `tokens.css` theme blocks (default/dark/light). Zero-visual-delta proven (14-shot header harness, before vs after: 13/14 byte-identical; the 1 outlier is a proven render flake).
  - Evidence: `sites/leadcarvan/public/tokens.css`; scratchpad before/after md5 compare 2026-07-10.
- [x] Status: Complete - Track the full ~140-ref migration as its own checklist so it does not block header work.
  - Evidence: `.agents/knowledge-base/Scrolls/checklists/leadcaravan-token-teal-rename-checklist-2026-07-10.md`.
