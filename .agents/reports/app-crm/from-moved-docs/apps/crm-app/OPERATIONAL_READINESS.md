# CRM Operational Readiness

This document freezes the observability and operational-readiness contract for `crm-tool`.

## Operational Telemetry

`crm-tool` emits structured platform events for:

- `crm.workspace.bootstrapped`
- `crm.workspace.mode.changed`
- `crm.workspace.reconnect.requested`
- `crm.workspace.reconnect.completed`
- `crm.operational.alert`

`crm.operational.alert` covers workspace degradation, auth/session recovery failures, critical CRM document/signing mutation failures, and repeated application failures.

## Dashboard Requirements

The production dashboard set must cover:

- `/backend/crm*` error rate
- `crm-api`
- `document-workflow`
- `document-signing`
- `document-workflows`
- `integrations`
- `service-runs`
- `auth-session`
- `review-backlog`
- `provider-auth-failures`
- `application-failures`
- `mutation-failures`

## Alert Requirements

Page immediately when any of the following persist beyond normal retry windows:

- `crm.operational.alert` with `alert_type=workspace_degraded`
- `crm.operational.alert` with `alert_type=auth_recovery_required`
- `crm.operational.alert` with `alert_type=mutation_failed` on document or signing flows
- provider auth failures after credential rotation or provider manifest changes
- repeated application failures across CRM startup, document, signing, integration, or review flows

## Evidence Gates

Production CRM backend-data proof must include `crm service smoke tests` and
`staging live read/write/review-approval proof` before a wider rollout.

## Kill Switches

These public env flags are the first-line operational controls:

- `NEXT_PUBLIC_CRM_DISABLE_DOCUMENT_CREATION`
- `NEXT_PUBLIC_CRM_DISABLE_PUBLIC_SIGNING`
- `NEXT_PUBLIC_CRM_DISABLE_INTEGRATIONS`

Use [`OPERATIONAL_RUNBOOK.md`](OPERATIONAL_RUNBOOK.md) for incident steps, rollback sequence, and recovery criteria.
