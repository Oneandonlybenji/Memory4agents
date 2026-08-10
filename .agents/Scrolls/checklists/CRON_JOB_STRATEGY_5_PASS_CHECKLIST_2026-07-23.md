---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/workflows/cron-job-strategy-5-pass.md
source-basename: cron-job-strategy-5-pass.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/CRON_JOB_STRATEGY_5_PASS_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# CRON_JOB_STRATEGY_5_PASS — execution checklist

Source report: `cron-job-strategy-5-pass.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/workflows/cron-job-strategy-5-pass.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Cron Job Strategy In Five Passes — sections: Objective; Pass 1: Inventory And Classify; Pass 2: Build The Job Registry; Pass 3: Add Thin Scheduled Triggers; Pass 4: Add Observability And Safety; Pass 5: Promote Critical Work To Temporal; Target Cadence Map; Implementation Order.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/cloudflare-domain-strategy-pass-2-def-checklist.md` — 58/102 done (57%), name-overlap score 2
  - `.agents/Scrolls/checklists/cloudflare-domain-strategy-pass-1-abc-checklist.md` — 74/93 done (80%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/workflows/cron-job-strategy-5-pass.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Pass 1: Inventory And Classify

- [ ] Assess & close: Existing `@Scheduled` methods.
- [ ] Assess & close: Shell scripts that are manually rerun.
- [ ] Assess & close: Cleanup tasks that are currently implicit.
- [ ] Assess & close: Workflow reminders, approvals, SLAs, and digests described in planning docs.
- [ ] Assess & close: Integration checks for credentials, webhooks, syncs, and provider freshness.
- [ ] Assess & close: Operations reports such as dead-letter summaries, backup checks, and schema drift checks.
- [ ] Assess & close: `candidate_name`
- [ ] Assess & close: `source`

### Phase 3 — Pass 2: Build The Job Registry

- [ ] Assess & close: `job_name`
- [ ] Assess & close: `enabled`
- [ ] Assess & close: `cadence`
- [ ] Assess & close: `job_type`
- [ ] Assess & close: `max_runtime_seconds`
- [ ] Assess & close: `lock_key`
- [ ] Assess & close: `idempotency_key_shape`
- [ ] Assess & close: `retry_policy`

### Phase 4 — Pass 3: Add Thin Scheduled Triggers

- [ ] Assess & close: expire old login challenges
- [ ] Assess & close: expire password reset tokens
- [ ] Assess & close: archive stale onboarding drafts
- [ ] Assess & close: mark abandoned checkout/session artifacts
- [ ] Assess & close: compact old low-value event records only after retention policy exists
- [ ] Assess & close: `scheduled-jobs.ops.dead-letter-summary.enabled`, default `false`
- [ ] Assess & close: `scheduled-jobs.ops.dead-letter-summary.interval`, default `24h`
- [ ] Assess & close: `scheduled-jobs.ops.dead-letter-summary.lookback-hours`, default `24`

### Phase 5 — Pass 4: Add Observability And Safety

- [ ] Assess & close: `job_name`
- [ ] Assess & close: `status`: `started`, `succeeded`, `failed`, `skipped`, `timed_out`
- [ ] Assess & close: `started_at`
- [ ] Assess & close: `finished_at`
- [ ] Assess & close: `duration_ms`
- [ ] Assess & close: `claimed_lock`
- [ ] Assess & close: `processed_count`
- [ ] Assess & close: `enqueued_count`

### Phase 6 — Pass 5: Promote Critical Work To Temporal

- [ ] Assess & close: The job waits across minutes, hours, days, or quarters.
- [ ] Assess & close: The job needs cancellation when a user completes the action.
- [ ] Assess & close: The job depends on third-party IO.
- [ ] Assess & close: The job needs retries with support visibility.
- [ ] Assess & close: Failure creates user-visible risk or business loss.
- [ ] Assess & close: `services/chat-gateway/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryWorkflowModels.kt`
- [ ] Assess & close: `services/chat-gateway/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryWorkflow.kt`
- [ ] Assess & close: `services/chat-gateway/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryWorkflowImpl.kt`

### Phase 7 — Implementation Order

- [ ] Assess & close: Document the current inventory and confirm the first job list.
- [ ] Assess & close: Add a scheduled job registry and run logging model.
- [ ] Assess & close: Wrap the existing outbox poller in the registry/run logging pattern.
- [ ] Assess & close: Add `ops.dead-letter.summary` because it improves visibility without changing user behavior.
- [ ] Assess & close: Add `integrations.freshness.scan` and route it through `workflow_command_outbox`.
- [ ] Assess & close: Add `notifications.daily-digest.enqueue`.
- [ ] Assess & close: Add `work.stalled.hourly-scan` after the notification and workflow contracts are stable.
- [ ] Assess & close: Promote finance, chat, CRM, projects, onboarding, and digest logic into Temporal workflows.

### Phase 8 — Non-Goals

- [ ] Assess & close: Do not make OS crontab the source of truth for business workflows.
- [ ] Assess & close: Do not add scattered one-off scripts for production recurring work.
- [ ] Assess & close: Do not send email, SMS, or push directly from scanners.
- [ ] Assess & close: Do not read Temporal history from product UI.
- [ ] Assess & close: Do not start workflows from route titles, display names, or anonymous telemetry.

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/workflows/cron-job-strategy-5-pass.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
