# Multi-agent orchestration (Gemini CLI)

## Execution model

The main Gemini session is the conductor. Project subagents are one level deep:
a subagent returns a handoff to the conductor and cannot call another
subagent. The standard flow stays:

```text
research-navigator -> repo-orchestrator -> specialist(s) -> qa-verifier
```

Use the smallest topology that fits the task:

- Work inline for a small lookup or one-file edit.
- Use one specialist when ownership is clear.
- Use `repo-orchestrator` first for non-trivial or cross-area work.
- Run independent specialists in parallel only when they do not share files or
  checklist ownership.
- Finish through `qa-verifier`; route failures back to the owning specialist.

## Native roster

`bun run harness:gemini:sync` generates Gemini-native definitions from
`.agents/models/claude/agents/*.md` and exposes them through
`.gemini/agents/*.md`. Use `/agents list` or `/agents reload` in Gemini CLI to
inspect or refresh them.

The roster includes:

- Planning and discovery: `repo-orchestrator`, `research-navigator`.
- Builders: `backend-builder`, `frontend-builder`, `schema-migrator`,
  `integration-engineer`, `site-builder`, `design-system-steward`,
  `platform-ops`, `test-author`.
- Review and proof: `qa-verifier`, `runtime-prover`, `security-auditor`,
  `correctness-auditor`, `page-reviewer`.
- Durable work and content: `docs-scribe`, `checklist-manager`,
  `scrolls-gardener`, `campaign-composer`.

Gemini subagents inherit the active Gemini model. Claude `opus`/`sonnet` pins
are intentionally not copied because those are provider-specific model IDs.
Choose a Gemini model at session launch when a lane needs a different
cost/quality profile; do not encode unstable model names into generated roles.

## Skill behavior

Generated Gemini agents translate Claude's `Skill` tool permission to Gemini's
`activate_skill` tool. The live `.gemini/skills` link points at the canonical
repo skill catalog, so a matching `SKILL.md` remains the procedural source of
truth. Reload with `/skills reload` after a sync.

## Command behavior

Project commands are generated as Gemini TOML commands. Claude `$ARGUMENTS`
becomes Gemini `{{args}}`; Claude `AskUserQuestion` maps to `ask_user`;
Claude `Agent(...)` maps to the native project subagent; and Claude workflow
references become conductor recipes because Gemini subagents cannot recurse.

Reload commands with `/commands reload`. Commands remain thin dispatchers:
role definitions and skills own the reusable implementation rules.

## Checklist and shared-control boundary

Gemini must follow the same checklist claim, Git-lane, batch-size, and proof
rules documented for Claude/Codex. The current provider-neutral claim ledger
and model registry launch Codex and Claude workers; they do not yet launch a
Gemini worker or consume Gemini quota telemetry. Treat that as an explicit
automation gap, not as completed swarm parity.

Until that adapter exists, use Gemini's native agents inside one conductor
session and do not assign a checklist already claimed by another provider.
