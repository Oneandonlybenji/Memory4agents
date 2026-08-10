# Airtable Intake Disposition Checklist

Status 2026-07-01: **data artifacts, not a UI tool** — `tool/airtable-intake/<baseId>/` dirs are the intake agent's Airtable base export caches; no page, no route. Source assessment: `.agents/reports/strategy-and-assessments/TOOLS_COMPLETION_REPORT_2026-07-01.md`.

- [ ] Document the intake agent/workflow that produces these caches in the dir README.
- [ ] Decide retention policy for base exports (refresh cadence, when to delete stale bases).
- [ ] Audit exported records for sensitive data before they stay committed.
- [ ] Confirm no tool UI is intended; if one becomes needed, spec it via the micro-app template flow.
