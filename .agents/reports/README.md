# Reports

Organized on 2026-06-17; category map refreshed on 2026-07-24. This folder is the local durable report lane for agent-generated audits, plans, checklists, evidence, scripts, and machine-readable exports.

**[`INDEX.md`](./INDEX.md)** is the complete browse-everything index — every report file grouped by category, with titles and dates. Use `REPORTS_MANIFEST.csv` for the old top-level → categorized path migration map.

**Report-Doc Index (GYR + checklist completion).** Every report here is rated 🟢/🟡/🔴/⚪ by the roll-up completion of the checklist(s) it links to — ⚪ means a strategy/implementation doc with *no execution track*. Regenerate the index and the strategy-over-time time series with:

```bash
bun run strategy:report:index # rebuild .agents/Scrolls/indexes/REPORT_DOC_INDEX.md (+ .json)
bun run strategy:verify        # snapshot now; compare week/month/quarter/year horizons
bun run strategy:verify:week   # (or :month / :quarter / :year) single-horizon check, non-zero exit on regression
```

Generator: `scripts/quality/strategy-report-index.mjs`. It consumes `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.json` for completion math (same green=complete / yellow=in-progress / red=not-started rule as `checklists:refresh`) and accrues `strategy-history.jsonl` forward each `verify` run. Complements `scripts-and-tools/checklist-ryg-cycle.sh`, which drives the checklist-side RYG cadences.

**[`Master Chief Report`](./index-reports/MASTER_CHIEF_REPORT.md) (cross-index roll-up).** One control surface over every report, joining the three things no single index answers alone: **which index** each report is in (category folder / app-scroll lane / Report-Doc Index / strategy-doc classification), **what strategy** it carries (strategy/plan-shaped docs + their execution track), and **which checklist(s)** execute it (RYG, inherited verbatim from the Report-Doc Index). It is the summary layer above the Report-Doc Index's row-level dump, and surfaces the *orphans* — reports in no execution track at all. Regenerate with:

```bash
bun run report:master-chief          # re-runs report:index first, then rebuilds MASTER_CHIEF_REPORT.md (+ .json)
bun run report:master-chief:check    # non-zero exit if the report or its upstream JSON is missing
```

Generator: `scripts/quality/master-chief-report.mjs` (sibling of the Report-Doc Index generator; consumes its fresh `REPORT_DOC_INDEX.json` — never re-derives the checklist linkage).

## Categories

Counts below are `.md` reports as of 2026-07-24 (see [`INDEX.md`](./INDEX.md) for the full per-file listing, including non-markdown artifacts).

| Category | Reports | Purpose |
| --- | ---: | --- |
| [agents-and-models](./agents-and-models/) | 13 | Agent coordination, model routing, and model-specific execution plans. |
| [app-chat](./app-chat/) | 52 | Chat app readiness, severity, and integration reports. |
| [app-crm](./app-crm/) | 21 | CRM audits, enrichment strategies, ingestion indexes, and production readiness plans. |
| [app-customer-success](./app-customer-success/) | 5 | Customer Success and Lead Caravan reports. |
| [app-finance](./app-finance/) | 7 | Finance app readiness, routing ownership, and reporting indexes. |
| [app-game](./app-game/) | 6 | Game and controller integration reports. |
| [app-product](./app-product/) | 5 | Product app integration reports. |
| [app-project-management](./app-project-management/) | 10 | Project Management reports, launch runbooks, and billing designs. |
| [backend-and-data](./backend-and-data/) | 1 | Cross-app backend and data-flow reports. |
| [checklists](./checklists/) | 25 | Report-shaped checklists and RYG checklist operations. |
| [data-exports](./data-exports/) | 0 | CSV/JSON and other machine-readable report outputs. |
| [data-security-compliance](./data-security-compliance/) | 19 | Database, RLS, SQL, SOC, and compliance strategy reports. |
| [env-templates](./env-templates/) | 0 | Generated environment-template artifacts. |
| [evidence-and-runs](./evidence-and-runs/) | 11 | Screenshots, HARs, diagnostics, scraped site breakdowns, logs, and run evidence. |
| [frontend-and-design](./frontend-and-design/) | 300 | App Shell, frontend, design-system, creative, UI, performance, and image reports. |
| [index-reports](./index-reports/) | 144 | Mirrored companion reports for index artifacts. |
| [platform-and-devops](./platform-and-devops/) | 68 | Docker, CI/CD, Cloudflare, server launcher, build, script, and platform operations reports. |
| [scripts-and-tools](./scripts-and-tools/) | 0 | Report helper scripts and local run utilities. |
| [sprint-updates](./sprint-updates/) | 2 | Dated sprint status reports. |
| [strategy-and-assessments](./strategy-and-assessments/) | 76 | Cross-cutting strategy, CTO, quality, guardrail, workflow, and unit-testing assessments. |

## Notes

- Top-level report files were moved into category folders instead of leaving the lane flat.
- Direct repo references to `.agents/reports/<name>` and relative `../reports/<name>` links were rewritten to the categorized paths where found.
- Evidence, logs, diagnostics, and scraped site breakdowns live under `evidence-and-runs/`.
- Report helper scripts live under `scripts-and-tools/` and should write generated outputs into the matching category folder.
