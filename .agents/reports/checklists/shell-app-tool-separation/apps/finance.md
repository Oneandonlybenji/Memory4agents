<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Finance App Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `app:finance`
Source: `apps/finance-app`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [app.finance.cross-app-sandbox-alias] 2 ratcheted sandbox-alias baseline entry/entries span 2 file(s).
  - Severity/category: `review` / `boundary`
  - Evidence: `apps/finance-app/src/app/next.config.ts`, `apps/finance-app/src/app/tsconfig.json`, `services/App-Shell/app-shell-guards/cross-app-dependency-baseline.json`
  - Remediation: Burn down the named migration debt without increasing its ratcheted baseline; use the focused guard to detect new violations.
- [ ] [app.finance.cross-app-sibling-app-source] 6 ratcheted sibling-app-source baseline entry/entries span 2 file(s).
  - Severity/category: `review` / `boundary`
  - Evidence: `apps/finance-app/src/app/next.config.ts`, `apps/finance-app/src/app/tsconfig.json`, `services/App-Shell/app-shell-guards/cross-app-dependency-baseline.json`
  - Remediation: Burn down the named migration debt without increasing its ratcheted baseline; use the focused guard to detect new violations.
- [ ] [app.finance.missing-readme] App root apps/finance-app has no owner-facing README.
  - Severity/category: `review` / `documentation`
  - Evidence: `apps/README.md`, `apps/finance-app`
  - Remediation: Add a short app README naming domain ownership, shell registration, backend contract, and focused verification commands.

