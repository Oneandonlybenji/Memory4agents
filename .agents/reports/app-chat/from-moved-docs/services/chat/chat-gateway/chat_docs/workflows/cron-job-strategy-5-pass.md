# Cron Job Strategy In Five Passes

Status date: April 28, 2026.

Scope: recurring backend work for `chat-gateway`, cross-app notifications, integration health, workflow dispatch, cleanup, reporting, and retention operations across WA-AAS.

## Objective

Use scheduled jobs as a controlled wake-up layer, not as the business workflow engine.

Cron-like triggers should discover due work, dedupe it, and enqueue durable commands. Temporal workflows and the existing workflow outbox should own stateful retries, waits, cancellations, SLAs, approvals, and user-visible workflow progress.

Recommended shape:

```text
scheduler or cron -> scheduled job runner -> workflow_command_outbox -> Temporal worker -> Postgres projections
```

Use this document as the five-pass rollout plan for implementing recurring work safely.

Projects app surface: `/projects/automation`.

## Pass 1: Inventory And Classify

Create a complete inventory of recurring work before adding more scheduled code. Run this pass in six steps.

### Step 1: Collect Candidate Jobs

List every current or proposed recurring task from code, docs, operations notes, and product workflow needs.

Include:

- Existing `@Scheduled` methods.
- Shell scripts that are manually rerun.
- Cleanup tasks that are currently implicit.
- Workflow reminders, approvals, SLAs, and digests described in planning docs.
- Integration checks for credentials, webhooks, syncs, and provider freshness.
- Operations reports such as dead-letter summaries, backup checks, and schema drift checks.

Output fields:

- `candidate_name`
- `source`
- `current_trigger`
- `desired_trigger`
- `owning_area`
- `notes`

### Step 2: Find Existing Scheduled Behavior

Search the backend, scripts, and deployment folders for scheduling patterns.

Check for:

- Micronaut `@Scheduled` methods.
- `cron`, `crontab`, `systemd timer`, or GitHub Actions schedule references.
- Poll loops, queue drains, retry loops, and cleanup scripts.
- Docker or deployment commands that run recurring jobs.

Treat the existing `WorkflowCommandOutboxService.poll()` as the reference recurring job because it already uses the backend scheduler and workflow outbox.

### Step 3: Classify Each Job

Classify every candidate into one of these types:

| Type | Examples | Execution owner |
| --- | --- | --- |
| Business workflow | Chat missed-response recovery, finance approval reminders, CRM follow-up, project due-date reminders | Temporal workflow via `workflow_command_outbox` |
| Integration health | Webhook verification, credential checks, manual sync retry, provider freshness checks | Scheduled scanner that enqueues workflow commands |
| Notification and digest | Daily digest, weekly review, quarterly recap, unresolved owner queues | Scheduled scanner plus notification workflow |
| System maintenance | Token expiry, stale sessions, old login challenges, cleanup of abandoned drafts | Backend scheduled job with strict idempotency |
| Operations and reporting | Dead-letter summary, schema drift check, backup verification, event volume summary | Backend scheduled job or external cron wrapper |

Classification rules:

- If a job waits on time, another actor, or unreliable third-party IO, route it through the workflow outbox.
- If a job creates a user-visible alert or action, route it through the shared notification and workflow model.
- If a job only deletes expired technical data, it can remain a backend maintenance job.
- Do not trigger workflows from anonymous route events or display copy.

### Step 4: Score Risk And Operational Need

Add an implementation score so the first jobs are chosen deliberately.

Use these fields:

- `user_visible`: `yes` or `no`
- `third_party_io`: `yes` or `no`
- `needs_retry`: `yes` or `no`
- `needs_cancellation`: `yes` or `no`
- `needs_dedupe`: `yes` or `no`
- `blast_radius`: `low`, `medium`, or `high`
- `observability_required`: `basic`, `job_run`, or `workflow_status`

