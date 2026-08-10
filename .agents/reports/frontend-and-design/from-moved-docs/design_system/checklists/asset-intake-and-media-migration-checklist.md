# Asset Intake And Media Migration Checklist

Generated: 2026-06-13

Source index: `design_system/checklists/component-and-asset-debt-index.md`

Scope: CA-009, CA-010, CA-011, CA-012, CA-013, and CA-014. This checklist finishes the shared asset intake path and separates shared media from app-owned customer/template assets.

## Current Baseline

- Design-system intake passes for library catalog plus asset catalog.
- Asset catalog has 9 entries.
- Installed adapters: 4 entries.
- Approved candidates: 5 entries.
- Working-tree media scan found 261 app media files under `apps/`.
- Rough source/config path scan found 524 raw asset/path references, but it still needs a classifier to separate media paths from app routes.

## Checklist

- [ ] Promote reviewed font assets.
  - Complete source/license review for `font-inter`, `font-space-grotesk`, and `font-playfair-display`.
  - Add reviewed `.woff2` files under `design_system/assets/fonts/<family>/`.
  - Add concrete license/source/version metadata to `design_system/assets/asset-catalog.json`.
  - Add `@font-face` ru
  - n-system shared asset, tenant/site brand asset, generated standalone template asset, public runtime favicon/manifest, or app-domain upload/runtime asset.
  - Make the scanner report-only first; fail only on shared assets imported from raw app paths.

- [ ] Triage the 261 app media files.
  - Start with `apps/customer-success-app` because it has the largest count.
  - Then review `apps/product-app`, `apps/app-shell-app`, and `apps/tech-app`.
  - Catalog shared logos, default social previews, reusable hero media, icons, and animation/video defaults.
  - Leave tenant-specific brand files app-local with explicit ownership notes.

- [ ] Promote animation candidates safely.
  - Keep Lottie and Rive as `approved-candidate` until lazy adapters exist.
  - Require static fallback posters, reduced-motion behavior, payload budgets, and license records for every animation file.
  - Verify no app imports Lottie/Rive runtime packages directly for shared design-system behavior.

- [ ] Normalize template asset defaults.
  - Identify repeated `logo.svg`, `favicon.svg`, `social-preview.jpg`, hero media, and default pattern files across product and customer-success templates.
  - Move shared defaults into `design_system/assets` or reference them through a design-system asset helper.
  - Keep standalone generated template copies only when the standalone export contract requires them.

- [ ] Refresh asset evidence.
  - Run the design-system intake gate.
  - Rerun the app media scan.
  - Update `design_system/checklists/component-and-asset-debt-index.md` with current catalog counts and media counts.

## Acceptance Criteria

- [ ] Asset catalog passes intake validation.
- [ ] Font candidates are either installed adapters with checked-in `.woff2` files or remain explicitly blocked with license/source notes.
- [ ] Lottie and Rive stay lazy, reduced-motion-safe, and cataloged before app use.
- [ ] Shared template media is cataloged or consumed through design-system helpers.
- [ ] Tenant/site-specific assets are clearly app-owned and not treated as shared design-system debt.
- [ ] A raw asset usage scanner can distinguish media assets from app `/assets/*` routes.

## Verification

```sh
node design_system/scripts/check-design-system-intake.mjs
node design_system/scripts/check-font-token-gaps.mjs
node design_system/scripts/generate-design-tokens.mjs --check
```
