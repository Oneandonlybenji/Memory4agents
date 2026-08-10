# Browser Mutation Inventory

## Shared Browser Mutation Clients

These are the standardized browser-side mutation entrypoints:

- `apps/app-shell-app/src/lib/api/micronaut.ts`
  - shell browser requests to same-origin `/backend/...`
- `packages/libraries/platform/static-server/src/lib/api.ts`
  - subapp browser requests to same-origin `/backend/...`
- `packages/libraries/platform/app-shell/src/platform-events/runtime.ts`
  - browser event writes to `/backend/platform-events`

## Shell API Mutation Routes In Enforce Scope

These `POST` routes now run through enforcing browser mutation validation in `apps/app-shell-app/src/lib/security/browser-mutation-protection.ts`:

- `apps/app-shell-app/src/app/api/auth/login/control_plane_route.ts`
- `apps/app-shell-app/src/app/api/square/checkout/control_plane_route.ts`
- `apps/app-shell-app/src/app/api/paddle/checkout/control_plane_route.ts`
- `apps/app-shell-app/src/app/api/whop/checkout/control_plane_route.ts`
- `apps/app-shell-app/src/app/api/sezzle/checkout/control_plane_route.ts`
- `apps/app-shell-app/src/app/api/authorizenet/checkout/control_plane_route.ts`
- `apps/app-shell-app/src/app/api/openai/chat-plugin/tools/control_plane_route.ts`
- `apps/app-shell-app/src/app/api/gemini/chat-plugin/tools/control_plane_route.ts`
- `apps/app-shell-app/src/app/api/claude/chat-plugin/tools/control_plane_route.ts`
- `apps/app-shell-app/src/app/api/openai/chat-plugin/integrations/manual-sync/control_plane_route.ts`
- `apps/app-shell-app/src/app/api/openai/chat-plugin/integrations/[providerId]/credentials/control_plane_route.ts`
- `apps/app-shell-app/src/app/api/openai/chat-plugin/integrations/[providerId]/credentials/delete/control_plane_route.ts`
- `apps/app-shell-app/src/app/api/openai/chat-plugin/chats/[chatId]/state/control_plane_route.ts`
- `apps/app-shell-app/src/app/api/openai/chat-plugin/chats/[chatId]/send/control_plane_route.ts`

## Explicit Exceptions

- `apps/app-shell-app/src/app/api/csp-report/control_plane_route.ts`
  - intentionally excluded because it is a reporting sink, not a user-driven authenticated mutation

## Canonical Origin Source

Allowed browser origins are now derived from:

- `scripts/config/ports.mjs`
  - `PUBLIC_APP_ORIGIN`
  - `getShellOrigin(...)`
  - `getSubAppOrigin(...)`
  - `getAllowedBrowserOrigins()`

## Current Backend Enforcement

- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionFilter.kt`
  - enforces origin and CSRF validation on authenticated unsafe `/backend/**` requests
  - now emits structured rejection headers and logs blocked request reasons

## Operational Notes

- Browser-authenticated mutations now assume only:
  - `__Host-session`
  - `__Host-wa_aas_csrf`
- Session refresh and auth responses actively clear stale legacy cookies:
  - `session`
  - `wa_aas_csrf`
- Reverse proxies must forward correct:
  - `Host`
  - `X-Forwarded-Host`
  - `X-Forwarded-Proto`
