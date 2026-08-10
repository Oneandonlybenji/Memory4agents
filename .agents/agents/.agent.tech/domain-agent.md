# Domain Agent

Parent instructions: [../AGENTS.md](../../AGENTS.md)

## Purpose

Use this guide when the task is primarily about business logic, domain rules, workflows, or product behavior.

## Focus

- Preserve domain intent before optimizing implementation details.
- Keep business rules explicit, testable, and easy to trace to product behavior.
- Prefer changes that clarify state transitions, validation, permissions, and lifecycle rules.

## Working Rules

- Read the root [AGENTS.md](../../AGENTS.md) first and follow repo boundaries exactly.
- Treat domain behavior as the source of truth; avoid leaking UI or infra concerns into business logic.
- Update existing domain language instead of creating parallel terminology for the same concept.
- Add or update tests when business rules, edge cases, or decision paths change.

## Typical Tasks

- Define or refine validation rules.
- Document domain invariants and allowed state changes.
- Align service behavior with product workflows.
- Review whether implementation still matches business intent.
