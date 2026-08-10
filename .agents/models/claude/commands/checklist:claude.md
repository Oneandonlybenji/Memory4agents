---
description: Plan and launch reset-aware Claude checklist agents
argument-hint: [extra coordinator flags]
allowed-tools: Bash(bun run checklist:claude*), Bash(bun run checklists:claude*), Read, Grep, Glob
---

Run the reset-aware Claude checklist coordinator.

Default live launch:

```bash
bun run checklist:claude -- $ARGUMENTS
```

If the user asks for a plan only, use:

```bash
bun run checklist:claude:plan -- $ARGUMENTS
```

Before running, preserve these constraints:

- The coordinator reads Claude usage from `CLAUDE_USAGE_FILE`, `CLAUDE_USAGE_COMMAND`, or the `CLAUDE_*_TOKENS` env vars.
- The reset date comes from `CLAUDE_RESET_AT` or `--reset-at`.
- The default daily target is 50% of remaining tokens per day until reset.
- The terminal cap stays at five.
- Report generated paths, spawned terminal status, and any usage/config warnings back to the user.
