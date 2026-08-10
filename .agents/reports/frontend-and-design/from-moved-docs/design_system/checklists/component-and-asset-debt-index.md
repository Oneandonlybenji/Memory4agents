# Component And Asset Debt Index

Generated: 2026-06-13

Source reports:

- `design_system/APP_COMPONENT_CHECKLISTS.md`
- `design_system/APP_COMPONENT_DUPLICATES.md`
- `design_system/base/COMPONENT_OVERLAP_AND_GAP_GOAL_AUDIT.md`
- `design_system/assets/asset-catalog.json`
- `design_system/base/mirrored-components/README.md`

Execution checklists:

- `design_system/checklists/component-shared-surface-closure-checklist.md`
- `design_system/checklists/ui-kit-ownership-and-duplicates-checklist.md`
- `design_system/checklists/asset-intake-and-media-migration-checklist.md`

Current audit commands:

```sh
node design_system/scripts/generate-app-component-checklists.mjs
node design_system/scripts/generate-app-component-duplicates.mjs
node design_system/scripts/generate-component-overlap-goal-audit.mjs
node design_system/scripts/check-app-component-boundaries.mjs --strict-local --verbose
node design_system/scripts/check-design-system-intake.mjs
bun run --cwd design_system/base/mirrored-components --no-install check-types
bun run --cwd design_system/base/mirrored-components --no-install check:drift
```

## Snapshot

| Area | Current status | Current count | Owner surface |
| --- | --- | ---: | --- |
| App component inventories | Refreshed | 681 component files across 13 app checklists | `design_system/checklists/app-components/` |
| App-local UI primitive files | Nearly closed | 1 file | Product app inventory |
| Exact component duplicate groups | Small tail | 2 groups, 4 files | App-owned component roots |
| Cross-app exact duplicates | No open debt | 0 groups | Shared package promotion |
| Same-name variant groups | Manual review needed | 52 groups | App-owned component roots |
| Shared imports reused by multiple apps | Active shared surface | 62 imports | `@wa-aas/app-shell`, `@wa-aas/workspace-ui`, `@wa-aas/public-ui` |
| Strict mirrored-component boundary | Passing | 0 violations | Apps consuming `@wa-aas/ui-kit` |
| UI-kit typecheck | Passing | 0 TypeScript errors | `design_system/base/mirrored-components` |
| UI-kit source ownership guard | Passing with informational gaps | 48 gap files | Mirrored component package |
| Design-system asset catalog | Passing | 9 entries | `design_system/assets` |
| Installed design-system assets | Installed | 4 entries | CSS tokens and mirrored component file |
| Approved asset candidates | Not installed | 5 entries | Fonts, Lottie, Rive |
| App media files in working tree | Migration review needed | 261 files | App/template public assets |
| Rough raw asset/path references | Scanner needs classifier | 524 matches | App/config/source references |

## Component Priority Index

| ID | Priority | Debt | Primary files/surfaces | Exit criteria |
| --- | --- | --- | --- | --- |
| CA-001 | P0 | Keep app component imports locked to the mirrored design-system package. The strict boundary check is passing now, so this is a regression guard. | `design_system/scripts/check-app-component-boundaries.mjs`, app source imports | Strict boundary check runs in CI or the design-system gate and remains at 0 violations. |
| CA-002 | P0 | Public UI shared primitive audit still reports front-end and public-flow gaps. | `design_system/base/COMPONENT_OVERLAP_AND_GAP_GOAL_AUDIT.md`, `libraries/platform/public-ui/src/frontend/*`, `libraries/platform/public-ui/src/PublicFlowPrimitives.tsx`, `apps/front-end/src/app/_components/*` | Audit reports shared or intentionally app-local status for public header/footer/layout, preview fallback, checkout, and auth page primitives. |
| CA-003 | P0 | UI-kit ownership guard reports 48 live source files in covered folders that are not represented in `@wa-aas/ui-kit`. | `design_system/base/mirrored-components/tooling/check-drift.mjs`, app-shell platform files, chat source files | Each gap is either mirrored, moved out of covered scope, or documented as intentionally host-owned; strict drift can be enabled without noise. |
| CA-004 | P1 | Two exact duplicate groups remain inside app-owned roots. | `apps/app-shell-app/src/app/components/controller/docs/*/public/service-worker.js`, `apps/chat-app/chat_components/crmPanelStyles.ts`, `apps/chat-app/src/app/chat_components/crmPanelStyles.ts` | Duplicate report reaches 0 exact groups or the remaining copies are documented generated/runtime artifacts. |
| CA-005 | P1 | Same-name variant groups need ownership review before more promotion. | `App`, `Layout`, `loading`, `layout.next`, `Sidebar`, `current-user`, `Dashboard`, `CommandPalette` groups in `design_system/APP_COMPONENT_DUPLICATES.md` | Each high-frequency group is classified as shared primitive, app-domain component, route wrapper, or generated/prototype artifact. |
| CA-006 | P1 | Shared reuse coverage markers are uneven across the 62 multi-app imports. | `libraries/platform/app-shell`, `libraries/platform/workspace-ui`, `libraries/platform/public-ui` | Shared imports used by multiple apps have source, fixture/story, a11y, responsive, and theme markers where applicable. |
| CA-007 | P2 | App-domain component roots are large and should not be promoted blindly. | CRM, Creative, Project Management, Finance, Chat app-domain rows in the overlap audit | Domain components remain app-owned unless a second app imports the same behavior; promotion proposals name consumers and host dependencies. |
| CA-008 | P2 | Some app inventories report zero component roots, which may be accurate or may indicate missing inventory roots. | Front End, Mobile, Sandbox rows in `design_system/APP_COMPONENT_CHECKLISTS.md` | Inventory roots are either added or marked intentionally out of scope. |

