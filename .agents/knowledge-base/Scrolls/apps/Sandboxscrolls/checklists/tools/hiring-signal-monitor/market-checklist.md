# Hiring Signal Monitor Completion Checklist

Status 2026-07-01: **functional-mock (prototype)** — `pages/tools/HiringSignalMonitorPage.tsx` (884 L), live at `/tools/hiring-signal-monitor`. Company/careers list hardcoded (Ashby/Stripe/Figma URLs); "/api/" strings are display labels, not calls. README honestly says `prototype`. Source assessment: `.agents/reports/strategy-and-assessments/TOOLS_COMPLETION_REPORT_2026-07-01.md`.

- [ ] Wire real job-board fetches (Ashby/Workable/Lever/Greenhouse APIs or scrape pipeline) behind the existing UI.
- [ ] Persist the monitored-company list and signal history server-side.
- [ ] Add scheduling (periodic refresh) and change-detection so "signals" are real deltas.
- [ ] Fix the micro-tool style-contract offender flagged in SANDBOX_APP_COMPLETION_CHECKLIST (arbitrary typography util in this page).
- [ ] Browser smoke proof with at least one live company feed on the built runtime.
