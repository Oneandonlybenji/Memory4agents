<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Space Man Tool Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `tool:space-man`
Source: `tool/space-man`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [tool.space-man.unresolved-promotion-owningappdecision] Tool promotion decision promotion.owningAppDecision remains pending.
  - Severity/category: `review` / `promotion`
  - Evidence: `tool/space-man/launch.json`
  - Remediation: Name the production owning app/team or explicitly retain the tool as a non-product utility.
- [ ] [tool.space-man.unresolved-promotion-productiondatadecision] Tool promotion decision promotion.productionDataDecision remains pending.
  - Severity/category: `review` / `promotion`
  - Evidence: `tool/space-man/launch.json`
  - Remediation: Name the production data/write authority or explicitly declare local-only/no-persistence behavior.

