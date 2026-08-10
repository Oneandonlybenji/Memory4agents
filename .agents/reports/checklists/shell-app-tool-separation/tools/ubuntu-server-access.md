<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Ubuntu Server Access Tool Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `tool:ubuntu-server-access`
Source: `tool/ubuntu-server-access`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [tool.ubuntu-server-access.missing-launch-contract] Tool ubuntu-server-access has runtime/provenance files but no launch.json ownership contract.
  - Severity/category: `warning` / `launch-contract`
  - Evidence: `tool/README.md`, `tool/ubuntu-server-access`
  - Remediation: Add a launch contract or record an explicit non-product/operator/archive exemption.

