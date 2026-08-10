# All Apps Temporal Workflow Strategy

Status date: April 28, 2026.

Scope: `app-shell-app`, `chat-app`, `crm-tool`, `finance-app`, `project-management`, `creative-app`, `sandbox`, shared platform events, and `chat-gateway` workflow runtime.

## Objective

Use Temporal for durable, time-sensitive, business-critical workflows that must survive retries, app closes, deploys, offline periods, and third-party latency. Keep high-volume navigation, page view, and lightweight analytics events in the existing platform event log and tracking pipeline.

The goal is better user experience through reliable reminders, follow-ups, approvals, recovery, and handoffs, and better business outcomes through activation, retention, expansion, cleaner operations, and value proof.

Companion scheduling plan: [Cron Job Strategy In Five Passes](cron-job-strategy-5-pass.md).

## Current Event Surface

| Area | Current signal | Temporal readiness |
| --- | --- | --- |
| Shared app shell | `app.session.started`, `app.route.changed`, `app.workspace.bootstrapped`, lifecycle metadata, release/SLA metadata | Good for analytics and retention segmentation; only workflow-worthy when tied to onboarding, billing, security, or setup completion. |
| `app-shell-app` | Shell navigation, runtime bootstrapping, auth, checkout, onboarding, pricing, profile/team events in catalog/tracking | Strong activation and commerce signal set; needs durable onboarding and post-purchase activation workflows. |
| `chat-app` | Navigation/bootstrap/mode/reconnect, chat integration lifecycle, manual sync, credentials, webhooks, `chat.message.created` | Strong fit for missed response, reply recovery, integration verification, manual sync, and meeting follow-up workflows. |
| `crm-tool` | CRM event catalog covers documents, contacts, companies, properties, enrichment, Google Calendar, planned offers/deals/tasks/webhooks | Strong fit for lead capture, document lifecycle, scheduling, enrichment recovery, stale deal/task follow-up. |
| `finance-app` | Navigation/bootstrap/mode, route load failure, stale/unavailable snapshots, finance alerts, expense approval events, report exports | Strong fit for snapshot ingestion, approval SLAs, report export generation, stale bank/vendor/renewal checks. |
| `project-management` | Navigation/bootstrap/mode/reconnect, task CRUD, due date/start date, assignee, priority, dependencies, comments, subtasks, sync queue/conflict events | Best current domain event coverage; ready for task SLA, deadline reminders, blocker escalation, offline sync recovery. |
| `creative-app` | Navigation/bootstrap/mode/reconnect only today | Needs domain events for campaigns, assets, reviews, approvals, launches, reports before meaningful Temporal workflows. |
| `sandbox` | Tool navigation/bootstrap/mode/prefetch/redirect events plus prototype task/calendar pages | Keep mostly analytics; use only for experiment review, graduation, or prototype workflow validation. |
| Backend | `platform_event_log`, Redpanda publisher, platform event router, workflow outbox, run refs, dead letters, Temporal config and workers | Solid foundation; current router recommends workflow actions but does not yet enqueue workflow commands from platform events. |

## Core Architecture

Temporal should sit behind the existing backend, not behind frontend components.

1. Frontends emit app/domain events through `sendPlatformEvent` or domain APIs.
2. `chat-gateway` stores the event in `platform_event_log` and publishes to Redpanda where configured.
3. A workflow trigger layer classifies events as `ignore`, `start`, `signal`, `schedule`, or `cancel`.
4. Durable workflow actions are written to `workflow_command_outbox` with a dedupe key and `available_at`.
5. Worker mode drains the outbox, starts/signals/cancels Temporal workflows, updates `workflow_run_refs`, and dead-letters unsupported or exhausted commands.
6. UI reads Postgres projections and support/status endpoints, not Temporal history.

The missing production bridge is step 4: `PlatformEventTemporalWorkflowRouter` currently produces recommendations. The next implementation step is to persist actionable recommendations into the workflow outbox.

## Workflow Qualification Rules

Use Temporal when at least one condition is true:

- The workflow waits on time: due dates, reminders, SLAs, grace periods, renewals, scheduled follow-ups.
- The workflow waits on another actor: approval, signature, owner assignment, customer reply, teammate handoff.
- The workflow calls unreliable external systems: integration sync, webhook verification, report generation, calendar creation, file export.
- The workflow needs idempotent retry and support visibility.
- Failure creates user-visible risk or business loss.

