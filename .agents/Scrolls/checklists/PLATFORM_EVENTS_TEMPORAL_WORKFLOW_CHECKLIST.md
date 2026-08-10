<!-- burn-phase: 5 (Tail — triage to retire) — set 2026-07-23 by checklist:phases --apply -->
# Platform Events Temporal Workflow Checklist

Last audited: 2026-06-04

This checklist maps the WA-AAS platform events strategy to Temporal workflows we should add or harden per app. It uses the current platform event catalog, the existing router/outbox code, and current Temporal Java documentation.

Related index:

- `.agents/knowledge-base/Scrolls/indexes/PLATFORM_EVENTS_STRATEGY_INDEX.md`

## Temporal Research Basis

Official Temporal docs reviewed on 2026-06-04:

- `https://docs.temporal.io/workflows`: Workflows are durable executions with replayed Event History; use them for business processes that must survive crashes, network failures, and long waits.
- `https://docs.temporal.io/develop/java/workflows/basics`: Java workflow code must be deterministic; external API calls, database calls, LLM calls, and file I/O belong in Activities.
- `https://docs.temporal.io/develop/java/activities/basics`: Activities should be single, well-defined units of outside-world work with serializable inputs and bounded payload size.
- `https://docs.temporal.io/encyclopedia/workflow-message-passing`: use Signals for async writes, Updates for tracked synchronous writes, and Queries for reads.
- `https://docs.temporal.io/develop/java/workflows/schedules`: use Schedules for repetitive or time-sensitive automation.
- `https://docs.temporal.io/develop/java/workflows/continue-as-new`: use Continue-As-New when a long-lived workflow may approach Event History limits.
- `https://docs.temporal.io/develop/java/workflows/child-workflows`: use Child Workflows for durable fan-out and parent/child orchestration.

## Current Repo Baseline

- Canonical event catalog: `libraries/content/tracking/src/data/platform-event-catalog.json`
- Event runtime index: `.agents/knowledge-base/Scrolls/indexes/PLATFORM_EVENTS_STRATEGY_INDEX.md`
- Event router: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventTemporalWorkflowRouter.kt`
- Event workflow outbox bridge: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventWorkflowOutboxBridge.kt`
- Generic dynamic workflow: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventDynamicWorkflow.kt`
- Platform event command handler: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/events/PlatformEventWorkflowCommandHandler.kt`
- Existing typed workflows:
  - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/finance/snapshot/FinanceSnapshotIngestionWorkflowImpl.kt`
  - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/crm/snapshot/CrmSnapshotImportWorkflowImpl.kt`
  - `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryWorkflowImpl.kt`

Current workflow-eligible platform event coverage:

- `app-shell-next`: commerce order events only.
- `chat-app`: conversation events and integration lifecycle events.
- `crm-tool`: CRM entity events and document lifecycle events.
- `finance-app`: expense, report export, snapshot, and ingestion events.
- `project-management`: task/project workflow events.
- `creative-app`: campaign, asset, and report workflow events.
- `front-end`, `customer-success`, `legal-app`, `product-app`, `sandbox`, `tech`: no catalog workflow-eligible event groups yet.

## Shared Implementation Gates

