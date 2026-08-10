<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Utilities Status Tool Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `tool:utilities-status`
Source: `tool/utilities-status`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [tool.utilities-status.missing-launch-contract] Tool utilities-status has runtime/provenance files but no launch.json ownership contract.
  - Severity/category: `warning` / `launch-contract`
  - Evidence: `tool/README.md`, `tool/utilities-status`
  - Remediation: Add a launch contract or record an explicit non-product/operator/archive exemption.

