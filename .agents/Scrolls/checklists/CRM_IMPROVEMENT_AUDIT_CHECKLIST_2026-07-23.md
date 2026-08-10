---
status: active
source-report: .agents/reports/app-crm/CRM_IMPROVEMENT_AUDIT.md
source-basename: CRM_IMPROVEMENT_AUDIT.md
category: app-crm
lane: CRMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/CRM_IMPROVEMENT_AUDIT_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CRM_IMPROVEMENT_AUDIT — execution checklist

Source report: `CRM_IMPROVEMENT_AUDIT.md` (`.agents/reports/app-crm/CRM_IMPROVEMENT_AUDIT.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM Improvement Audit — sections: Summary; High severity; Medium severity; Low severity; Refuted / downgraded on verification; Suggested sequencing.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md` — 61/202 done (30%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-crm/CRM_IMPROVEMENT_AUDIT.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Summary

- [ ] Assess & close: **Dropdown menus lack ARIA menu semantics and focus management** — `Accessibility`, effort M
- [ ] Assess & close: **Webhook payload not persisted to artifact store; review applicability degraded** — `Backend Robustness`, effort M
- [ ] Assess & close: **Duplicate Automations Pages — React vs Solid.js** — `Half-Built / Dead Weight`, effort M
- [ ] Assess & close: **Cross-tenant data leak in service-runs endpoints** — `Security & Permissions`, effort M

### Phase 3 — High severity

- [ ] Assess & close: `apps/crm-tool/crm_components/UserMenu.tsx:59-80`
- [ ] Assess & close: `apps/crm-tool/crm_components/NotificationCenter.tsx:78-91`
- [ ] Assess & close: `apps/crm-tool/crm_components/Sidebar.tsx:115-137`
- [ ] Assess & close: `apps/crm-tool/crm_components/CommandPalette.tsx:207-248`
- [ ] Assess & close: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/inbound/CrmInboundWebhookController.kt:36-39`
- [ ] Assess & close: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/inbound/CrmInboundWebhookController.kt:60-62`
- [ ] Assess & close: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/crm/review/CrmReviewApplicationWriter.kt:51-53`
- [ ] Assess & close: `apps/crm-tool/src/features/growth/pages/AutomationsPage.tsx:46-56`

### Phase 4 — Medium severity

- [ ] Assess & close: `apps/crm-tool/crm_components/CommandPalette.tsx:178`
- [ ] Assess & close: `apps/crm-tool/crm_components/NotificationCenter.tsx:90`
- [ ] Assess & close: `apps/crm-tool/crm_components/UserMenu.tsx:80`
- [ ] Assess & close: `apps/crm-tool/src/features/content/pages/ScriptsPage.tsx:122`
- [ ] Assess & close: `apps/crm-tool/crm_components/NotificationCenter.tsx:124-131`
- [ ] Assess & close: `apps/crm-tool/crm_components/NotificationCenter.tsx:78,110,140`
- [ ] Assess & close: `apps/crm-tool/src/features/admin/pages/ai-review.tsx:41`
- [ ] Assess & close: `apps/crm-tool/src/features/content/pages/ScriptsPage.tsx:529`

### Phase 5 — Low severity

- [ ] Assess & close: **27.** If design intent is to preserve unrecognized inputs, add a flag (e.g., parseFailed: true) to the normalized signal to distinguish invalid JSON from legitimately unknown schemas. Emit a warning with severity='high' in the signals warningsJson if parse fails. Alternatively, validate JSON schema before normalization and reject requests with 400 Bad Request if the payload is neither valid JSON nor a valid unknown schema. This improves observability without breaking the 'preserve unrecognized' policy.
- [ ] Assess & close: **28.** Research pages are real (not stubs). The template-based architecture is sound for code reuse. Verify backend APIs (useResearchCollection hook) are actually implemented and returning data; if they return empty or mock data, that's the real issue. No action needed on the frontend structure itself.
- [ ] Assess & close: **29.** Replace mock growth indicators with real trend data. Fetch actual 30-day segment size trend from backend (likely available via contact history). Replace fake estimated count with real segment query preview. The page is otherwise fully wired to the CRM backend; only the display metrics are faked.
- [ ] Assess & close: **30.** Standardize CrmPageKit.tsx to use semantic tokens consistently across all tone configurations. Replace color-mix() patterns in pageStatusConfig and alertToneStyles with their corresponding --status-*-soft tokens already defined in the design system. This ensures the file serves as a reference implementation for other components following the same pattern.
- [ ] Assess & close: **31.** Audit and replace local design tokens with the shipped --component-badge-*, --component-card-*, and --component-table-* token families from design_system/base. This ensures CRM components inherit consistent interaction states, elevation, and density variants defined at the platform level, reducing app-local style drift.
- [ ] Assess & close: **32.** For runtime color values (tags from data), keep inline style={{ backgroundColor }}, as this is data-driven. For fixed values like fontWeight, replace magic numbers with design tokens: create or consume a --typography-font-weight-medium token from the design system instead of hardcoding 500.
- [ ] Assess & close: **33.** Remove the manual refreshCrmData() calls in ContactDetailPage, or vice versa, to avoid sequential refetch storms. Rely on the mutation's onSuccess invalidateQueries, which already triggers the needed refetch. Alternatively, use optimistic updates with React Query's setQueryData to avoid the refetch entirely for predictable mutations.
- [ ] Assess & close: **34.** Make the request timeout configurable via environment variable (e.g., CRM_REQUEST_TIMEOUT_MS) or a runtime config object, with a sensible default fallback. Document the setting for operators managing deployments.

### Phase 6 — Refuted / downgraded on verification

- [ ] Assess & close: **No integration tests exist for backend service runs (data-pipeline enrichment, signal-connectors inbound webhook, sales-pipeline routing, external-api-handler catalog calls)** (Test Coverage, claimed Medium). The core claim "No integration tests exist for backend service runs" is contradicted by the actual codebase. Four of the five CRM backend services (data-pipeline, sales-pipeline, signal-connectors, job-post-listener) have comprehensive smoke tests that ARE run in CI:
- [ ] Assess & close: Root package.json defines: "test": "bun --no-install scripts/dev/run-turbo-task.mjs test --continue=always"…
- [ ] Assess & close: **No request deduplication for repeated contact enrichment queries** (Performance & Data-Fetching, claimed Low). The claimed issue is not present in the code. The audit claims there's "no request deduplication" and that enrichment could be triggered multiple times via double-click. However, examination of ContactDetailPage.tsx lines 1970-1971 shows the enrichment button is disabled during mutations: `disabled={!canRun || runContactEnrichmentMutation.isPending}`. This prevents multiple submissions. Additional…

### Phase 7 — Suggested sequencing

- [ ] Assess & close: **Security first (this PR/next):** cross-tenant `ServiceRunsController` leak (High) — add org/workspace predicates to `recent()`/`statusCounts()`/`outcomeRollup()`, mirroring the post-filter already in `CrmReviewQueueController:48`. Then the coarse review-approval permission (Medium).
- [ ] Assess & close: **Backend durability:** persist webhook raw+normalized payload to ArtifactStore (High); add a stuck-`RUNNING` reaper (Medium).
- [ ] Assess & close: **Cut dead weight:** decide React-vs-Solid Automations (High) and ScriptsPage mock pipeline (Medium) — removing unfinished forks is cheap and de-risks everything downstream.
- [ ] Assess & close: **Accessibility sweep:** dropdown/menu semantics + focus management (High) and the cluster of Medium a11y items share fixes — do as one pass over `crm_components/`.
- [ ] Assess & close: **Tests + design-system + perf:** longer-tail Medium/Low work; fold into the modules as they're touched.

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-crm/CRM_IMPROVEMENT_AUDIT.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
