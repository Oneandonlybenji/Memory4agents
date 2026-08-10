# `.agents/` Markdown File Index — 2026-07-22

> Full map of every `*.md` under `.agents/` (excluding `node_modules`): **3,103 files**, of which
> **1,568 are git-tracked** and ~1,535 are gitignored/local. Counted with
> `find .agents -name '*.md' -type f -not -path '*/node_modules/*'` on 2026-07-22.
>
> Companions: [organization report (2026-07-22)](../../../reports/strategy-and-assessments/AGENTS_MARKDOWN_ORGANIZATION_AUDIT_2026-07-22.md) ·
> [strategy](../strategies/agents-markdown-organization-strategy-2026-07-22.md) ·
> [Phase 5 checklist](../../../Scrolls/checklists/AGENTS_DOCS_REORG_PHASE_5.md).
> For *index files only* (rated by link integrity), see the master index `.agents/INDEX.md`.

## ⚠️ Search gotcha before you trust any sweep

`.gitignore:225` ignores `.agents/Scrolls/` wholesale, and `**/reports/` ignores the report lane.
A repo-root `rg`/`rg --files` sweep therefore **silently misses ~1,430 files** (`Scrolls/` 710 +
`reports/` 719). Passing the lane directory explicitly works
(`rg -ni "<term>" .agents/Scrolls/checklists` does find files); root-wide sweeps need `--no-ignore`.

## Cluster map (counts = md files)

| Cluster | Files | Git | What it is |
| --- | --- | --- | --- |
| `.agents/reports/` | 719 | ignored | Durable local report lane (categories below). Never write at its root; see `REPORTS_MANIFEST.csv`. |
| `.agents/Scrolls/` | 710 | ignored¹ | **Active working lane**: checklists 352, archive 98, architecture/ADRs 69, reports 44, indexes 43, strategies 40, research 38, `crm_scrolls_0` 24. |
| `.agents/models/` | 702 | tracked | Model wiring. `claude/` 625 (skills 563, commands 35, agents 13, tasks 6, instructions/strategy 8) · `codex/` 74 · gemini/grok/on_prem 1 each. |
| `.agents/knowledge-base/` | 640 | tracked | Curated knowledge. `Scrolls/` 539 (below) · `infra/` 44 · `prompts/` 12 · `policies/` 11 · `design-system/` 11 · `design system/` 8 (⚠️ legacy space-dir) · `build/` 8 · `guardrails/` 5 · `KOTLIN_SOURCE_INDEX.md` · `SERVICE_DB_STRATEGY.md`. |
| `.agents/agents/` | 146 | tracked | 12 per-app agent pods (`.agent.crm`, `.agent.chat`, … 11–14 files each) + swarm/workflow docs. |
| `.agents/moved-docs/` | 129 | tracked | ⚠️ Relocation parking lot (services 53, apps 34, design_system 31, server-launcher 9). Drain target since Phase 4. |
| `.agents/tool/` | 35 | tracked | Per-micro-app/tool notes (one `README`/`notes.md` per tool + `_template`). |
| `.agents/apps/` | ~~9~~ 0 | — | **Retired 2026-07-22** (Phase 5 P4): residue re-homed, tree deleted. |
| `.agents/imported-docs/` | 8 | tracked | ⚠️ Tiny import landing zone (Phase 4 drain target). |
| root files | 4 | tracked | `README.md`, `AGENTS.md`, `MEMORY.md` (generated), `INDEX.md` (generated). The JavaScript inventory was moved and dated as a historical snapshot on 2026-07-24. |

¹ one file force-added/tracked. ² 1 tracked index file.

## `knowledge-base/Scrolls/` — the tracked scrolls lane (539)

| Sublane | Files | Notes |
| --- | --- | --- |
| `apps/` | 428 | Per-app scroll trees, standard shape `analysis / checklists / docs / readiness / reports / research / runbooks / strategies / tools`. Sandbox 78, Creative 57, CRM 56, Shell 54, PM 40, Chat 39, Finance 28, Tech 23, Product 17, Legal 17, CustomerSuccess 12, Sites 3, Game 2, Tools 1. |
| `indexes/` | 46 | Dated topical indexes (`agent-skill-operating-index-2026-06-27.md`, `sql-file-index.md`, …). This file lives here. |
| `strategies/` | 34 | Dated strategies (`search-platform-strategy-2026-06-29.md`, …). |
| `checklists/` | 31 | Tracked checklist-shaped docs (`search-platform-rollout-checklist-2026-06-29.md`, …). Active execution checklists belong in `.agents/Scrolls/checklists/` instead. |

## `.agents/reports/` categories (719)

frontend-and-design 284 · **index-reports 127 (not in the CLAUDE.md category list — drift)** ·
strategy-and-assessments 75 · platform-and-devops 62 · app-chat 51 · checklists 24 ·
data-security-compliance 19 · app-crm 19 · agents-and-models 12 · evidence-and-runs 10 ·
app-project-management 9 · app-game 6 · app-finance 6 · app-product 5 ·
app-customer-success 4 · sprint-updates 2 (undocumented) · backend-and-data 1 (undocumented) ·
1 stray md at the lane root (belongs in a category).

## Which lane is canonical for what

- **"Where does X live / who owns it"** → `.agents/MEMORY.md` (grep it), `module-catalog.yml`.
- **Index files** (any `*index*`) → rated catalog in `.agents/INDEX.md` (259 files: 🟢 234 · 🟡 3 · 🔴 6 · ⚪ 16).
- **Active multi-step work** → `.agents/Scrolls/checklists/` (+ residual `.agents/apps/*scrolls/checklists/`).
- **Durable, shareable indexes/strategies/checklists** → `.agents/knowledge-base/Scrolls/{indexes,strategies,checklists}` (tracked).
- **Reports/audits** → `.agents/reports/<category>/` (gitignored; `git add -f` deliberately if it must be tracked).
- **Skill/command/agent definitions** → `.agents/models/claude/` (harness-symlinked via `.claude/`), Codex peers in `.agents/models/codex/`.

## Known duplicate / legacy pairs (see report for detail)

> Snapshot taken pre-Phase-5; execution status updated same day:

1. `knowledge-base/design system/` vs `design-system/` — **RESOLVED 2026-07-22** (Phase 5 P3): all 8 residual files were byte-identical; space-dir deleted, links fixed, INDEX 🟢.
2. `.agents/apps/*scrolls/` vs `knowledge-base/Scrolls/apps/*scrolls/` — **RESOLVED 2026-07-22** (Phase 5 P4): 4 active checklists → `Scrolls/checklists/`, 4 finished → kb per-app lanes, duplicate index deleted, lane removed, all live references repointed.
3. `.agents/moved-docs/` + `.agents/imported-docs/` (137 tracked) — **RESOLVED 2026-07-22** (Phase 5 P1/P2): all files routed/deduped into `reports/*/from-moved-docs/` & co., both dirs deleted.
4. `.agents/Scrolls/` (local) vs `knowledge-base/Scrolls/` (tracked) — intentional two-lane split, but the 2026-06-08 strategy predates it; superseded by the 2026-07-22 strategy.
