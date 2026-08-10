# Color Token Audit And Classifier Checklist

Generated: 2026-06-13

Source index: `design_system/checklists/color-token-debt-index.md`

Scope: CT-001, CT-006, and CT-009. This checklist is for making the color-token audit trustworthy before large cleanup work starts.

## Current Baseline

- Repo-wide design-token audit: 1,117 debt files and 44,827 total debt findings.
- Color-only recalculated debt: 34,911 findings across 983 files.
- Token-source/generated files are still counted as debt in some places.
- `node design_system/scripts/check-token-contrast.mjs` currently fails before contrast evaluation because it looks for stale paths.

## Checklist

- [ ] Fix contrast checker paths.
  - Update `design_system/scripts/check-token-contrast.mjs` to read from current token paths:
    - `design_system/tokens/CSS/primitives/colors.css`
    - `design_system/tokens/CSS/themes/light.css`
    - `design_system/tokens/CSS/themes/dark.css`
  - Preserve support for current generated token format.
  - Verify light and dark contrast pairs run instead of failing on `ENOENT`.

- [ ] Reclassify canonical design-system token files.
  - Ensure `design_system/tokens/CSS/primitives/colors.css` is treated as token-source debt, not app debt.
  - Ensure `design_system/tokens/CSS/generated/figma.css` is treated as generated token-source debt, not app debt.
  - Confirm generated token files are still scanned for structural drift where appropriate.

- [ ] Reclassify generated or mirrored design-system component files.
  - Review `design_system/base/mirrored-components/**` findings.
  - Separate actual design-system example UI debt from mirrored app debt.
  - Document the chosen classifier rule in the audit script or index.

- [ ] Reclassify copied vendor token sheets.
  - Identify `apps/customer-success-app/Active/wa-aas/templates/*/src/styles/vendor/ds-tokens/colors.css`.
  - Decide whether they should be removed, imported from the design system, or classified as generated standalone-template artifacts.
  - Avoid one-literal-at-a-time edits for copied token sheets.

- [ ] Split audit output buckets.
  - Production app debt.
  - Generated template debt.
  - Sandbox/demo debt.
  - Token-source/generated-token debt.
  - Checker drift.

- [ ] Refresh the index after classifier changes.
  - Rerun the repo-wide audit.
  - Recalculate color-only non-allowlisted counts.
  - Update `design_system/checklists/color-token-debt-index.md`.

## Acceptance Criteria

- [ ] `node design_system/scripts/check-token-contrast.mjs` runs against current token files.
- [ ] Design-system token-source files are not counted as app color debt.
- [ ] Copied vendor token sheets are classified or removed according to a documented ownership rule.
- [ ] The color debt index separates production cleanup from generated/sandbox/classifier cleanup.

## Verification

```sh
node design_system/scripts/check-token-contrast.mjs
bun run --cwd apps/app-shell-app/model-inventory audit:design-tokens
node design_system/scripts/generate-design-tokens.mjs --check
```