- [ ] Keep route/lifecycle/page-view events out of workflow eligibility unless they start durable business work.
- [ ] Every new workflow-triggering event is added to `platform-event-catalog.json` with `lane: workflow_domain`, `allowedOrigins`, `metadataSchema`, `retentionClass`, `piiClass`, `workflow.domain`, `workflow.pack`, and `workflow.idempotencyKeys`.
- [ ] Run `bun run --cwd libraries/content/tracking generate-platform-event-catalog` after catalog edits.
- [ ] Run `bun run --cwd libraries/content/tracking check-platform-event-catalog` after generation.
- [ ] Add or update `PlatformEventTemporalWorkflowRouter` mapping for every workflow-eligible event.
- [ ] Add router tests for START, SIGNAL, CANCEL, SCHEDULE, and IGNORE branches that each app depends on.
- [ ] Prefer typed workflow interfaces and typed Activities for durable domain workflows; keep `PlatformEventDynamicWorkflow` as a fallback, not the final business implementation.
- [ ] Put database writes, provider calls, LLM calls, file/object-store work, email, webhook delivery, and export generation inside Activities.
- [ ] Use Signals for event follow-ups that should update an already-running workflow.
- [ ] Use Updates only when the caller needs tracked acceptance/completion semantics.
- [ ] Use Queries only for workflow status reads.
- [ ] Use Schedules or scanner-to-outbox jobs for recurring scans, reminders, digests, retry windows, and stale-work detection.
- [ ] Add Continue-As-New checks for workflows that can receive many events or remain open longer than a bounded SLA window.
- [ ] Use Child Workflows for fan-out work such as bulk notifications, multi-provider sync, multi-asset review, or multi-document packet processing.
- [ ] Register every task queue in a worker module and make the queue name resolve through `TemporalConfiguration.taskQueue(...)` when using configured prefixes.
- [ ] Add command handler support or typed command handlers when payloads are not platform-event dynamic payloads.
- [ ] Add `TestWorkflowEnvironment` coverage for typed workflows and command handlers.
- [ ] Add outbox dedupe-key assertions using the catalog idempotency keys.
- [ ] Add operational smoke evidence for `/backend/platform-events/health`, `/backend/platform-events/recent`, workflow outbox status, and Temporal worker registration.

## App Shell Next Checklist

Current state:

- Commerce order events are workflow-eligible and mapped to `OrderFulfillmentWorkflow`.
- Shell auth, onboarding, profile, billing, team, and navigation events are currently analytics/operational unless separately written to workflow outbox.

Recommended workflows:

- `OrderFulfillmentWorkflow`: order creation, checkout attachment, payment success/failure, provisioning, notifications, entitlement activation.
- `BillingSubscriptionLifecycleWorkflow`: checkout status, plan changes, billing save, payment failure recovery, entitlement reconciliation.
- `WorkspaceProvisioningWorkflow`: onboarding completion, workspace selected, team initialization, default app setup.
- `TeamAccessPropagationWorkflow`: team member/member-scope changes that affect integrations and permissions.
- `AccountSecurityRecoveryWorkflow`: password reset, email verification, OAuth callback recovery, suspicious session cleanup.

Checklist:

- [ ] Replace generic order dynamic handling with a typed `OrderFulfillmentWorkflow` and Activities for billing/provider writes.
- [ ] Add backend `workflow_domain` catalog events for billing/subscription lifecycle if payment webhooks already produce stable backend events.
- [ ] Add backend `workflow_domain` catalog events for workspace provisioning rather than making frontend onboarding page events workflow-eligible.
- [ ] Add Signals from team membership changes into integration permission propagation.
- [ ] Add Schedules for auth/session cleanup only if the existing maintenance jobs are promoted beyond candidate status.
- [ ] Add idempotency keys: `order_id`, `checkout_id`, `transaction_id`, `subscription_id`, `workspace_id`, `team_id`, `member_id`.
- [ ] Add router tests for order start, billing recovery schedule, team signal, and profile/onboarding analytics ignored.
- [ ] Add workflow tests proving duplicate payment/order events do not duplicate fulfillment.

## Front End Checklist

Current state:

- Public app events are consent-safe lifecycle and route-failure events only.
- No `front-end` events are workflow-eligible.
- Public acquisition/conversion tracking should remain consent-gated unless the catalog explicitly opts in.

Recommended workflows:

- `PublishedSiteProvisioningWorkflow`: durable publish, custom-domain verification, SSL/DNS readiness, deployment audit.
- `PublicLeadCaptureWorkflow`: consented form submission handoff into CRM/Creative/Chat follow-up.
- `PublicConversionAttributionWorkflow`: consented conversion attribution, dedupe, provider forwarding, and CRM linkage.
- `PublicSiteHealthWorkflow`: route load failure aggregation and owner notification when public pages degrade.

