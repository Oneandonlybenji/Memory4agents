<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Creative App Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `app:creative`
Source: `apps/creative-app`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [app.creative.cross-app-sandbox-alias] 12 ratcheted sandbox-alias baseline entry/entries span 3 file(s).
  - Severity/category: `review` / `boundary`
  - Evidence: `apps/creative-app/src/app/features/video-editor/CreativeVideoEditorPage.tsx`, `apps/creative-app/src/app/next.config.ts`, `apps/creative-app/src/app/tsconfig.json`, `services/App-Shell/app-shell-guards/cross-app-dependency-baseline.json`
  - Remediation: Burn down the named migration debt without increasing its ratcheted baseline; use the focused guard to detect new violations.
- [ ] [app.creative.missing-readme] App root apps/creative-app has no owner-facing README.
  - Severity/category: `review` / `documentation`
  - Evidence: `apps/README.md`, `apps/creative-app`
  - Remediation: Add a short app README naming domain ownership, shell registration, backend contract, and focused verification commands.

