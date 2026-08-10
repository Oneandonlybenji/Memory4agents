<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Crypto Analyzer Tool Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `tool:crypto-analyzer`
Source: `tool/crypto-analyzer`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [tool.crypto-analyzer.missing-lifecycleclass] Tool launch contract is missing required field lifecycleClass.
  - Severity/category: `warning` / `launch-contract`
  - Evidence: `launch/shell-app-tool-boundaries.json`, `tool/crypto-analyzer/launch.json`
  - Remediation: Set lifecycleClass to an explicit reviewed value.
- [ ] [tool.crypto-analyzer.unresolved-promotion-owningappdecision] Tool promotion decision promotion.owningAppDecision remains pending.
  - Severity/category: `review` / `promotion`
  - Evidence: `tool/crypto-analyzer/launch.json`
  - Remediation: Name the production owning app/team or explicitly retain the tool as a non-product utility.
- [ ] [tool.crypto-analyzer.unresolved-promotion-productiondatadecision] Tool promotion decision promotion.productionDataDecision remains pending.
  - Severity/category: `review` / `promotion`
  - Evidence: `tool/crypto-analyzer/launch.json`
  - Remediation: Name the production data/write authority or explicitly declare local-only/no-persistence behavior.
- [ ] [tool.crypto-analyzer.catalog-registration-missing] Canonical tool catalog does not contain launch route /tools/crypto-analyzer.
  - Severity/category: `review` / `registry`
  - Evidence: `apps/app-shell-app/src/app/components/tools/tool-catalog.ts`, `tool/crypto-analyzer/launch.json`
  - Remediation: Register the reviewed native/Sandbox destination or retain the tool as an unpromoted launch capsule.

