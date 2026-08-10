---
description: Define a new event in the eventing layer
argument-hint: <event-name>
allowed-tools: Agent(repo-orchestrator, integration-engineer, qa-verifier), Read, Grep, Glob
---

Define a new event **$ARGUMENTS** in the eventing layer.

You are the conductor; subagents are one level deep and run on their own pinned model.
1. **integration-engineer** — define/wire the event through contracts and shared platform libs, never across forbidden boundaries; add/update tests. Honor its return contract.
2. **qa-verifier** — verify against the acceptance criteria (boundaries, the end-to-end producer→consumer path, `check-types`, relevant tests).
3. Report: files changed, what passed/failed, residual risk.

Non-trivial or multi-area? Start with **repo-orchestrator** for a plan + acceptance criteria, then dispatch the specialists it names.