Checklist:

- [ ] Do not make `app.session.started`, `app.route.changed`, or ordinary public page views workflow-eligible.
- [ ] Add backend-origin `front_end.publish.requested`, `front_end.domain.verification.requested`, and `front_end.publish.completed` events if publish/domain control is owned by this app.
- [ ] Add consented backend-origin lead/conversion events before creating `PublicLeadCaptureWorkflow`.
- [ ] Add `PublishedSiteProvisioningWorkflow` Activities for DNS/provider checks, deployment status checks, and artifact lookup.
- [ ] Use Schedules for domain recheck/backoff instead of repeated frontend retries.
- [ ] Add idempotency keys: `published_preview_id`, `share_token`, `hostname`, `lead_id`, `conversion_id`.
- [ ] Add router tests proving route errors stay operational while publish/domain/lead events become workflow candidates.
- [ ] Add smoke proof that public workflow events respect cookie consent and do not leak raw PII into metadata.

## Chat App Checklist

Current state:

- Conversation and integration lifecycle events are workflow-eligible.
- Router maps to `ChatConversationIntakeWorkflow`, `ChatReplyRecoveryWorkflow`, `IntegrationManualSyncWorkflow`, `IntegrationCredentialLifecycleWorkflow`, `IntegrationPermissionPropagationWorkflow`, and `IntegrationWebhookVerificationWorkflow`.
- Most mappings currently route through generic platform-event workflow handling rather than typed domain workflows.

Recommended workflows:

- `ChatConversationIntakeWorkflow`: external/attachment-bearing message intake, transcript normalization, room/conversation linkage.
- `ChatReplyRecoveryWorkflow`: delayed retry, provider failure recovery, pending reply cancellation.
- `AssistantRunWorkflow`: long-running LLM/tool calls, provider fallback, audit event correlation.
- `IntegrationManualSyncWorkflow`: manual provider sync and replayable provider IO.
- `IntegrationCredentialLifecycleWorkflow`: credential validation, rotation, and provider runtime refresh.
- `IntegrationWebhookVerificationWorkflow`: webhook challenge/verification and retry windows.

Checklist:

- [ ] Add typed chat conversation and reply recovery workflow implementations.
- [ ] Move provider API calls, attachment inspection, transcript normalization, and LLM/tool calls into Activities.
- [ ] Use Signals for `chat.conversation.resolved` and `chat.state.updated` updates to open workflows.
- [ ] Add Continue-As-New to conversation workflows that can receive many message/state signals.
- [ ] Add Child Workflows for multi-provider sync or bulk room backfill.
- [ ] Add `assistant.*` workflow-domain events only where LLM/tool execution must be durable, not for ordinary UI telemetry.
- [ ] Add idempotency keys: `chat_id`, `conversation_id`, `thread_id`, `message_id`, `room_id`, `provider_id`, `webhook_id`, `api_key_id`.
- [ ] Add router tests for delivery retry schedule, external message intake, state signal, and ordinary internal message ignore.
- [ ] Add Temporal tests for duplicate message events, provider retry, and resolve/cancel behavior.

## CRM Tool Checklist

Current state:

- CRM entity and document lifecycle events are workflow-eligible.
- Router maps CRM entity events to lead capture, enrichment, scheduling, snapshot hygiene, and document lifecycle workflows.
- A typed `CrmSnapshotImportWorkflow` exists, but most CRM event-routed workflows still need typed implementations.

Recommended workflows:

- `CrmLeadCaptureWorkflow`: record creation/update, lead qualification, routing, enrichment, scoring, owner assignment.
- `CrmEnrichmentWorkflow`: contact/company/property enrichment with provider retries and failure routing.
- `DocumentLifecycleWorkflow`: sent/viewed/signed/declined/completed/expired follow-up and CRM conversion linkage.
- `CrmSchedulingWorkflow`: calendar event creation, reminders, no-show follow-up, CRM activity linkage.
- `CrmSnapshotHygieneWorkflow`: imported snapshot validation, dedupe, cleanup, and stale import alerting.

