<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Workflow Builder Tool Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `tool:workflow-builder`
Source: `tool/workflow-builder`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [tool.workflow-builder.missing-lifecycleclass] Tool launch contract is missing required field lifecycleClass.
  - Severity/category: `warning` / `launch-contract`
  - Evidence: `launch/shell-app-tool-boundaries.json`, `tool/workflow-builder/launch.json`
  - Remediation: Set lifecycleClass to an explicit reviewed value.
- [ ] [tool.workflow-builder.unresolved-promotion-owningappdecision] Tool promotion decision promotion.owningAppDecision remains pending.
  - Severity/category: `review` / `promotion`
  - Evidence: `tool/workflow-builder/launch.json`
  - Remediation: Name the production owning app/team or explicitly retain the tool as a non-product utility.
- [ ] [tool.workflow-builder.unresolved-promotion-productiondatadecision] Tool promotion decision promotion.productionDataDecision remains pending.
  - Severity/category: `review` / `promotion`
  - Evidence: `tool/workflow-builder/launch.json`
  - Remediation: Name the production data/write authority or explicitly declare local-only/no-persistence behavior.

