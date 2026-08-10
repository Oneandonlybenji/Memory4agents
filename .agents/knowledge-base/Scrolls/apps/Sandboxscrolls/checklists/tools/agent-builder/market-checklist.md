# Agent Builder Completion Checklist

Status 2026-07-01: **functional-mock** — implemented as `pages/automation/AgenticWorkflowBuilderPage.tsx` (1,087 L), routed `/tools/agent-builder`. Real UI, ~16 mock/TODO markers, only 4 fetch-shaped refs. Source assessment: `.agents/reports/strategy-and-assessments/TOOLS_COMPLETION_REPORT_2026-07-01.md`.

- [ ] Wire agent definitions to a real execution backend (create/save/run agents against actual services, e.g. chat-gateway service-run routes).
- [ ] Persist agent configurations server-side.
- [ ] Surface real run history/logs instead of mock output.
- [ ] Clarify relationship with the shipped Workflow Builder (`src/app/tools/workflow-builder`) — merge, differentiate, or retire one.
- [ ] Browser smoke proof (build agent → run → real output) on the built runtime.