Checklist:

- [ ] Add typed `CrmLeadCaptureWorkflow` and Activities for enrichment, scoring, owner routing, and notification.
- [ ] Add typed `DocumentLifecycleWorkflow` and connect it to legal handoff where document events cross apps.
- [ ] Add typed `CrmSchedulingWorkflow` for Google Calendar or booking event follow-up.
- [ ] Decide whether `CrmSnapshotImportWorkflow` should replace or be composed by `CrmSnapshotHygieneWorkflow`.
- [ ] Use Signals for enrichment completion/failure and document signed/completed.
- [ ] Use CANCEL for deleted CRM records and assert active workflows close or mark cancelled.
- [ ] Add idempotency keys: `contact_id`, `company_id`, `property_id`, `offer_id`, `deal_id`, `record_id`, `document_id`, `agreement_id`, `calendar_event_id`.
- [ ] Add router tests for create/update start, delete cancel, enrichment signal, document start/signal, and snapshot start.
- [ ] Add workflow tests for duplicate lead events, enrichment failure retries, and document expiry timers.

## Finance App Checklist

Current state:

- Finance snapshot ingestion has a typed workflow and an orchestrator path.
- Router maps finance snapshot, expense, report-export, and ingestion events.
- `FinanceSnapshotWorkerModule` registers `PlatformEventDynamicWorkflow` on the finance queue in addition to the typed snapshot workflow.

Recommended workflows:

- `FinanceSnapshotIngestionWorkflow`: existing typed snapshot ingestion, plus stale/recovered signal handling.
- `FinanceExpenseApprovalWorkflow`: submitted expense approval SLA, reviewer reminders, reviewed signal, escalation.
- `FinanceReportExportWorkflow`: async report generation, storage, notification, retry/dead-letter.
- `FinanceIngestionRecoveryWorkflow`: failed/stale ingestion recovery with scheduled backoff.

Checklist:

- [ ] Confirm router task queue names match the finance worker module queue names under `TemporalConfiguration.taskQueue(...)`.
- [ ] Extend or wrap `FinanceSnapshotIngestionWorkflow` so platform-event Signals can update stale/recovered state.
- [ ] Add typed `FinanceExpenseApprovalWorkflow` with approval Activities and reminder timers.
- [ ] Add typed `FinanceReportExportWorkflow` with export generation and object-store Activities.
- [ ] Use SCHEDULE for ingestion recovery and delayed retry rather than immediate repeated starts.
- [ ] Add idempotency keys: `expense_id`, `export_id`, `snapshot_id`, `as_of_date`, `data_source`, `ingestion_run_id`.
- [ ] Add router tests for snapshot start/signal, expense start/signal, report export start, and ingestion queued ignore.
- [ ] Add Temporal tests for duplicate snapshot commands, retryable ingestion failures, and expense review closure.

## Project Management Checklist

Current state:

- Task and project workflow events are workflow-eligible.
- Router maps task/deadline/SLA-like events to `ProjectSlaWorkflow`.
- No typed Project Management Temporal workflow implementation was found.

Recommended workflows:

- `ProjectSlaWorkflow`: task due dates, priority changes, owner reminders, stalled task escalation.
- `ProjectDependencyResolutionWorkflow`: dependency add/remove, blocked task propagation, critical-path recalculation.
- `ProjectSyncConflictWorkflow`: sync failed/conflict/resolved handling for external project systems.
- `ProjectGithubActionsTriageWorkflow`: failed GitHub Actions, PR/project linkage, owner notification.
- `ProjectWeeklyReviewWorkflow`: scheduled weekly review creation for active workspaces.

Checklist:

