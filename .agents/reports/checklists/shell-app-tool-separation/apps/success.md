<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Customer Success App Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `app:success`
Source: `apps/customer-success-app`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [app.success.layer-allowlist-apps-cannot-import-services] 1 accepted apps-cannot-import-services layer-boundary exception(s) remain.
  - Severity/category: `warning` / `boundary`
  - Evidence: `apps/app-shell-app/platform-ops/scripts/quality/boundaries-allowlist.json`, `apps/customer-success-app/Active/wa-aas/src/app/next.config.ts`
  - Remediation: Remove stale allowlist entries after confirming their source files were retired.

