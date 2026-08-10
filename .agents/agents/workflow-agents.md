# Workflow Agents

Parent instructions: [../AGENTS.md](../AGENTS.md)

## Purpose

Use this guide when the task needs a clear execution sequence, delivery flow, or implementation plan.

## Execution Steps

1. Read the root [AGENTS.md](../AGENTS.md) and the nearest relevant docs.
2. Confirm the owning module and allowed location with `module-catalog.yml`.
3. Inspect the current implementation before proposing or editing anything.
4. Make the smallest change that satisfies the task inside existing boundaries.
5. Add or update tests and docs where behavior or operating rules changed.
6. Run the smallest relevant verification commands.
7. Summarize what changed, what was verified, and any remaining risk.

## Working Rules

- Keep momentum by resolving obvious blockers directly from local context.
- Prefer targeted edits over broad refactors unless the task requires structural change.
- Treat documentation and verification as part of execution, not cleanup.
