---
description: Add a new API endpoint backed by a contract
argument-hint: <api-name>
allowed-tools: Agent(repo-orchestrator, backend-builder, qa-verifier), Read, Grep, Glob
---

Add a new API endpoint **$ARGUMENTS**, contract-backed and boundary-respecting.

You are the conductor; subagents are one level deep and run on their own pinned model.
1. **backend-builder** — implement under `services/**`: contract-first, reuse generated clients/contracts, never `apps/**`→`services/**`, add/update tests, update `module-catalog.yml` if a module is added. Honor its return contract.
2. **qa-verifier** — verify against the acceptance criteria (allowed folder, `launch/boundaries.yml`, `check-types`, `test:changed`, `security:secrets`).
3. Report: files changed, what passed/failed, residual risk.

Non-trivial or multi-area? Start with **repo-orchestrator** for a plan + acceptance criteria, then dispatch the specialists it names.
