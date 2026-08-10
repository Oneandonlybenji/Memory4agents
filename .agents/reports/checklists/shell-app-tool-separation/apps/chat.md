<!-- generated-by: shell-app-tool-drift; do-not-edit -->
# Chat App Separation Drift Checklist Draft

Status: generated review draft — do not record completion here
Surface: `app:chat`
Source: `apps/chat-app`
Suggested active lane: `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists`

Review each row, copy accepted work into the canonical active lane, and
attach the matching source/test/runtime proof there.

## Findings

- [ ] [app.chat.cross-app-sibling-app-source] 1 ratcheted sibling-app-source baseline entry/entries span 1 file(s).
  - Severity/category: `review` / `boundary`
  - Evidence: `apps/chat-app/src/app/next.config.ts`, `services/App-Shell/app-shell-guards/cross-app-dependency-baseline.json`
  - Remediation: Burn down the named migration debt without increasing its ratcheted baseline; use the focused guard to detect new violations.

