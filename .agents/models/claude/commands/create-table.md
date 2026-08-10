---
description: Add a table/data model and keep generated models in sync
argument-hint: <table-name>
allowed-tools: Agent(repo-orchestrator, schema-migrator, qa-verifier), Read, Grep, Glob
---

Add a new table/data model **$ARGUMENTS**, keeping generated models in sync.

You are the conductor; subagents are one level deep and run on their own pinned model.
1. **schema-migrator** — add the model, **regenerate** dependent Kotlin/TS models (don't hand-edit generated output), keep `domains/**` pure, update `module-catalog.yml` if a module is added, add tests. Honor its return contract.
2. **qa-verifier** — verify against the acceptance criteria (generated models in sync, `domains/**` purity, `check-types`, owning-module tests).
3. Report: files changed, what passed/failed, residual risk.

Non-trivial or multi-area? Start with **repo-orchestrator** for a plan + acceptance criteria, then dispatch the specialists it names.