Do not use Temporal for ordinary route views, simple preference saves, local UI state, one-shot CRUD without async follow-up, or analytics-only conversion events.

## Cross-App Workflow Packs

| Pack | Apps | Trigger examples | User value | Business value |
| --- | --- | --- | --- | --- |
| Activation and onboarding | Shell plus all apps | Checkout success, onboarding deferred, no primary app activity after purchase, workspace selected | User gets guided back to the next setup action | Higher activation and lower early churn |
| Notification and digest orchestration | All apps | Deadline risk, approval due, stale records, failed sync, unresolved follow-up | Fewer missed obligations without noisy alerts | Better retention and operational discipline |
| Integration recovery | Chat, CRM, Finance, Projects, Creative | Credential changed, webhook created, manual sync requested, sync failed | Connections recover without manual babysitting | Fewer support tickets and less data staleness |
| Follow-up and SLA | Chat, CRM, Projects, Creative | Message created, lead created, task due date changed, campaign review requested | Clear reminders and escalation before work stalls | Faster response, more pipeline movement, better delivery |
| Approval and review | Finance, Creative, CRM documents | Expense submitted, report export created, asset review requested, document sent | Users know what needs review and when | Shorter cycle time and stronger audit trail |
| Quarterly value recap | Shell plus active apps | Weekly review completed, saved workflow created, quarter close window | Users see what improved and what remains | Renewal proof, expansion signal, customer success focus |

## App-Specific Strategy

| App | Temporal workflows to build | Trigger events | Notes |
| --- | --- | --- | --- |
| `app-shell-app` | `PostPurchaseActivationWorkflow`, `OnboardingRecoveryWorkflow`, `TeamInviteFollowupWorkflow`, `BillingRecoveryWorkflow` | `shell.checkout.status.resolved`, `shell.checkout.onboarding.opened`, `shell.onboarding.deferred`, `shell.onboarding.completed`, `team.invite.created`, billing/security backend events | Start here after finance/CRM foundations because it directly affects activation and revenue. |
| `chat-app` | `ChatConversationIntakeWorkflow`, `ChatReplyRecoveryWorkflow`, `ChatMeetingFollowupWorkflow`, `IntegrationManualSyncWorkflow`, `IntegrationWebhookVerificationWorkflow` | `chat.message.created`, `chat.conversation.resolved`, `chat.state.updated`, `chat.integration.manual-sync.requested`, `chat.integration.credentials.updated`, `chat.integration.webhook.created` | Router already maps several of these. Add timers for missed response windows and cancellation on resolve/archive. |
| `crm-tool` | `CrmLeadCaptureWorkflow`, `CrmSchedulingWorkflow`, `DocumentLifecycleWorkflow`, `CrmStaleDealWorkflow`, `CrmEnrichmentRecoveryWorkflow` | CRM catalog events: `contact.created`, `company.created`, `property.created`, `document.sent/viewed/signed/completed/expired`, `crm.google-calendar.event.created`, enrichment completed/failed | Promote planned deal/task/offer events before building stale pipeline automation. |
| `finance-app` | `FinanceSnapshotIngestionWorkflow`, `FinanceExpenseApprovalWorkflow`, `FinanceReportExportWorkflow`, `VendorRenewalReviewWorkflow`, `BankDataFreshnessWorkflow` | Snapshot events, `finance.runtime.snapshot_stale`, `finance.expense.submitted`, `finance.expense.reviewed`, `finance.report-export.created`, vendor/contract due fields | Snapshot ingestion exists; expense approvals are the next best user-visible win. |
| `project-management` | `ProjectTaskSlaWorkflow`, `ProjectDeadlineReminderWorkflow`, `ProjectBlockerEscalationWorkflow`, `ProjectOfflineSyncRecoveryWorkflow`, `DependencyRiskWorkflow` | `projects.task.created`, `projects.task.due_date.changed`, `projects.task.assignee.changed`, `projects.task.dependency.added`, `projects.sync.failed`, `projects.sync.conflict.detected` | Rich frontend events exist, but Projects needs native backend tables before this should be treated as production-critical. |
| `creative-app` | `CreativeReviewWorkflow`, `CampaignLaunchReadinessWorkflow`, `AssetApprovalWorkflow`, `CreativeReportReadyWorkflow` | Add domain events first: `creative.campaign.created`, `creative.asset.review_requested`, `creative.asset.approved`, `creative.campaign.launch_requested`, `creative.report.ready` | Do not build workflows from route events alone. Add domain emitters in app and backend first. |
| `sandbox` | `ExperimentReviewWorkflow`, `PrototypeGraduationWorkflow`, `SandboxIntegrationRecoveryWorkflow` | `tools.workspace.bootstrapped`, experiment status changes, prototype integration failures, route graduation candidates | Keep labeled experimental; useful for validating workflow UX before production app rollout. |