Decision rule: if at least two of `user_visible`, `third_party_io`, `needs_retry`, `needs_cancellation`, or `needs_dedupe` are `yes`, the job should enqueue workflow commands instead of doing the full work inline.

### Step 5: Choose The Execution Path

Assign one execution path to each job.

| Path | Use when | Example |
| --- | --- | --- |
| `backend-scheduled-maintenance` | Narrow technical cleanup with no user-visible workflow state | Expire login challenges |
| `backend-scanner-to-outbox` | Scanner finds due work and Temporal should execute it | Integration freshness scan |
| `temporal-schedule` | The workflow itself owns the calendar and recurrence | Quarterly value recap |
| `external-scheduler-wrapper` | Infrastructure must wake the app or verify external runtime state | Backup verification |
| `manual-admin-run` | Rare operations task should not run automatically yet | One-time replay or migration hygiene |

Default to `backend-scanner-to-outbox` for product-facing recurring work.

### Step 6: Produce The Initial Inventory

Create the initial inventory table with enough detail to feed Pass 2.

| Candidate | Cadence | Classification | First implementation path |
| --- | --- | --- | --- |
| Workflow outbox dispatch | 5 seconds | Business workflow infrastructure | Existing Micronaut `@Scheduled` poller |
| Stale workflow command rescue | 1 minute | Business workflow infrastructure | Extend outbox scanner or add dedicated rescue query |
| Integration freshness scan | 10-15 minutes | Integration health | Enqueue integration recovery commands |
| Webhook verification scan | 10-15 minutes | Integration health | Enqueue verification workflows |
| Hourly stalled-work scan | Hourly | Business workflow | Enqueue chat, CRM, finance, and projects workflow commands |
| Daily notification digest | Daily | Notification and digest | Enqueue digest workflows per workspace/user |
| Weekly review | Weekly | Notification and digest | Enqueue app-specific review workflows |
| Quarterly value recap | Quarterly | Notification and digest | Enqueue recap workflows using retention signals |
| Expired auth artifact cleanup | Daily | System maintenance | Direct backend maintenance job |
| Dead-letter summary | Daily | Operations and reporting | Generate admin/support summary |
| Cold data backup verification | Daily | Operations and reporting | External scheduler may call a backend/admin command |

### Pass 1 Result: Current Inventory

Repo scan date: April 28, 2026.

Scan findings:

- Two production-like backend scheduled jobs are currently checked in: workflow outbox dispatch and CRM webhook delivery dispatch.
- No checked-in `.github` schedule directory was present in this workspace.
- Checked-in systemd files are long-running service units, not timer units.
- Several recurring jobs are proposed by the workflow, notification, retention, and script inventory docs but are not implemented as central scheduled jobs yet.
- The workflow outbox repository already uses dedupe, `FOR UPDATE SKIP LOCKED`, stale processing reclaim, and retry/dead-letter states, so it should be the reference implementation pattern.

