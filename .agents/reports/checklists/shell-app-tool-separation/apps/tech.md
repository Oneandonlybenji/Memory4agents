<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Tech App Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `app:tech`
Source: `apps/tech-app`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Techscrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [app.tech.cross-app-sandbox-alias] 9 ratcheted sandbox-alias baseline entry/entries span 1 file(s).
  - Severity/category: `review` / `boundary`
  - Evidence: `apps/tech-app/src/app/next.config.ts`, `services/App-Shell/app-shell-guards/cross-app-dependency-baseline.json`
  - Remediation: Burn down the named migration debt without increasing its ratcheted baseline; use the focused guard to detect new violations.
- [ ] [app.tech.cross-app-sibling-app-source] 2 ratcheted sibling-app-source baseline entry/entries span 1 file(s).
  - Severity/category: `review` / `boundary`
  - Evidence: `apps/tech-app/src/app/next.config.ts`, `services/App-Shell/app-shell-guards/cross-app-dependency-baseline.json`
  - Remediation: Burn down the named migration debt without increasing its ratcheted baseline; use the focused guard to detect new violations.
- [ ] [app.tech.missing-readme] App root apps/tech-app has no owner-facing README.
  - Severity/category: `review` / `documentation`
  - Evidence: `apps/README.md`, `apps/tech-app`
  - Remediation: Add a short app README naming domain ownership, shell registration, backend contract, and focused verification commands.

