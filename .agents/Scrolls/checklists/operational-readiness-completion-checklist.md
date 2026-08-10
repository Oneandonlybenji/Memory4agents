<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# Operational Readiness Completion Checklist

Source readiness doc: [OPERATIONAL_READINESS.md](OPERATIONAL_READINESS.md).

## P0 - Telemetry And Dashboard Gates

- [ ] Verify `crm.workspace.bootstrapped` is emitted with production-safe context.
- [ ] Verify `crm.workspace.mode.changed` is emitted with production-safe context.
- [ ] Verify `crm.workspace.reconnect.requested` is emitted with production-safe context.
- [ ] Verify `crm.workspace.reconnect.completed` is emitted with production-safe context.
- [ ] Verify `crm.operational.alert` is emitted for workspace degradation, auth/session recovery failures, and critical CRM document/signing mutation failures.
- [ ] Create or verify dashboard coverage for `/backend/crm*` error rate.
- [ ] Create or verify dashboard coverage for CRM endpoint latency families.
- [ ] Create or verify dashboard coverage for CSRF and rate-limit failures mapped to `crm-tool`.
- [ ] Create or verify dashboard coverage for failed document, signing, integration, service-run, review-backlog, provider-auth, application, and mutation failures.

## P0 - Alert And Kill-Switch Gates

- [ ] Verify paging policy for `workspace_degraded` alerts.
- [ ] Verify paging policy for `auth_recovery_required` alerts.
- [ ] Verify paging policy for `mutation_failed` alerts on document or signing flows.
- [ ] Verify alert policy for webhook/runtime health degradation.
- [ ] Verify alert policy for service-run failure spikes and retry exhaustion.
- [ ] Verify alert policy for provider auth failures.
- [ ] Verify alert policy for review backlog growth that blocks approved CRM actions.
- [ ] Verify `NEXT_PUBLIC_CRM_DISABLE_DOCUMENT_CREATION` disables document creation.
- [ ] Verify `NEXT_PUBLIC_CRM_DISABLE_PUBLIC_SIGNING` disables public signing.
- [ ] Verify `NEXT_PUBLIC_CRM_DISABLE_INTEGRATIONS` disables integrations.

## Evidence

- [ ] Record dashboard, alert, kill-switch, and runbook evidence before marking operational readiness complete.
