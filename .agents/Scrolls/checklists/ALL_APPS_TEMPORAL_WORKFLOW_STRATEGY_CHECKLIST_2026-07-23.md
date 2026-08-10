---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/workflows/all-apps-temporal-workflow-strategy.md
source-basename: all-apps-temporal-workflow-strategy.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/ALL_APPS_TEMPORAL_WORKFLOW_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# ALL_APPS_TEMPORAL_WORKFLOW_STRATEGY — execution checklist

Source report: `all-apps-temporal-workflow-strategy.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/workflows/all-apps-temporal-workflow-strategy.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** All Apps Temporal Workflow Strategy — sections: Objective; Current Event Surface; Core Architecture; Workflow Qualification Rules; Cross-App Workflow Packs; App-Specific Strategy; First Implementation Milestones; Event Contract Additions.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/PLATFORM_EVENTS_TEMPORAL_WORKFLOW_CHECKLIST.md` — 0/127 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/workflows/all-apps-temporal-workflow-strategy.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Core Architecture

- [ ] Assess & close: Frontends emit app/domain events through `sendPlatformEvent` or domain APIs.
- [ ] Assess & close: `chat-gateway` stores the event in `platform_event_log` and publishes to Redpanda where configured.
- [ ] Assess & close: A workflow trigger layer classifies events as `ignore`, `start`, `signal`, `schedule`, or `cancel`.
- [ ] Assess & close: Durable workflow actions are written to `workflow_command_outbox` with a dedupe key and `available_at`.
- [ ] Assess & close: Worker mode drains the outbox, starts/signals/cancels Temporal workflows, updates `workflow_run_refs`, and dead-letters unsupported or exhausted commands.
- [ ] Assess & close: UI reads Postgres projections and support/status endpoints, not Temporal history.

### Phase 3 — Workflow Qualification Rules

- [ ] Assess & close: The workflow waits on time: due dates, reminders, SLAs, grace periods, renewals, scheduled follow-ups.
- [ ] Assess & close: The workflow waits on another actor: approval, signature, owner assignment, customer reply, teammate handoff.
- [ ] Assess & close: The workflow calls unreliable external systems: integration sync, webhook verification, report generation, calendar creation, file export.
- [ ] Assess & close: The workflow needs idempotent retry and support visibility.
- [ ] Assess & close: Failure creates user-visible risk or business loss.

### Phase 4 — First Implementation Milestones

- [ ] Assess & close: Add a service that takes actionable `PlatformEventTemporalWorkflowRouter` recommendations and inserts `workflow_command_outbox` rows.
- [ ] Assess & close: Use dedupe keys shaped as `{domain}:{pack}:{workflow_id}:{action}`.
- [ ] Assess & close: Include `event_id`, `event_name`, `app_id`, `route`, `reason`, and search attributes in `payload_json`.
- [ ] Assess & close: Add tests proving telemetry is ignored and domain events enqueue exactly one command.
- [ ] Assess & close: Add an endpoint or admin view for outbox status, active workflow refs, and dead letters.
- [ ] Assess & close: Finish finance snapshot ingestion as the reference workflow.
- [ ] Assess & close: Finish CRM snapshot/hygiene workflow support visibility.
- [ ] Assess & close: Wire chat manual sync and webhook verification through the outbox.

### Phase 5 — Event Contract Additions

- [ ] Assess & close: `organization_id` and `workspace_id` from session where possible.
- [ ] Assess & close: `entity_type` and stable `entity_id`.
- [ ] Assess & close: `business_key` for idempotency.
- [ ] Assess & close: `owner_user_id` or owner role when the workflow assigns responsibility.
- [ ] Assess & close: `due_at`, `scheduled_at`, `expires_at`, or `sla_deadline_at` for time-based workflows.
- [ ] Assess & close: `source_app`, `route_path`, and a permission-safe fallback route.
- [ ] Assess & close: `workflow_candidate=true` when emitted by backend domain services.

### Phase 6 — Priority Order

- [ ] Assess & close: Workflow recommendation to outbox bridge.
- [ ] Assess & close: Finance snapshot/approval and CRM snapshot workflows, because the backend already has workflow tables and domain schemas.
- [ ] Assess & close: Chat integration/manual sync and missed response recovery, because the router already maps the critical events.
- [ ] Assess & close: Projects deadline/SLA workflows after native Projects backend work lands.
- [ ] Assess & close: Shell post-purchase activation and quarterly value recap, because they compound retention and renewal proof.
- [ ] Assess & close: Creative workflows after domain events are added.
- [ ] Assess & close: Sandbox workflows only as experimental validation.

### Phase 7 — Success Measures

- [ ] Assess & close: Workflow commands move from pending to dispatched or dead-lettered with visible reasons.
- [ ] Assess & close: High-value reminders and approvals have action completion events.
- [ ] Assess & close: Missed response, stale approval, stale snapshot, failed sync, and overdue task rates decrease.
- [ ] Assess & close: Users can see the current state and next action without understanding Temporal.
- [ ] Assess & close: Quarterly recap and activation workflows improve onboarding completion, repeat app usage, and renewal-ready value proof.

### Phase 8 — Risks

- [ ] Assess & close: Starting workflows from anonymous route events will create noise. Require entity and scope before enqueueing.
- [ ] Assess & close: Reading Temporal history in the UI will couple product surfaces to orchestration internals. Use Postgres projections.
- [ ] Assess & close: Treating every event as a workflow trigger will overload users and workers. Keep telemetry and durable work separate.
- [ ] Assess & close: Creative and Sandbox need stronger domain events before production workflows.
- [ ] Assess & close: Projects workflow value is high, but production readiness depends on the planned native Projects backend contract.

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/workflows/all-apps-temporal-workflow-strategy.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