- [ ] Add typed `ProjectSlaWorkflow` with timer-based reminders and escalation Activities.
- [ ] Add workflow-domain catalog events for sync conflict/recovery if current sync events are frontend-only.
- [ ] Add `ProjectDependencyResolutionWorkflow` for dependency graph changes rather than overloading SLA.
- [ ] Add scanner-to-outbox support for `work.stalled.hourly-scan` with project-specific entity lookup.
- [ ] Add Temporal Schedule support for weekly reviews if `reviews.weekly.enqueue` is promoted.
- [ ] Use Signals for task completion/move/update against an active task SLA workflow.
- [ ] Add idempotency keys: `task_id`, `project_id`, `entity_id`, `dependency_id`, `sync_run_id`, `repository_id`, `workflow_run_id`.
- [ ] Add router tests for task start, completion signal/cancel decision, project favorite ignore, and stalled scan enqueue.
- [ ] Add Temporal tests for due-date change, duplicate task updates, dependency blocking, and escalation timers.

## Creative App Checklist

Current state:

- Campaign, asset, and report workflow events are workflow-eligible.
- Router maps to campaign planning, campaign launch readiness, asset intake, asset review, and report export workflow types.
- No typed Creative Temporal workflow implementation was found.

Recommended workflows:

- `CreativeCampaignPlanningWorkflow`: campaign created, owner review, launch checklist, channel readiness.
- `CampaignLaunchReadinessWorkflow`: launch requested, asset attachment, pause signal, post-launch follow-up.
- `CreativeAssetIntakeWorkflow`: asset validation, metadata enrichment, campaign fit checks.
- `CreativeReviewWorkflow`: reviewer assignment, approval SLA, changes requested, archive closure.
- `CreativeReportExportWorkflow`: async report export generation, artifact storage, stakeholder notification.
- `CreativePublishHandoffWorkflow`: publish-site or channel handoff when Creative owns the production builder path.

Checklist:

- [ ] Add typed workflows for campaign planning, launch readiness, asset intake, asset review, and report export.
- [ ] Put image/video/file inspection, report generation, provider publish calls, and artifact writes inside Activities.
- [ ] Use Signals for asset approved/changes requested/archived and campaign paused.
- [ ] Use Child Workflows when a campaign launch fans out across multiple channels or many assets.
- [ ] Add Continue-As-New for long campaign workflows with many asset/status signals.
- [ ] Add workflow-domain events for publish handoff only where Creative, not App Shell preview tooling, owns production publishing.
- [ ] Add idempotency keys: `campaign_id`, `asset_id`, `report_id`, `entity_id`, `channel_id`, `publish_job_id`.
- [ ] Add router tests for campaign launch start, asset review signal, asset attach signal, report export start, and analytics ignore.
- [ ] Add Temporal tests for approval SLA reminders, campaign pause state, report export retries, and duplicate asset events.

## Customer Success Checklist

Current state:

- Customer Success has lifecycle/operational events, but no workflow-eligible catalog group.

Recommended workflows:

- `CustomerOnboardingSuccessPlanWorkflow`: workspace bootstrap handoff, kickoff steps, owner reminders, setup completion.
- `CustomerHealthScoreWorkflow`: recurring health-score calculation and stale lifecycle detection.
- `RenewalRiskWorkflow`: low engagement, support risk, stale value signals, renewal follow-up.
- `QuarterlyValueRecapWorkflow`: scheduled value recap generation for active organizations.
- `CustomerEscalationWorkflow`: backend miss, lifecycle stale, or support risk escalation.

Checklist:

- [ ] Add backend-origin workflow-domain events for onboarding milestones, health-score changes, renewal-risk detected, and escalation opened.
- [ ] Keep simple navigation/workspace bootstrap events analytics-only.
- [ ] Add typed onboarding and renewal workflows with Activities for CRM lookup, usage aggregation, email/task creation, and owner notification.
- [ ] Use Temporal Schedules for quarterly value recap if `retention.value-recap.enqueue` is promoted.
- [ ] Use Signals for risk resolved, owner changed, or plan milestone completed.
- [ ] Add idempotency keys: `customer_id`, `organization_id`, `workspace_id`, `success_plan_id`, `renewal_id`, `risk_id`, `quarter`.
- [ ] Add router tests proving lifecycle telemetry is ignored and backend risk/health events start workflows.
- [ ] Add Temporal tests for missed onboarding step reminders, risk escalation, and quarterly recap dedupe.

