# Agent Context Index

This is the top-level jump table for agents that need repo context before editing.
Use it to choose the smallest useful read set; do not treat it as a full file inventory.

## Start Here

Read these in order when the task does not name a more specific file:

1. [Root agent router](../../AGENTS.md)
2. [Agent workspace rules](../AGENTS.md)
3. [Repo manifest](../../repo.manifest.json)
4. [Boundary rules](../../launch/boundaries.yml)
5. [Module catalog](../../module-catalog.yml) — search for the owning entry; do not whole-read it for a narrow task
6. [Master index of indexes](../INDEX.md) — every `.agents/` index, link-integrity rated 🟢/🟡/🔴
7. [Checklist index](../Scrolls/checklists/checklist-index.md)
8. [Report categories](../reports/README.md)
9. [Guardrail reference](../knowledge-base/guardrails/)

Use `rg` before opening large generated indexes:

```bash
rg -n -i "<module|route|feature|service keyword>" ../MEMORY.md ../../module-catalog.yml
rg -n -i "<task keyword>" ../Scrolls/checklists ../knowledge-base/Scrolls/apps/*scrolls/checklists
```

## Active App Context

Use the nearest README or script README for the app you are touching:

- App Shell: [apps/app-shell-app/README.md](../../apps/app-shell-app/README.md)
- App Shell pages: [apps/app-shell-app/shell_pages/README.md](../../apps/app-shell-app/shell_pages/README.md)
- App Shell components: [apps/app-shell-app/shell_components/README.md](../../apps/app-shell-app/shell_components/README.md)
- App Shell model inventory: [apps/app-shell-app/model-inventory/README.md](../../apps/app-shell-app/model-inventory/README.md)
- Chat: [apps/chat-app/README.md](../../apps/chat-app/README.md)
- Creative scripts: [apps/creative-app/scripts/README.md](../../apps/creative-app/scripts/README.md)
- Creative roadmap: [apps/creative-app/roadmap/README.md](../../apps/creative-app/roadmap/README.md)
- CRM scripts: [apps/crm-app/scripts/README.md](../../apps/crm-app/scripts/README.md)
- Finance scripts: [apps/finance-app/scripts/README.md](../../apps/finance-app/scripts/README.md)
- Game: [apps/game-app/game/README.md](../../apps/game-app/game/README.md)
- Project Management: [apps/project-management-app/README.md](../../apps/project-management-app/README.md)
- Project pages: [apps/project-management-app/projects_pages/README.md](../../apps/project-management-app/projects_pages/README.md)
- Tech sandbox apps: [apps/tech-app/sandbox-apps/README.md](../../apps/tech-app/sandbox-apps/README.md)

If an app does not have a root README, read its nearest scripts/component/page README and inspect the owning module in `module-catalog.yml`.

## Service Context

- App Shell service docs: [services/App-Shell/scripts/README.md](../../services/App-Shell/scripts/README.md), [memory](../../services/App-Shell/memory/README.md), [repo markdown ingestor](../../services/App-Shell/repo-markdown-ingestor/README.md)
- Chat backend: [services/chat/chat-gateway/README.md](../../services/chat/chat-gateway/README.md)
- Creative design pipeline: [services/creative/design-pipeline/README.md](../../services/creative/design-pipeline/README.md)
- CRM services: [job post listener](../../services/crm/job-post-listener/README.md), [sales pipeline](../../services/crm/sales-pipeline/README.md), [signal connectors](../../services/crm/signal-connectors/README.md)
- Customer Success service: [services/customer-success/customer-success-service/README.md](../../services/customer-success/customer-success-service/README.md)
- Finance services: [personal DB](../../services/finance/personal-db/README.md), [spreadsheet logic](../../services/finance/spreadsheet_2_Logic/README.md)
- Game service: [services/game/game-service/README.md](../../services/game/game-service/README.md)
- Product service: [services/product/product-service/README.md](../../services/product/product-service/README.md)
- Project Management backend: [projects backend](../../services/project-management/project-mangement-service/projects-backend/README.md), [checklist refresh](../../services/project-management/project-mangement-service/checklist-refresh/README.md), [memory refresh](../../services/project-management/project-mangement-service/memory-refresh/README.md)
- Tech service: [services/tech/tech-service/README.md](../../services/tech/tech-service/README.md)

## Design, UI, And Frontend Context

- Design system source: [design_system/base/README.md](../../design_system/base/README.md)
- Mirrored components: [design_system/base/mirrored-components/README.md](../../design_system/base/mirrored-components/README.md)
- Tokens: [design_system/tokens/CSS/README.md](../../design_system/tokens/CSS/README.md)
- Motion system: [design_system/motion system/README.md](../../design_system/motion%20system/README.md)
- Shared UI libraries currently live under `libraries/`; this checkout does not have a root `packages/` tree.

For frontend implementation guidance, use app-local docs and the shared
[Frontend pod](.agent.frontend/readme.md). The Creative UX, Legal UI, and Tech
domain files are optional app-specific supplements, not a required per-app
matrix.

## Local Agent Workspace

- Local working docs: [../Scrolls/README.md](../Scrolls/README.md)
- Per-app scrolls (tracked): `../knowledge-base/Scrolls/apps/*scrolls/`
- Report lane: [../reports/README.md](../reports/README.md)
- Report manifest for old flat paths: [../reports/REPORTS_MANIFEST.csv](../reports/REPORTS_MANIFEST.csv)
- Claude model workspace: [../models/claude/CLAUDE.md](../models/claude/CLAUDE.md)
- Claude placement skill: [../models/claude/skills/repo-placement/SKILL.md](../models/claude/skills/repo-placement/SKILL.md)
- Claude verify skill: [../models/claude/skills/verify/SKILL.md](../models/claude/skills/verify/SKILL.md)

## Placement Rules

- Do not create new root-level folders unless the task explicitly requires it.
- Source code goes in the owning app, service, library, design-system, or launch/env area found in `module-catalog.yml`.
- Generated reports go under `.agents/reports/<category>/`, not directly in `.agents/reports/`.
- Active execution checklists go under `.agents/Scrolls/checklists/`; app-specific durable ones under `.agents/knowledge-base/Scrolls/apps/<App>scrolls/checklists/`.
- Shared durable knowledge goes under `.agents/knowledge-base/` in the nearest existing category.

## Drift Policy

If a link here breaks, trust the filesystem and fix this index. Do not translate old `packages/...` paths by habit; inspect the current tree and `module-catalog.yml` first.
