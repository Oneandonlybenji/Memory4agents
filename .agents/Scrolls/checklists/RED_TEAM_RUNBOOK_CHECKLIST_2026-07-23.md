---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/red-team-runbook.md
source-basename: red-team-runbook.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15
queued-from: .agents/Scrolls/checklists-queue/RED_TEAM_RUNBOOK_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# RED_TEAM_RUNBOOK — execution checklist

Source report: `red-team-runbook.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/red-team-runbook.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS Defensive Red-Team Runbook — sections: Rules of Engagement; Evidence Standard; Scenario 1: Stored XSS and DOM Execution; Scenario 2: CSRF and Origin Protection; Scenario 3: Authorization and Tenant Isolation; Scenario 4: Public Token Flows; Scenario 5: Webhook Spoofing and Replay; Scenario 6: Upload and Attachment Abuse.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_AI_RED_TEAM_CHECKLIST.md` — 3/84 done (4%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/red-team-runbook.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Rules of Engagement

- [ ] Assess & close: Use test accounts, test workspaces, test documents, and test integration credentials.
- [ ] Assess & close: Do not run destructive tests against production.
- [ ] Assess & close: Do not attempt persistence, privilege retention, data exfiltration, or real credential theft.
- [ ] Assess & close: Stop testing if a payload reaches execution, cross-tenant data, or sensitive credentials; preserve evidence and report immediately.
- [ ] Assess & close: Keep all evidence redacted: no session cookies, CSRF values, reset tokens, invite tokens, signing tokens, API keys, or provider secrets.

### Phase 3 — Evidence Standard

- [ ] Assess & close: environment, timestamp, tester, app route, backend endpoint
- [ ] Assess & close: account role and organization/workspace context
- [ ] Assess & close: request method, path, headers used, and redacted body shape
- [ ] Assess & close: expected result and actual result
- [ ] Assess & close: logs or screenshots with secrets redacted
- [ ] Assess & close: severity, blast radius, and recommended fix

### Phase 4 — Scenario 1: Stored XSS and DOM Execution

- [ ] Assess & close: Blog/CMS rendering
- [ ] Assess & close: tracking pixel configuration
- [ ] Assess & close: CRM/script/deck/lead-magnet content fields
- [ ] Assess & close: any content rendered from imported Airtable/Postgres records
- [ ] Assess & close: Use inert marker strings that would be dangerous only if executed, such as HTML tags with fake event handlers and `javascript:` URLs.
- [ ] Assess & close: Confirm the marker is escaped, stripped, or rendered as text.
- [ ] Assess & close: Confirm no alert, network call, cookie read, DOM mutation, or CSP violation indicates execution.
- [ ] Assess & close: Content is sanitized or escaped.

### Phase 5 — Scenario 2: CSRF and Origin Protection

- [ ] Assess & close: CRM writes
- [ ] Assess & close: finance writes
- [ ] Assess & close: team role changes
- [ ] Assess & close: account/security changes
- [ ] Assess & close: integration credential changes
- [ ] Assess & close: From an unauthorized origin, attempt unsafe methods without a valid CSRF header.
- [ ] Assess & close: Repeat with mismatched CSRF header and cookie values.
- [ ] Assess & close: Repeat with a valid-looking CSRF token from a different session.

### Phase 6 — Scenario 3: Authorization and Tenant Isolation

- [ ] Assess & close: CRM records and webhooks
- [ ] Assess & close: documents and signing sessions
- [ ] Assess & close: team membership and role updates
- [ ] Assess & close: finance data and ingestion
- [ ] Assess & close: integration credentials
- [ ] Assess & close: Use two organizations and two workspaces.
- [ ] Assess & close: As a viewer/member, attempt write/admin endpoints.
- [ ] Assess & close: As a user from organization A, attempt to read or mutate object IDs from organization B.

### Phase 7 — Scenario 4: Public Token Flows

- [ ] Assess & close: team invite resolution
- [ ] Assess & close: public document signing
- [ ] Assess & close: public attachment downloads
- [ ] Assess & close: password reset and email verification
- [ ] Assess & close: finance ingestion token
- [ ] Assess & close: Try missing, malformed, expired, already-used, and random tokens.
- [ ] Assess & close: Try repeated invalid attempts to verify rate limiting and alerting.
- [ ] Assess & close: Try tokens in the wrong flow, such as invite token against signing routes.

### Phase 8 — Scenario 5: Webhook Spoofing and Replay

- [ ] Assess & close: Twilio, WhatsApp, Mailgun, Slack, Telegram, Teams, Discord
- [ ] Assess & close: Square, Authorize.net, Paddle, Sezzle, Whop
- [ ] Assess & close: Send a request with no signature/token.
- [ ] Assess & close: Send a request with malformed signature/token.
- [ ] Assess & close: Send a correctly shaped request with a stale timestamp where supported.
- [ ] Assess & close: Send an oversized body that should be rejected before expensive processing.
- [ ] Assess & close: For CRM outbound webhooks, configure a test endpoint that redirects to localhost or a private IP and confirm the redirect is not followed.
- [ ] Assess & close: For CRM outbound webhooks, return a very large response body and confirm only the configured response-byte cap is persisted.

### Phase 9 — Scenario 6: Upload and Attachment Abuse

- [ ] Assess & close: chat attachments
- [ ] Assess & close: creative uploads
- [ ] Assess & close: document assets
- [ ] Assess & close: Upload harmless files with misleading extension/content-type combinations.
- [ ] Assess & close: Upload files just under and over configured size limits.
- [ ] Assess & close: Attempt public download with missing/wrong token.
- [ ] Assess & close: Attempt public download using the storage key instead of the public bearer token.
- [ ] Assess & close: Attempt public download with an expired token and a revoked token.

### Phase 10 — Scenario 7: Secrets and Client Exposure

- [ ] Assess & close: frontend bundles
- [ ] Assess & close: Next API responses
- [ ] Assess & close: backend errors and logs
- [ ] Assess & close: Playwright traces and reports
- [ ] Assess & close: example env files and deployment scripts
- [ ] Assess & close: Search built client assets for known test secret markers.
- [ ] Assess & close: Trigger expected errors and inspect user-facing responses.
- [ ] Assess & close: Review logs for redaction of cookies, tokens, authorization headers, provider secrets, and reset links.

### Phase 11 — Scenario 8: Production Startup Guardrails

- [ ] Assess & close: CSRF signing secret
- [ ] Assess & close: secure session cookie flag
- [ ] Assess & close: integration secret encryption master key
- [ ] Assess & close: finance ingestion token
- [ ] Assess & close: provider webhook verification flags and signing secrets
- [ ] Assess & close: In staging with `prod` environment active, weaken one setting at a time.
- [ ] Assess & close: Try a short CSRF secret, the local-development CSRF secret, `auth.session.cookie-secure=false`, missing integration secret master key, disabled webhook verification, and enabled finance ingestion with a short token.
- [ ] Assess & close: For configured inbound webhook URLs, remove the matching signing secret and restart.

### Phase 12 — Finding: <short title>

- [ ] Assess & close: <redacted request/response summary>
- [ ] Assess & close: <screenshot/log reference>

### Phase 13 — Pre-Flight Checklist

- [ ] Assess & close: Test environment selected and approved.
- [ ] Assess & close: Test accounts created for owner/admin/member/viewer.
- [ ] Assess & close: Two organizations and two workspaces prepared.
- [ ] Assess & close: Seed data contains no real customer data.
- [ ] Assess & close: Logs and monitoring dashboards are accessible.
- [ ] Assess & close: Secret redaction rules are confirmed.
- [ ] Assess & close: Rollback contact is available.

### Phase 14 — Exit Checklist

- [ ] Assess & close: All created test data removed or marked as test data.
- [ ] Assess & close: Tokens and test credentials rotated or revoked.
- [ ] Assess & close: Findings filed with severity and owners.
- [ ] Assess & close: Regression tests proposed for every confirmed issue.
- [ ] Assess & close: Security docs updated if control behavior changed.

### Phase 15 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/red-team-runbook.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
