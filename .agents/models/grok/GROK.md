# Grok Build model workspace

This is Grok Build's peer of `.agents/models/{claude,codex,gemini}`. Grok
automatically loads the root `AGENTS.md` and applicable nested instruction
files. The generated `.grok/rules/` pickup adds only the Grok-specific
orchestration and parity guidance from this directory.

## Native pickup surfaces

- Project instructions: root `AGENTS.md`, `.agents/AGENTS.md`, and the nearest
  nested `AGENTS.md`.
- Grok-specific rules: `.grok/rules/*.md`, generated from the three top-level
  Markdown documents in `.agents/models/grok/`.
- Specialist subagents: `.grok/agents/*.md`, generated from the canonical
  Claude role definitions with Grok-native tool allowlists.
- Project commands: `.grok/commands/*.md`, generated from the canonical Claude
  command recipes while retaining Grok's `$ARGUMENTS` substitution.
- Workspace skills: `.grok/skills/*`, linked to
  `.agents/models/claude/skills/*`.
- Durable operating index:
  `.agents/knowledge-base/Scrolls/indexes/agent-skill-operating-index-2026-06-27.md`.

The tracked Grok sources stay under `.agents/models/grok/`. The root `.grok/`
directory contains tracked pickup links, just as `.claude/` does. Generate or
refresh the provider-native files and links with:

```bash
bun run harness:grok:sync
```

Check generated-source and pickup-link drift without writing:

```bash
bun run harness:grok:sync:check
```

## Required startup

Before editing, follow the root `AGENTS.md` and `.agents/AGENTS.md`: read
`repo.manifest.json`, `launch/boundaries.yml`, `module-catalog.yml`, and the
nearest relevant `README.md` or nested `AGENTS.md`. Search the canonical
checklist lanes before creating work and keep multi-step work in a live
checklist.

Read `ORCHESTRATION.md` before delegating to a Grok subagent. Read
`WORKFLOW_PARITY.md` when translating a Claude, Codex, or Gemini command,
workflow, skill, or checklist run.

## Drift rule

Claude agents, commands, and repo skills are the shared content sources. Do not
hand-edit generated files under
`.agents/models/grok/{agents,commands,rules}`. Change the canonical source or
the Grok translation logic, then rerun the sync command.

## Upstream contract

This harness was checked against Grok Build on 2026-07-24:

- <https://docs.x.ai/build/overview>
- <https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-agent/README.md>
- <https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/08-skills.md>
- <https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/12-project-rules.md>
- <https://github.com/xai-org/grok-build/blob/main/crates/codegen/xai-grok-pager/docs/user-guide/16-subagents.md>
