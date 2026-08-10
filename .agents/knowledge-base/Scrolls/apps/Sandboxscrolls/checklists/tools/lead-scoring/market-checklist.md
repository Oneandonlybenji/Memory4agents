# Lead Scoring Completion Checklist

Status 2026-07-01: **functional-mock** — `pages/tools/LeadScoring.tsx` (593 L, exported `LeadScoringPage`), live at `/tools/lead-scoring`. Leads and scoring rules are hardcoded `useState` seeds. Source assessment: `.agents/reports/strategy-and-assessments/TOOLS_COMPLETION_REPORT_2026-07-01.md`.

- [ ] Fetch real leads from the CRM backend instead of the seeded array.
- [ ] Persist scoring rules server-side; scores recompute from rules + real lead attributes.
- [ ] Decide ownership: standalone tool vs a CRM app surface (it consumes CRM data).
- [ ] Resolve the ~8 mock markers.
- [ ] Browser smoke proof (rule change → scores update → persists) on the built runtime.
