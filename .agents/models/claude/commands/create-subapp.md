---
description: Register a thin subapp shell pointing at the real owner
argument-hint: <subapp-name>
allowed-tools: Agent(repo-orchestrator, frontend-builder, qa-verifier), Read, Grep, Glob
---

Register a new subapp **$ARGUMENTS** under `apps/subapps/*` as a thin shell — no cross-subapp imports, no duplicating the real owner app's logic.

You are the conductor; subagents are one level deep and run on their own pinned model.
1. **frontend-builder** — register the thin subapp shell under `apps/subapps/*`, never importing other subapps or `services/**`; reuse design-system tokens/components; add tests. Honor its return contract.
2. **qa-verifier** — verify against the acceptance criteria (subapp isolation per `launch/boundaries.yml`, `check-types`, `lint`, app-local tests).
3. Report: files changed, what passed/failed, residual risk.

Non-trivial or multi-area? Start with **repo-orchestrator** for a plan + acceptance criteria, then dispatch the specialists it names.
