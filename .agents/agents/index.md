# Agent Index

Root instructions: [../AGENTS.md](../AGENTS.md)

## Fast Lookup Map

- [Master index of indexes](../INDEX.md): every `.agents/` index in one table, link-integrity rated 🟢/🟡/🔴 (`bun run index:check:write` to refresh).
- [AGENT_CONTEXT.md](AGENT_CONTEXT.md): current repo jump table for agent work.
- [multi-agent-system.md](multi-agent-system.md): operating model, topology, routing, and handoff rules.
- [workflow-agents.md](workflow-agents.md): execution sequence for completing tasks.
- [CRM pod](.agent.crm/readme.md): CRM/sales-domain swarm definitions.
- [Creative pod](.agent.creative/readme.md): creative-domain swarm definitions.
- [Project-management pod](.agent.project-management/readme.md): cross-domain orchestration and QA assets.
- [Tech specialists](.agent.tech/readme.md): backend, frontend, integration, schema, and frontend-management specialist definitions.
- [Legal UI agent](.agent.legal/ui-agent.md): frontend implementation and UI ownership guidance.

## Use Guide

- Start with [../AGENTS.md](../AGENTS.md) for repo-wide constraints.
- Open [AGENT_CONTEXT.md](AGENT_CONTEXT.md) to locate the closest app, service, design-system, report, or checklist docs.
- Open [workflow-agents.md](workflow-agents.md) when you need an execution order.
- Use pod-local README files before editing agent definitions or prompts in that pod.
- Use `.agents/reports/<category>/` for generated reviews and audits; active execution checklists belong in `.agents/Scrolls/checklists/`; app-specific durable ones in `.agents/knowledge-base/Scrolls/apps/*scrolls/checklists/`.
