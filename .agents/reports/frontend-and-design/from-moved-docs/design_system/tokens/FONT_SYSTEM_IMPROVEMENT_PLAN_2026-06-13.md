# Font System Improvement Plan

Generated: 2026-06-13
Updated: 2026-07-25

## 2026-07-25 Intake Path Update

The font system still needs binary promotion and consumer cleanup, but the repo
now has a concrete source and ingestion path:

- `design_system/assets/font-library.json` defines approved provider lanes,
  current candidate families, target roles, target directories, font-face
  policy, and promotion blockers.
- `design_system/assets/fonts/README.md` defines the checked-in family layout for
  `SOURCE.md`, `LICENSE.txt`, and selected `.woff2` files.
- `design_system/scripts/check-font-asset-intake.mjs` validates that every
  `font-family` asset is represented in the font library and that installed
  families have files, license, and `@font-face` coverage.
- `@wa-aas/design-system-assets` now exports `./font-library` plus
  `listDesignFontFamilies()` and `getDesignFontFamily()`.

Current provider stance:

- Prefer Fontsource npm packages for open-source web fonts because they provide
  package-version provenance while supporting self-hosted delivery.
- Use exact-version Fontsource CDN URLs or Google Fonts CSS2 URLs as provenance
  inputs only, then commit reviewed files into `design_system/assets/fonts`.
- Treat Bunny Fonts as reference-only unless exact files and license evidence are
  mirrored into the repo.
- Treat Adobe Fonts as reference-only unless a foundry or authorized reseller
  self-hosting license covers the exact files.

Verification for the intake path passed:

```sh
bun run --cwd design_system/assets --no-install check:fonts
bun run --cwd design_system/assets --no-install check:catalog
bun --no-install design_system/scripts/check-token-css-layout.mjs
```

The broader font debt audit remains red after this partial pass:

```text
Undefined font-like token names: 123
Generated or legacy font token references: 493
Raw CSS typography declarations: 923
```

## Current State

- `design_system/tokens/CSS/foundations/fonts.css` is now the canonical font runtime bridge for apps. It exposes `--font-ui`, `--font-body`, `--font-display`, `--font-brand`, `--font-serif`, `--font-mono`, and `--font-code`.
- `design_system/tokens/JSON/core.tokens.json` now has explicit font-family roles for `ui`, `body`, `display`, `brand`, `serif`, and `code`; `design_system/tokens/CSS/primitives/typography.css` was regenerated from those tokens.
- `--typography-letter-spacing-tight` is now `0` instead of a negative value, so the design system no longer promotes compressed display text.
- No checked-in `.woff`, `.woff2`, `.ttf`, or `.otf` font assets were found. Current branded/template fonts are still delivered remotely through app-local CSS imports.
- `design_system/assets/asset-catalog.json` now tracks Inter, Space Grotesk, and Playfair Display as `approved-candidate` font sources. They are not shipping adapters until license/source review and checked-in `.woff2` files are complete.
- `design_system/checklists/font-token-gap-audit.md` now reports real CSS/HTML font debt instead of scanning the wrong repo root.

## Audit Snapshot

- Font-like token definitions: 523
- App CSS/HTML font-like token references: 1,765
- Undefined font-like token names: 0
- Generated or legacy font references: 461
- Raw CSS typography declarations: 1,269
- App-local Google Fonts imports in CSS/HTML: 8
- JSX arbitrary typography classes are intentionally excluded from the default audit; run `node design_system/scripts/check-font-token-gaps.mjs --include-arbitrary-classes` for that heavier pass.

## What To Improve

1. Self-host the fonts we already use remotely before adding new families.
   - Start with Inter for `ui`/`body`.
   - Add Space Grotesk only if product/supplement templates keep needing a brand display voice.
   - Add Playfair Display only as an editorial/serif template accent, not as the default app font.

2. Move font binaries through design-system asset intake.
   - Store files under `design_system/assets/fonts/<family>/`.
   - Add entries to `design_system/assets/asset-catalog.json` with license, source URL, weights, styles, owner, and consuming roles.
   - Export those assets from `design_system/assets/index.mjs` only after the catalog entry exists.

3. Keep all `@font-face` rules in `design_system/tokens/CSS/foundations/fonts.css`.
   - Apps should consume `--font-ui`, `--font-body`, `--font-display`, `--font-brand`, `--font-serif`, or `--font-code`.
   - Apps should not import `fonts.googleapis.com`, define their own `@font-face`, or hardcode provider font stacks.
   - Use `font-display: swap` for UI/body and `font-display: optional` where visual parity is less critical.

4. Replace template Google Fonts imports.
   - Product templates: `apps/product-app/templates/*/src/style/fonts.css`
   - Customer-success templates: `apps/customer-success-app/Active/wa-aas/templates/*/src/styles/fonts.css`
   - After migration, template CSS should map role variables, for example `--template-font-display: var(--font-display)`.

5. Clean legacy typography aliases in order of blast radius.
   - First app-shell shared CSS: `--text-*`, `--font-size`, and `--font-weight-*` should map to `--typography-*`.
   - Then product/customer-success template theme files.
   - Keep exact migration sizes (`rem-*`, `vw-*`, `em-*`) available until consumers are migrated, then deprecate them with replacements.

6. Add a stricter delivery gate after migration.
   - Fail on `fonts.googleapis.com` and `fonts.gstatic.com` outside design-system asset provenance docs.
   - Fail on app-local `@font-face`.
   - Fail on negative letter-spacing token values.
   - Keep the current CSS/HTML font audit as the fast default and make JSX arbitrary-class scanning an explicit heavier check.

## Next Pass

0. Use `design_system/assets/font-library.json` and
   `design_system/assets/fonts/README.md` for every font binary promotion.
1. Complete license/source review for the three approved-candidate font entries.
2. Add self-hosted `.woff2` files through `design_system/assets/fonts/` once licenses and sources are recorded.
3. Update `fonts.css` with the corresponding `@font-face` blocks.
4. Replace the eight app-local Google Fonts imports with design-system role variables.
5. Rerun:
   - `node design_system/scripts/check-font-token-gaps.mjs`
   - `node design_system/scripts/check-design-system-intake.mjs`
   - `node design_system/scripts/generate-design-tokens.mjs --check`