| Candidate | Source | Current trigger | Desired trigger | Classification | Execution path | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `workflow.outbox.dispatch` | `WorkflowCommandOutboxService.kt` | Micronaut `@Scheduled`, `temporal.outbox.poll-interval`, default `5s` | Keep scheduled backend poller, register in Pass 2 | Business workflow infrastructure | `backend-scheduled-maintenance` for dispatch loop | Implemented |
| `crm.webhooks.dispatch` | `CrmWebhookRuntime.kt` | Micronaut `@Scheduled`, `crm.webhooks.poll-interval`, default `10s` | Keep scheduled backend poller, register in Pass 2 | Integration health | `backend-scheduled-maintenance` for delivery loop | Implemented |
| `workflow.outbox.rescue-stale-processing` | `WorkflowCommandOutboxRepository.kt` | Folded into `claimAvailable` through stale processing query | Keep folded into dispatch, expose as registered capability | Business workflow infrastructure | `backend-scheduled-maintenance` | Partially implemented |
| `platform-events.workflow-bridge` | `PlatformEventWorkflowOutboxBridge.kt`, Temporal workflow strategy | Event-driven, not time-driven | Keep event-driven; not a cron job | Business workflow infrastructure | Not scheduled | Implemented as bridge |
| `integrations.freshness.scan` | Temporal and notification strategy docs | Not centralized | Every `15m` scanner | Integration health | `backend-scanner-to-outbox` | Candidate |
| `integrations.webhook-verification.scan` | Temporal workflow strategy | Event-driven recommendations exist; recurring verification scanner not centralized | Every `10-15m` scanner for unverified/stale webhooks | Integration health | `backend-scanner-to-outbox` | Candidate |
| `work.stalled.hourly-scan` | Notification lifecycle cadence, Temporal workflow strategy | Not centralized | Hourly scanner | Business workflow | `backend-scanner-to-outbox` | Candidate |
| `notifications.daily-digest.enqueue` | Notification strategy | Not implemented centrally | Daily per workspace/recipient | Notification and digest | `backend-scanner-to-outbox` first, later `temporal-schedule` | Candidate |
| `reviews.weekly.enqueue` | Notification and retention strategy docs | Not implemented centrally | Weekly per active primary app/workspace | Notification and digest | `temporal-schedule` | Candidate |
| `retention.value-recap.enqueue` | Quarterly/yearly retention strategy docs | Not implemented centrally | Quarterly, plus renewal windows | Notification and digest | `temporal-schedule` | Candidate |
| `maintenance.auth-expiry.cleanup` | Auth, reset, login challenge, OAuth, and document signing expiration code paths | Mostly checked inline at read/use time | Daily cleanup/mark-expired job | System maintenance | `backend-scheduled-maintenance` | Candidate |
| `maintenance.session-cleanup` | Session/security tables and runtime auth services | Not centralized | Daily cleanup or archive job after retention policy | System maintenance | `backend-scheduled-maintenance` | Candidate |
| `ops.dead-letter.summary` | Workflow and CRM webhook dead-letter tables | Disabled backend scanner after Pass 3 | Daily summary | Operations and reporting | `backend-scanner-to-outbox` for admin notification/report | Partially implemented |
| `ops.cold-data.backup-verify` | `scripts/dev/backup-cold-data.mjs`, script inventory | Manual `cold:backup` script | Daily external scheduler or admin-run wrapper | Operations and reporting | `external-scheduler-wrapper` | Manual script exists |
| `ops.schema-drift.check` | `scripts/db/migration-doctor.mjs`, endpoint/schema quality scripts | Manual quality scripts | Daily or deploy-gated check | Operations and reporting | `manual-admin-run` first | Candidate |
| `ops.platform-event-volume.summary` | Platform event log and notification analytics docs | Not centralized | Daily summary | Operations and reporting | `backend-scanner-to-outbox` | Candidate |

### Pass 1 Result: Risk Scores

| Candidate | User visible | Third-party IO | Retry | Cancellation | Dedupe | Blast radius | Observability | Recommended priority |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `workflow.outbox.dispatch` | Yes | Yes | Yes | No | Yes | High | `workflow_status` | P0 |
| `crm.webhooks.dispatch` | Yes | Yes | Yes | No | Yes | High | `job_run` plus delivery status | P0 |
| `workflow.outbox.rescue-stale-processing` | Yes | Yes | Yes | No | Yes | High | `workflow_status` | P0 |
| `ops.dead-letter.summary` | No | No | No | No | Yes | Medium | `job_run` | P1 |
| `integrations.freshness.scan` | Yes | Yes | Yes | Yes | Yes | High | `workflow_status` | P1 |
| `integrations.webhook-verification.scan` | Yes | Yes | Yes | Yes | Yes | High | `workflow_status` | P1 |
| `notifications.daily-digest.enqueue` | Yes | Maybe | Yes | Yes | Yes | Medium | `workflow_status` | P2 |
| `work.stalled.hourly-scan` | Yes | Maybe | Yes | Yes | Yes | High | `workflow_status` | P2 |
| `maintenance.auth-expiry.cleanup` | No | No | No | No | Yes | Medium | `job_run` | P2 |
| `reviews.weekly.enqueue` | Yes | Maybe | Yes | Yes | Yes | Medium | `workflow_status` | P3 |
| `retention.value-recap.enqueue` | Yes | Maybe | Yes | Yes | Yes | Medium | `workflow_status` | P3 |
| `ops.cold-data.backup-verify` | No | Yes | Yes | No | Yes | High | `job_run` | P3 |

