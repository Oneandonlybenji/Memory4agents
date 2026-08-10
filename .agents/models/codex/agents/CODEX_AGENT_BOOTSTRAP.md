# Codex Agent Bootstrap

Use this compact contract for native Codex subagents and the terminal fallback.
The applicable `AGENTS.md` chain is loaded by Codex; do not reread it unless the
task exposes a conflict.

## Start

1. Read the assigned role's `agent.md`. Read its schema only when producing a structured handoff.
2. Anchor to the exact task, checkout, checklist, and allowed write scope.
3. Read the nearest `README.md` or nested `AGENTS.md`.
4. Query only the relevant entry in `module-catalog.yml` and the applicable rule in `launch/boundaries.yml`; do not whole-read either file for a narrow task.
5. Before creating work, search `.agents/Scrolls/checklists/` and `.agents/knowledge-base/Scrolls/apps/*scrolls/checklists/`.

Read `ORCHESTRATION.md` only for routing a multi-agent workflow,
`WORKFLOW_PARITY.md` only for translating Claude behavior, and the RYG setup
README only for red/yellow/green selection.

## Rules

- The main session is the conductor. Specialists do not spawn specialists.
- Use one agent for a one-role task. Delegate only independent work whose parallelism or isolation justifies another context.
- Never run overlapping writers in one worktree. Checklist implementation uses its validated Git lane.
- Preserve unrelated dirty work and stay inside the assigned write scope.
- Run the smallest relevant verification first.
- Keep source/test, browser/runtime, backend/API, database, provider, and public proof distinct.
- Return concise findings, artifacts, risks, and the next agent or action. Status is `in_progress`, `complete`, `blocked`, or `needs_input`.