## Asset Priority Index

| ID | Priority | Debt | Primary files/surfaces | Exit criteria |
| --- | --- | --- | --- | --- |
| CA-009 | P0 | Font assets are cataloged as candidates but not installed. | `font-inter`, `font-space-grotesk`, `font-playfair-display`, `design_system/assets/fonts/`, `design_system/tokens/CSS/foundations/fonts.css` | Reviewed `.woff2` files live under `design_system/assets/fonts/`, license/source metadata is concrete, and `fonts.css` owns the `@font-face` rules. |
| CA-010 | P0 | App/template media files still live outside the design-system asset surface. | 261 working-tree media files under `apps/`, mostly `apps/customer-success-app`, `apps/product-app`, `apps/app-shell-app`, and `apps/tech-app` | Shared logos, previews, hero media, and template defaults are cataloged or moved to design-system assets; standalone customer assets are explicitly app-owned. |
| CA-011 | P1 | The installed app-shell lander backdrop still requires optimization discipline before more large hero media is promoted. | `app-shell-lander-backdrop`, `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/assets/lander-backdrop.jpeg` | Compressed variants, responsive usage, and fallback guidance are documented before more raster hero assets become installed adapters. |
| CA-012 | P1 | Lottie and Rive candidates are approved but not installed adapters. | `lottie-reduced-motion-animation-pack`, `rive-interaction-primitives`, customer-success `yoursolarinfo` asset declarations | Lazy adapters, static fallbacks, reduced-motion behavior, license records, and payload budgets are in place before any app imports animation/runtime packages directly. |
| CA-013 | P1 | Asset intake validates the catalog, but there is no clean app-usage classifier yet. | `design_system/scripts/check-design-system-intake.mjs`, app source/config references | A scanner separates route paths from media paths, reports raw app asset imports/usages, and can fail only on shared-asset violations. |
| CA-014 | P2 | Repeated SVG logo/favicon/social-preview files in templates need a promotion policy. | `apps/customer-success-app/Active/**/public/assets/*`, `apps/product-app/templates/**/public/assets/*` | Shared template defaults consume design-system assets; tenant/site-specific brand files remain app-local with ownership notes. |

## App Asset Counts

Fast working-tree media scan, excluding `node_modules`, build outputs, and JSON manifests.

| Project | Media files |
| --- | ---: |
| `apps/customer-success-app` | 193 |
| `apps/product-app` | 36 |
| `apps/app-shell-app` | 20 |
| `apps/tech-app` | 12 |

| Extension | Files |
| --- | ---: |
| `.svg` | 221 |
| `.jpg` | 33 |
| `.webm` | 4 |
| `.jpeg` | 2 |
| `.ico` | 1 |

## Design-System Asset Catalog

| Status | Count | Entries |
| --- | ---: | --- |
| `installed-adapter` | 4 | `asset-graphic-brand`, `asset-graphic-automation`, `asset-image-hero`, `app-shell-lander-backdrop` |
| `approved-candidate` | 5 | `font-inter`, `font-space-grotesk`, `font-playfair-display`, `lottie-reduced-motion-animation-pack`, `rive-interaction-primitives` |

## Closure Order

1. Keep the strict component boundary check passing while component imports are migrated.
2. Close or classify the two public-ui primitive gaps in the overlap audit.
3. Triage the 48 UI-kit ownership gaps into mirror, host-owned, or out-of-scope buckets.
4. Remove the two exact duplicate component groups, then review the same-name groups for real promotion candidates.
5. Promote reviewed font files through `design_system/assets` and `design_system/tokens/CSS/foundations/fonts.css`.
6. Add an asset usage scanner that distinguishes media paths from `/assets/*` app routes.
7. Catalog shared template logos, previews, hero media, Lottie, Rive, and video assets before adding more app-local files.

## Verification

```sh
node design_system/scripts/generate-app-component-checklists.mjs
node design_system/scripts/generate-app-component-duplicates.mjs
node design_system/scripts/generate-component-overlap-goal-audit.mjs
node design_system/scripts/check-app-component-boundaries.mjs --strict-local --verbose
node design_system/scripts/check-design-system-intake.mjs
bun run --cwd design_system/base/mirrored-components --no-install check-types
bun run --cwd design_system/base/mirrored-components --no-install check:drift
```

Current status:

- Component checklist generation passes and writes 13 app checklists.
- Component duplicate generation passes with 2 exact groups.
- Component overlap audit passes with 62 reusable shared imports and 6,381 hard-coded color matches across 557 files.
- Strict app component boundary check passes.
- Design-system intake passes for library catalog plus asset catalog.
- UI-kit typecheck passes.
- UI-kit ownership guard passes but reports 48 informational gap files.