Pass 1 recommendation: treat the two implemented schedulers as the first registry entries in Pass 2, then add run logging around `ops.dead-letter.summary` before adding new product-facing scanners.

## Pass 2: Build The Job Registry

Add one central registry for scheduled jobs before spreading more `@Scheduled` methods.

Each job should declare:

- `job_name`
- `enabled`
- `cadence`
- `owner`
- `job_type`
- `max_runtime_seconds`
- `lock_key`
- `idempotency_key_shape`
- `retry_policy`
- `alert_after_failures`
- `alert_after_no_success_seconds`
- `description`

Suggested registry entries:

| Job | Cadence | Type | Owner | Notes |
| --- | --- | --- | --- | --- |
| `workflow.outbox.dispatch` | 5s | Business workflow infrastructure | Platform | Already exists as `WorkflowCommandOutboxService.poll()` |
| `workflow.outbox.rescue-stale-processing` | 1m | Business workflow infrastructure | Platform | Reclaims commands stuck in `processing` after threshold |
| `integrations.freshness.scan` | 15m | Integration health | Integrations | Finds stale provider state and enqueues recovery |
| `notifications.daily-digest.enqueue` | Daily | Notification and digest | Platform | Per recipient/workspace digest command |
| `work.stalled.hourly-scan` | Hourly | Business workflow | App owners | Cross-app due/stale scanner |
| `maintenance.auth-expiry.cleanup` | Daily | System maintenance | Platform | Deletes or marks expired technical records |
| `ops.dead-letter.summary` | Daily | Operations and reporting | Platform | Summarizes workflow and webhook dead letters |

Pass 2 implementation: `services/chat-gateway/src/main/kotlin/chat/gateway/scheduling/ScheduledJobRegistry.kt`.

The registry starts as typed Kotlin metadata with stable job-name constants, validation, and candidate entries from Pass 1. Promote it to a table when operators need runtime enable/disable controls.

### Pass 2 Result: Registry Entries

| Job | Enabled by default | Cadence | Owner | Type | Execution path | Status | Priority |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `workflow.outbox.dispatch` | Yes | `${temporal.outbox.poll-interval:5s}` | Platform | Business workflow infrastructure | `backend-scheduled-maintenance` | Implemented | P0 |
| `crm.webhooks.dispatch` | Yes | `${crm.webhooks.poll-interval:10s}` | Integrations | Integration health | `backend-scheduled-maintenance` | Implemented | P0 |
| `workflow.outbox.rescue-stale-processing` | Yes | Folded into `workflow.outbox.dispatch` | Platform | Business workflow infrastructure | `backend-scheduled-maintenance` | Partially implemented | P0 |
| `ops.dead-letter.summary` | No | Daily | Platform | Operations and reporting | `backend-scanner-to-outbox` | Partially implemented | P1 |
| `integrations.freshness.scan` | No | 15m | Integrations | Integration health | `backend-scanner-to-outbox` | Candidate | P1 |
| `integrations.webhook-verification.scan` | No | 10-15m | Integrations | Integration health | `backend-scanner-to-outbox` | Candidate | P1 |
| `notifications.daily-digest.enqueue` | No | Daily | Platform | Notification and digest | `backend-scanner-to-outbox` | Candidate | P2 |
| `work.stalled.hourly-scan` | No | Hourly | App owners | Business workflow | `backend-scanner-to-outbox` | Candidate | P2 |
| `maintenance.auth-expiry.cleanup` | No | Daily | Platform | System maintenance | `backend-scheduled-maintenance` | Candidate | P2 |
| `maintenance.session-cleanup` | No | Daily | Platform | System maintenance | `backend-scheduled-maintenance` | Candidate | P2 |
| `reviews.weekly.enqueue` | No | Weekly | App owners | Notification and digest | `temporal-schedule` | Candidate | P3 |
| `retention.value-recap.enqueue` | No | Quarterly | Product | Notification and digest | `temporal-schedule` | Candidate | P3 |
| `ops.cold-data.backup-verify` | No | Daily | Platform | Operations and reporting | `external-scheduler-wrapper` | Manual script exists | P3 |
| `ops.schema-drift.check` | No | Daily or deploy-gated | Platform | Operations and reporting | `manual-admin-run` | Candidate | P3 |
| `ops.platform-event-volume.summary` | No | Daily | Platform | Operations and reporting | `backend-scanner-to-outbox` | Candidate | P3 |

