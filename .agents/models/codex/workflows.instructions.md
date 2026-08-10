# Workflows Instructions

Follow AGENTS.md, repo.manifest.json, module-catalog.yml, and launch/boundaries.yml.

## Operational baseline for Codex execution

- Read the nearest `README.md` / `AGENTS.md` before editing.
- Confirm owning module and existing in-progress checklist coverage in `.agents/Scrolls/checklists/` and `.agents/knowledge-base/Scrolls/apps/*scrolls/checklists/` before creating new work.
- Plan workflow work with explicit acceptance criteria and an ordered/independent step split before implementation.
- Keep workflow scope aligned with repository source-of-truth boundaries:
  - `repo.manifest.json`
  - `launch/boundaries.yml`
  - `launch/ownership.yml`
- Minimum verification (smallest relevant first):
  - `bun run check:repo-structure`
  - `bun run check-types` (or module-local equivalent)
  - `bun run test:changed` or module-local tests
- `bun .agents/models/codex/instruction-path-drift.mjs` for instruction drift

For cross-model execution, use [WORKFLOW_PARITY.md](WORKFLOW_PARITY.md).
