# Task 005: wire-auth-flow

## Goal

Wire shell/admin authentication and authorization through `services/App-Shell/identity`, including consistent admin failure responses and CSRF posture.

## Dependencies

- `services/App-Shell/identity`
- `apps/app-shell-app/src/lib/security/browser-mutation-protection.ts`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/security`

## Acceptance Criteria

- Admin routes return shared operator error envelopes for auth failures.
- Browser mutation protection is applied to admin mutations and documented for Wave 3.
- Session-derived access rules remain aligned between shell and promoted services.
