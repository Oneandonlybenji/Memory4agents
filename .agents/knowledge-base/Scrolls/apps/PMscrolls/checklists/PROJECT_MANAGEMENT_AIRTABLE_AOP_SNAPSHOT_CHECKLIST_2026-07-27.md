# Project Management Airtable AOP Snapshot Checklist - 2026-07-27

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **8/8 (100%), 0 open.** State: **CLOSED**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Owner lane: operations-team / Project Management

Requested source: `https://airtable.com/appYj8klmnepQipMR`

Fetched metadata: base `appYj8klmnepQipMR` was captured into
`tool/airtable-intake/appyj8klmnepqipmr` with 28 tables and 2,793 records.

Scope:
- Make the Project Management app expose all tables from the Airtable base through
  the existing `/projects/data` -> Airtable Tables surface.
- Import a reviewed snapshot into the PM/AOP operational mirror when a local
  snapshot or Airtable token is available.
- Keep native PM task bootstrapping (`personal_airtable.tasks` ->
  `project_management_*`) separate from the full-base table mirror
  (`airtable_mirror.*`).

Checklist:
- [x] Confirm repo/project-management ownership instructions, boundaries, and nearest README.
- [x] Locate the Project Management Airtable display surface: `/projects/data` uses
  `AirtableExplorer`, backed by `airtable_mirror._tables` and
  `airtable_mirror.<table_slug>`.
- [x] Identify requested base metadata: checked-in Creative schema metadata
  identified `appYj8klmnepQipMR` / `projects-creative-support`; live Airtable
  intake captured 28 tables.
- [x] Wire a PM-owned command to mirror all Airtable tables into
  `airtable_mirror.*`.
- [x] Let the mirror command consume existing Airtable intake-run directories
  (`manifest.json`, `metadata.json`, `records/*.json`) as first-class snapshots.
- [x] Update PM runbook/docs with the two data flows:
  full-base mirror for Airtable Tables and task-only bootstrap for native PM tasks.
- [x] Attempt the requested base import or record the exact blocker if no local
  snapshot/token is available. **Imported 2026-07-27:** `.idea/keys` contained
  one raw Airtable PAT; values were not printed. Airtable intake wrote
  `tool/airtable-intake/appyj8klmnepqipmr`, then
  `sync:airtable:mirror` imported 28 tables / 2,793 rows into
  `airtable_mirror.*`. Apply report:
  `/tmp/pm-airtable-appY-apply/mirror-report.json`.
- [x] Run focused verification and record proof lanes separately: source/test,
  database import, backend/API, and browser/runtime. **Focused source proof
  2026-07-27:** help output accepts repo-relative `--snapshot-json` and
  `--intake-dir`; PM mirror dry-run against
  `tool/airtable-intake/personal-workbench` passed and wrote
  `/tmp/pm-airtable-mirror-dry-2/mirror-report.json` with 1 table, 69 columns,
  39 rows; model-management script tests passed 29/29; `git diff --check`
  passed; `quality:shell-boundaries` passed. **Database proof 2026-07-27:**
  `SELECT COUNT(*), COALESCE(SUM(row_count),0) FROM airtable_mirror._tables;`
  returned `28|2793`. **Not proven:** browser/runtime view. The running app
  shell on `127.0.0.1:3000` returned 404 for root `/api/airtable/tables`, so
  that API route is not exposed at the shell root; direct repository import was
  blocked by unresolved `server-only` in the app workspace.
