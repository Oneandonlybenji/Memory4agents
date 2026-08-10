# Security Monitoring and Incident Runbook

This runbook defines the minimum dashboards, alerts, and first-response steps for WA-AAS security events. It assumes platform events and application logs are available with `request_id`, route, route type, organization or workspace scope when available, and redacted failure reason.

## Dashboards

Create dashboards with 5-minute and 1-hour rollups for:

- Authentication failures: login denials, invalid sessions, password reset starts, password reset completions, signup volume, and signup denials.
- Authorization denials: `403` counts by route family, organization/workspace scope, permission name, and user role.
- CSRF and origin blocks: blocked method, route, reason, and source origin class.
- Rate limits: blocked route family, key type, and top source networks.
- Public token denials: attachment public download failures and expired/revoked token attempts.
- Upload safety: rejected content type, rejected detected content type, rejected extension, oversized upload, and upload volume by user.
- Provider webhooks: verification failures by provider, route, route type, and reason.
- CRM outbound webhooks: delivery failures, dead letters, blocked endpoint validation, response-byte cap truncation volume, and retry age.
- Finance and integration ingestion: token-auth denials, write volume, and failed credential decryptions.

## Alerts

Page the on-call owner for:

- Any sustained cross-tenant authorization denial spike over the normal baseline for 10 minutes.
- CSRF or origin blocks above baseline for 10 minutes on authenticated browser routes.
- Provider webhook verification failures above baseline for one provider and route for 10 minutes.
- CRM webhook dead-letter growth or blocked endpoint validation failures above baseline for 15 minutes.
- More than 5 invalid public attachment token attempts for the same attachment in 10 minutes.
- Upload rejection spikes for active content or oversized payloads for one user or source network.
- Finance ingestion token denials or failed integration secret decryptions in production.

Open a high-priority ticket, not a page, for:

- Dependency scan findings with a known exploit but no observed traffic indicator.
- New route-permission matrix drift from CI.
- CSP report-only violations after a deploy when enforced CSP remains healthy.

## First Response

1. Preserve evidence: copy dashboard links, request IDs, affected route families, first seen time, last seen time, and current deploy SHA.
2. Scope impact: identify organizations, workspaces, users, provider routes, attachment IDs, webhook IDs, and source networks involved.
3. Contain: disable compromised integration credentials, revoke affected public attachment tokens, disable suspect CRM webhooks, or roll back the latest deploy when the event correlates to release timing.
4. Eradicate: patch missing validation, rotate leaked secrets, invalidate sessions, or update rate-limit thresholds with an issue linked to the incident.
5. Recover: re-enable integrations only after a clean replay test or provider verification check.
6. Notify: follow customer notification thresholds from legal/compliance once confirmed data access or service impact is known.

## Specific Playbooks

### Token Leak

- Rotate the leaked token or secret in the provider console and WA-AAS secret store.
- Revoke public attachment links or integration webhook secrets that may have been exposed.
- Search for successful requests using the leaked credential after first suspected exposure.
- Add a secret hygiene regression if the source was committed code, logs, webhook payloads, or diagnostics.

### Account Takeover

- Invalidate sessions for affected users.
- Review login, password reset, MFA, team role, billing, integration credential, and export events for the account.
- Freeze risky write paths for affected organizations if attacker activity is still active.
- Preserve source IP, user-agent, request ID, and route sequence.

### Webhook Abuse

- For inbound provider routes, compare verification-failure spikes against successful events for the same provider and route.
- Confirm stale, future-dated, malformed, and unsigned payloads are rejected in the relevant verifier tests.
- For CRM outbound webhooks, disable suspect webhook records, inspect endpoint history, and confirm blocked private/link-local/localhost destinations are not being dispatched.
- Rotate CRM webhook signing secrets if the destination may have exposed them.

### XSS or Active Content Upload

- Disable serving or previewing the affected attachment type if exploitation is ongoing.
- Query rejected upload events by detected content type and extension.
- Revoke public links for suspicious attachments.
- Add a regression covering the exact content sniffing, rendering, or CSP bypass that was observed.
