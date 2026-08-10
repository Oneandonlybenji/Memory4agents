# Gemini model workspace

This is Gemini's peer of `.agents/models/{claude,codex}`. The root `GEMINI.md`
imports this file and the repo-wide `.agents/AGENTS.md`, so Gemini CLI receives
the same placement, checklist, verification, and documentation rules at session
start without copying them here.

## Native pickup surfaces

- Project context: root `GEMINI.md`.
- Specialist subagents: `.gemini/agents/*.md`, generated from the canonical
  Claude role definitions.
- Project commands: `.gemini/commands/**/*.toml`, generated from the canonical
  Claude command recipes with Gemini tool translations.
- Workspace skills: `.gemini/skills/*`, linked to
  `.agents/models/claude/skills/*`.
- Durable operating index:
  `.agents/knowledge-base/Scrolls/indexes/agent-skill-operating-index-2026-06-27.md`.

The generated source stays under `.agents/models/gemini/`. Git tracks only the
three `.gemini/{agents,commands,skills}` pickup links and ignores other Gemini
local state. Validate or repair the harness with:

```bash
bun run harness:gemini:sync
```

Check tracked generated sources without requiring a local install:

```bash
bun run harness:gemini:sync:check
```

## Required startup

Before editing, follow the imported `.agents/AGENTS.md`: read
`repo.manifest.json`, `launch/boundaries.yml`, `module-catalog.yml`, and the
nearest relevant `README.md` or nested `AGENTS.md`. Search the canonical
checklist lanes before creating work and keep multi-step work in a live
checklist.

Read `ORCHESTRATION.md` before delegating to a Gemini subagent. Read
`WORKFLOW_PARITY.md` when translating a Claude/Codex command, workflow, skill,
or checklist run.

## Drift rule

The Claude agents, commands, and repo skills are the shared content sources.
Do not hand-edit generated files under `.agents/models/gemini/{agents,commands}`.
Change the canonical Claude source or the Gemini translation logic, then rerun
the sync command. Sync removes stale files only when they carry its generated
marker and refuses to delete an unrecognized hand-authored file.
