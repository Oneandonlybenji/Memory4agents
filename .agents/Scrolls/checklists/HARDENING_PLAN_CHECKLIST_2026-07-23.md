---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/hardening-plan.md
source-basename: hardening-plan.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10
queued-from: .agents/Scrolls/checklists-queue/HARDENING_PLAN_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# HARDENING_PLAN — execution checklist

Source report: `hardening-plan.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/hardening-plan.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS Security Hardening Plan — sections: P0: Fix Stored XSS and Browser Execution Risk; P0: Harden Public and Token-Auth Endpoints; P1: Complete Authorization Matrix; P1: Inbound and Outbound Webhook Controls; P1: Upload and Download Safety; P2: Secret Hygiene and Supply Chain; P2: Monitoring and Incident Readiness; Implementation Order.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/hardening-plan.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — P0: Fix Stored XSS and Browser Execution Risk

- [ ] Assess & close: Replace `dangerouslySetInnerHTML` usage for blog/CMS content with a sanitized renderer or Markdown pipeline.
- [ ] Assess & close: Change pixel tracking from arbitrary script injection to provider-specific loaders that accept only validated pixel/container IDs.
- [ ] Assess & close: Add tests that render harmless XSS marker strings and assert they appear as text or are removed.
- [ ] Assess & close: Move production CSP away from `'unsafe-inline'` by using nonces/hashes for known inline scripts.
- [ ] Assess & close: No user/CMS/config-controlled string can become executable HTML or JavaScript.
- [ ] Assess & close: CSP report volume is monitored before enforcing stricter policy.
- [ ] Assess & close: Security test fixtures cover HTML tags, event handlers, `javascript:` URLs, SVG payloads, and malformed markup.

### Phase 3 — P0: Harden Public and Token-Auth Endpoints

- [ ] Assess & close: Add per-endpoint rate limits for:
- [ ] Assess & close: `/backend/auth/login`
- [ ] Assess & close: `/backend/auth/signup`
- [ ] Assess & close: `/backend/auth/forgot-password`
- [ ] Assess & close: `/backend/auth/reset-password`
- [ ] Assess & close: `/backend/auth/verify-login-code`
- [ ] Assess & close: `/backend/team/invitations/resolve`
- [ ] Assess & close: `/backend/crm/documents/signing/session/**`

### Phase 4 — P1: Complete Authorization Matrix

- [ ] Assess & close: Generate or maintain a table of every `@Controller` route under `/backend/**`.
- [ ] Assess & close: For each route, document:
- [ ] Assess & close: auth mode: anonymous, public token, provider webhook, authenticated session, service token
- [ ] Assess & close: required organization/workspace context
- [ ] Assess & close: required permission
- [ ] Assess & close: tenant-scoping field
- [ ] Assess & close: audit event
- [ ] Assess & close: Add negative tests for viewer/member users against write/admin routes.

### Phase 5 — P1: Inbound and Outbound Webhook Controls

- [ ] Assess & close: Fail closed when webhook secrets are blank in production.
- [ ] Assess & close: Enforce timestamp replay windows for providers that supply timestamps.
- [ ] Assess & close: Add exact raw-body signature tests for each provider.
- [ ] Assess & close: For CRM outbound webhooks, validate destination URLs:
- [ ] Assess & close: `https` only
- [ ] Assess & close: deny localhost, loopback, link-local, private ranges, metadata IPs, and bare IPs unless explicitly allowlisted
- [ ] Assess & close: resolve DNS at send time and re-check resolved IPs
- [ ] Assess & close: cap request and response sizes

### Phase 6 — P1: Upload and Download Safety

- [ ] Assess & close: Enforce server-side MIME sniffing and file extension allowlists.
- [ ] Assess & close: Serve untrusted files with `Content-Disposition: attachment`.
- [ ] Assess & close: Add `X-Content-Type-Options: nosniff` to attachment responses.
- [ ] Assess & close: Prefer short-lived signed URLs over permanent public download tokens.
- [ ] Assess & close: Add upload quotas by user, workspace, and time window.
- [ ] Assess & close: Add malware scanning for production storage.
- [ ] Assess & close: HTML/SVG/script uploads cannot execute when opened from the app origin.
- [ ] Assess & close: Oversized and disallowed uploads fail before persistence.

### Phase 7 — P2: Secret Hygiene and Supply Chain

- [ ] Assess & close: Add CI secret scanning for committed files and generated artifacts.
- [ ] Assess & close: Add dependency vulnerability scanning for Bun/npm and Gradle dependencies.
- [ ] Assess & close: Keep local `.env`, traces, reports, build outputs, and tool caches ignored at repo root.
- [ ] Assess & close: Rotate any secret that appears in shell commands, logs, chat transcripts, Playwright traces, or checked-in examples.
- [ ] Assess & close: Add a production startup check that refuses weak defaults such as development CSRF signing secrets or blank webhook secrets when related features are enabled.
- [ ] Assess & close: CI blocks high-confidence secrets.
- [ ] Assess & close: Production deploy fails fast on unsafe security defaults.
- [ ] Assess & close: Dependency scan results are triaged on a regular cadence.

### Phase 8 — P2: Monitoring and Incident Readiness

- [ ] Assess & close: Alert on CSRF blocks by reason, rate-limit spikes, invalid public tokens, repeated webhook verification failures, and cross-tenant authorization failures.
- [ ] Assess & close: Add dashboards for auth failures, password reset volume, signup volume, upload volume, finance ingestion writes, and webhook delivery failures.
- [ ] Assess & close: Document credential rotation steps for each integration.
- [ ] Assess & close: Maintain a breach checklist with owners, evidence preservation, revocation steps, and customer notification thresholds.
- [ ] Assess & close: Security events can be traced by request ID without exposing secrets.
- [ ] Assess & close: On-call has a runbook for token leak, account takeover, webhook abuse, and XSS.
- [ ] Assess & close: Added redacted platform events for public attachment token denials and provider webhook verification failures.
- [ ] Assess & close: Organization security insights can now classify public/token-auth failures, finance ingestion denials, and webhook verification failures when those events are organization-scoped.

### Phase 9 — Implementation Order

- [ ] Assess & close: Add tests around current XSS sinks and public/token endpoints.
- [ ] Assess & close: Patch XSS sinks and upload serving behavior.
- [ ] Assess & close: Add route-permission matrix and negative authorization test suite.
- [ ] Assess & close: Add webhook destination validation and provider replay tests.
- [ ] Assess & close: Add CI secret/dependency scanning and production startup checks.
- [ ] Assess & close: Add security dashboards and incident runbooks.

### Phase 10 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/hardening-plan.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
