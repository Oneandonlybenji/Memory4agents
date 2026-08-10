<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Creative Builder Tool Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `tool:creative-builder`
Source: `tool/creative-builder`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [tool.creative-builder.missing-lifecycleclass] Tool launch contract is missing required field lifecycleClass.
  - Severity/category: `warning` / `launch-contract`
  - Evidence: `launch/shell-app-tool-boundaries.json`, `tool/creative-builder/launch.json`
  - Remediation: Set lifecycleClass to an explicit reviewed value.
- [ ] [tool.creative-builder.unresolved-promotion-owningappdecision] Tool promotion decision promotion.owningAppDecision remains pending.
  - Severity/category: `review` / `promotion`
  - Evidence: `tool/creative-builder/launch.json`
  - Remediation: Name the production owning app/team or explicitly retain the tool as a non-product utility.
- [ ] [tool.creative-builder.unresolved-promotion-productiondatadecision] Tool promotion decision promotion.productionDataDecision remains pending.
  - Severity/category: `review` / `promotion`
  - Evidence: `tool/creative-builder/launch.json`
  - Remediation: Name the production data/write authority or explicitly declare local-only/no-persistence behavior.
- [ ] [tool.creative-builder.catalog-registration-missing] Canonical tool catalog does not contain launch route /tools/creative-builder.
  - Severity/category: `review` / `registry`
  - Evidence: `apps/app-shell-app/src/app/components/tools/tool-catalog.ts`, `tool/creative-builder/launch.json`
  - Remediation: Register the reviewed native/Sandbox destination or retain the tool as an unpromoted launch capsule.

