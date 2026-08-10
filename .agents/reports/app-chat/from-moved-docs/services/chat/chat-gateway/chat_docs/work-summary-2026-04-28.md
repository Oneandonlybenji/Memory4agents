# WA-AAS Work Summary

Date: April 28, 2026

## Current Branch State

The `Sales_send` branch is 7 commits ahead of `main`.

The workspace also contains a large uncommitted stack:

- 100 tracked files changed
- 62 new untracked files

The main caveat is that a lot is implemented in the workspace, but it still needs cleanup, validation, and commits before it should be treated as release-ready.

## Complete Or Mostly Complete

### App Shell And Deploy Foundation

- Added Cloudflare for SaaS and Linode deployment documentation.
- Added or updated Caddy ingress templates.
- Expanded VPS provisioning helpers.
- Split backend and frontend systemd environment examples.
- Added a secret rotation runbook.

### Checkout Consolidation

- Provider-specific Next.js checkout routes now proxy into backend checkout handling.
- This reduces duplicated provider logic across Authorize.Net, Paddle, Sezzle, Square, and Whop routes.

### Security Foundation

- Added security hardening docs, attack-surface review, backend route permission matrix, and defensive red-team runbook.
- Added backend password policy enforcement.
- Improved API rate-limit handling.
- Added client IP resolution support.
- Added pixel event request validation.
- Added CRM webhook endpoint guard coverage.
- Improved provider webhook verification tests.
- Added production startup validation for unsafe secret defaults.
- Added chat integration secret encryption and backfill support.

### Workflow And Scheduling Foundation

- Added platform event to workflow outbox bridge.
- Added Temporal platform event command handler.
- Added dynamic platform event workflow support.
- Added scheduled job registry.
- Added scheduled job run logging and migration.
- Added an ops dead-letter summary workflow path.

### Creative App Event Readiness

- Added Creative domain event contracts.
- Added event emitters for campaigns, assets, approval actions, launch requests, and report exports.

### Project Management Automation Surface

- Added `/projects/automation`.
- Added scheduled job pass tracking, job status visibility, and next-action display.

### E2E Coverage Expansion

- Added Playwright configs and specs for:
  - App shell
  - Chat
  - Creative asset creation
  - Sandbox
- Added an all-suite E2E runner.

## In Progress

### Branch Cleanup And Release Packaging

- The working tree still needs cleanup, validation, and commits.
- The current workspace should not be treated as release-ready until tests pass and the changes are organized.

### P0 Browser Execution And XSS Hardening

Partially addressed:

- Pixel IDs are validated.
- Backend tracking input is constrained.

Still needed:

- Full sanitized rendering for user/CMS/config-controlled content.
- Stricter CSP rollout.
- Browser execution/XSS fixture tests.

### Backend Authorization Matrix

Complete as documentation, but not fully complete as enforcement coverage.

Still needed:

- Negative authorization tests for viewer/member users against write/admin routes.
- Cross-tenant object ID tests across CRM, documents, team, billing, finance, integrations, and creative surfaces.

### Product Workflows

The workflow infrastructure is in place, but most product-facing workflows are still roadmap items.

Not yet complete:

- Finance approval SLA workflow.
- Chat missed-response recovery workflow.
- CRM follow-up and scheduling workflows.
- Project due-date/SLA reminder workflows.
- Creative review and launch-readiness workflows.

### Scheduled Scanners

The scheduled job registry exists, but most planned scanners are not implemented.

Still planned:

- Integration freshness scan.
- Webhook verification scan.
- Daily digest enqueue.
- Stalled work hourly scan.
- Auth artifact cleanup.
- Session cleanup.
- Platform event volume summary.

### Dead-Letter Summary

- The dead-letter summary workflow path is partially implemented.
- It is disabled by default.
- It still needs operator visibility and staging validation.

### Production Deploy Readiness

Still needed:

- Real production environment wiring.
- Secret rotation.
- Live smoke checks.
- Cloudflare and Linode validation.
- Release and rollback checklist.

## Six-Week Roadmap

### Week 1: Stabilize The Current Branch

- Split the working tree into sensible commits.
- Run backend tests, frontend checks, and E2E smoke suites.
- Fix regressions.
- Merge the security and workflow foundation once validated.

### Week 2: Finish P0 Security

- Close remaining XSS and browser-execution risks.
- Add sanitizer and CSP tests.
- Finish public and token-auth endpoint rate-limit coverage.
- Verify secrets are never logged or returned in client-visible errors.

### Week 3: Complete Authorization Hardening

- Convert the backend permission matrix into automated tests.
- Add negative tests for admin/write routes.
- Add viewer/member restrictions.
- Add cross-tenant read/write tests.

### Week 4: Ship The First User-Visible Workflow

- Validate the platform event outbox path in staging.
- Enable dead-letter summary safely.
- Implement the first high-value workflow, likely one of:
  - Finance approval SLA
  - Chat missed-response recovery

### Week 5: Build Scheduled Scanners

- Add integration freshness scanning.
- Add webhook verification scanning.
- Add auth/session cleanup jobs.
- Add the first daily digest enqueue path.
- Ensure each scanner has run logs, dedupe, and alert thresholds.

### Week 6: Production Readiness

- Run full app E2E suites.
- Run backend test coverage.
- Run deploy smoke tests.
- Complete secret rotation.
- Validate Cloudflare and Linode setup.
- Prepare a release checklist with known risks and rollback steps.

## Practical Next Step

Before building more features, the next best move is to stabilize and commit the current workspace. The codebase has enough new infrastructure in flight that validation and packaging should come before expanding the roadmap further.
