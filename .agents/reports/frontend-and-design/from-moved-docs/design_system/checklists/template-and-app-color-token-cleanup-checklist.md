# Template And App Color Token Cleanup Checklist

Generated: 2026-06-13

Source index: `design_system/checklists/color-token-debt-index.md`

Scope: CT-003, CT-004, CT-005, and CT-008. This checklist covers product templates, customer-success templates, game surfaces, and smaller remaining app/service tails.

## Current Baseline

| Surface | Color debt files | Color findings |
| --- | ---: | ---: |
| `apps/customer-success-app` | 148 | 8,003 |
| `apps/product-app` | 113 | 4,815 |
| `apps/game-app` | 82 | 3,833 |
| Smaller app/service tails | 17 | 179 |

Top repeated template issue: copied `vendor/ds-tokens/colors.css` files under customer-success templates are counted as app debt, with 246 raw color literals each.

## Checklist

- [ ] Remove or reclassify copied customer-success vendor token sheets.
  - Target: `apps/customer-success-app/Active/wa-aas/templates/*/src/styles/vendor/ds-tokens/colors.css`.
  - Prefer imports from `@wa-aas/design-system-base/tokens/primitives/colors.css` where templates do not need standalone snapshots.
  - If standalone snapshots are required, generate them from the design system and classify them as generated artifacts.

- [ ] Migrate customer-success template palette utilities.
  - Start with highest-count templates from the color debt index.
  - Replace Tailwind palette utilities with semantic template classes or design-system roles.
  - Keep brand-specific values in template token files, not component markup.

- [ ] Migrate product template palette utilities.
  - Start with `apps/product-app/templates/Template - Solar/src/app/components/Estimator.tsx`.
  - Continue with HVAC pages listed in the top debt table.
  - Keep customer-success and product template changes aligned where templates are duplicated.

- [ ] Decide game-surface policy.
  - Determine whether `apps/game-app-app/**` should consume global design-system tokens or game-owned semantic effect tokens.
  - Create game semantic roles for rarity, glow, panel, HUD, and status effects where needed.
  - Document any deliberate game-only exceptions.

- [ ] Close smaller app/service tails.
  - `services/App-Shell`: 94 color findings.
  - `server-launcher`: 31 color findings.
  - `apps/project-management-app`: 21 color findings.
  - `services/creative`: 16 color findings.
  - `apps/tech-app`: 8 color findings.
  - `apps/chat-app`: 2 color findings.
  - `scripts` and `design_system/scripts`: 7 combined color findings.

- [ ] Refresh counts and index.
  - Rerun the design-token audit after each batch.
  - Update `design_system/checklists/color-token-debt-index.md`.
  - Keep duplicated template pairs synchronized.

## Acceptance Criteria

- [ ] Customer-success template color debt reaches zero or generated token sheets are separately classified.
- [ ] Product template color debt reaches zero.
- [ ] Game surfaces either reach zero global color debt or have game-owned semantic token exceptions.
- [ ] Smaller app/service tails reach zero.
- [ ] Duplicated product/customer-success templates do not drift after cleanup.

## Verification

```sh
bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens -- --check --fail-on-debt
node design_system/scripts/check-design-system-intake.mjs
node design_system/scripts/generate-design-tokens.mjs --check
```

The repo-wide debt gate is expected to fail until all open color-token checklist items are complete or reclassified.
