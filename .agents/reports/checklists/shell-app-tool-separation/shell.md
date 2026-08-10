<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# App Shell Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `shell:shell`
Source: `apps/app-shell-app`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [shell.shell.stale-cross-app-baseline] 1 cross-app baseline entry/entries point to missing source files.
  - Severity/category: `warning` / `boundary`
  - Evidence: `apps/app-shell-app/src/sandbox/src/pages/legal/ContractsPage.tsx`, `services/App-Shell/app-shell-guards/cross-app-dependency-baseline.json`
  - Remediation: Verify the sources were retired, then refresh the exact guard baseline without accepting unrelated new violations.
- [ ] [shell.shell.cross-app-sandbox-alias] 266 ratcheted sandbox-alias baseline entry/entries span 184 file(s).
  - Severity/category: `review` / `boundary`
  - Evidence: `apps/app-shell-app/platform/app-shell/src/next/createSubAppNextConfig.ts`, `apps/app-shell-app/src/app/sandbox/[[...path]]/page.tsx`, `apps/app-shell-app/src/app/sandbox/api/wcag/latest-report/route.ts`, `apps/app-shell-app/src/app/sandbox/layout.tsx`, `apps/app-shell-app/src/app/tsconfig.json`, `apps/app-shell-app/src/sandbox/src/pages/activity/ToDoPage.tsx`, `services/App-Shell/app-shell-guards/cross-app-dependency-baseline.json`
  - Remediation: Burn down the named migration debt without increasing its ratcheted baseline; use the focused guard to detect new violations.
- [ ] [shell.shell.cross-app-sibling-app-source] 162 ratcheted sibling-app-source baseline entry/entries span 55 file(s).
  - Severity/category: `review` / `boundary`
  - Evidence: `apps/app-shell-app/content/audiences/src/data/audiences-schema.json`, `apps/app-shell-app/content/audiences/src/data/manifest.json`, `apps/app-shell-app/content/campaigns/src/data/campaigns-schema.json`, `apps/app-shell-app/content/campaigns/src/data/manifest.json`, `apps/app-shell-app/content/chat/src/data/chat-schema.json`, `apps/app-shell-app/content/chat/src/data/manifest.json`, `services/App-Shell/app-shell-guards/cross-app-dependency-baseline.json`
  - Remediation: Burn down the named migration debt without increasing its ratcheted baseline; use the focused guard to detect new violations.
- [ ] [shell.shell.layer-allowlist-apps-cannot-import-services] 2 accepted apps-cannot-import-services layer-boundary exception(s) remain.
  - Severity/category: `review` / `boundary`
  - Evidence: `apps/app-shell-app/platform-ops/scripts/dev/dev-session.mjs`, `apps/app-shell-app/platform-ops/scripts/quality/boundaries-allowlist.json`, `apps/app-shell-app/platform/static-server/src/lib/api.test.ts`
  - Remediation: Move the dependency through the allowed contract/API boundary, then remove the exception.

