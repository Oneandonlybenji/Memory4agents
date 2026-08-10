# Color Token Debt Index

Generated: 2026-06-13

Source reports:

- `apps/app-shell-app/model-inventory/design-tokenization-audit.md`
- `apps/app-shell-app/model-inventory/design-tokenization-audit.json`

Execution checklists:

- `design_system/checklists/color-token-audit-classifier-checklist.md`
- `design_system/checklists/app-shell-color-token-cleanup-checklist.md`
- `design_system/checklists/template-and-app-color-token-cleanup-checklist.md`

Current audit command:

```sh
bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens
```

## Snapshot

The repo-wide design-token audit scanned 14,846 files and reported 44,827 total debt findings across 1,117 files. Color-only debt, excluding spacing/px findings and allowlisted token-source matches, is currently 34,911 findings across 983 files.

| Color debt kind | Count | Meaning |
| --- | ---: | --- |
| `tailwind_color_utility` | 25,313 | Direct framework palette utilities such as `text-slate-500`, `bg-white/10`, or `border-blue-600` in feature code. |
| `color_literal` | 8,883 | Raw `#hex`, `rgb()`, `rgba()`, `hsl()`, or `oklch()` values outside allowlisted token-source files. |
| `theme_fallback_literal` | 506 | CSS variables with hardcoded color fallbacks in feature/theme code. |
| `palette_token_usage` | 164 | Feature code reaching into raw `--palette-*` tokens instead of semantic roles. |
| `arbitrary_color_utility` | 45 | Arbitrary Tailwind utilities embedding raw color literals. |

## Priority Index

| ID | Priority | Debt | Primary files/surfaces | Exit criteria |
| --- | --- | --- | --- | --- |
| CT-001 | P0 | Contrast checker is pointed at stale pre-restructure paths. `node design_system/scripts/check-token-contrast.mjs` currently fails looking for `design_system/tokens/primitives/colors.css`. | `design_system/scripts/check-token-contrast.mjs`, `design_system/tokens/CSS/primitives/colors.css`, `design_system/tokens/CSS/themes/light.css`, `design_system/tokens/CSS/themes/dark.css` | Contrast check resolves the current `tokens/CSS` paths and passes for light/dark theme pairs. |
| CT-002 | P0 | App-shell has the largest live color debt: 16,410 color findings in 593 files. | `apps/app-shell-app/sandbox-apps/**`, `apps/app-shell-app/platform/app-shell/src/style/semantic-theme.css` | App-shell color debt falls to zero or generated/sandbox surfaces are reclassified with documented ownership. |
| CT-003 | P0 | Customer-success templates have 8,003 color findings in 148 files, including copied vendor `ds-tokens/primitives/colors.css` files counted as app debt. | `apps/customer-success-app/Active/wa-aas/templates/**` | Template CSS consumes shared design-system tokens directly; copied vendor token files are removed, relocated, or allowlisted as generated artifacts. |
| CT-004 | P0 | Product templates have 4,815 color findings in 113 files, mostly direct Tailwind palette utilities. | `apps/product-app/templates/**` | Product templates consume semantic token utilities and stop using raw Tailwind palette classes for shared template surfaces. |
| CT-005 | P1 | Game surfaces have 3,833 color findings in 82 files. | `apps/game-app-app/**` | Game color effects either move to game-owned semantic tokens or get a documented game-surface exception. |
| CT-006 | P1 | Design-system files are still counted as debt: 1,078 color findings in `design_system/base` and 593 in `design_system/tokens`. | `design_system/base/**`, `design_system/tokens/CSS/primitives/colors.css`, `design_system/tokens/CSS/generated/figma.css` | Token-source and generated-token files are correctly classified; true design-system UI examples use semantic roles. |
| CT-007 | P1 | Raw palette access remains in feature/style code. | `apps/app-shell-app/platform/app-shell/src/style/semantic-theme.css`, design-system demo surfaces | Replace `--palette-*` usage with semantic roles such as `--surface-*`, `--text-*`, `--icon-*`, `--status-*`, or `--brand-*`. |
| CT-008 | P2 | Smaller app/service tails remain after the major surfaces. | `services/App-Shell`, `server-launcher`, `apps/project-management-app`, `services/creative`, `apps/tech-app`, `apps/chat-app`, `scripts`, `design_system/scripts` | Each project reaches zero color debt in the repo-wide design-token audit. |
| CT-009 | P2 | The audit still mixes production debt, generated-template debt, sandbox debt, and token-source classifier drift. | `apps/app-shell-app/model-inventory/src/audit-design-tokenization.ts` | The audit reports separate buckets for production app debt, generated/sandbox debt, token-source debt, and checker drift. |

## Project Counts

These counts are recalculated from non-allowlisted per-finding data in `design-tokenization-audit.json`.

