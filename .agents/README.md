# Agent Workspace

`.agents` contains assistant-facing context, model notes, local reports, and the local Markdown knowledge base. It is not the canonical production code tree.

> **Tracked Git lanes:** `knowledge-base/`, `models/`, `agents/`, `tool/`, and
> the four root control documents (`AGENTS.md`, `INDEX.md`, `MEMORY.md`,
> `README.md`). `Scrolls/` and `reports/` are local operational lanes unless a
> file is deliberately force-added.
>
> **Search gotcha:** because `Scrolls/` and `**/reports/` are gitignored, a root-wide `rg`/`rg --files` sweep silently skips ~1,400+ files in those lanes. For audits/sweeps use `find` or `rg --no-ignore`; targeted searches that pass the lane dir explicitly (e.g. `rg <term> .agents/Scrolls/checklists`) work as-is.

## Start Here

- [Scrolls/README.md](Scrolls/README.md): local workspace jump table (categories, app-scroll map, search conventions).
- [agents/AGENT_CONTEXT.md](agents/AGENT_CONTEXT.md): top-level repo context jump table for agents.
- [knowledge-base/build/bun-run-start.md](knowledge-base/build/bun-run-start.md): root `bun run start` usage and failure guidance.
- [Scrolls/checklists/checklist-index.md](Scrolls/checklists/checklist-index.md): checklist routing and verification sources.
- [reports/README.md](reports/README.md): local report category map and report placement rules.

## Directory Map

- [knowledge-base/](knowledge-base/): durable shared knowledge, including tracked
  Scrolls indexes, strategies, checklists, and per-app lanes.
- [models/](models/): provider-specific skills, prompts, commands, workflows, and
  orchestration material.
- [agents/](agents/): agent role definitions and app-specific implementation/UX pods.
- [tool/](tool/): tracked assistant-facing tool-documentation mirror and shared
  type/config support. The current tool provenance and runtime source lives in
  the repo-root [`tool/`](../tool/).
- [Scrolls/](Scrolls/): local active checklists, generated operational indexes,
  strategies, research, evidence pointers, and archives.
- [reports/](reports/): local generated reports, audits, indexes, evidence, exports, and report helper scripts. New files belong under a category folder, not directly in `reports/`.

The retired `.agents/apps/*scrolls/` lane must not be recreated. Per-app durable
work belongs under `knowledge-base/Scrolls/apps/<App>scrolls/`.

## Notes

- Put new durable **shared** docs under the most specific `knowledge-base/` category; local working docs go under `Scrolls/`.
- Put generated report artifacts under `reports/<category>/`; use `reports/README.md` and `reports/REPORTS_MANIFEST.csv` for routing.
- Use [knowledge-base/policies/](knowledge-base/policies/) for policies.
- Run `bun run memory:organize:test` and `bun run memory:organize:dry-run`
  before applying loose-root Markdown moves. After an approved move, repair
  inbound links and refresh `MEMORY.md`, `INDEX.md`, index coverage, and
  companion index reports.
- When an `.agents` doc disagrees with the filesystem, trust the filesystem (see root `CLAUDE.md` caveats).
