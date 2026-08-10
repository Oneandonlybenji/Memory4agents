<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# Checklist

Parent instructions: [../AGENTS.md](../../../AGENTS.md)

## Verification Checklist

- [ ] File placement matches repo structure and owning module.
- [ ] Changes respect `boundaries.yml`.
- [ ] Business logic and technical rules stay in the correct layer.
- [ ] Tests were added or updated when behavior changed.
- [ ] The smallest relevant checks were run, or a reason was documented.
- [ ] Nearby docs were updated when commands, behavior, or placement rules changed.
- [ ] No secrets, generated noise, or unrelated edits were introduced.

## Recommended Checks

- `bun run repo:validate`
- `bun run check:repo-structure`
- `bun run lint`
- `bun run check-types`
- `bun run test:changed`

Use narrower workspace or package checks first when the task is isolated.