## First Implementation Milestones

### Phase 1: Workflow Bridge

- Add a service that takes actionable `PlatformEventTemporalWorkflowRouter` recommendations and inserts `workflow_command_outbox` rows.
- Use dedupe keys shaped as `{domain}:{pack}:{workflow_id}:{action}`.
- Include `event_id`, `event_name`, `app_id`, `route`, `reason`, and search attributes in `payload_json`.
- Add tests proving telemetry is ignored and domain events enqueue exactly one command.
- Add an endpoint or admin view for outbox status, active workflow refs, and dead letters.

### Phase 2: Stabilize Existing Workflow Packs

- Finish finance snapshot ingestion as the reference workflow.
- Finish CRM snapshot/hygiene workflow support visibility.
- Wire chat manual sync and webhook verification through the outbox.
- Document worker mode and required Temporal config for local, staging, and production-like runs.

### Phase 3: User-Visible Temporal Wins

- Finance approval SLA: reminder before due, escalation after due, cancel on review.
- Chat missed response recovery: start on external customer message, cancel on reply/resolve, escalate by owner queue.
- Projects due-date reminders: start or signal when due date/assignee changes, cancel on completion.
- CRM scheduling follow-up: after calendar event, remind owner to log outcome and next step.
- Shell post-purchase activation: if checkout succeeds and no app workspace is used within 48 hours, prompt onboarding/resume.

### Phase 4: Cross-App Lifecycle

- Daily digest workflow for unresolved owned work.
- Weekly review workflow per primary app.
- Quarterly value recap workflow using retention events and notification strategy metadata.
- Expansion signal workflow when repeated manual actions suggest an integration, template, saved view, or team invite.

## Event Contract Additions

Every workflow-triggering event should include:

- `organization_id` and `workspace_id` from session where possible.
- `entity_type` and stable `entity_id`.
- `business_key` for idempotency.
- `owner_user_id` or owner role when the workflow assigns responsibility.
- `due_at`, `scheduled_at`, `expires_at`, or `sla_deadline_at` for time-based workflows.
- `source_app`, `route_path`, and a permission-safe fallback route.
- `workflow_candidate=true` when emitted by backend domain services.

Do not rely on route titles, display names, or copy strings as workflow identifiers.

## Priority Order

1. Workflow recommendation to outbox bridge.
2. Finance snapshot/approval and CRM snapshot workflows, because the backend already has workflow tables and domain schemas.
3. Chat integration/manual sync and missed response recovery, because the router already maps the critical events.
4. Projects deadline/SLA workflows after native Projects backend work lands.
5. Shell post-purchase activation and quarterly value recap, because they compound retention and renewal proof.
6. Creative workflows after domain events are added.
7. Sandbox workflows only as experimental validation.

## Success Measures

- Workflow commands move from pending to dispatched or dead-lettered with visible reasons.
- High-value reminders and approvals have action completion events.
- Missed response, stale approval, stale snapshot, failed sync, and overdue task rates decrease.
- Users can see the current state and next action without understanding Temporal.
- Quarterly recap and activation workflows improve onboarding completion, repeat app usage, and renewal-ready value proof.

## Risks

- Starting workflows from anonymous route events will create noise. Require entity and scope before enqueueing.
- Reading Temporal history in the UI will couple product surfaces to orchestration internals. Use Postgres projections.
- Treating every event as a workflow trigger will overload users and workers. Keep telemetry and durable work separate.
- Creative and Sandbox need stronger domain events before production workflows.
- Projects workflow value is high, but production readiness depends on the planned native Projects backend contract.
