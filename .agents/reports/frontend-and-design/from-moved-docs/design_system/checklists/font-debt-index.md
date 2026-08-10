# Font Debt Index

Generated: 2026-06-13
Updated: 2026-07-25

Source reports:

- `design_system/checklists/font-token-gap-audit.md`
- `design_system/tokens/FONT_SYSTEM_IMPROVEMENT_PLAN_2026-06-13.md`

## 2026-07-25 Intake Path Update

This report is not retired. The font binary promotion work remains open, but the
repo now has a concrete source and ingestion path:

- `design_system/assets/font-library.json` records provider lanes for Fontsource
  npm, exact-version Fontsource CDN URLs, Google Fonts CSS2 provenance, Bunny
  Fonts reference-only comparison, Adobe Fonts restricted/reference-only usage,
  and foundry-direct licensing.
- `design_system/assets/fonts/README.md` defines the checked-in target layout for
  `LICENSE.txt`, `SOURCE.md`, and selected `.woff2` files under
  `design_system/assets/fonts/<family>/`.
- `design_system/assets/asset-catalog.json` links `font-inter`,
  `font-space-grotesk`, and `font-playfair-display` to the font library target
  paths and role mappings.
- `design_system/scripts/check-font-asset-intake.mjs` validates the font library,
  catalog links, provider IDs, target paths, and installed-adapter requirements.

Current focused remote-font evidence differs from the June app-template paths:

- Starter-template CSS still imports Google Fonts for supplement, electrician,
  and digital-product templates under `sites/_starter-template/templates/**`.
- `apps/creative-app/src/app/features/landing-page-builder/components/builder/ElementRenderer.tsx`
  still generates Google Fonts CSS2 URLs for rendered font selection.
- Google Fonts resource hints remain in
  `apps/app-shell-app/platform/workspace-ui/src/ResourceHints.tsx`,
  `apps/app-shell-app/src/sandbox/sandbox_components/PreloadResources.tsx`, and
  `apps/tech-app/tech_components/PreloadResources.tsx`.

The owner audit now writes `design_system/checklists/font-token-gap-audit.md`.
The 2026-07-25 run still fails, as expected for this partial pass: 123 undefined
font-like names, 493 generated/legacy font references, and 923 raw CSS
typography declarations.

## Snapshot

| Area | Remaining debt | Current count | Owner surface |
| --- | --- | ---: | --- |
| Undefined font tokens | No open debt | 0 | Design-system tokens |
| Legacy/generated font aliases | Replace `--text-*`, `--font-size`, and `--font-weight-*` aliases with `--typography-*` roles | 461 | App CSS/theme files |
| Raw CSS typography declarations | Replace hardcoded `font-size`, `font-weight`, `line-height`, `letter-spacing`, and `font-family` declarations with token roles or documented exceptions | 1,269 | App CSS/theme files |
| App-local Google Fonts imports | Move remote imports into design-system asset intake and self-hosted `@font-face` rules | 8 | Product and customer-success templates |
| Font resource hints | Remove Google Fonts preconnect/preload hints after self-hosting | 2 files | App-shell workspace UI, tech preload component |
| JSX arbitrary typography classes | Not included in the fast audit | unknown | Run heavier audit on demand |

## Priority Index

