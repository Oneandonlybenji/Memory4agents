---
description: Create a new pure domain model under domains/**
argument-hint: <domain-name>
allowed-tools: Agent(repo-orchestrator, schema-migrator, qa-verifier), Read, Grep, Glob
---

Create a new domain **$ARGUMENTS** under `domains/**` — it must stay pure (no app/service/platform/infra imports).

You are the conductor; subagents are one level deep and run on their own pinned model.
1. **schema-migrator** — model the domain (models are the contract), keep `domains/**` pure, update `module-catalog.yml` if a module is added, add tests. Honor its return contract.
2. **qa-verifier** — verify against the acceptance criteria (`domains/**` purity per `launch/boundaries.yml`, `check-types`, owning-module tests).
3. Report: files changed, what passed/failed, residual risk.

Non-trivial or multi-area? Start with **repo-orchestrator** for a plan + acceptance criteria, then dispatch the specialists it names.
