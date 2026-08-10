# Lead Caravan `--lead-site-teal` → `--lead-site-brand` Rename Checklist

Last updated: 2026-07-10
Status: open - canonical name + back-compat alias landed; ~140 call-site references still on the `teal` alias, to migrate incrementally
Parent strategy: `.agents/knowledge-base/Scrolls/strategies/leadcaravan-header-category-theming-strategy-2026-07-10.md`
Parent checklist: `.agents/knowledge-base/Scrolls/checklists/leadcaravan-header-category-theming-checklist-2026-07-10.md`

Why this is its own lane: the misnomer touches ~140 references across 8 files; it
is decoupled from the header work so it never blocks it. The alias makes the
migration safe to do a few files at a time.

Burn-down discipline: mark `- [x]` only when the ref count for that file reaches
zero AND a build + no-visual-delta screenshot check passed.

> Git lane:
> Checklist: `.agents/knowledge-base/Scrolls/checklists/leadcaravan-token-teal-rename-checklist-2026-07-10.md`
> Branch: `leadcaravan/checkout-ux-improvements`
> Base: `origin/main@pending`
> PR: `pending`
> Merge status: `open` (site tree is gitignored/local)

## Background (the misnomer)

`--lead-site-teal` does NOT resolve to teal. It resolves to the site's brand
primary: **blue-600 (light) / red-500 (dark)**. The name misleads every reader.
Canonical honest name is now `--lead-site-brand` / `--lead-site-brand-strong`.

## Done (foundation)

- [x] Add canonical `--lead-site-brand` + `--lead-site-brand-strong` in ALL three
      theme blocks of `public/tokens.css` (default, dark, light), same values.
  - Evidence: `sites/leadcarvan/public/tokens.css` (~L197, ~L318, ~L400).
- [x] Alias `--lead-site-teal` / `-strong` → the brand tokens in all three blocks
      so existing refs keep working with zero visual change.
  - Evidence: same file; alias lines directly under each brand pair.
- [x] Prove zero visual delta: 14-shot header harness, light + dark, before vs
      after — 13/14 byte-identical, the 1 outlier (`niche-commerce-light`) proven
      a render flake (differs on re-shot of identical dist).
  - Evidence: scratchpad `before/` vs `after/` md5 compare, 2026-07-10.

## Open (incremental migration — one file per commit, re-verify each)

Reference counts at 2026-07-10 (`grep -c lead-site-teal`):

- [ ] `public/styles.css` — 114 refs → `--lead-site-brand*`. Largest; do in
      sections. Note: my new `--header-accent` default also references teal here —
      flip it to `--lead-site-brand` in this pass.
- [ ] `src/pages/products.astro` — migrate inline `--lead-site-teal` refs.
- [ ] `src/pages/tools.astro` — migrate.
- [ ] `src/pages/niches/index.astro` — migrate (gallery filter/card accents).
- [ ] `src/components/EstimateExtras.astro` — migrate.
- [ ] `src/components/QuizModule.astro` — migrate.
- [ ] `src/scripts/hero-scene.ts` — migrate the token string read by the canvas.
- [ ] `--lead-site-glow-teal` (derived token in tokens.css) — rename to
      `--lead-site-glow-brand`; update its consumers.
- [ ] `--lead-site-teal-foreground` — NOT a defined token; only used as
      `var(--lead-site-teal-foreground, var(--color-white))` in `styles.css`
      (~L4658). Either define `--lead-site-brand-foreground: var(--color-white)`
      or drop the indirection.

## Final step

- [ ] Once every file is at zero `lead-site-teal` refs, remove the alias lines
      from all three `tokens.css` blocks; run build + full light/dark screenshot
      sweep; confirm no delta. Then close this checklist.
