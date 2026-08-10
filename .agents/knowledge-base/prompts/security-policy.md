# WA-AAS Security Policy

Last updated: 2026-06-06

This policy defines the minimum security standard for WA-AAS App Shell, backend services, app workspaces, data pipelines, workflows, and deployment automation. It is an internal implementation policy, not a public compliance claim or certification statement.

## Scope

- App Shell and public auth routes in `apps/app-shell-app`.
- Backend APIs and runtime services in `services/App-Shell/app-shell`.
- App workspaces, schema packs, generated contracts, and service-run tools that handle tenant, user, provider, billing, workflow, artifact, or operational data.
- GitHub Actions, dependency management, release gates, environment contracts, and deployment scripts.

## Control Baseline

### Authentication And MFA

- Protected routes must require an authenticated backend session or a signed service identity.
- Session claims must include the active user and, where tenant data is involved, active organization and workspace context.
- Password changes, account deletion, organization ownership transfer, integration secret changes, billing changes, and platform-admin actions require current-password confirmation or a short-lived step-up challenge.
- MFA is mandatory for platform-admin production access.
- MFA setup, factor changes, recovery-code rotation, and step-up failures must produce backend audit events.
- Public auth endpoints must be throttled, origin-checked, and tested through both App Shell proxy and backend failure paths.

### Session Management And CSRF

- Production session cookies must be Secure, HttpOnly, path `/`, and use host-only production names where supported.
- SameSite=Lax remains the default production session cookie setting for App Shell v0.1 so top-level auth, verification, and app-launch navigations keep working. Sensitive account/admin actions must rely on CSRF/origin checks plus current-password or step-up verification rather than changing the global session cookie to SameSite=Strict. Revisit this decision if production topology introduces cross-site auth flows or if admin/account surfaces can move to a separate Strict cookie.
- CSRF tokens must be signed and bound to the current session token.
- Unsafe browser mutations must validate Origin or equivalent browser fetch metadata.
- Localhost CSRF bypasses are allowed only for local development and must be rejected by production startup validation.
- Password-reset, email-verification, and other token-bearing URLs must not leak tokens through redirects, route metadata, return targets, browser history, or referrer headers.

### Access Control And Tenant Isolation

- Every protected route, API endpoint, service command, workflow activity, webhook admin path, and background job must map to an owner and an explicit permission or service identity.
- Platform-wide permissions such as `platform.admin` must not be inferred from tenant organization or workspace roles.
- App-launch access is not sufficient for data writes; write paths need action-level permission checks.
- Read/list paths must filter by tenant and ownership before search, pagination, joins, or aggregation.
- PostgreSQL tables that store tenant, workspace, user, artifact, workflow, webhook, chat, CRM, finance, project, creative, legal, product, or operational data must have row-level security or a documented global/public exception.
- Cross-tenant direct-object access must be covered by tests or live probes before production promotion.

### Secrets And Provider Credentials

- Real credentials must not be committed to source control.
- Frontend targets must not receive backend-only or provider-secret environment names.
- Production secrets must come from the approved deployment secret store, GitHub environment secrets, provider dashboards, or equivalent controlled stores.
- Stored integration secrets must be encrypted at rest with a configured master key and key version.
- Secret rotation must be rehearsed for auth signing secrets, integration secret master keys, provider credentials, webhook secrets, and finance ingestion tokens.
- Logs, artifacts, screenshots, and platform events must not include raw secrets, auth headers, session cookies, provider tokens, or raw credential material.

### Rate Limiting And Abuse Controls

- Identity flows must use durable throttles where lockout state must survive process restarts.
- General API, sensitive public, public-token, and webhook routes must use centralized rate-limit policies.
- Production API rate limits must use a shared store unless an emergency rollback explicitly allows process-local counters.
- Blocked traffic must emit operational events that include policy tier, route pattern, app id, key type, and blocked count without raw IPs or tokens.
- Bot-control decisions for signup, forgot-password, resend-confirmation, and verify-login-code must be revisited before high-volume public launch.

### Webhooks And Public Tokens

- Webhook endpoints must verify provider signatures, tokens, or equivalent provider authenticity controls.
- Live webhook providers must implement replay protection or timestamp freshness where the provider supports it.
- Public token routes must be rate-limited and scoped to the minimum resource required.
- Webhook verification failures must be observable and should be queryable without exposing provider secrets.

### Secure Configuration

- Production startup validation must reject local secrets, insecure cookies, disabled CSRF, dev-admin mode, test-account elevation, missing integration-secret encryption, disabled rate limits, and process-local rate-limit stores unless explicitly approved.
- Security headers must include CSP, `X-Content-Type-Options`, referrer policy, permissions policy, and HSTS for production.
- CSP report-only exceptions must be time-bound and recorded in release evidence.

### Supply Chain And CI

- Pull requests must run secret scanning, dependency review or audit, endpoint inventory, SAST, lint/type/build gates, and relevant app/backend tests.
- CodeQL or equivalent SAST must cover TypeScript/JavaScript and Java/Kotlin.
- Dependency update automation must run for GitHub Actions, Bun/npm, and Gradle ecosystems.
- High-severity dependency findings block pull requests. Critical security patches should be triaged the same business day and patched or mitigated within 24 hours. High-severity dependency patches should be patched or mitigated within 7 days unless a documented exception and owner-approved risk acceptance exist.
- Production release records should include SBOM, artifact provenance, and container image scan evidence before containers are promoted to production.
- Required-check manifests must stay aligned with workflow job names and branch-protection expectations.

### Observability And Incident Response

- Security-relevant failures must be observable: CSRF blocks, auth throttles, rate-limit blocks, webhook verification failures, step-up failures, admin actions, cross-tenant denials, and provider auth failures.
- Security dashboards must avoid raw IPs, secrets, auth headers, provider tokens, and session tokens.
- Incident drills must cover leaked session cookie, leaked provider credential, cross-tenant access bug, RLS policy regression, and webhook replay.

## OWASP ASVS v5 Mapping

| WA-AAS control area | ASVS v5 area | Required evidence |
| --- | --- | --- |
| Authentication and MFA | Authentication | Auth controller tests, MFA tests, step-up tests, account-security policy, audit events |
| Session management and CSRF | Session Management, CSRF | Cookie tests, CSRF filter tests, proxy tests, token URL stripping tests |
| Access control and tenant isolation | Access Control, Data Protection | Permission inventory, RBAC tests, cross-tenant denial probes, RLS migration/schema guard |
| Input and output handling | Validation, Sanitization and Encoding | Route/controller tests, schema validation, CSP, escaping and rendering tests |
| API and webhooks | API and Web Service | Webhook signature tests, replay tests, public-token throttling, endpoint inventory |
| Secure configuration | Configuration | Startup validator tests, env contract checks, production config evidence |
| Secrets and cryptography | Cryptography, Secrets Management | Secret scan, env probe, integration secret cipher tests, rotation drill evidence |
| Logging and monitoring | Logging and Error Handling | Platform events, security dashboards, redaction tests, runbooks |
| Supply chain and CI | Secure SDLC | CodeQL, gitleaks, dependency review, Bun audit, Gradle dependency submission, required-check manifest |

## Completion Rule

A security checklist item is complete only when code, configuration, tests, runtime probes, or documented operational evidence prove the control for the stated scope. Static source presence is not enough for live-data, cross-tenant, or production-readiness claims.
