# CRM Market Parity Checklist

This checklist converts the CRM market review into trackable work. The comparison baseline is Salesforce Sales Cloud, HubSpot Sales Hub/CRM, Pipedrive, and Zoho CRM: mature CRMs combine reliable records, pipeline execution, automation, reporting, integrations, AI assistance, and operator controls.

Status legend:

- `[x]` In place or documented well enough for the current launch slice.
- `[ ]` Not production-ready, incomplete, or still needs staging proof.

## Current Strengths

- [x] Keep CRM persistence backend-owned for production launch instead of letting the frontend own customer data.
- [x] Document the production launch route scope in `PRODUCTION_SCOPE.md`.
- [x] Document backend-backed launch routes and deferred parity gaps in `BACKEND_PARITY.md`.
- [x] Document data ownership and Drizzle guardrails in `DATA_OWNERSHIP.md`.
- [x] Provide contact, company, property, account, offer, growth, document, and integration-facing launch surfaces.
- [x] Provide CRM service-run and review-queue concepts for enrichment, routing, and integration work.
- [x] Keep provider credentials out of generated service artifacts.
- [x] Document rollout, quality gates, operational readiness, and the operational runbook.

## Production Readiness

- [x] Maintain a launch readiness gate for CRM production scope.
- [x] Maintain an end-to-end CRM quality gate that probes shell, CRM, backend, service-run, and review-queue endpoints.
- [x] Run deterministic CRM service smoke checks from the end-to-end gate.
- [x] Run deterministic CRM service command checks from the end-to-end gate.
- [x] Add predeploy coverage for the CRM e2e gate.
- [ ] Prove the e2e gate against a running staging stack.
- [ ] Add alerts for service-run failures, review backlog, provider auth failures, and repeated application failures.

## Pipeline And Forecasting

- [ ] Promote pipeline, deals, stages, probability, amount, owner, close date, and forecast views into the production CRM scope.
- [ ] Add drag-and-drop or equivalent stage movement with backend-owned writes.
- [ ] Add task and activity creation from routed sales activity review approvals.
- [ ] Add deal qualification updates for MEDDPICC, PANT, and CLOSER from approved service artifacts.
- [ ] Add forecast rollups by owner, stage, territory, amount, weighted amount, and close period.
- [ ] Add tests for stale deals, duplicate activities, ambiguous entity links, conflicting ownership, and overloaded queues.

## Activity And Productivity

- [ ] Provide first-class tasks, notes, calls, meetings, emails, and timeline activity views across contacts, companies, and deals.
- [ ] Add bulk actions for assign, tag, suppress, export, list membership, and owner transfer.
- [ ] Add dedupe and merge flows for contacts and companies.
- [ ] Add import/export validation for common CRM CSV and spreadsheet workflows.
- [ ] Add saved views for sales reps, managers, operators, and admins.
- [ ] Add keyboard-efficient list and record workflows for repeated daily use.

## Automation

- [ ] Add workflow automation for lead routing, lifecycle stage changes, task creation, reminders, and notifications.
- [ ] Add sequence or cadence support for repeatable follow-up.
- [ ] Add rule previews, audit logs, and rollback paths before automation writes to CRM data.
- [ ] Add automation tests for trigger conditions, suppressed contacts, owner changes, and retry behavior.

## Reporting And Analytics

- [ ] Add configurable dashboards for pipeline, activity, conversion, response, and service-run outcomes.
- [ ] Add funnel reporting by source, campaign, stage, owner, and cohort.
- [ ] Add review-queue analytics for backlog age, approval rate, applied fields, and failed applications.
- [ ] Add exportable reports with stable filters and date ranges.
- [ ] Add dashboard freshness, empty-state, and error-state coverage.

## Integrations And Enrichment

- [x] Keep a reduced `twilio-only` provider launch profile while broader provider setup remains deferred.
- [ ] Validate staging manifests for contacts, companies, properties, locations, and deals with real CRM DTOs.
- [ ] Validate live read-only probes for the first production integration providers.
- [x] Connect generated integration health expectations to `/backend/integrations/health`.
- [x] Add webhook signature verification and replay-protection notes to generated scaffolds.
- [x] Require review approval and explicit safety flags for mutating provider operations.

## AI Assist

- [ ] Add in-workflow AI summaries for contact, company, deal, and activity timelines.
- [ ] Add next-best-action recommendations with source evidence and review controls.
- [ ] Add AI-assisted field cleanup that writes only through backend-owned review approval.
- [ ] Track confidence, source references, rejected suggestions, and application audit ids.

## Mobile And Accessibility

- [ ] Validate production CRM routes on mobile breakpoints for dense record and table workflows.
- [ ] Add mobile-friendly task, activity, and contact workflows.
- [ ] Add accessibility coverage for tables, dialogs, controls, and review actions.
- [ ] Define whether offline/mobile-native CRM behavior is in scope or explicitly deferred.

## Admin And Governance

- [ ] Add CRM role permissions for service runs, artifact access, review approvals, exports, and integration management.
- [ ] Add field-level governance for sensitive contact, provider, financial, and document data.
- [ ] Add audit trails for field changes, review decisions, automation actions, and integration writes.
- [ ] Add retention and deletion workflows for CRM records and service artifacts.
