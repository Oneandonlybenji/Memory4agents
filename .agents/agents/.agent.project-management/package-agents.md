# Package Agents

Parent instructions: [../AGENTS.md](../../AGENTS.md)

## Purpose

Use this guide when the task is centered on shared packages, contracts, reusable utilities, or technical implementation rules.

## Focus

- Keep shared code stable, narrow, and architecture-safe.
- Prefer reusable contracts over duplicated app or service logic.
- Preserve clear package ownership and dependency direction.

## Working Rules

- Follow the root [AGENTS.md](../../AGENTS.md) and verify placement with `module-catalog.yml`.
- Keep package APIs small and intention-revealing.
- Avoid package changes that couple apps directly to services or infra.
- Prefer generated or canonical contracts instead of hand-maintained copies.
- Run the smallest package-local checks available, then widen only if the package is shared broadly.

## Typical Tasks

- Tighten shared type contracts.
- Move duplicated technical rules into a package-owned abstraction.
- Add package-level tests for stable behavior.
- Review dependency direction and import hygiene.
