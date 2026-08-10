# Lead Caravan source image upgrade system - 2026-07-31

Scope: `sites/leadcarvan` source image system, fixed theme derivatives, responsive exports, gallery metadata, and visual QA proof.

## Checklist

- [x] Confirm source ownership, nearest site guidance, and current dirty baseline before touching files.
  - Evidence: `sites/leadcarvan` is the standalone Astro source; source images live under `sites/leadcarvan/public/assets`; existing generated light/dark work was already dirty in this checkout.
- [x] Refactor the image generator into a richer Lead Caravan visual system.
  - Evidence: `scripts/generate-safe-assets.mjs` now separates source images from derivative folders and uses shared upgraded asset styling.
- [x] Make diagrams, product visuals, niche cards, posters, and social preview more specific.
  - Evidence: Generator now owns system diagrams, guide diagrams, niche cards, posters, OG source, and all six product visuals.
- [x] Emit fixed light/dark variants and responsive export sizes from the same source assets.
  - Evidence: Generator writes `assets/theme/{light,dark}/...` and `assets/export/{wide,card,square}/...webp` from the source image set.
- [x] Add a visual QA surface and checker for source, theme, and export coverage.
  - Evidence: `scripts/check-asset-system.mjs` and `/image-qa` cover source copy, dimensions, fixed themes, responsive exports, and usage/intent.
- [x] Regenerate assets and generated indexes.
  - Evidence: `bun run --cwd sites/leadcarvan assets:generate` and `assets:index` produced 230 file assets: 76 theme variants and 114 responsive exports.
- [x] Run the smallest relevant checks and record the proof.
  - Evidence: `assets:theme-check`, `assets:system-check`, `assets:check`, `check-types`, `build`, `dist/` readback, fixed-theme scan, and scoped `git diff --check` passed.