Pass 2 validation:

- Registry entries have unique names.
- Each entry declares cadence, owner, type, execution path, lock key, idempotency key shape, runtime threshold, alert thresholds, and description.
- Candidate jobs are disabled by default until Pass 3 adds scanners or Pass 5 promotes them to Temporal schedules.

## Pass 3: Add Thin Scheduled Triggers

Scheduled triggers should be thin. They should not contain the core business process.

Preferred pattern:

```text
scheduled scanner
  -> query due or stale records
  -> create stable dedupe keys
  -> insert workflow_command_outbox rows
  -> record scheduled_job_runs metrics
```

The scanner should be safe to run repeatedly. For workflow-producing jobs, use dedupe keys shaped like:

```text
{domain}:{pack}:{entity_type}:{entity_id}:{state}:{window_start}
```

Examples:

| Scanner | Finds | Enqueues |
| --- | --- | --- |
| `work.stalled.hourly-scan` | unresolved owned work past SLA thresholds | `START` or `SIGNAL` commands for chat, CRM, finance, and project workflows |
| `integrations.freshness.scan` | stale syncs, unverified webhooks, credential failures | integration recovery and webhook verification workflow commands |
| `notifications.daily-digest.enqueue` | unread low/medium notifications and unresolved owned work | digest workflow commands |
| `ops.dead-letter.summary` | new dead letters since last run | admin/support notification or report workflow |

For direct maintenance jobs, use the same runner and logging model, but keep the operation narrow:

- expire old login challenges
- expire password reset tokens
- archive stale onboarding drafts
- mark abandoned checkout/session artifacts
- compact old low-value event records only after retention policy exists

### Pass 3 Result: First Thin Trigger

Pass 3 implementation: `services/chat-gateway/src/main/kotlin/chat/gateway/scheduling/DeadLetterSummaryScheduler.kt`.

The first trigger is `ops.dead-letter.summary`, disabled by default through:

- `scheduled-jobs.ops.dead-letter-summary.enabled`, default `false`
- `scheduled-jobs.ops.dead-letter-summary.interval`, default `24h`
- `scheduled-jobs.ops.dead-letter-summary.lookback-hours`, default `24`

Current behavior after Pass 5:

- When Temporal is enabled, enqueues an `ops/dead-letter-summary` workflow command into `workflow_command_outbox`.
- The Temporal workflow reads `workflow_dead_letters`.
- The Temporal workflow reads CRM webhook deliveries where `status = 'dead_lettered'`.
- The Temporal workflow produces total counts and top groups for the configured lookback window.

Intentional boundary:

- This pass does not send email, push, SMS, or in-app notifications.
- Pass 4 added persisted `scheduled_job_runs`; keep the trigger disabled by default until an admin/status surface exists.
- A later iteration can change the workflow activity from summary-only to admin/support notification creation once that workflow exists.

