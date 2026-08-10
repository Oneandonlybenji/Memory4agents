---
description: Create a new workflow in the workflows layer
argument-hint: <workflow-name>
allowed-tools: Agent(repo-orchestrator, integration-engineer, qa-verifier), Read, Grep, Glob
---

Create a new workflow **$ARGUMENTS** in the workflows layer.

You are the conductor; subagents are one level deep and run on their own pinned model.
1. **integration-engineer** — implement in the workflows layer, wiring steps through contracts and shared platform libs; add/update tests. Honor its return contract.
2. **qa-verifier** — verify against the acceptance criteria (boundaries, the end-to-end path, `check-types`, relevant tests).
3. Report: files changed, what passed/failed, residual risk.

Non-trivial or multi-area? Start with **repo-orchestrator** for a plan + acceptance criteria, then dispatch the specialists it names.
