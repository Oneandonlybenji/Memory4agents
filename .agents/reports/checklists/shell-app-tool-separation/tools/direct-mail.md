<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Direct Mail Tool Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `tool:direct-mail`
Source: `tool/direct-mail`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [tool.direct-mail.missing-launch-contract] Tool direct-mail has runtime/provenance files but no launch.json ownership contract.
  - Severity/category: `warning` / `launch-contract`
  - Evidence: `tool/README.md`, `tool/direct-mail`
  - Remediation: Add a launch contract or record an explicit non-product/operator/archive exemption.

