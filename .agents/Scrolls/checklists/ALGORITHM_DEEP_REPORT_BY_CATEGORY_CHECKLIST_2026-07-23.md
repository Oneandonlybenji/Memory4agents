---
status: active
source-report: .agents/reports/strategy-and-assessments/ALGORITHM_DEEP_REPORT_BY_CATEGORY.md
source-basename: ALGORITHM_DEEP_REPORT_BY_CATEGORY.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24
queued-from: .agents/Scrolls/checklists-queue/ALGORITHM_DEEP_REPORT_BY_CATEGORY_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# ALGORITHM_DEEP_REPORT_BY_CATEGORY — execution checklist

Source report: `ALGORITHM_DEEP_REPORT_BY_CATEGORY.md` (`.agents/reports/strategy-and-assessments/ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Algorithm Deep Report — Hardening Strategy & Per-Row Checklists — sections: How to use; Summary; finance / pricing; scheduling / time; matching / ranking / scoring; search / filter; sort; crypto / hashing / signature verification.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/ALGORITHM_DEEP_REPORT_BY_CATEGORY.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Assert all amounts in **Merchant fee/margin engine** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
- [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
- [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
- [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
- [ ] Reconcile the computed result against the authoritative backend/ledger source
- [ ] Locate or create the test that covers **Merchant fee/margin engine**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Assert all amounts in **Payout reserve holdback + scheduler** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
- [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
- [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
- [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
- [ ] Reconcile the computed result against the authoritative backend/ledger source
- [ ] Locate or create the test that covers **Payout reserve holdback + scheduler**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Assert all amounts in **Merchant balance from ledger** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
- [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
- [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
- [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
- [ ] Reconcile the computed result against the authoritative backend/ledger source
- [ ] Locate or create the test that covers **Merchant balance from ledger**; confirm it runs in the owning package's test suite
- [ ] Add/confirm a doc comment at the definition stating inputs, outputs, and the invariant it guarantees
- [ ] Pin current behavior with a regression test **before** any change
- [ ] Assert all amounts in **Trial balance + account roll-forward (double-entry)** are integer cents (no float currency) and the rounding mode is explicit (e.g. HALF_UP)
- [ ] Add golden-vector tests: known inputs → known exact totals (incl. a zero case and a large-value case)
- [ ] Add a property test for the core invariant (e.g. sum(debits)==sum(credits), fee ≤ amount, margin = sell − buy)
- [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
- [ ] Reconcile the computed result against the authoritative backend/ledger source
- [ ] Locate or create the test that covers **Trial balance + account roll-forward (double-entry)**; confirm it runs in the owning package's test suite

### Phase 3 — How to use

- [ ] Assess & close: Each `### row` is one algorithm. Work top-to-bottom within a category, or cherry-pick the highest-risk rows (crypto, finance, SQL) first.
- [ ] Assess & close: Check off `- [x]` as you complete each step. Items prefixed **RISK:** are row-specific defects/duplication surfaced during the sweep — treat them as the priority.
- [ ] Assess & close: This lives in the report lane (not the RYG checklist lanes), so it won't be auto-scored — it's a working document.

### Phase 4 — Summary

- [ ] Assess & close: **174** algorithm rows across **19** categories · **1232** total checklist items

### Phase 5 — finance / pricing

- [ ] Assess & close: **Location:** `services/App-Shell/.../finance/FinanceMerchantFeeService.kt:38` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Merchant fee/margin engine** to the finance / pricing hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/App-Shell/.../finance/FinanceMerchantPayoutService.kt:38` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Payout reserve holdback + scheduler** to the finance / pricing hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/App-Shell/.../finance/FinanceMerchantLedgerRepository.kt:81` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Merchant balance from ledger** to the finance / pricing hardening bar below.

### Phase 6 — scheduling / time

- [ ] Assess & close: **Location:** `services/project-management/.../ProjectRecurringTaskScheduler.kt:198` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Recurring task scheduler (RRULE-like)** to the scheduling / time hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `apps/project-management-app/src/app/lib/recurringSchedule.ts:31` · **Layer:** app
- [ ] Assess & close: **Strategy:** Bring **Cron evaluator + occurrence enumeration** to the scheduling / time hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `apps/tech-app/src/lib/cronScheduler.ts:36` · **Layer:** app
- [ ] Assess & close: **Strategy:** Bring **Cron scheduler (dup)** to the scheduling / time hardening bar below.

### Phase 7 — matching / ranking / scoring

- [ ] Assess & close: **Location:** `services/App-Shell/.../crm/review/CrmReviewQueueController.kt:523` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **CRM review queue ranking** to the matching / ranking / scoring hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/chat/.../airtable/frontend/CrmFrontendReadService.kt:1144` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Sales leaderboard ranking + most-improved** to the matching / ranking / scoring hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/chat/.../airtable/frontend/CrmPipelineDefaults.kt:79` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Pipeline stage defaults / forecast categorization** to the matching / ranking / scoring hardening bar below.

### Phase 8 — search / filter

- [ ] Assess & close: **Location:** `services/creative/.../creative/CreativeLandingPageProjectRepository.kt:172` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Landing-page analytics windowing** to the search / filter hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `apps/chat-app/chat_components/ChatApp.tsx:291` · **Layer:** app
- [ ] Assess & close: **Strategy:** Bring **Conversation date-range filter** to the search / filter hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `apps/chat-app/src/app/chat-config.ts:157` · **Layer:** app
- [ ] Assess & close: **Strategy:** Bring **Integration-provider filtering suite** to the search / filter hardening bar below.

### Phase 9 — sort

- [ ] Assess & close: **Location:** `apps/project-management-app/src/app/logic/sprintViewPresentation.ts:35` · **Layer:** app
- [ ] Assess & close: **Strategy:** Bring **Sprint-lane grouping + sort** to the sort hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `apps/product-app/src/app/product-list-state.ts (compareListItems)` · **Layer:** app
- [ ] Assess & close: **Strategy:** Bring **Multi-key list comparator** to the sort hardening bar below.
- [ ] Assess & close: **Checklist:**

### Phase 10 — crypto / hashing / signature verification

- [ ] Assess & close: **Location:** `services/App-Shell/.../finance/FinanceStripeWebhookVerifier.kt:66` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Stripe webhook signature verify** to the crypto / hashing / signature verification hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/App-Shell/.../finance/FinanceService.kt:4254` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Canonical idempotency hash** to the crypto / hashing / signature verification hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/App-Shell/.../integrations/square/SquareWebhookVerifier.kt:12` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Square webhook verify** to the crypto / hashing / signature verification hardening bar below.

### Phase 11 — retry / rate-limit

- [ ] Assess & close: **Location:** `services/App-Shell/.../http/ratelimit/ApiRateLimiter.kt:46` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Fixed-window API rate limiter** to the retry / rate-limit hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/crm/.../crm/webhooks/CrmWebhookRuntime.kt:1374` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Webhook exponential backoff** to the retry / rate-limit hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/creative/.../CreativeAiGenerationRepository.kt:382` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **AI generation rate-limit + backpressure** to the retry / rate-limit hardening bar below.

### Phase 12 — pagination / cursor

- [ ] Assess & close: **Location:** `services/chat/.../chat/ChatService.kt:1213` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Messages keyset cursor** to the pagination / cursor hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/chat/.../notifications/ChatNotificationService.kt:118` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Notification cursor decode** to the pagination / cursor hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/project-management/.../ProjectsNotificationService.kt:92` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Projects notification cursor** to the pagination / cursor hardening bar below.

### Phase 13 — dedup

- [ ] Assess & close: **Location:** `services/chat/.../notifications/ChatNotificationRepository.kt:260` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Notification dedupe-key lookup** to the dedup hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/project-management/.../ProjectsNotificationRepository.kt:457` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Projects notification dedupe key** to the dedup hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `apps/creative-app/.../creative-builder/graph-model.ts:788` · **Layer:** app
- [ ] Assess & close: **Strategy:** Bring **Collaboration presence dedup** to the dedup hardening bar below.

### Phase 14 — graph / tree / topological sort

- [ ] Assess & close: **Location:** `services/game/.../game/GameEngineGenerator.kt:475` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **2D physics spatial-hash broadphase** to the graph / tree / topological sort hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/game/.../game/GameSessionService.kt:520` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Rollback netcode replay** to the graph / tree / topological sort hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `apps/app-shell-app/platform/app-shell/src/components/workspace-sidebar.tsx:145` · **Layer:** app
- [ ] Assess & close: **Strategy:** Bring **Sidebar nav grouping + active-section** to the graph / tree / topological sort hardening bar below.

### Phase 15 — parsing / tokenizing / state machine

- [ ] Assess & close: **Location:** `services/App-Shell/.../model-management/.../KotlinModelPlanner.kt:342` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **TS→Kotlin model generator / TS inventory parser** to the parsing / tokenizing / state machine hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/crm/.../crm/webhooks/CrmWebhookEndpointGuard.kt:28` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Webhook endpoint SSRF URL/IP parser** to the parsing / tokenizing / state machine hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/crm/.../automation/CrmAutomationSideEffectExecutor.kt:298` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Automation side-effect update parser** to the parsing / tokenizing / state machine hardening bar below.

### Phase 16 — route / path matching

- [ ] Assess & close: **Location:** `apps/app-shell-app/contracts/platform/src/route-contracts.ts:57` · **Layer:** app
- [ ] Assess & close: **Strategy:** Bring **Dynamic route matcher** to the matching / ranking / scoring hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `apps/app-shell-app/.../checkout/CheckoutProviderPanel.tsx:72` · **Layer:** app
- [ ] Assess & close: **Strategy:** Bring **Checkout provider panel dispatch** to the matching / ranking / scoring hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `apps/chat-app/src/app/api/backend/route-policy.ts:88` · **Layer:** app
- [ ] Assess & close: **Strategy:** Bring **Chat backend route-policy matcher** to the matching / ranking / scoring hardening bar below.

### Phase 17 — validation / transform / normalize

- [ ] Assess & close: **Location:** `services/product/.../product/ProductRepository.kt:910` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Movement sign validation / SKU aggregation** to the validation / transform / normalize hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/crm/.../crm/sendingdomains/SendingDomainDnsVerifier.kt:35` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Sending-domain DNS verification** to the validation / transform / normalize hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/creative/.../CreativeProjectsDirectoryService.kt:150` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Slug normalization + path-traversal guard** to the validation / transform / normalize hardening bar below.

### Phase 18 — reconciliation / diff / merge

- [ ] Assess & close: **Location:** `services/legal/.../documents/CrmDocumentsService.kt:298` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Document compare/diff** to the reconciliation / diff / merge hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/project-management/.../github/ProjectsGitHubIntegration.kt:692` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **GitHub state merge** to the reconciliation / diff / merge hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/project-management/.../ProjectsStateService.kt:97` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Seed project merge** to the reconciliation / diff / merge hardening bar below.

### Phase 19 — boundary / glob / link-integrity enforcement

- [ ] Assess & close: **Location:** `scripts/quality/check-boundaries.mjs:150` · **Layer:** tool
- [ ] Assess & close: **Strategy:** Bring **check-boundaries (glob→regex)** to the boundary / glob / link-integrity enforcement hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `scripts/quality/check-boundaries-yml.mjs:35` · **Layer:** tool
- [ ] Assess & close: **Strategy:** Bring **check-boundaries-yml (dup impl)** to the boundary / glob / link-integrity enforcement hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `scripts/quality/check-backend-boundaries.mjs:120` · **Layer:** tool
- [ ] Assess & close: **Strategy:** Bring **check-backend-boundaries** to the boundary / glob / link-integrity enforcement hardening bar below.

### Phase 20 — codegen / aggregation (index generation)

- [ ] Assess & close: **Location:** `services/project-management/.../memory-refresh/src/index.js:226` · **Layer:** tool
- [ ] Assess & close: **Strategy:** Bring **MEMORY.md generator** to the codegen / aggregation (index generation) hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `scripts/tools/repo-script-index.mjs:159` · **Layer:** tool
- [ ] Assess & close: **Strategy:** Bring **repo-script-index / tools-index classification** to the codegen / aggregation (index generation) hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `scripts/tools/agent-skill-refresh.mjs:124` · **Layer:** tool
- [ ] Assess & close: **Strategy:** Bring **agent-skill-refresh parity index** to the codegen / aggregation (index generation) hardening bar below.

### Phase 21 — deploy / SRE compute

- [ ] Assess & close: **Location:** `scripts/deploy/error-budget.sh:72` · **Layer:** tool
- [ ] Assess & close: **Strategy:** Bring **Error-budget burn math** to the deploy / SRE compute hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `scripts/deploy/canary-rollout.sh` · **Layer:** tool
- [ ] Assess & close: **Strategy:** Bring **Canary weighted rollout** to the deploy / SRE compute hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `scripts/deploy/slo-check.sh` · **Layer:** tool
- [ ] Assess & close: **Strategy:** Bring **SLO check (PromQL/CF thresholds)** to the deploy / SRE compute hardening bar below.

### Phase 22 — color / physics / simulation / other

- [ ] Assess & close: **Location:** `services/product/.../product/ProductPlanningRepository.kt:512` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Replenishment / reorder-point planner (MRP)** to the physics / simulation / color / other hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/crm/.../telephony/TelephonyPolicy.kt:248` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Telephony CIDR + number matching** to the physics / simulation / color / other hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/game/.../game/GameGameplayRuntime.kt:95` · **Layer:** svc
- [ ] Assess & close: **Strategy:** Bring **Deterministic LCG RNG + weighted choice** to the physics / simulation / color / other hardening bar below.

### Phase 23 — SQL

- [ ] Assess & close: **Location:** `services/chat/chat-gateway/.../db/migration/platform/V90__backfill_user_access_memberships.sql:70` · **Layer:** sql
- [ ] Assess & close: **Strategy:** Bring **User access-membership backfill (chained CTEs)** to the SQL hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `services/chat/.../db/migration/platform/V91__apply_approved_rbac_policy_changes.sql:29` · **Layer:** sql
- [ ] Assess & close: **Strategy:** Bring **RBAC permission set-diff (JSONB WITH ORDINALITY)** to the SQL hardening bar below.
- [ ] Assess & close: **Checklist:**
- [ ] Assess & close: **Location:** `libraries/artifacts/schema-packs/projects/postgres-transition/3003_...schema-pack.sql:2449` · **Layer:** sql
- [ ] Assess & close: **Strategy:** Bring **Generated FTS tsvector column** to the SQL hardening bar below.

### Phase 24 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/ALGORITHM_DEEP_REPORT_BY_CATEGORY.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
