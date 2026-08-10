# Agents And Claude Improvement Review - 2026-06-17

## Scope

Reviewed the root `CLAUDE.md`, repo-wide `.agents` guidance, Claude model guidance, Claude placement/verify skills, and the active `.agents/agents` pod and specialist files.

## Changes Applied

- Updated report placement guidance to use `.agents/reports/<category>/` and the report manifest instead of the old flat `.agents/reports/` root.
- Replaced stale checklist paths with `.agents/Scrolls/checklists/` and `.agents/apps/*scrolls/checklists/`.
- Replaced stale boundary references with `launch/boundaries.yml`.
- Replaced stale `packages/...`, `apps/front-end`, `apps/crm-tool`, `apps/app-shell-next`, and `services/creative-app/...` examples with live `libraries/...`, current app paths, and `services/creative/design-pipeline/...`.
- Rebuilt `.agents/agents/AGENT_CONTEXT.md` as a compact current jump table with correct relative links.
- Fixed hidden agent parent links and active pod README navigation.
- Updated multi-agent topology docs and `system-manifest.json` from the removed `services/sandbox/agents` layout to `.agents/agents`.
- Repointed agent schema `$ref` values and swarm manifest schema paths to `services/App-Shell/memory/common-agent-output.schema.json`.
- Normalized the creative pod typo from `Creeative` to `Creative`.

## Verification

- Markdown link check: 27 reviewed docs, 128 local links, 0 broken links.
- JSON validation: 24 `.agents/agents` schema/manifest JSON files parsed successfully.
- Schema target validation: all `$ref` and swarm `shared_context.schema` targets exist.
- Stale-path scan now only reports intentional warnings/category names:
  - `platform-and-devops/` report category text.
  - "not `packages/`" guidance in placement docs.
  - the legacy note explaining the old `services/sandbox/agents/...` path.

## Remaining Improvements

- Decide whether `repo.manifest.json` should replace the legacy `packages` layer with the live `libraries` layer. This affects architecture-source semantics, so it should be handled as an ownership decision, not a doc cleanup.
- Reconcile `module-catalog.yml` entries that point at `apps/customer-success-app`; that path is missing in this checkout, while other app roots exist under `apps/`.
- Add a small reusable `.agents` doc checker that validates local markdown links, JSON parseability, and agent schema `$ref` targets. The ad hoc Node checks used here should become a script if agents keep editing these files.
- Run `bun run memory:refresh` after the owner approves the manifest/catalog decisions so `.agents/MEMORY.md` reflects the current layout.
