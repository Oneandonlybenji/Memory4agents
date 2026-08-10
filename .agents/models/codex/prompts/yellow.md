---
description: Resolve and run Codex yellow RYG checklist scouting
argument-hint: TARGET=1|2|all|product|design|platform|security|data
---

Run the Codex yellow RYG resolver from the repo root:

```bash
bun run --cwd launch checklists:codex:yellow -- --target "$TARGET" --write-report
```

Review the generated plan and launch only the Codex scout prompt it returns. If the plan is large or contains `/runtime-source/` checklists, narrow the target unless the conductor explicitly chooses `--allow-large`.
