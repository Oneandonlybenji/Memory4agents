# Lead Caravan Light/Dark Image Variants - 2026-07-31

Goal: create concrete light and dark versions of every Lead Caravan site image asset without editing `dist/` or overwriting unrelated site work.

- [x] Confirm the authoritative Lead Caravan site path, asset ownership, and current image inventory.
  - Evidence: `sites/README.md`, `sites/leadcarvan/README.md`, `sites/leadcarvan/scripts/generate-safe-assets.mjs`, and `sites/leadcarvan/src/data/icon-index.generated.ts`.
- [x] Extend the owned asset generator so every source image emits deterministic light and dark derivatives.
  - Evidence: `sites/leadcarvan/scripts/generate-safe-assets.mjs`, `sites/leadcarvan/public/assets/theme/light/`, and `sites/leadcarvan/public/assets/theme/dark/`.
- [x] Regenerate the image assets and the generated asset index from the current source tree.
  - Evidence: `bun run --cwd sites/leadcarvan assets:generate` wrote 76 fixed theme variants; `bun run --cwd sites/leadcarvan assets:index` refreshed `src/data/icon-index.generated.ts`.
- [x] Verify variant coverage, no broken references, and the smallest relevant site checks.
  - Evidence: `bun run --cwd sites/leadcarvan assets:theme-check`, `bun run --cwd sites/leadcarvan assets:check`, `bun run --cwd sites/leadcarvan check-types`, `bun run --cwd sites/leadcarvan build`, and built `dist/image-gallery.html` readback.
