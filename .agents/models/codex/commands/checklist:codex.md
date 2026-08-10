---
description: Plan and launch reset-aware Codex checklist agents
argument-hint: [extra coordinator flags]
allowed-tools: Bash(bun run --cwd launch checklists:codex*), Read, Grep, Glob
---

Run the reset-aware Codex checklist coordinator.

Default live launch:

```bash
bun run --cwd launch checklists:codex -- $ARGUMENTS
```

If the user asks for a plan only, use:

```bash
bun run --cwd launch checklists:codex:plan -- $ARGUMENTS
```

For archived Green checklists that failed current-source re-verification, select the dedicated Yellow 3 lane:

```bash
bun run --cwd launch checklists:codex:yellow -- --target 3 --json
```

Yellow 3 rows are generated verification follow-ups. The runner admits them only when the JSON sidecar also identifies the checklist as `lane: yellow-3`.

Before running, preserve these constraints:

- The coordinator reads local Codex usage from redacted local session `token_count` events, `CODEX_ACCOUNT_USAGE_COMMAND`, `CODEX_ACCOUNT_USAGE_JSON`, `CODEX_ACCOUNT_USAGE_PATH`, or the `CODEX_*_TOKENS` env vars.
- Exact token quota fields win when provided; otherwise local Codex session `token_count` rate-limit reset data scales the fallback daily token budget.
- The reset target stays around 50% daily use by default through `CHECKLIST_CODEX_TARGET_DAILY_USAGE_RATIO=0.5`.
- The terminal cap stays at five.
- Broad/meta checklist rollups are deprioritized unless `--include-meta-checklists` is passed.
- Git lanes are enabled by default. Each selected checklist gets `checklist/<owner>/<slug>`, base `origin/main`, and a sibling worktree path under `../wa-aas-worktrees`.
- Use `--git-base-ref <ref>`, `--worktree-parent <path>`, or `--no-git-lanes` only when the conductor explicitly chooses a different lane.
- Report generated paths, spawned terminal status, usage source, reset pacing source, and any usage/config warnings back to the user.
