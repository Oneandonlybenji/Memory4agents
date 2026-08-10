# CRM Testing Finish Checklist

This checklist tracks the remaining work to finish CRM testing from the App-Shell service perspective. It covers the shell-visible backend, service-run worker, CRM review queue, artifacts, scheduled jobs, and the CRM app/service gates that must pass before final sign-off.

Use this alongside:

- `services/crm-tool/COMPLETION_CHECKLIST.md`
- `services/crm-tool/STAGING_SIGNOFF.md`
- `apps/crm-tool/QUALITY_GATES.md`
- `apps/crm-tool/OPERATIONAL_RUNBOOK.md`

## Current Local Evidence

- [x] CRM readiness tests pass with `bun run --cwd apps/crm-tool test:readiness`.
- [x] CRM launch source-contract gate passes with `bun run quality:crm-launch --skip-build --skip-types`.
- [x] Deterministic CRM service and command checks pass with `bun run quality:crm-e2e --skip-endpoints`.
- [x] CRM contracts package tests and typecheck pass with:
  - `bun test packages/libraries/contracts/crm/src/index.test.ts`
  - `bun run --cwd packages/libraries/contracts/crm check-types`
- [ ] Full CRM production gate still needs a clean pass. In the local sandbox, `bun run --cwd apps/crm-tool build:ci` reached successful Next compilation, then terminated during Next TypeScript validation without a useful diagnostic.

## Local Gate Completion

- [ ] Rerun `bun run --cwd apps/crm-tool quality:production` in CI or a staging-capable machine.
- [ ] If `build:ci` fails with diagnostics, fix the concrete app/package issue and rerun `quality:production`.
- [ ] Confirm the lint warnings remain non-blocking or intentionally clean them up before release.
- [ ] Run `bun run quality:crm-launch` without `--skip-build --skip-types` after `build:ci` is stable.
- [ ] Attach command output for the passing local gates to the CRM release ticket.

## Staging Stack Readiness

- [ ] Start or deploy the staging stack with App-Shell, chat-gateway backend, CRM app, database, and service-run worker.
- [ ] Confirm `/backend/session/check`, `/backend/profile`, and `/backend/crm` return expected authenticated or permissioned responses.
- [ ] Confirm `/backend/crm/review-queue`, `/backend/service-runs/status`, `/backend/service-runs/outcomes`, and `/backend/service-runs/recent` are reachable.
- [ ] Run `bun run quality:crm-e2e` without `--skip-endpoints` against the running staging stack.
- [ ] Confirm `apps/crm-tool/.env.local` or staging deployment env points CRM at the intended backend path and target.

## Service-Run Worker And Scheduler

- [ ] Enable staging worker nodes with `SERVICE_RUNS_WORKER_ENABLED=true`.
- [ ] Confirm `SERVICE_RUNS_WORKER_POLL_INTERVAL=30s` unless staging deliberately overrides it.
- [ ] Confirm `SERVICE_RUNS_WORKER_BATCH_SIZE=10` unless staging deliberately overrides it.
- [ ] Confirm `/backend/scheduled-jobs/service-runs.dispatch` exposes the expected cadence, lock key, idempotency key, and retry policy.
- [ ] Queue one CRM data-pipeline service run from the CRM UI and confirm a valid input artifact is saved before dispatch.
- [ ] Queue one CRM sales-pipeline service run from the CRM UI and confirm a valid input artifact is saved before dispatch.
- [ ] Queue one external-api-handler service run from the integrations UI and confirm owner-scoped credential refs are used.
- [ ] Confirm failed service runs stay failed until `POST /backend/service-runs/:runId/retry` requeues them.

## Data Pipeline Evidence

- [ ] Validate staging manifests for contacts, companies, properties, locations, and deals using real CRM DTOs.
- [ ] Run data-pipeline enrichment for at least one contact and one company against staging data.
- [ ] Confirm generated `enriched-records.json`, `run-summary.json`, handoff markdown, checksums, and retention metadata.
- [ ] Confirm `enriched.crm` and `enriched.crmRefs` preserve fields needed by CRM frontend views and backend writers.
- [ ] Validate malformed, stale, missing-ref, duplicate-ref, and partial-provider regression fixtures remain covered.
- [ ] Run Twilio-only phone validation with `--provider-profile twilio-only --live` after credentials are verified.
- [ ] Confirm provider artifacts contain no raw credentials, auth headers, or provider tokens.

