# Airtable CRM Sync Disposition Checklist

Status 2026-07-01: **data artifacts, not a UI tool** — `tool/airtable-crm-sync/` holds a generated Airtable→CRM `mapping.json` + `sql/crm-sync.sql`; no page, no route. Source assessment: `.agents/reports/strategy-and-assessments/TOOLS_COMPLETION_REPORT_2026-07-01.md`.

- [ ] Confirm these artifacts are agent output caches, and document the generating workflow in the dir README.
- [ ] Decide whether the sync itself needs an operator surface or stays a headless/agent-run process.
- [ ] Verify the SQL artifact matches the current CRM schema before any re-run (db-change guards apply).
- [ ] Audit the exported data for sensitive content before it stays committed.
