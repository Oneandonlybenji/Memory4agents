<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Personal Workbench Tool Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `tool:personal-workbench`
Source: `tool/personal-workbench`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [tool.personal-workbench.unresolved-promotion-owningappdecision] Tool promotion decision promotion.owningAppDecision remains pending.
  - Severity/category: `review` / `promotion`
  - Evidence: `tool/personal-workbench/launch.json`
  - Remediation: Name the production owning app/team or explicitly retain the tool as a non-product utility.
- [ ] [tool.personal-workbench.unresolved-promotion-productiondatadecision] Tool promotion decision promotion.productionDataDecision remains pending.
  - Severity/category: `review` / `promotion`
  - Evidence: `tool/personal-workbench/launch.json`
  - Remediation: Name the production data/write authority or explicitly declare local-only/no-persistence behavior.
- [ ] [tool.personal-workbench.catalog-registration-missing] Canonical tool catalog does not contain launch route /tools/personal-workbench.
  - Severity/category: `review` / `registry`
  - Evidence: `apps/app-shell-app/src/app/components/tools/tool-catalog.ts`, `tool/personal-workbench/launch.json`
  - Remediation: Register the reviewed native/Sandbox destination or retain the tool as an unpromoted launch capsule.

