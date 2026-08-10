# Repo Instructions

Follow AGENTS.md, repo.manifest.json, module-catalog.yml, and launch/boundaries.yml.

## Operational baseline for Codex execution

- Read the nearest `README.md` / `AGENTS.md` before editing.
- Confirm ownership and location from `module-catalog.yml` first, then check existing in-progress `.agents/Scrolls/checklists/` items for overlap before creating new work.
- For multi-step or multi-file work, track progress against a checklist in the canonical lanes (`.agents/Scrolls/checklists/` or `.agents/knowledge-base/Scrolls/apps/<App>scrolls/checklists/`) — adopt the matching open one or create one when none fits. Capture the steps as `- [ ]` items, and mark each `- [x]` the moment you finish it (not in a batch at the end), so the checklist stays the live record of done vs remaining. Skip only for trivial one-step changes.
- Keep repo changes inside repository source-of-truth boundaries:
  - `repo.manifest.json`
  - `launch/boundaries.yml`
  - `launch/ownership.yml`
- Minimum verification (smallest relevant first):
  - `bun run check:repo-structure`
  - `bun run check-types` (or module-local equivalent)
  - `bun run lint` or module-local equivalent
  - `bun run test:changed` or module-local tests
- For larger/multi-module work, follow the cross-model flow in
  [WORKFLOW_PARITY.md](WORKFLOW_PARITY.md).
