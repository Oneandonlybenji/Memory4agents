# Finance App Scrolls

App-owned Scrolls material for `apps/finance-app`.

## Folders

- `analysis/`: briefs, migration notes, and implementation plans.
- `checklists/`: production, UX, launch, and completion checklists.
- `docs/archive/`: older app docs kept for reference.
- `readiness/`: release and production-readiness evidence.
- `runbooks/`: app-local operating playbooks.
- `reports/`: audits and generated reports.
- `research/`: app-specific research.
- `strategies/`: durable app strategy notes.
- `tools/`: tool-specific docs owned by this app.

## Active Readiness Docs

- [Finance Routing Ownership Review](../../../../reports/app-finance/FINANCE_ROUTING_OWNERSHIP_REVIEW_2026-07-16.md): implemented route-ownership report with separate source/test, browser, exact-shell/auth, API-contract, database, and broad-guard evidence lanes.
- [Finance Routing Ownership Improvement Strategy](strategies/FINANCE_ROUTING_OWNERSHIP_IMPROVEMENT_STRATEGY_2026-07-16.md): implemented and exact-runtime-proven migration strategy covering canonical redirects, ownership handoffs, Sandbox bridge retirement, native preview accounting/planning pages, and the CSP-safe shell handoff; preview promotion remains data-gated.
- [Finance Routing Ownership Execution Checklist](checklists/FINANCE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md): completed route, navigation, ownership, compatibility, and proof record, with remaining data freshness and broad guard debt called out as promotion gates.
- [Finance App Finish Checklist](../../../../reports/app-finance/from-moved-docs/apps/finance-app/FINANCE_DATA_READINESS_CHECKLIST.md): current gate list for live-data readiness, browser smoke, route promotion, and documentation cleanup.
- [Finance Production Readiness Checklist](checklists/finance-production-readiness.md): sequenced P0–P3 tasks to take the app from transitional to GA; derived from the production-readiness index in `.agents/reports/`.
- [CFO Finance Workspace Feature Gap Checklist](checklists/cfo-finance-workspace-feature-gap-checklist.md): execution checklist for the missing CFO-grade accounting, planning, treasury, controls, reporting, tax, and unit-economics feature set.
- [Finance Card Management Service Checklist](checklists/card-management-service-checklist.md): provider-neutral execution checklist for replacing the mock-only card management surface with a production card program service.
- [Finance Panel And Modal Model Strategy](strategies/FINANCE_PANEL_MODAL_MODEL_STRATEGY.md): ownership map for Finance SQL sources, panels, modals, route readiness, and promotion evidence.
- [Card Management Systems Best Practices Research](research/card-management-systems-best-practices-2026-06-06.md): sourced Stripe, Marqeta, Adyen, and PCI SSC research for Finance card issuing, authorization, lifecycle, webhook, and tokenization requirements.
- [Finance Card Program Runbook](runbooks/CARD_PROGRAM_RUNBOOK.md): provider-neutral card-program operations, webhook signing, authorization, support, rollback, and promotion evidence contract.
- [Finance Ingestion Runbook](runbooks/INGESTION_RUNBOOK.md): production snapshot ingestion, stale snapshot handling, alert ownership, and rollback procedure.
- [Personal Taxes Workspace Checklist](readiness/PERSONAL_TAXES_WORKSPACE_CHECKLIST.md): execution checklist for the preview-gated federal plus Pennsylvania tax prep workspace.
- [Finance Readiness Backlog](readiness/READINESS_BACKLOG.md): backlog and rollout ordering for production Finance work.
- [Finance Kotlin Generation Report](reports/FINANCE_KOTLIN_GENERATION_REPORT_2026-07-22.md): current Kotlin footprint (0 generated finance files vs CRM's 22), the input gap blocking `generateKotlinModelsFromTsInventory`, and the 76-table generation inventory.
- [Finance Kotlin Generation Strategy](strategies/FINANCE_KOTLIN_GENERATION_STRATEGY_2026-07-22.md): phased plan — TS contract inputs → jsdto/finance generation → App-Shell adoption retiring the ~196 hand-written DTO declarations.
- [Finance Kotlin Generation Checklist](checklists/finance-kotlin-generation-checklist-2026-07-22.md): execution record for the strategy; Phase 0 baseline complete 2026-07-22.

## Operating Runbooks

- [Codex Spark multi-agent process](runbooks/FINANCE_CODEX_SPARK_MULTI_AGENT_PROCESS.md): Finance scout roles, safe Spark surfaces, main-agent financial/runtime boundaries, and proof gates.
