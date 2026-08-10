# On-prem model workspace

This is the local/on-prem model peer of
`.agents/models/{claude,codex,gemini,grok}`. Keep repo fundamentals in
`.agents/AGENTS.md`; this file only describes local-model pickup and runtime
differences.

## Native Pickup Surfaces

- Provider source: `.agents/models/on_prem/`.
- Local pickup links: `.on-prem/{agents,commands,rules,skills}`.
- Specialist role prompts: `.agents/models/on_prem/agents/*.md`, generated from
  canonical Claude role definitions.
- Project commands: `.agents/models/on_prem/commands/*.md`, generated from
  canonical Claude command recipes.
- Local rules: `.agents/models/on_prem/rules/*.md`, generated from this doc plus
  on-prem orchestration/parity docs.
- Workspace skills: `.on-prem/skills` links to
  `.agents/models/claude/skills`.
- Durable operating index:
  `.agents/knowledge-base/Scrolls/indexes/agent-skill-operating-index-2026-06-27.md`.

Generate or refresh the provider-local files and links with:

```bash
bun run harness:on-prem:sync
```

Check generated-source and pickup-link drift without writing:

```bash
bun run harness:on-prem:sync:check
```

## Required Startup

Before editing, read:

1. root `AGENTS.md`
2. `.agents/AGENTS.md`
3. `repo.manifest.json`
4. `launch/boundaries.yml`
5. `module-catalog.yml`
6. the nearest relevant `README.md` or nested `AGENTS.md`

Search the canonical checklist lanes before creating new work and keep
multi-step work in a live checklist.

Read `ORCHESTRATION.md` before delegating to on-prem role prompts. Read
`WORKFLOW_PARITY.md` before translating a Claude, Codex, Gemini, or Grok
command, workflow, skill, or checklist run.

## Local Runtime Boundary

The harness is runtime-neutral. It prepares repo-owned prompts and pickup links;
it does not assume every machine has the same local model CLI.

Known local-model configuration surfaces in this checkout:

- `OLLAMA_HOST` and `OLLAMA_MODEL` for Ollama-style local coding assistants.
- `OPENCLAW_LOCAL_READY` and `OPENCLAW_CONFIG_PATH` for OpenClaw local runs.
- `.agents/knowledge-base/infra/kubernetes/local-dev/model-runner-shell.sh` and
  `model-runner-coder.sh` for Docker Model Runner through local Kubernetes.
- `services/project-management/project-mangement-service/code-pipeline/src/model-profile-map.js`
  maps `local` and `on-prem` model ids to the `fast-coder` cost profile.

Do not mark on-prem runtime proof complete from source generation. A live proof
needs the configured local endpoint or CLI, the concrete model id, the prompt
used, and the command output.

## Drift Rule

Claude agents, commands, and repo skills are the shared content sources. Do not
hand-edit generated files under `.agents/models/on_prem/{agents,commands,rules}`.
Change the canonical source or the on-prem translation logic, then rerun the
sync command.
