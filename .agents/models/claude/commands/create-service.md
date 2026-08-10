---
description: Scaffold a new backend service under services/** per repo boundaries
argument-hint: <service-name>
allowed-tools: Agent(repo-orchestrator, backend-builder, qa-verifier), Read, Grep, Glob
---

Scaffold a new backend service **$ARGUMENTS** inside `services/**`.

You are the conductor; subagents are one level deep and run on their own pinned model.
1. **backend-builder** — scaffold under `services/**` (owning module per `module-catalog.yml`), reuse existing service patterns and generated contracts, add tests, register the module in `module-catalog.yml`. Honor its return contract.
2. **qa-verifier** — verify against the acceptance criteria (allowed folder, `launch/boundaries.yml`, `check:repo-structure`, `check-types`, `test:changed`).
3. Report: files changed, what passed/failed, residual risk.

Non-trivial or multi-area? Start with **repo-orchestrator** for a plan + acceptance criteria, then dispatch the specialists it names.
