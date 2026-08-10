# Project Management Integration Credential Storage

## Scope

This runbook owns the credential-storage decision for the Project Management collaboration expansion. It applies to the first non-GitHub integrations in scope: Slack, Jira, and Figma.

## Decision

Integration credentials are App Shell/platform secret-owned. The Project Management app and collaboration tables store only a non-secret `secretRef` that points to the platform secret record.

Allowed integration account fields:

- `provider`: `slack`, `jira`, or `figma`.
- `externalWorkspaceId`: the Slack workspace, Jira site, or Figma team/project identity.
- `displayName`: user-facing connection label.
- `scopes`: granted non-secret scopes.
- `secretRef`: reference to the platform secret owner.
- `lastSyncAt`: last completed sync timestamp.
- `failureReason`: current non-secret failure reason.
- `metadata`: non-secret connection metadata only.

Tokens, refresh tokens, app secrets, webhook signing secrets, and OAuth codes must not be stored in browser storage, route state, frontend metadata, or `metadata_json`. The backend guard rejects `access_token` and `refresh_token` keys before integration metadata is written, and the database repeats that guard with a JSON check constraint.

## Runtime Rules

- Connect, OAuth callback, app-install, token refresh, disconnect, and rotation routes must terminate on backend routes.
- The browser may read connection state, scopes, last sync time, and failure reason.
- The browser must not receive `secretRef` unless a backend route explicitly needs to display reference state for administrators; it must never receive raw secret material.
- Disconnect must revoke or quarantine the platform secret before marking the integration disabled.
- Webhook verification must read signing material through the platform secret owner and persist only payload hashes or non-secret event metadata.
- Sync workers must resolve credentials through `secretRef` at execution time and avoid copying secrets into job payloads.

## Source Evidence

- Schema guard: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Backend guard: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationRepository.kt`
- Shared contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Read-only settings surface: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`

## Verification

- `bun test apps/project-management-app/src/app/projects-integration-credential-storage.test.ts`
- `bun test apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
