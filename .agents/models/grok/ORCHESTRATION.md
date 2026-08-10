# Multi-agent orchestration (Grok Build)

## Execution model

The main Grok session is the conductor. Grok Build enforces a subagent depth of
one: a child returns a handoff to the conductor and cannot spawn another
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

`bun run harness:grok:sync` generates Grok-native definitions from
`.agents/models/claude/agents/*.md` and exposes them through
`.grok/agents/*.md`. Inspect the roster with `/agents` (the
`/config-agents` alias) in Grok Build.

The roster includes:

- Planning and discovery: `repo-orchestrator`, `research-navigator`.
- Builders: `backend-builder`, `frontend-builder`, `schema-migrator`,
  `integration-engineer`, `site-builder`, `design-system-steward`,
  `platform-ops`, `test-author`.
- Review and proof: `qa-verifier`, `runtime-prover`, `security-auditor`,
  `correctness-auditor`, `page-reviewer`.
- Durable work and content: `docs-scribe`, `checklist-manager`,
  `scrolls-gardener`, `campaign-composer`.

The conductor delegates with `spawn_subagent`, setting `subagent_type` to the
generated role name. Use `capability_mode: read-only` for discovery and
`isolation: worktree` only when isolated edits and an explicit merge-back step
are appropriate.

Generated roles inherit the active Grok model. Claude `opus` and `sonnet` pins
are intentionally not copied because those are provider-specific model IDs.
Choose a Grok model at session launch when a lane needs a different
cost/quality profile; do not encode unstable model names into generated roles.

## Skill behavior

Generated Grok agents translate Claude's `Skill` permission to Grok's `skill`
tool. The live `.grok/skills` link points at the canonical repo skill catalog,
and role frontmatter preloads the named skills when the upstream role declares
them.

## Command behavior

Project commands are generated as flat Grok Markdown commands. Claude
`$ARGUMENTS` remains `$ARGUMENTS`; `AskUserQuestion` maps to
`ask_user_question`; `Agent(role)` means the conductor calls
`spawn_subagent` with that role; and Claude workflow references become
conductor recipes because the JavaScript workflow format is not portable to
Grok's Rhai workflow runtime.

Commands remain thin dispatchers: role definitions and skills own reusable
implementation rules.

## Checklist and shared-control boundary

Grok must follow the same checklist claim, Git-lane, batch-size, and proof
rules documented for Claude and Codex. The current shared worker runtime,
model registry, usage adapter, and Postgres claim normalization accept only
Codex and Claude workers. They do not launch a Grok worker or consume Grok
quota telemetry.

Until a Grok adapter exists, use native agents inside one conductor session,
inspect existing claims before taking a checklist, and do not assign a
checklist already claimed by another provider. Treat Grok usage, reset, and
shared-launch parity as unproven.
