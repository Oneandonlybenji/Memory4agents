# Font Token Gap Audit

Generated: 2026-06-13T00:25:01.347Z

Scope: app-owned CSS/HTML under `apps/*`, with token definitions collected from `apps`, `design_system/base`, `design_system/tokens`, and `libraries/platform`.

## Summary

- Font-like token definitions found: 523
- App font-like token references found: 1765
- Undefined font-like token names: 0
- Generated or legacy font token references: 461
- Raw or prohibited CSS typography declarations: 1269
- Arbitrary typography classes in app TS/TSX/JS/JSX: not scanned by default; run with `--include-arbitrary-classes`
- Remote font delivery references: 8

## App Counts

| App | Font token refs | Missing font token refs | Generated/legacy font refs | Raw CSS typography | Arbitrary type classes | Remote font delivery |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| app-shell-app | 837 | 0 | 71 | 642 | 0 | 0 |
| chat-app | 18 | 0 | 0 | 0 | 0 | 0 |
| creative-app | 76 | 0 | 0 | 0 | 0 | 0 |
| crm-tool | 18 | 0 | 0 | 0 | 0 | 0 |
| customer-success | 378 | 0 | 195 | 336 | 0 | 4 |
| finance-app | 0 | 0 | 0 | 0 | 0 | 0 |
| front-end | 0 | 0 | 0 | 0 | 0 | 0 |
| legal-app | 18 | 0 | 0 | 0 | 0 | 0 |
| product-app | 309 | 0 | 195 | 288 | 0 | 4 |
| project-management | 63 | 0 | 0 | 3 | 0 | 0 |
| sandbox | 0 | 0 | 0 | 0 | 0 | 0 |
| tech | 48 | 0 | 0 | 0 | 0 | 0 |

## Undefined Font Token Names

| Token | Files |
| --- | --- |
| _None_ | |

## Generated Or Legacy Font Token References

- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--font-size`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--font-weight-normal`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--text-2xl`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--font-weight-medium`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--text-xl`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--font-weight-medium`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--text-lg`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--font-weight-medium`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--font-weight-medium`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--font-weight-medium`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `--font-weight-normal`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--font-weight-medium`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--text-xs`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--font-weight-medium`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--font-size`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--text-2xl`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--font-weight-semibold`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--text-xl`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--font-weight-semibold`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--text-lg`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--font-weight-medium`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--font-weight-medium`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--font-weight-normal`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--font-weight-medium`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--font-weight-medium`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--font-weight-normal`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--font-weight-semibold`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--font-weight-normal`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `--font-weight-normal`
- `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css`: `--text-xl`
- `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css`: `--text-lg`
- `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css`: `--text-sm`
- `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css`: `--text-xs`
- `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css`: `--text-sm`
- `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css`: `--text-2xl`
- `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css`: `--text-lg`
- `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css`: `--text-sm`
- `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css`: `--text-xs`
- `apps/app-shell-app/platform/app-shell/src/style/chat/tokens.css`: `--text-sm`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-font-rhythm.css`: `--text-xs`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-font-rhythm.css`: `--text-xs`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-font-rhythm.css`: `--text-sm`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-font-rhythm.css`: `--text-sm`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-font-rhythm.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-font-rhythm.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-font-rhythm.css`: `--text-lg`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-font-rhythm.css`: `--text-xl`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-font-rhythm.css`: `--text-2xl`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-font-rhythm.css`: `--text-xs`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-font-rhythm.css`: `--text-xs`
- `apps/app-shell-app/platform/app-shell/src/style/game/theme.css`: `--font-size`
- `apps/app-shell-app/platform/app-shell/src/style/game/theme.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/game/theme.css`: `--font-weight-normal`
- `apps/app-shell-app/platform/app-shell/src/style/sandbox/theme.css`: `--font-size`
- `apps/app-shell-app/platform/app-shell/src/style/sandbox/theme.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/sandbox/theme.css`: `--font-weight-normal`
- `apps/app-shell-app/platform/app-shell/src/style/tech/theme.css`: `--font-size`
- `apps/app-shell-app/platform/app-shell/src/style/tech/theme.css`: `--text-base`
- `apps/app-shell-app/platform/app-shell/src/style/tech/theme.css`: `--font-weight-normal`
- `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/default_shadcn_theme.css`: `--font-size`
- `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/default_shadcn_theme.css`: `--text-2xl`
- `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/default_shadcn_theme.css`: `--font-weight-medium`
- `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/default_shadcn_theme.css`: `--text-xl`
- `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/default_shadcn_theme.css`: `--font-weight-medium`
- `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/default_shadcn_theme.css`: `--text-lg`
- `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/default_shadcn_theme.css`: `--font-weight-medium`
- `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/default_shadcn_theme.css`: `--text-base`
- `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/default_shadcn_theme.css`: `--font-weight-medium`

## Raw Or Prohibited CSS Typography Examples

- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-size: var(--font-size, var(--brand-font-size-base, 16px))`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-size: var(--text-base)`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-weight: var(--font-weight-normal, var(--brand-font-weight-normal, 400))`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-size: var(--text-2xl)`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-weight: var(--font-weight-medium)`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-size: var(--text-xl)`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-weight: var(--font-weight-medium)`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-size: var(--text-lg)`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-weight: var(--font-weight-medium)`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-size: var(--text-base)`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-weight: var(--font-weight-medium)`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-size: var(--text-base)`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-weight: var(--font-weight-medium)`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-size: var(--text-base)`
- `apps/app-shell-app/platform/app-shell/src/style/base-typography.css`: `font-weight: var(--font-weight-normal)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: 0.625rem`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: 600`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `line-height: 1.2`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `letter-spacing: 0.2em`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `letter-spacing: 0.18em`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: 0.75rem`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `line-height: 1.5`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: 600`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: 500`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: 0.75rem`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `line-height: 1.5`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: 500`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: 0.6875rem`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `line-height: 1`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: 0.6875rem`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `line-height: 1`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: var(--font-weight-medium)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: var(--text-base)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: var(--text-xs)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: var(--font-weight-medium)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `line-height: 1`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: var(--font-size)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: var(--text-2xl)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: var(--font-weight-semibold)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: var(--text-xl)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: var(--font-weight-semibold)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: var(--text-lg)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: var(--font-weight-medium)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: var(--text-base)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: var(--font-weight-medium)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: var(--text-base)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: var(--font-weight-normal)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: var(--text-base)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: var(--font-weight-medium)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: var(--text-base)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: var(--font-weight-medium)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: var(--text-base)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: var(--font-weight-normal)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: 1.125rem`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: var(--font-weight-semibold)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: 0.8125rem`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: var(--font-weight-normal)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `line-height: 1.5rem`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: 0.8125rem`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-weight: var(--font-weight-normal)`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: 1.25rem`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: 1.375rem`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: 0.875rem`
- `apps/app-shell-app/platform/app-shell/src/style/chat/theme.css`: `font-size: 1.5rem`
- `apps/app-shell-app/platform/app-shell/src/style/creative/theme.css`: `font-size: 1.35rem`
- `apps/app-shell-app/platform/app-shell/src/style/creative/theme.css`: `font-weight: 600`
- `apps/app-shell-app/platform/app-shell/src/style/creative/theme.css`: `line-height: 1.1`
- `apps/app-shell-app/platform/app-shell/src/style/creative/theme.css`: `letter-spacing: 0`
- `apps/app-shell-app/platform/app-shell/src/style/creative/theme.css`: `font-size: 1.75rem`
- `apps/app-shell-app/platform/app-shell/src/style/creative/theme.css`: `font-size: 0.875rem`
- `apps/app-shell-app/platform/app-shell/src/style/creative/theme.css`: `line-height: 1.55`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-animation-examples.css`: `font-weight: 700`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-animation-examples.css`: `letter-spacing: 0.04em`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-button-rhythm.css`: `font-size: 0.8125rem`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-button-rhythm.css`: `line-height: 1.1`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-button-rhythm.css`: `font-weight: 500`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-button-rhythm.css`: `font-size: 0.75rem`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-button-rhythm.css`: `font-size: 0.875rem`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-font-rhythm.css`: `line-height: 1.2`
- `apps/app-shell-app/platform/app-shell/src/style/crm/crm-font-rhythm.css`: `line-height: 1.2`

## Arbitrary Typography Class Examples

- None found.

## Remote Font Delivery Examples

- `apps/customer-success-app/Active/wa-aas/templates/Project - Integrated Factoring/src/styles/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');`
- `apps/customer-success-app/Active/wa-aas/templates/Template - Digital Product/src/styles/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&display=swap');`
- `apps/customer-success-app/Active/wa-aas/templates/Template - Electrician/src/styles/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');`
- `apps/customer-success-app/Active/wa-aas/templates/Template - Suppliment/src/styles/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap');`
- `apps/product-app/templates/Project - Integrated Factoring/src/style/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');`
- `apps/product-app/templates/Template - Digital Product/src/style/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&display=swap');`
- `apps/product-app/templates/Template - Electrician/src/style/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');`
- `apps/product-app/templates/Template - Suppliment/src/style/fonts.css`: `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap');`

## Acceptance Criteria

- [x] Every undefined font-like token is either defined in the correct app/base theme layer or replaced with an existing token.
- [ ] Generated `--app-css-*type*` and legacy `--text-*` aliases are promoted to stable semantic/base/app-local names where they are production surfaces.
- [ ] Raw or prohibited CSS typography declarations are migrated to tokens or documented as deliberate exceptions.
- [ ] App-local Google Fonts and remote font delivery references are moved into the design-system font asset intake contract.
- [ ] JSX arbitrary typography classes are not part of the default font-delivery audit; run `node design_system/scripts/check-font-token-gaps.mjs --include-arbitrary-classes` for the heavier scan.
