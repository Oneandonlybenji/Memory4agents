---
name: codex-ryg-checklists
description: Resolve and execute WA-AAS red, yellow, and green Checklist RYG workflows through Codex-native scripts, prompts, Git lanes, and verification gates.
---

# Codex RYG Checklists

Use this skill when the user asks Codex to run, set up, or operate red/yellow/green checklist workflows in this repo.

## Command Map

- Red: `bun run --cwd launch checklists:codex:red -- --target <1|2|3|4|5|all|recent|roadmap2|verifying>`
- Yellow: `bun run --cwd launch checklists:codex:yellow -- --target <1|2|3|reverification|all|product|design|platform|security|data>`
- Green: `bun run --cwd launch checklists:codex:green -- --mode <easy-wins|catch-up|focus> --profile <med|high|xhigh>`

## Rules

1. Follow the active `AGENTS.md` chain, then read the compact Codex bootstrap and the RYG strategy README. Read `ORCHESTRATION.md` only for delegation and `WORKFLOW_PARITY.md` only when translating Claude behavior.
2. Use the RYG runner to resolve checklist candidates. Do not hand-parse the index in chat when the script exists.
3. Red and yellow are scout lanes. They propose already-complete rows with evidence and stay read-only unless the conductor explicitly asks for verified edits.
4. Green is implementation work. Use `checklists:codex:throttle:<profile>` for active-model effort budgeting, then use the checklist Git lane/worktree before editing.
5. Never hand-edit `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md`; refresh it through the checklist refresh command.
6. Never auto-archive checklists from the runner. Let checklist refresh verification decide.
7. Yellow 3 is the failed archived-Green re-verification lane. Its open rows are machine-owned, so the runner permits generated-only candidates only for sidecar entries explicitly marked `lane: yellow-3`.
8. Red `recent`, `roadmap2`, and `verifying` select the `Roadmap 2 - verifying & filtering` lane, rank its easiest bounded work first, revalidate live checklist state, and enforce the five-checklist batch cap.

## Verification

Run focused checks after changing this setup:

```bash
node --check services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.js
node services/App-Shell/repo-markdown-ingestor/scripts/codex-ryg-command-runner.test.js
node services/App-Shell/repo-markdown-ingestor/scripts/usage-throttle.test.js
node services/App-Shell/repo-markdown-ingestor/scripts/codex-swarm-questionnaire.test.js
```
