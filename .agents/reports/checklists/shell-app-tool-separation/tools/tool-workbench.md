<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Tool Workbench Tool Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `tool:tool-workbench`
Source: `tool/tool-workbench`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [tool.tool-workbench.unresolved-promotion-owningappdecision] Tool promotion decision promotion.owningAppDecision remains pending.
  - Severity/category: `review` / `promotion`
  - Evidence: `tool/tool-workbench/launch.json`
  - Remediation: Name the production owning app/team or explicitly retain the tool as a non-product utility.
- [ ] [tool.tool-workbench.unresolved-promotion-productiondatadecision] Tool promotion decision promotion.productionDataDecision remains pending.
  - Severity/category: `review` / `promotion`
  - Evidence: `tool/tool-workbench/launch.json`
  - Remediation: Name the production data/write authority or explicitly declare local-only/no-persistence behavior.

