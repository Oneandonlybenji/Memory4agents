---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/monitoring-and-incident-runbook.md
source-basename: monitoring-and-incident-runbook.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/MONITORING_AND_INCIDENT_RUNBOOK_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# MONITORING_AND_INCIDENT_RUNBOOK — execution checklist

Source report: `monitoring-and-incident-runbook.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/monitoring-and-incident-runbook.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Security Monitoring and Incident Runbook — sections: Dashboards; Alerts; First Response; Specific Playbooks.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/monitoring-and-incident-runbook.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Dashboards

- [ ] Assess & close: Authentication failures: login denials, invalid sessions, password reset starts, password reset completions, signup volume, and signup denials.
- [ ] Assess & close: Authorization denials: `403` counts by route family, organization/workspace scope, permission name, and user role.
- [ ] Assess & close: CSRF and origin blocks: blocked method, route, reason, and source origin class.
- [ ] Assess & close: Rate limits: blocked route family, key type, and top source networks.
- [ ] Assess & close: Public token denials: attachment public download failures and expired/revoked token attempts.
- [ ] Assess & close: Upload safety: rejected content type, rejected detected content type, rejected extension, oversized upload, and upload volume by user.
- [ ] Assess & close: Provider webhooks: verification failures by provider, route, route type, and reason.
- [ ] Assess & close: CRM outbound webhooks: delivery failures, dead letters, blocked endpoint validation, response-byte cap truncation volume, and retry age.

### Phase 3 — Alerts

- [ ] Assess & close: Any sustained cross-tenant authorization denial spike over the normal baseline for 10 minutes.
- [ ] Assess & close: CSRF or origin blocks above baseline for 10 minutes on authenticated browser routes.
- [ ] Assess & close: Provider webhook verification failures above baseline for one provider and route for 10 minutes.
- [ ] Assess & close: CRM webhook dead-letter growth or blocked endpoint validation failures above baseline for 15 minutes.
- [ ] Assess & close: More than 5 invalid public attachment token attempts for the same attachment in 10 minutes.
- [ ] Assess & close: Upload rejection spikes for active content or oversized payloads for one user or source network.
- [ ] Assess & close: Finance ingestion token denials or failed integration secret decryptions in production.
- [ ] Assess & close: Dependency scan findings with a known exploit but no observed traffic indicator.

### Phase 4 — First Response

- [ ] Assess & close: Preserve evidence: copy dashboard links, request IDs, affected route families, first seen time, last seen time, and current deploy SHA.
- [ ] Assess & close: Scope impact: identify organizations, workspaces, users, provider routes, attachment IDs, webhook IDs, and source networks involved.
- [ ] Assess & close: Contain: disable compromised integration credentials, revoke affected public attachment tokens, disable suspect CRM webhooks, or roll back the latest deploy when the event correlates to release timing.
- [ ] Assess & close: Eradicate: patch missing validation, rotate leaked secrets, invalidate sessions, or update rate-limit thresholds with an issue linked to the incident.
- [ ] Assess & close: Recover: re-enable integrations only after a clean replay test or provider verification check.
- [ ] Assess & close: Notify: follow customer notification thresholds from legal/compliance once confirmed data access or service impact is known.

### Phase 5 — Specific Playbooks

- [ ] Assess & close: Rotate the leaked token or secret in the provider console and WA-AAS secret store.
- [ ] Assess & close: Revoke public attachment links or integration webhook secrets that may have been exposed.
- [ ] Assess & close: Search for successful requests using the leaked credential after first suspected exposure.
- [ ] Assess & close: Add a secret hygiene regression if the source was committed code, logs, webhook payloads, or diagnostics.
- [ ] Assess & close: Invalidate sessions for affected users.
- [ ] Assess & close: Review login, password reset, MFA, team role, billing, integration credential, and export events for the account.
- [ ] Assess & close: Freeze risky write paths for affected organizations if attacker activity is still active.
- [ ] Assess & close: Preserve source IP, user-agent, request ID, and route sequence.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/monitoring-and-incident-runbook.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