## Pass 4: Add Observability And Safety

Do not treat scheduled jobs as production-ready until they are observable.

Add or model a `scheduled_job_runs` record with:

- `id`
- `job_name`
- `status`: `started`, `succeeded`, `failed`, `skipped`, `timed_out`
- `started_at`
- `finished_at`
- `duration_ms`
- `claimed_lock`
- `processed_count`
- `enqueued_count`
- `deduped_count`
- `error_message`
- `metadata_json`

Safety requirements:

- Use one job lock per job name. Prefer Postgres advisory locks or a job lock table.
- Use `FOR UPDATE SKIP LOCKED` for row batches when concurrent workers are possible.
- Set a max batch size and max runtime for every scanner.
- Use stable dedupe keys before enqueueing outbox commands.
- Log zero-work runs at debug level and failures at warning/error level.
- Alert when a job has not succeeded within its expected window.
- Dead-letter unsupported workflow commands with enough context to replay or fix.

Minimum dashboard/admin data:

| Surface | Data |
| --- | --- |
| Job health | Last success, last failure, current status, runtime, processed count |
| Workflow outbox | Pending, processing, dispatched, failed, dead-lettered counts |
| Dead letters | Domain, pack, command type, entity, error, first/last seen |
| Digest status | Last digest enqueue, recipient count, suppressed count |
| Integration health | Stale integrations, failed credentials, unverified webhooks |

### Pass 4 Result: Run Logging And Locking

Pass 4 implementation:

- `services/chat-gateway/src/main/resources/db/migration/V75__add_scheduled_job_runs.sql`
- `services/chat-gateway/src/main/kotlin/chat/gateway/scheduling/ScheduledJobRunRepository.kt`
- `DeadLetterSummaryScheduler` now runs through `ScheduledJobExecutor`.

What is now in place:

- `scheduled_job_runs` stores `job_name`, `status`, `started_at`, `finished_at`, `duration_ms`, `claimed_lock`, `processed_count`, `enqueued_count`, `deduped_count`, `error_message`, and `metadata_json`.
- `ScheduledJobRunner` records `started`, `succeeded`, `failed`, `skipped`, and `timed_out` outcomes.
- The runner uses Postgres advisory locks keyed by the registry `lockKey`.
- If another instance already holds the lock, the job records a `skipped` run with `reason=lock_not_acquired`.
- Failed runs persist a truncated error message and rethrow the original error.
- Jobs that run past their registry `maxRuntimeSeconds` are marked `timed_out` after completion.

Current coverage:

- `ops.dead-letter.summary` is the first job wired through persisted run logging and locking.
- `ops.dead-letter.summary` records `enqueued_count=1` when a workflow command is created.

Remaining Pass 4 follow-up:

- Wrap `workflow.outbox.dispatch` in `ScheduledJobExecutor`.
- Wrap `crm.webhooks.dispatch` in `ScheduledJobExecutor`.
- Add admin/status endpoints or UI to read `scheduled_job_runs`.
- Add alerting rules using `alertAfterFailures` and `alertAfterNoSuccessSeconds`.

## Pass 5: Promote Critical Work To Temporal

After scanners and observability are stable, promote stateful recurring behavior into Temporal workflows.

Promotion criteria:

- The job waits across minutes, hours, days, or quarters.
- The job needs cancellation when a user completes the action.
- The job depends on third-party IO.
- The job needs retries with support visibility.
- Failure creates user-visible risk or business loss.

First workflows to promote:

