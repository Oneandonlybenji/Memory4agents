# OG AGENTS FILE

This file is now a legacy compatibility note.

It should not be treated as the canonical spec for the current multi-agent system. The old version mixed together:
- repo-level command guidance
- agent architecture
- file inventory
- stale paths from the pre-`.agents/agents/` layout

That made it easy for this file to drift away from the real system.

## Use These Docs Instead

- architecture and operating rules: [multi-agent-system.md](multi-agent-system.md)
- active directory index: [index.md](index.md)
- CRM pod: [crm/readme.md](.agent.crm/readme.md)
- creative pod: [creative/readme.md](.agent.creative/readme.md)
- workflow catalog: [memory/workflows](../../services/App-Shell/memory/workflows)

## Current Layout

The active system currently has:
- a Main Pod for cross-domain orchestration
- domain pods for `sales` and `creative`
- coding specialists under `.agent.tech`
- shared contracts under `services/App-Shell/memory/` and `libraries/platform/contracts/`

## What Changed From The Old Version

- Agent paths moved from old `services/sandbox/agents/...` references to `.agents/agents/...`.
- Shared task and handoff schemas live in `libraries/platform/contracts/`.
- The common agent output schema lives in `services/App-Shell/memory/common-agent-output.schema.json`.
- Workflow definitions live in `services/App-Shell/memory/workflows/`.
- File inventory now belongs in [index.md](index.md), not in this file.

## Improvements Still Worth Doing

- Rename odd filesystem paths in a coordinated pass:
- Resync `system-manifest.json` with the live folder layout.
- Keep repo-level build and command policy outside of agent architecture docs.
- Avoid duplicating the same agent inventory across multiple long-form files.
