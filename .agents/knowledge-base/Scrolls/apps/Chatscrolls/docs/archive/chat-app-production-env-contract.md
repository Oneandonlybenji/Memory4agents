# Chat App Production Env Contract

This document is the production source of truth for the chat app runtime contract.

Use it for production deploy wiring, secret setup, staging verification, and release review. Do not treat the checked-in `.env.integrations.example` files as the production contract. Those files are still useful as staging and testing starting points.

## Scope

This contract covers the production chat slice for:

- `/chat` base-path routing
- same-origin `/backend/*` API access
- shared auth cookie behavior between the shell and backend
- HTTPS requirements
- provider allowlisting for launch-visible integrations
- attachment storage and public attachment URLs
- Google Calendar OAuth redirect behavior

## Public Routing Contract

Production chat is a same-origin shell-mounted app.

- Public chat entry URL: `https://<primary-host>/chat`
- Public backend API root for browser code: `https://<primary-host>/backend/*`
- Public browser code must never call `http://localhost:8080` or another direct backend origin in production.
- The Vite chat app must be built and served with the `/chat/` base path.
- The public edge proxy must forward `/backend/*` to the Micronaut backend and everything else to the Next shell.

Current checked-in topology references:

- [ports-management.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/analysis/ports-management.md)
- [apps/app-shell-next/src/proxy.ts](/home/benjamin/workspace/WA-AAS/apps/app-shell-next/src/proxy.ts:10)
- [scripts/deploy/provision-vps.sh](/home/benjamin/workspace/WA-AAS/scripts/deploy/provision-vps.sh:62)

## Auth And Session Cookie Contract

The shell and backend both depend on the same `session` cookie.

- Cookie name: `session`
- Cookie path: `/`
- Cookie attributes in backend code today: `HttpOnly`, `SameSite=Lax`, `Path=/`
- The cookie must be sent on both `/chat/*` and `/backend/*` requests.
- Production chat must stay same-site with the backend. Do not split chat and backend across unrelated origins.
- The shell route guard must be able to read the `session` cookie and validate it through `/backend/session/check`.

Current checked-in auth references:

- [SessionCookieService.kt](/home/benjamin/workspace/WA-AAS/services/chat-gateway/src/main/kotlin/chat/gateway/auth/session/SessionCookieService.kt:10)
- [proxy.ts](/home/benjamin/workspace/WA-AAS/apps/app-shell-next/src/proxy.ts:31)

Operational rule:

- If production auth ever moves to a cross-origin deployment model, this contract is no longer valid and the cookie model must be redesigned before launch.

## HTTPS Contract

Production chat requires HTTPS at the public edge.

- `/chat` must be served over `https://`
- `/backend/*` must be served over `https://`
- Attachment public URLs must be HTTPS URLs
- OAuth redirect URIs must be HTTPS URLs
- External error sink URLs, if used, must be HTTPS URLs

Reason:

- The chat app runtime diagnostics already treat non-HTTPS production use as invalid because auth and realtime behavior depend on it.

Reference:

- [runtimeDiagnostics.ts](/home/benjamin/workspace/WA-AAS/apps/chat-app/src/app/utils/runtimeDiagnostics.ts:17)

## Frontend Production Contract

The chat frontend does not own a separate production API origin. It relies on same-origin routing through the shell and edge proxy.

Required production behavior:

- The app is reachable at `/chat`
- The app can call `/backend/chat-app`, `/backend/chat/bootstrap`, `/backend/chat/chats`, and `/backend/session/check` on the same origin
- The browser location must remain under `/chat`

Recommended production config:

- `VITE_CHAT_ERROR_REPORT_URL=/backend/chat/errors`
- `VITE_CHAT_SHOW_PLANNED_INTEGRATIONS=false`

Production gating rule for integration visibility:

- If the integrations surface is not part of the release, set `VITE_CHAT_INTEGRATIONS_ENABLED=false`
- If the integrations surface is part of the release, set `VITE_CHAT_INTEGRATIONS_ENABLED=true` and also set an explicit `VITE_CHAT_ENABLED_INTEGRATION_PROVIDERS` allowlist
- Do not leave `VITE_CHAT_ENABLED_INTEGRATION_PROVIDERS` unset in production when integrations are enabled
- Do not allow planned-only providers into the production UI

Example production-safe provider allowlists:

