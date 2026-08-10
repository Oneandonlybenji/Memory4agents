# Codex Agents

Repo-owned Codex role contracts live here. `bun run agents:sync:codex` turns
the manifest into native project custom agents under `.codex/agents/`; role
prompts remain a terminal fallback.

- `agent.md`: mission, inputs, outputs, responsibilities, workflow, and quality bar.
- `prompt.md`: runnable prompt for launching a role-specific Codex worker.
- `schema.json`: expected handoff payload shape.
- `CODEX_AGENT_BOOTSTRAP.md`: shared Codex worker startup, tool-translation, checklist-lane, and handoff rules.

Read [../ORCHESTRATION.md](../ORCHESTRATION.md) before launching or editing these agents.
Read [CODEX_AGENT_BOOTSTRAP.md](CODEX_AGENT_BOOTSTRAP.md) at the start of every specialist worker session.

## Roster

- [repo-orchestrator](repo-orchestrator/agent.md)
- [checklist-manager](checklist-manager/agent.md)
- [research-navigator](research-navigator/agent.md)
- [schema-migrator](schema-migrator/agent.md)
- [integration-engineer](integration-engineer/agent.md)
- [backend-builder](backend-builder/agent.md)
- [frontend-builder](frontend-builder/agent.md)
- [design-system-steward](design-system-steward/agent.md)
- [platform-ops](platform-ops/agent.md)
- [test-author](test-author/agent.md)
- [docs-scribe](docs-scribe/agent.md)
- [runtime-prover](runtime-prover/agent.md)
- [security-auditor](security-auditor/agent.md)
- [qa-verifier](qa-verifier/agent.md)

## Rule

The main Codex session is the conductor. Use a specialist only when isolation
or parallelism is worth another context. Specialists return handoffs and do
not spawn other agents.