| Workflow | Trigger | Cancellation or signal |
| --- | --- | --- |
| `FinanceExpenseApprovalWorkflow` | expense submitted or approval due window found | expense reviewed, canceled, or reassigned |
| `ChatReplyRecoveryWorkflow` | external customer message or stalled conversation found | owner replies, conversation resolves, thread archives |
| `CrmStaleDealWorkflow` | deal/contact has no activity after follow-up date | activity logged, owner updates stage, deal closes |
| `ProjectDeadlineReminderWorkflow` | task due soon or overdue | task completed, due date changed, owner changed |
| `OnboardingRecoveryWorkflow` | checkout/onboarding stalls | onboarding completed, account canceled, workspace activated |
| `DailyDigestWorkflow` | daily digest enqueue window | notification preferences disable digest or no eligible items |
| `QuarterlyValueRecapWorkflow` | quarter close window | account inactive, no permission, recap generated |

Keep the scheduler responsible for finding due candidates. Let Temporal own the waiting, escalation, retry, cancellation, and progress state.

### Pass 5 Result: Dead-Letter Summary Workflow

Pass 5 implementation:

- `services/chat-gateway/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryWorkflowModels.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryWorkflow.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryWorkflowImpl.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryActivities.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryActivitiesImpl.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryCommandHandler.kt`
- `services/chat-gateway/src/main/kotlin/chat/gateway/workflows/ops/deadletters/OpsDeadLetterSummaryWorkerModule.kt`

What changed:

- `DeadLetterSummaryScheduler` now stays thin: it computes the lookback window and enqueues one deduped workflow command.
- The outbox command uses `domain=ops`, `pack=dead-letter-summary`, `command_type=start`, and a stable daily workflow ID.
- `OpsDeadLetterSummaryCommandHandler` starts the Temporal workflow from `workflow_command_outbox`.
- `OpsDeadLetterSummaryWorkerModule` registers the workflow and activities on the `waaas-ops-reporting` task queue.
- `OpsDeadLetterSummaryActivitiesImpl` reuses the Pass 3 dead-letter reader so the database query logic remains outside workflow code.

Remaining Pass 5 follow-up:

- Add an admin/support notification workflow that consumes the summary result.
- Decide whether `ops.dead-letter.summary` should become enabled by default in staging once run history is visible.
- Promote the higher-value product workflows next: finance approval reminders, chat reply recovery, CRM stale deal follow-up, and project deadline reminders.

## Target Cadence Map

| Cadence | Job | Notes |
| --- | --- | --- |
| 5 seconds | `workflow.outbox.dispatch` | Existing fast dispatch loop when Temporal worker mode is enabled |
| 1 minute | `workflow.outbox.rescue-stale-processing` | Reclaims stuck commands and updates failed attempts |
| 10-15 minutes | `integrations.freshness.scan` | Checks sync freshness, credentials, and webhook verification state |
| Hourly | `work.stalled.hourly-scan` | Finds due/stale owned work and enqueues workflow commands |
| Daily | `notifications.daily-digest.enqueue` | Runs after local DND windows and preference checks are considered |
| Daily | `maintenance.auth-expiry.cleanup` | Narrow direct cleanup with run logging |
| Daily | `ops.dead-letter.summary` | Logs dead-letter summary today; later sends admin/support summary and creates follow-up work |
| Weekly | `reviews.weekly.enqueue` | App-specific review workflows |
| Quarterly | `retention.value-recap.enqueue` | Value recap and renewal proof workflows |

## Implementation Order

1. Document the current inventory and confirm the first job list.
2. Add a scheduled job registry and run logging model.
3. Wrap the existing outbox poller in the registry/run logging pattern.
4. Add `ops.dead-letter.summary` because it improves visibility without changing user behavior.
5. Add `integrations.freshness.scan` and route it through `workflow_command_outbox`.
6. Add `notifications.daily-digest.enqueue`.
7. Add `work.stalled.hourly-scan` after the notification and workflow contracts are stable.
8. Promote finance, chat, CRM, projects, onboarding, and digest logic into Temporal workflows.

## Non-Goals

- Do not make OS crontab the source of truth for business workflows.
- Do not add scattered one-off scripts for production recurring work.
- Do not send email, SMS, or push directly from scanners.
- Do not read Temporal history from product UI.
- Do not start workflows from route titles, display names, or anonymous telemetry.
