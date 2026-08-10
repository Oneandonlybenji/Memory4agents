<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Micro App Template Tool Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `tool:micro-app-template`
Source: `tool/micro-app-template`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [tool.micro-app-template.missing-launch-contract] Tool micro-app-template has runtime/provenance files but no launch.json ownership contract.
  - Severity/category: `warning` / `launch-contract`
  - Evidence: `tool/README.md`, `tool/micro-app-template`
  - Remediation: Add a launch contract or record an explicit non-product/operator/archive exemption.

