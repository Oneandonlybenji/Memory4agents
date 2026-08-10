# Backend Route Permission Matrix

Date: 2026-04-28

This matrix documents the intended auth mode for `/backend/**` route families. It should be kept in sync when controllers are added or route permissions change.

## Auth Modes

- `anonymous`: no session required; must have strict rate limits and generic errors.
- `public-token`: no session required; requires a high-entropy token, expiry where applicable, redacted logs, and sensitive-flow rate limits.
- `provider-webhook`: no user session; requires provider signature or shared webhook secret validation.
- `session`: requires `__Host-session` through `@SessionTokenValue` and `AuthenticatedSessionResolver`.
- `session+permission`: requires session plus an explicit organization/workspace permission check.
- `service-token`: no browser session; requires a configured service token header.

## Matrix

| Route family | Methods | Auth mode | Required control |
| --- | --- | --- | --- |
| `/backend/auth/login` | `POST` | `anonymous` | Login throttle plus sensitive-flow rate limit |
| `/backend/auth/signup` | `POST` | `anonymous` | Sensitive-flow rate limit, server password policy |
| `/backend/auth/forgot-password` | `POST` | `anonymous` | Generic success, sensitive-flow rate limit |
| `/backend/auth/reset-password` | `POST` | `public-token` | Hashed reset token, expiry, sensitive-flow rate limit, server password policy |
| `/backend/auth/verify-login-code` | `POST` | `public-token` | Challenge throttle plus sensitive-flow rate limit |
| `/backend/auth/verify-email` | `POST` | `public-token` | Hashed verification token, expiry, sensitive-flow rate limit |
| `/backend/auth/change-password` | `POST` | `session` | Current password confirmation, CSRF, server password policy |
| `/backend/auth/deactivate-account` | `POST` | `session` | Current password confirmation, CSRF |
| `/backend/auth/delete-account` | `POST` | `session` | Current password confirmation, CSRF |
| `/backend/session/**` | `GET`, `PUT`, `POST` | `session` | Current-user session scope, CSRF for unsafe methods |
| `/backend/user-preferences/**` | `GET`, `PUT` | `session` | Current-user session scope, CSRF for unsafe methods |
| `/backend/profile/onboarding/**` | `GET`, `POST` | `session` | Current-user session scope, CSRF for unsafe methods |
| `/backend/projects` read routes | `GET` | `session` | Active organization/workspace scope |
| `/backend/projects` write routes | `POST`, `PUT` | `session` | Active organization/workspace scope, CSRF for unsafe methods, server entity validation |
| `/backend/projects/*/favorite` | `POST` | `session` | Active organization/workspace scope, CSRF, boolean favorite payload validation |
| `/backend/projects/tasks` write routes | `POST`, `PUT`, `DELETE` | `session` | Active organization/workspace scope, CSRF for unsafe methods, task/project reference validation |
| `/backend/projects/state` | `GET`, `PUT` | `session` | Active organization/workspace scope, CSRF for `PUT`, payload version and enum validation |
| `/backend/projects/summary` | `GET` | `session` | Active organization/workspace scope |
| `/backend/team/overview` | `GET` | `session` | Active organization/workspace scope |
| `/backend/team/invitations/resolve` | `GET` | `public-token` | Hashed invite token, expiry, sensitive-flow rate limit |
| `/backend/team/invitations` | `POST` | `session+permission` | `membership:manage` or `workspace:members` |
| `/backend/team/*/role` | `PUT` | `session+permission` | `membership:manage` or `workspace:members` |
| `/backend/crm` read routes | `GET` | `session+permission` | CRM read access and organization/workspace scoping |
| `/backend/crm` write routes | `POST`, `PUT`, `DELETE` | `session+permission` | CRM write access and organization/workspace scoping |
| `/backend/crm/webhooks/**` management routes | `GET`, `POST`, `PUT`, `DELETE` | `session+permission` | CRM webhook admin access, outbound endpoint guard |
| `/backend/crm/webhooks/**/test` | `POST` | `session+permission` | CRM webhook admin access, outbound endpoint guard, CSRF |
| `/backend/crm/webhooks/**/redrive` | `POST` | `session+permission` | CRM webhook admin access, delivery ownership scope |
| `/backend/crm/forms/**` | `PUT`, `POST`, `DELETE` | `session+permission` | CRM write access and active organization/workspace scope |
| `/backend/crm/documents` authenticated routes | `GET`, `POST` | `session` | Active organization/workspace scope |
| `/backend/crm/documents/signing/session/**` | `GET`, `POST` | `public-token` | Hashed signing token, expiry/challenge state, sensitive-flow rate limit |
| `/backend/chat/**` | `GET`, `POST` | `session` | User/chat membership scope, CSRF for unsafe methods |
| `/backend/chat/attachments/*/download` | `GET` | `session` | Uploader/chat participant scope |
| `/backend/chat/attachments/*/public-download` | `GET` | `public-token` | Storage token, sensitive-flow rate limit, safe content disposition |
| `/backend/chat/attachments/*/public-link/revoke` | `POST` | `session` | Uploader can revoke active public link |
| `/backend/chat/settings/integrations/**` | `GET`, `POST` | `session+permission` | Integration owner scope validation |
| `/backend/artifacts` | `POST` | `session+permission` | Operator write access; artifact refs and content validated before persistence |
| `/backend/artifacts/**` | `GET` | `session+permission` | Operator read access plus organization/workspace artifact scope |
| `/backend/finance` read routes | `GET` | `session+permission` | Finance view access and organization/workspace scoping |
| `/backend/finance` write routes | `POST`, `PUT` | `session+permission` | Finance write/ingest access and CSRF |
| `/backend/finance/snapshot` with `X-Finance-Ingest-Token` | `PUT` | `service-token` | Constant-time service token check, sensitive-flow rate limit |
| `/backend/organization-billing/**` | `GET`, `POST` | `session+permission` | Billing view/admin permission |
| `/backend/organization-admin/**` | `GET`, `POST` | `session+permission` | Organization update or membership management permission |
| `/backend/company-settings/**` | `GET`, `POST`, `PUT`, `DELETE` | `session+permission` | Organization/workspace settings permission |
| `/backend/front-end/public/**` | `GET` | `anonymous` | Published previews only; custom-domain lookup requires active verified hostname binding |
| `/backend/service-runs/status` and `/recent` | `GET` | `session+permission` | Operator read access |
| `/backend/service-runs/outcomes` | `GET` | `session+permission` | Operator read access |
| `/backend/service-runs/*/retry` | `POST` | `session+permission` | Operator write access plus run scope |
| `/backend/scheduled-jobs/**` | `GET` | `session+permission` | Operator read access |
| `/backend/workflows/outbox/**` read routes | `GET` | `session+permission` | Operator read access |
| `/backend/workflows/outbox/*/retry` | `POST` | `session+permission` | Operator write access |
| `/backend/operations/dead-letter-summary/**` | `GET` | `session+permission` | Operator read access |
| `/backend/integrations/health` | `GET` | `session+permission` | Operator read access |
| `/backend/google-calendar/**` | `GET`, `POST` | `session` | OAuth state/connection owner scope, CSRF for unsafe methods |
| `/backend/tracking/robots.txt` | `GET` | `anonymous` | Read-only |
| `/backend/tracking/pixel/performance` | `GET` | `anonymous` | Read-only diagnostics; no sensitive data |
| `/backend/tracking/pixel/events` | `POST` | `anonymous` | Sensitive-flow rate limit, body size/content validation |
| `/backend/platform-events/strategy` | `GET` | `session` | Current workspace/session context |
| `/backend/memory/**` | `POST`, `DELETE` | `session` | Current user/session memory scope, CSRF |
| `/backend/mailgun/webhooks/**` | `POST` | `provider-webhook` | Mailgun signature validation and recipient-domain owner mapping |
| Payment provider webhook routes | `POST` | `provider-webhook` | Provider signature verification and replay controls where supported |
| Messaging provider inbound webhook routes | `POST`, `GET` | `provider-webhook` | Provider signature/shared-token validation and owner mapping |
| Social posting routes | `POST` | `session+permission` | Integration owner scope and provider credential scope |
| `/backend/airtable/**` | `GET`, `POST` | disabled | Returns `410 Gone`; keep disabled unless a new auth plan is defined |

## Required Follow-Up Tests

- Viewer/member users cannot call CRM, webhook, team, billing, finance, company-settings, or integration admin write routes.
- Cross-tenant object IDs return `403` or `404`.
- Public-token routes are rate limited by client address before expensive token lookup work.
- Provider-webhook routes fail closed when signatures or configured secrets are missing.
- Disabled Airtable sync routes stay disabled in production.

## Known Gaps To Close

- Tracking pixel event ingestion still needs explicit body-size and schema validation tests.
- The matrix is maintained as documentation; a future quality script should generate route inventory drift from controller annotations.