| Project | Color debt files | Color findings | Tailwind utilities | Raw literals | Theme fallbacks | Palette token usage | Arbitrary color utilities |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `apps/app-shell-app` | 593 | 16,410 | 11,968 | 3,869 | 416 | 115 | 42 |
| `apps/customer-success-app` | 148 | 8,003 | 4,807 | 3,196 | 0 | 0 | 0 |
| `apps/product-app` | 113 | 4,815 | 4,812 | 3 | 0 | 0 | 0 |
| `apps/game-app` | 82 | 3,833 | 3,532 | 228 | 70 | 0 | 3 |
| `design_system/base` | 26 | 1,078 | 180 | 849 | 0 | 49 | 0 |
| `design_system/tokens` | 7 | 593 | 0 | 593 | 0 | 0 | 0 |
| `services/App-Shell` | 2 | 94 | 0 | 94 | 0 | 0 | 0 |
| `server-launcher` | 3 | 31 | 0 | 31 | 0 | 0 | 0 |
| `apps/project-management-app` | 2 | 21 | 1 | 0 | 20 | 0 | 0 |
| `services/creative` | 2 | 16 | 0 | 16 | 0 | 0 | 0 |
| `apps/tech-app` | 1 | 8 | 8 | 0 | 0 | 0 | 0 |
| `design_system/scripts` | 2 | 5 | 3 | 2 | 0 | 0 | 0 |
| `scripts` | 1 | 2 | 0 | 2 | 0 | 0 | 0 |
| `apps/chat-app` | 1 | 2 | 2 | 0 | 0 | 0 | 0 |

## Top Color Debt Files

| Count | Project | File | Main kinds |
| ---: | --- | --- | --- |
| 826 | `apps/app-shell-app` | `apps/app-shell-app/sandbox-apps/03-platform-runtime/69. OS/src/app/components/apps/Settings.tsx` | `tailwind_color_utility` x826 |
| 478 | `apps/app-shell-app` | `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/DocsApp.tsx` | `tailwind_color_utility` x426, `color_literal` x52 |
| 455 | `apps/app-shell-app` | `apps/app-shell-app/platform/app-shell/src/style/semantic-theme.css` | `color_literal` x423, `palette_token_usage` x32 |
| 426 | `apps/customer-success-app` | `apps/customer-success-app/Active/wa-aas/templates/Template - Solar/src/app/components/Estimator.tsx` | `tailwind_color_utility` x426 |
| 426 | `apps/product-app` | `apps/product-app/templates/Template - Solar/src/app/components/Estimator.tsx` | `tailwind_color_utility` x426 |
| 425 | `apps/app-shell-app` | `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ChatApp.tsx` | `tailwind_color_utility` x350, `color_literal` x75 |
| 423 | `apps/app-shell-app` | `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/ContactsApp.tsx` | `tailwind_color_utility` x394, `color_literal` x29 |
| 416 | `apps/app-shell-app` | `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/MailApp.tsx` | `tailwind_color_utility` x372, `color_literal` x44 |
| 399 | `apps/app-shell-app` | `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/KeepApp.tsx` | `tailwind_color_utility` x349, `color_literal` x50 |
| 395 | `apps/app-shell-app` | `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/SlidesApp.tsx` | `tailwind_color_utility` x264, `color_literal` x131 |
| 378 | `apps/app-shell-app` | `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/CalendarApp.tsx` | `tailwind_color_utility` x332, `color_literal` x46 |
| 375 | `apps/app-shell-app` | `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/DriveApp.tsx` | `tailwind_color_utility` x324, `color_literal` x51 |
| 317 | `apps/game-app` | `apps/game-app-app/game/Game - game/src/components/GuildOverlayNew.tsx` | `tailwind_color_utility` x317 |
| 316 | `apps/app-shell-app` | `apps/app-shell-app/sandbox-apps/admin-dashboard/All-in-One Productivity Tool/src/app/components/SheetsApp.tsx` | `tailwind_color_utility` x286, `color_literal` x30 |
| 266 | `apps/game-app` | `apps/game-app-app/game/Game - game/src/components/StatsScreen.tsx` | `tailwind_color_utility` x266 |
| 255 | `apps/game-app` | `apps/game-app-app/game/Game - game/src/components/SettingsScreen.tsx` | `tailwind_color_utility` x255 |

## Repeated Vendor Token Copies

The audit currently counts copied `vendor/ds-tokens/colors.css` files under customer-success templates as app debt. Each copy has 246 raw color literals. These should not be fixed one literal at a time.

| Count each | Pattern |
| ---: | --- |
| 246 | `apps/customer-success-app/Active/wa-aas/templates/*/src/styles/vendor/ds-tokens/colors.css` |

Closure options:

1. Replace copied vendor token files with imports from `@wa-aas/design-system-base/tokens/primitives/colors.css`.
2. Move generated/vendor token copies into a documented generated-artifact path and classify them separately.
3. If templates must be standalone, keep a generated manifest that proves the file mirrors the design-system token source.

## Closure Order

1. Fix `check-token-contrast.mjs` paths and run the contrast check.
2. Reclassify generated token-source files so `design_system/tokens/CSS/primitives/colors.css`, `figma.css`, and copied vendor token sheets do not inflate app debt.
3. Replace product/customer-success template Tailwind palette utilities with semantic roles.
4. Decide whether app-shell sandbox surfaces are production debt or generated/sandbox debt; route them into the right bucket.
5. Migrate `semantic-theme.css` away from raw color literals and `--palette-*` usage.
6. Close smaller project tails after the major buckets are under control.

## Verification

```sh
bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens -- --check --fail-on-debt
node design_system/scripts/check-token-contrast.mjs
node design_system/scripts/generate-design-tokens.mjs --check
```

Current status:

- `bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens -- --check --fail-on-debt` fails with 1,117 debt files and 44,827 total debt findings.
- `node design_system/scripts/check-token-contrast.mjs` fails before contrast evaluation because it resolves stale token paths.
