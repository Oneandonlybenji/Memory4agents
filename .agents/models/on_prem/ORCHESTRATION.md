# Multi-agent orchestration (on-prem/local models)

## Execution Model

The main local-model session is the conductor. Most on-prem runtimes do not have
a portable native subagent primitive, so a "specialist" means one of:

- a separate local-model terminal/session using `.on-prem/agents/<role>.md`;
- a manually scoped prompt copied from `.agents/models/on_prem/agents/<role>.md`;
- an inline role pass when the task is small enough for one context.

The standard flow stays:

```text
research-navigator -> repo-orchestrator -> specialist(s) -> qa-verifier
```

Use the smallest topology that fits the task:

- Work inline for a small lookup or one-file edit.
- Use one role prompt when ownership is clear.
- Use `repo-orchestrator` first for non-trivial or cross-area work.
- Run independent role sessions in parallel only when they do not share files
  or checklist ownership.
- Finish through `qa-verifier`; route failures back to the owning specialist.

## Local Roster

`bun run harness:on-prem:sync` generates local-model role prompts from
`.agents/models/claude/agents/*.md` and exposes them through
`.on-prem/agents/*.md`.

The roster includes:

- Planning and discovery: `repo-orchestrator`, `research-navigator`.
- Builders: `backend-builder`, `frontend-builder`, `schema-migrator`,
  `integration-engineer`, `site-builder`, `design-system-steward`,
  `platform-ops`, `test-author`.
- Review and proof: `qa-verifier`, `runtime-prover`, `security-auditor`,
  `correctness-auditor`, `page-reviewer`.
- Durable work and content: `docs-scribe`, `checklist-manager`,
  `scrolls-gardener`, `campaign-composer`.

Generated roles inherit the active local model. Claude `opus` and `sonnet` pins
are intentionally not copied because they are provider-specific model IDs.
Choose the concrete local model at runtime, for example with `OLLAMA_MODEL`,
Docker Model Runner `MODEL`, or the configured OpenClaw local model.

## Skill Behavior

The live `.on-prem/skills` link points at the canonical repo skill catalog under
`.agents/models/claude/skills`. Local runtimes usually do not auto-load skills,
so the generated role prompt explicitly tells the operator or wrapper to read
the matching `SKILL.md` before applying role-specific procedures.

## Checklist And Shared-Control Boundary

On-prem work must follow the same checklist claim, Git-lane, batch-size, and
proof rules documented for Claude, Codex, Gemini, and Grok. The shared worker
runtime, model registry, usage adapter, and Postgres claim normalization do not
currently launch on-prem workers or consume local-model quota telemetry.

Until an on-prem adapter exists, use `.on-prem/agents` inside one conductor
workflow, inspect existing claims before taking a checklist, and do not assign a
checklist already claimed by another provider. Report local model id, endpoint,
token counts, and reset/availability as unproven unless the runtime exposes
them for the current run.
