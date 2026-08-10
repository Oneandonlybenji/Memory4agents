---
description: Resolve and run Codex red RYG checklist scouting
argument-hint: TARGET=1|2|3|4|5|all|recent|roadmap2|verifying
---

Run the Codex red RYG resolver from the repo root:

```bash
bun run --cwd launch checklists:codex:red -- --target "$TARGET" --write-report
```

Review the generated plan and launch only the Codex scout prompt it returns. The scout is read-only by default: it proposes already-complete checklist rows with concrete evidence, but it does not edit checkboxes or the generated RYG index.