```env
# Minimal live chat only
VITE_CHAT_INTEGRATIONS_ENABLED=true
VITE_CHAT_SHOW_PLANNED_INTEGRATIONS=false
VITE_CHAT_ENABLED_INTEGRATION_PROVIDERS=ably
```

```env
# Chat plus approved messaging/calendar providers
VITE_CHAT_INTEGRATIONS_ENABLED=true
VITE_CHAT_SHOW_PLANNED_INTEGRATIONS=false
VITE_CHAT_ENABLED_INTEGRATION_PROVIDERS=ably,twilio,mailgun,whatsapp,telegram,google-calendar
```

## Backend Production Contract

These backend values are required or conditionally required for production chat.

### Required For Core Chat

- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `ABLY_API_KEY`
- `CHAT_ATTACHMENT_STORAGE_DIR`
- `CHAT_ATTACHMENT_PUBLIC_BASE_URL`

### Required When Google Calendar Is In Scope

- `GOOGLE_CALENDAR_CLIENT_ID`
- `GOOGLE_CALENDAR_CLIENT_SECRET`
- `GOOGLE_CALENDAR_REDIRECT_URI`
- `GOOGLE_CALENDAR_POST_CONNECT_REDIRECT_PATH=/chat`

### Required When Specific Messaging Providers Are In Scope

Set the provider-specific secrets and webhook URLs only for the providers in the approved release allowlist. Do not load broad provider config “just in case”.

References:

- [services/chat-gateway/.env.integrations.example](/home/benjamin/workspace/WA-AAS/services/chat-gateway/.env.integrations.example)
- [application.yml](/home/benjamin/workspace/WA-AAS/services/chat-gateway/src/main/resources/application.yml)
- [INTEGRATION_IMPLEMENTATION_MATRIX.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/chat-app-integration-implementation-matrix.md)

## Attachment Storage Contract

Attachment storage must be configured as part of the chat production cut.

- `CHAT_ATTACHMENT_STORAGE_DIR` must point to durable server-side storage available to the backend process
- `CHAT_ATTACHMENT_PUBLIC_BASE_URL` must resolve to the public chat host and attachment route, not a localhost URL
- The expected public pattern is:

```text
https://<primary-host>/backend/chat/attachments
```

- Attachment public URLs must stay routable from the same public host that serves `/chat`
- Do not point the attachment public base at a different origin unless that change is explicitly reviewed for auth, CORS, and link-sharing behavior

Reference:

- [application.yml](/home/benjamin/workspace/WA-AAS/services/chat-gateway/src/main/resources/application.yml:81)

## Google Calendar Redirect Contract

If Google Calendar OAuth is enabled for chat:

- `GOOGLE_CALENDAR_REDIRECT_URI` must point to the backend callback route on the same public host:

```text
https://<primary-host>/backend/google-calendar/oauth/callback
```

- `GOOGLE_CALENDAR_POST_CONNECT_REDIRECT_PATH` must be `/chat`
- The post-connect redirect must not fall back to CRM routes for the chat release

Reference:

- [services/chat-gateway/.env.integrations.example](/home/benjamin/workspace/WA-AAS/services/chat-gateway/.env.integrations.example:97)

## Production Verification Checklist

- [ ] `https://<primary-host>/chat` loads the chat app
- [ ] Browser requests from chat go to same-origin `/backend/*`
- [ ] `/backend/session/check` succeeds with the same `session` cookie used by the shell
- [ ] `/backend/chat-app` succeeds for an authenticated user
- [ ] `/backend/chat/bootstrap` succeeds for an authenticated user
- [ ] `/backend/chat/settings/integrations` shows only the approved providers for this release
- [ ] `VITE_CHAT_SHOW_PLANNED_INTEGRATIONS=false` in the deployed frontend config
- [ ] `VITE_CHAT_ENABLED_INTEGRATION_PROVIDERS` is explicitly set when integrations are enabled
- [ ] `CHAT_ATTACHMENT_PUBLIC_BASE_URL` resolves to the production host under `/backend/chat/attachments`
- [ ] Google Calendar OAuth, if enabled, returns users to `/chat`
- [ ] Public traffic is HTTPS-only

## Drift Rules

Any of these changes require this contract to be reviewed and updated in the same change:

- changing the public chat path away from `/chat`
- changing the public backend path away from `/backend`
- moving chat or backend to a different origin
- changing the session cookie path or same-site behavior
- changing the attachment public URL pattern
- changing Google Calendar post-connect redirect behavior
- expanding or shrinking the production-approved provider allowlist