| ID | Priority | Debt | Files | Exit criteria |
| --- | --- | --- | --- | --- |
| FD-001 | P0 | Font source promotion is incomplete. Inter, Space Grotesk, and Playfair Display are cataloged as `approved-candidate`, but no `.woff2` assets are checked in yet. | `design_system/assets/asset-catalog.json`, `design_system/assets/fonts/`, `design_system/tokens/CSS/foundations/fonts.css` | License/source metadata is complete, `.woff2` files live under `design_system/assets/fonts/`, and `fonts.css` owns all `@font-face` rules. |
| FD-002 | P0 | Product templates still import Google Fonts directly. | `apps/product-app/templates/Project - Integrated Factoring/src/style/fonts.css`, `apps/product-app/templates/Template - Digital Product/src/style/fonts.css`, `apps/product-app/templates/Template - Electrician/src/style/fonts.css`, `apps/product-app/templates/Template - Suppliment/src/style/fonts.css` | Template CSS consumes `--font-ui`, `--font-body`, `--font-display`, `--font-brand`, or `--font-serif`; no template CSS imports `fonts.googleapis.com`. |
| FD-003 | P0 | Customer-success templates still import Google Fonts directly. | `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/src/styles/fonts.css`, `apps/customer-success-app/Active/wa-aas/templates/Template - Digital Product/src/styles/fonts.css`, `apps/customer-success-app/Active/wa-aas/templates/Template - Electrician/src/styles/fonts.css`, `apps/customer-success-app/Active/wa-aas/templates/Template - Suppliment/src/styles/fonts.css` | Template CSS consumes design-system font roles; no template CSS imports `fonts.googleapis.com`. |
| FD-004 | P1 | Google Fonts resource hints remain after font delivery moves to design-system assets. | `apps/app-shell-app/platform/workspace-ui/src/ResourceHints.tsx`, `apps/tech-app/tech_components/PreloadResources.tsx` | Remote Google Fonts hints are removed or replaced with design-system hosted font preloads. |
| FD-005 | P1 | App-shell shared CSS contains the highest raw typography debt. | `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`, `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`, `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css`, `apps/app-shell-app/platform/app-shell/src/style/crm/crm-font-rhythm.css` | App-shell count reaches 0 generated/legacy font refs and 0 raw/prohibited CSS typography declarations in the fast audit. |
| FD-006 | P1 | Product and customer-success template themes retain shadcn-era aliases and raw typography. | `apps/product-app/templates/**`, `apps/customer-success-app/Active/wa-aas/templates/**` | Product and customer-success counts reach 0 for legacy refs, raw typography, and remote font delivery. |
| FD-007 | P2 | Project-management has a small raw typography tail. | Current audit reports 3 raw CSS typography declarations under `project-management`. | Project-management raw typography count reaches 0. |
| FD-008 | P2 | JSX arbitrary typography classes are not in the default audit because the scan is heavier on this bind mount. | App TS/TSX/JS/JSX source | Run `node design_system/scripts/check-font-token-gaps.mjs --include-arbitrary-classes` and file a follow-up index section from the results. |
| FD-009 | P3 | Migration-only size tokens remain available to preserve compatibility. | `design_system/tokens/JSON/core.tokens.json`, `design_system/tokens/CSS/primitives/typography.css` | After consumers migrate, deprecate exact `rem-*`, `vw-*`, and `em-*` typography size tokens with replacement roles. |

## App Counts

| App | Legacy/generated refs | Raw CSS typography | Remote font delivery |
| --- | ---: | ---: | ---: |
| app-shell-app | 71 | 642 | 0 |
| customer-success | 195 | 336 | 4 |
| product-app | 195 | 288 | 4 |
| project-management | 0 | 3 | 0 |
| chat-app | 0 | 0 | 0 |
| creative-app | 0 | 0 | 0 |
| crm-tool | 0 | 0 | 0 |
| finance-app | 0 | 0 | 0 |
| front-end | 0 | 0 | 0 |
| legal-app | 0 | 0 | 0 |
| sandbox | 0 | 0 | 0 |
| tech | 0 | 0 | 0 |

## Remote Font Import Index

| Family set | Files |
| --- | --- |
| Inter | `apps/product-app/templates/Project - Integrated Factoring/src/style/fonts.css`, `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/src/styles/fonts.css` |
| Inter + Playfair Display | `apps/product-app/templates/Template - Digital Product/src/style/fonts.css`, `apps/product-app/templates/Template - Electrician/src/style/fonts.css`, `apps/customer-success-app/Active/wa-aas/templates/Template - Digital Product/src/styles/fonts.css`, `apps/customer-success-app/Active/wa-aas/templates/Template - Electrician/src/styles/fonts.css` |
| Inter + Space Grotesk | `apps/product-app/templates/Template - Suppliment/src/style/fonts.css`, `apps/customer-success-app/Active/wa-aas/templates/Template - Suppliment/src/styles/fonts.css` |

## Next Closure Pass

0. Use `design_system/assets/font-library.json` and
   `design_system/assets/fonts/README.md` as the required intake path for all
   future font binary promotion.
1. Complete license/source review for `font-inter`, `font-space-grotesk`, and `font-playfair-display` in `design_system/assets/asset-catalog.json`.
2. Add reviewed `.woff2` files under `design_system/assets/fonts/<family>/`.
3. Add all `@font-face` rules to `design_system/tokens/CSS/foundations/fonts.css`.
4. Replace the eight template Google Fonts imports with design-system font role variables.
5. Remove Google Fonts resource hints once the self-hosted font preload policy is in place.
6. Migrate app-shell shared CSS aliases before broad template cleanup.

## Verification

```sh
node design_system/scripts/check-font-token-gaps.mjs
node design_system/scripts/check-design-system-intake.mjs
node design_system/scripts/generate-design-tokens.mjs --check
```

The font audit is expected to fail until FD-002, FD-003, FD-005, FD-006, and FD-007 are closed.