## Legal App Checklist

Current state:

- Legal has observability events but no workflow-eligible platform catalog group.
- `LegalContractActionWriter` already writes workflow outbox commands for legal contract actions and CRM document handoff, but this is not catalog-governed platform-event routing.

Recommended workflows:

- `LegalContractLifecycleWorkflow`: draft/review/send/sign/expire/void actions, owner reminders, legal audit state.
- `LegalDocumentHandoffWorkflow`: CRM document handoff, send for signature, client send, CRM/document event synchronization.
- `LegalApprovalWorkflow`: internal legal approval, changes requested, reviewer SLA.
- `LegalObligationWorkflow`: renewal/expiration/obligation reminders and completion tracking.
- `ComplianceReviewWorkflow`: higher-risk contract changes and policy review routing.

Checklist:

- [ ] Decide whether legal contract action outbox commands should become cataloged `legal.*` workflow-domain platform events.
- [ ] Add `legal.contract.*` and `legal.review.*` workflow-domain events with backend origin before routing from frontend UI actions.
- [ ] Add typed legal workflows and Activities for document generation, CRM document lookup, signature provider calls, and notification.
- [ ] Connect document lifecycle Signals from CRM document events into Legal workflows when `document_id`/`agreement_id` match.
- [ ] Use Schedules for obligation/expiration reminders.
- [ ] Add idempotency keys: `contract_id`, `crm_document_id`, `document_id`, `agreement_id`, `review_id`, `obligation_id`.
- [ ] Add router tests for legal contract start, document handoff signal, obligation schedule, and non-durable UI mutations ignored.
- [ ] Add Temporal tests for duplicate send-for-signature, signature completion signal, and expiration reminders.

## Product App Checklist

Current state:

- Product has lifecycle/operational events, but no workflow-eligible catalog group.

Recommended workflows:

- `ProductFeedbackTriageWorkflow`: feedback/feature request intake, dedupe, owner assignment, status notifications.
- `ProductReleaseReadinessWorkflow`: release checklist, cross-app dependency gates, stakeholder signoff.
- `ProductExperimentLifecycleWorkflow`: experiment launch, metric window, result summary, rollback signal.
- `ProductRoadmapReviewWorkflow`: scheduled roadmap review and stale initiative escalation.

Checklist:

- [ ] Add backend-origin `product.feedback.*`, `product.release.*`, and `product.experiment.*` workflow-domain events.
- [ ] Keep navigation/workspace/bootstrap events analytics-only.
- [ ] Add typed feedback triage workflow with Activities for CRM/customer context, dedupe, and task creation.
- [ ] Add release readiness workflow that can receive Signals from Projects, Creative, CRM, and Tech readiness events.
- [ ] Use Schedules for roadmap review and stale initiative scans.
- [ ] Add idempotency keys: `feedback_id`, `feature_request_id`, `release_id`, `experiment_id`, `initiative_id`, `workspace_id`.
- [ ] Add router tests proving product lifecycle telemetry is ignored and backend product domain events route.
- [ ] Add Temporal tests for duplicate feedback, release gate Signals, and experiment timer completion.

## Sandbox Checklist

Current state:

- Sandbox emits navigation, workspace, mode, prefetch, and redirect events.
- No Sandbox catalog events are workflow-eligible.

Recommended workflows:

