---
description: Refactor a module while preserving boundaries and behavior
argument-hint: <module>
allowed-tools: Agent(repo-orchestrator, research-navigator, backend-builder, frontend-builder, schema-migrator, integration-engineer, qa-verifier), Read, Grep, Glob
---

Refactor **$ARGUMENTS**, preserving behavior and `launch/boundaries.yml`. Prefer reuse and simplification; keep public contracts stable unless the task says otherwise.

You are the conductor; subagents are one level deep and run on their own pinned model.
1. **repo-orchestrator** — plan the refactor with **acceptance criteria** (behavior preserved, contracts stable, boundaries intact); note independent vs ordered steps.
2. Dispatch the **specialist(s) for the owning layer(s)** to execute the plan. Honor their return contracts. Independent steps can run in parallel; ordered ones in sequence.
3. **qa-verifier** — verify against the acceptance criteria (behavior unchanged via tests, `check-types`, boundaries, no public-contract drift).
4. Report: files changed, what passed/failed, residual risk.
