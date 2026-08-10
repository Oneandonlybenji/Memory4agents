---
description: Diagnose and fix a bug with a regression test
argument-hint: <bug description>
allowed-tools: Agent(repo-orchestrator, research-navigator, backend-builder, frontend-builder, schema-migrator, integration-engineer, qa-verifier), Read, Grep, Glob
---

Diagnose and fix: **$ARGUMENTS**. Find the root cause, fix it in the owning module, add a regression test.

You are the conductor; subagents are one level deep and run on their own pinned model.
1. **research-navigator** (or **repo-orchestrator** if the fix spans modules) — locate the owning module and root cause; for a multi-area fix get a plan + acceptance criteria.
2. Dispatch the **specialist for the owning layer** (backend-builder / frontend-builder / schema-migrator / integration-engineer) to fix it and add a **regression test that fails before, passes after**. Honor its return contract.
3. **qa-verifier** — verify against the acceptance criteria; the regression test passing is the bar.
4. Report: root cause, files changed, what passed/failed, residual risk.