- `SandboxToolProvisioningWorkflow`: create/test/publish a sandbox tool from template to runnable app.
- `SandboxExperimentRunWorkflow`: long-running experiment execution, artifact capture, cleanup.
- `SandboxPromotionWorkflow`: promote a validated sandbox tool into a governed app/project path.
- `SandboxCleanupWorkflow`: scheduled cleanup of expired lab artifacts and generated environments.

Checklist:

- [ ] Keep sandbox navigation, mode, prefetch, and redirect events analytics/operational only.
- [ ] Add backend-origin workflow-domain events for tool created, experiment run requested, promotion requested, and cleanup requested.
- [ ] Add typed workflows with Activities for file generation, build/test execution, artifact storage, and environment cleanup.
- [ ] Use Schedules for expired lab cleanup rather than frontend-triggered cleanup loops.
- [ ] Use Child Workflows for multi-tool bulk validation.
- [ ] Add idempotency keys: `tool_id`, `experiment_id`, `artifact_id`, `promotion_id`, `workspace_id`, `expires_at`.
- [ ] Add router tests for tool provisioning start, promotion start, cleanup schedule, and navigation ignore.
- [ ] Add Temporal tests for duplicate promotion, failed build retry, artifact cleanup, and timeout behavior.

## Tech Checklist

Current state:

- Tech emits navigation, workspace, mode, prefetch, and redirect events.
- No Tech catalog events are workflow-eligible.
- Operations scheduled job candidates already include schema drift checks and platform event volume summaries.

Recommended workflows:

- `TechApiDriftWorkflow`: API docs/schema drift check, owner assignment, remediation task creation.
- `TechIncidentTriageWorkflow`: operational alert intake, service ownership lookup, escalation, closure.
- `TechIntegrationHealthWorkflow`: provider/webhook health scans and recovery workflows.
- `PlatformEventVolumeSummaryWorkflow`: daily event volume summary and workflow-candidate review.
- `TechReleaseGateWorkflow`: deploy readiness, CI evidence, schema/event catalog drift, smoke verification.

Checklist:

- [ ] Add backend-origin workflow-domain events for API drift detected, incident opened, integration health stale, release gate requested, and platform event volume summary requested.
- [ ] Keep tech navigation/mode/redirect events analytics-only.
- [ ] Promote `ops.schema-drift.check` and `ops.platform-event-volume.summary` from candidate jobs when workflow ownership is ready.
- [ ] Add typed workflows and Activities for schema checks, event catalog checks, CI/status lookup, and notification/task creation.
- [ ] Use Schedules for daily/weekly operational checks.
- [ ] Use Signals for incident acknowledged/resolved and release gate evidence received.
- [ ] Add idempotency keys: `service_id`, `incident_id`, `check_id`, `git_sha`, `schema_version`, `date`, `release_id`.
- [ ] Add router tests proving operational drift events route and Tech UI telemetry is ignored.
- [ ] Add Temporal tests for duplicate drift reports, incident resolution Signals, and release gate timeout/escalation.

## Cross-App Workflow Backlog Order

- [ ] P0: Replace high-value dynamic platform-event routes with typed workflows for `OrderFulfillmentWorkflow`, `ChatConversationIntakeWorkflow`, `CrmLeadCaptureWorkflow`, `DocumentLifecycleWorkflow`, `ProjectSlaWorkflow`, and `CreativeReviewWorkflow`.
- [ ] P0: Verify every router task queue is registered by a worker module in the active Temporal config.
- [ ] P0: Add route-to-outbox-to-Temporal tests for the already workflow-eligible catalog groups.
- [ ] P1: Add missing workflow-domain catalog events for legal contract actions, customer success health/risk, product feedback/release gates, sandbox provisioning, and tech drift/incident workflows.
- [ ] P1: Promote recurring candidate jobs into Temporal Schedules or scanner-to-outbox flows only after ownership, cadence, and idempotency are defined.
- [ ] P2: Add app-facing workflow status read models and Queries where users need to inspect durable progress.
- [ ] P2: Add dashboard coverage for workflow candidate volume, dead letters, retries, and per-app workflow health.