## Page-View Evidence

- [ ] Validate contact page-view extraction against a real staging target.
- [ ] Validate company page-view extraction against a real staging target.
- [ ] Validate property page-view extraction against a real staging target.
- [ ] Validate offer page-view extraction against a real staging target.
- [ ] Validate source page-view extraction against a real staging target.
- [ ] Confirm write paths for contacts, companies, properties, offers, and sources through backend-owned CRM writes or review-approved application artifacts.
- [ ] Keep language page-view output report-only until CRM owns a language profile write endpoint.

## Sales Pipeline Evidence

- [ ] Validate real sales activity snapshots from CRM, chat, meetings, and notes.
- [ ] Confirm rep, territory, queue capacity, and ownership inputs come from backend-owned CRM data.
- [ ] Confirm priority and next-action logic with the CRM team using staging examples.
- [ ] Run sales routing and produce `routed-activities.json`, `rep-queues.json`, qualification updates, `crm-write-plan.json`, `telemetry.json`, and handoff markdown.
- [ ] Confirm review items can create reviewable task, note, activity-link, and deal-qualification updates.
- [ ] Approve at least one sales routing review item and verify the refreshed CRM UI or `/backend/crm` payload.

## External API Handler Evidence

- [ ] Add live read-only probe fixtures for at least one real provider before production use.
- [ ] Run a safe read-only provider probe with `safety.allowNetwork=true` and mutating operations disabled.
- [ ] Confirm owner scopes map to actual credential-store entries for user, organization, workspace, or team scope.
- [ ] Confirm provider failures normalize to `auth`, `permission`, `validation`, `rate-limit`, `retryable`, or `provider-down`.
- [ ] Confirm integration health expectations appear in `/backend/integrations/health`.
- [ ] Keep generated adapter scaffolds out of production code until adapter-promotion review is approved.

## Review Queue And CRM Writes

- [ ] Approve one enrichment delta end to end through `/backend/crm/review-queue`.
- [ ] Confirm `crm_review_application_result` artifact refs, writer targets, applied fields, reviewer id, decision note, and audit ids.
- [ ] Confirm rejected and request-changes actions preserve enough context for follow-up service runs.
- [ ] Confirm approved enrichment/routing changes refresh CRM frontend query keys without manual schema fixes.
- [ ] Verify application failures emit enough metadata for dashboards: CRM resource, writer target, service command, application artifact, and audit id.

## Secrets, Flags, And Operational Controls

- [ ] Verify live provider/API credentials exist in the approved staging secret store.
- [ ] Verify production secret-store entries before production expansion.
- [ ] Confirm documented provider env names match `apps/crm-tool/OPERATIONAL_RUNBOOK.md`, `services/crm-tool/data-pipeline/.env.example`, and `env/DEPLOYMENT_SECRET_MANIFEST.md`.
- [ ] Confirm rollout envs are configured: `NEXT_PUBLIC_CRM_ROLLOUT_STAGE`, allowed workspace ids, organization ids, and cohorts.
- [ ] Confirm kill switches are available:
  - `NEXT_PUBLIC_CRM_DISABLE_DOCUMENT_CREATION`
  - `NEXT_PUBLIC_CRM_DISABLE_PUBLIC_SIGNING`
  - `NEXT_PUBLIC_CRM_DISABLE_INTEGRATIONS`
- [ ] Confirm alerts exist for service-run failure spikes, review queue backlog, provider auth failures, repeated application failures, auth recovery failures, and mutation failures.
- [ ] Confirm the operational runbook is linked from the release ticket.

## Final Sign-Off Packet

- [ ] Fill `services/crm-tool/STAGING_SIGNOFF.md` evidence for data-pipeline enrichment.
- [ ] Fill Twilio-only phone validation evidence.
- [ ] Fill sales routing and qualification evidence.
- [ ] Fill external API read-only probe evidence.
- [ ] Fill page-view extraction evidence.
- [ ] Attach UI screenshots or backend verification payloads for each applied workflow.
- [ ] Attach artifact refs and checksums for each generated output.
- [ ] Attach rollback or kill-switch notes for each workflow.
- [ ] Confirm no secrets, auth headers, or provider tokens appear in artifacts, logs, screenshots, or tickets.
- [ ] Mark CRM final sign-off complete only after local gates, staging endpoint probes, live provider probes, review approvals, and UI/backend verification all pass.
