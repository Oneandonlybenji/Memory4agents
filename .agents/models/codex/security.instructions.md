# Security Instructions

Follow AGENTS.md, repo.manifest.json, module-catalog.yml, and launch/boundaries.yml.

## Operational baseline for Codex execution

- Read the nearest `README.md` / `AGENTS.md` before editing.
- Confirm ownership and location from `module-catalog.yml` first, then check existing in-progress `.agents/Scrolls/checklists/` items for overlap before creating new work.
- Keep security changes inside repository source-of-truth boundaries:
  - `repo.manifest.json`
  - `launch/boundaries.yml`
  - `launch/ownership.yml`
- Minimum verification (smallest relevant first):
  - `bun run check:repo-structure`
  - `bun run check-types` (or module-local equivalent)
  - `bun run lint` or module-local equivalent
  - `bun run test:changed` or module-local tests
  - `bun run security:secrets` when touching auth/credential paths
- For larger/multi-module work, follow the cross-model flow in
  [WORKFLOW_PARITY.md](WORKFLOW_PARITY.md).
