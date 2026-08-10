---
description: Resolve and run Codex green RYG checklist implementation
argument-hint: MODE=easy-wins|catch-up|focus PROFILE=med|high|xhigh
---

Run the Codex green RYG resolver from the repo root:

```bash
bun run --cwd launch checklists:codex:green -- --mode "$MODE" --profile "$PROFILE" --write-report
```

Review the generated plan, reserve the selected Codex profile if appropriate, create the checklist Git lane, and launch only the generated implementation prompt. The worker must use the assigned branch/worktree before editing, run focused verification, and flip only rows it actually completed and verified.
