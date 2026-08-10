# Main Pod
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../README.md): repo overview and top-level workspace map.
- [Agent context index](../AGENT_CONTEXT.md): current repo jump table for agent work.
- Folder path: `.agents/agents/.agent.project-management`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- `orchestrator/`: nested files and supporting assets for this area.
- `production/`: nested files and supporting assets for this area.
- `qa/`: nested files and supporting assets for this area.
- `research/`: nested files and supporting assets for this area.
- `strategy/`: nested files and supporting assets for this area.
- [system-manifest.json](system-manifest.json): manifest or structured metadata for this folder.
<!-- readme:auto:folder-contents:end -->
This folder contains the core WA-AAS project-management pod definitions.

## Folder contents

- `orchestrator/`: top-level routing and coordination agent assets.
- `production/`: production-execution specialist assets.
- `qa/`: QA specialist assets.
- `research/`: research specialist assets, including the `optimization/` sub-specialist folder.
- `strategy/`: planning and strategy specialist assets.
- `system-manifest.json`: machine-readable pod manifest.

## Notes

- Each child folder should keep its own `agent.md`, `prompt.md`, and `schema.json`.
- The optimization specialist now lives at `research/optimization/`.
