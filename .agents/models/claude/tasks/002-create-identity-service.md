# Task 002: create-identity-service

## Goal

Define `services/App-Shell/identity` as the permission and session-resolution boundary used by shell/admin surfaces and promoted services.

## Dependencies

- `services/App-Shell/identity`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/security`
- `apps/app-shell-app/src/lib/workspaceAccess.ts`

## Acceptance Criteria

- Identity resolves session headers into a stable contract.
- Permission checks are reusable by shell-owned registries and admin routes.
- Access policies for promoted control-plane routes are documented and tested.
