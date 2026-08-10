---
name: repo-placement
description: >-
  Use before creating, moving, or renaming files or folders, or when ownership
  and import boundaries are unclear in the WA-AAS monorepo.
when_to_use: Before adding/moving/renaming a file or creating a new folder.
allowed-tools: Bash(bun run *), Bash(node *), Read, Grep, Glob
verified: 2026-06-19
---

# Where things go

Find the **owning module before** adding or moving a file. Source of truth:
`module-catalog.yml` (root symlink → `launch/`), `launch/boundaries.yml`,
`launch/ownership.yml`, `repo.manifest.json`.

## Layers

- `apps/` — user-facing frontends + app-local assets.
- `services/` — backend runtimes, pipelines, service tooling.
- `libraries/` — shared runtime libs/contracts. **Do not use the legacy packages
  path; it does not exist in this checkout.**
- Domain models are a pure-contract layer when present; do not create a new root
  folder for them unless `module-catalog.yml` and the task explicitly require it.
- `design_system/base` — design-system source.
- `launch/` — runtime config, compose, boundaries, tsconfig, lint configs.
- `env/` — environment + infra contracts.
- `.agents/reports/<category>/` — generated analysis/reports/audits (gitignored).
  Do not write new report files directly in `.agents/reports/`; use
  `.agents/reports/README.md` for the category map and
  `.agents/reports/REPORTS_MANIFEST.csv` to trace old flat paths. The repo
  **root holds only `README.md` and `CLAUDE.md`** — don't write docs there.

## Report Categories

- `agents-and-models/` — agent coordination, model routing, and execution plans.
- `app-chat/`, `app-crm/`, `app-customer-success/`, `app-finance/`, `app-game/`,
  `app-product/`, `app-project-management/` — app-specific reports.
- `frontend-and-design/` — App Shell, UI, design-system, Creative, performance,
  and image reports.
- `platform-and-devops/` — Docker, CI/CD, Cloudflare, server launcher, build,
  script, and platform ops reports.
- `data-security-compliance/` — database, RLS, SQL, SOC, security, and
  compliance reports.
- `strategy-and-assessments/` — cross-cutting strategy, CTO, quality, guardrail,
  and testing assessments.
- `data-exports/` — generated CSV/JSON outputs.
- `evidence-and-runs/` — screenshots, HARs, diagnostics, logs, and run evidence.
- `scripts-and-tools/` — report helper scripts.
- `checklists/` — checklist-shaped report artifacts only. Active execution
  checklists belong under `.agents/Scrolls/checklists/` or
  `.agents/knowledge-base/Scrolls/apps/<App>scrolls/checklists/` unless
  explicitly requested as report-lane checklists.

## Boundaries (do not cross — `launch/boundaries.yml`)

- `apps/**` must **not** import `services/**`.
- `apps/subapps/*/**` must **not** import other subapps directly.
- `domains/**` stay pure — no `apps`/`services`/`platform`/`infra` imports.
- `infra/**` must **not** import product code from `apps/**` or `services/**`.

Prefer generated clients/contracts over hand-written duplicates. Don't create new
root-level folders unless the task demands it.

## Verify

`bun run check:repo-structure` (allowed-folder/placement, CI-live) ·
`bun run quality:boundaries` · `bun run quality:app-service-boundaries`. Register a
new owning module in `module-catalog.yml`, then run `bun run memory:refresh` so
`.agents/MEMORY.md` reflects it. Shell/subapp placement → **app-shell-structure**
skill. Record boundary/ownership decisions as an ADR.
