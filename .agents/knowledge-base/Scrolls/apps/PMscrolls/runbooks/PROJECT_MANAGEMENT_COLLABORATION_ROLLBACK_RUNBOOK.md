# Project Management Collaboration Rollback Runbook

Last updated: 2026-06-18

Scope: collaboration expansion foundation for whiteboards, mind maps, proofing and approvals, docs, Slack/Jira/Figma integrations, SLAs, and email-in.

## Rollback Decision

- Treat `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql` as forward-only Flyway state once applied to a shared environment.
- Do not drop collaboration tables in production without a verified backup, export, and written approval from the Project Management owner.
- If the rollout is not yet migrated in the target environment, remove the migration from the deploy branch and regenerate schema packs before deployment.
- If the migration has already applied, leave tables in place, disable route exposure, stop writes, and retain data for forensic review.

## Feature Exposure

- Current route state is internal in `apps/app-shell-app/contracts/projects/src/collaboration.ts`.
- Launch navigation excludes collaboration routes in `apps/project-management-app/src/app/navigation.ts`.
- Backend route catalog remains under `/backend/projects/collaboration`.
- There is no public launch feature flag yet; the rollback control is route-state/nav exclusion plus backend write access policy.

## Disable Writes

1. Keep the frontend routes internal and out of sidebar/header navigation.
2. In `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`, reject create/update/archive/restore routes if emergency write shutdown is required.
3. Keep `GET /backend/projects/collaboration` catalog available for diagnostics unless the session or entitlement layer is compromised.
4. Confirm `ProjectsAccessPolicy::requireWriteAccess` and `ProjectsAccessPolicy::requireManageAccess` still gate mutations.

## Database Containment

1. Verify applied migration state with Flyway history before taking action.
2. Snapshot affected tables before any manual SQL:
   - `project_collaboration_whiteboards`
   - `project_collaboration_whiteboard_elements`
   - `project_collaboration_whiteboard_connectors`
   - `project_collaboration_whiteboard_comments`
   - `project_collaboration_whiteboard_versions`
   - `project_collaboration_whiteboard_snapshots`
   - `project_collaboration_mind_maps`
   - `project_collaboration_mind_map_nodes`
   - `project_collaboration_mind_map_edges`
   - `project_collaboration_mind_map_comments`
   - `project_collaboration_mind_map_versions`
   - `project_collaboration_approval_requests`
   - `project_collaboration_approval_reviewers`
   - `project_collaboration_approval_versions`
   - `project_collaboration_approval_decisions`
   - `project_collaboration_approval_comments`
   - `project_collaboration_docs`
   - `project_collaboration_doc_templates`
   - `project_collaboration_doc_links`
   - `project_collaboration_integration_accounts`
   - `project_collaboration_integration_webhooks`
   - `project_collaboration_integration_sync_jobs`
   - `project_collaboration_external_object_links`
   - `project_collaboration_integration_sync_events`
   - `project_collaboration_sla_policies`
   - `project_collaboration_sla_clocks`
   - `project_collaboration_sla_clock_events`
   - `project_collaboration_inbound_emails`
   - `project_collaboration_inbound_email_attachments`
   - `project_collaboration_audit_events`
   - `project_collaboration_notification_events`
3. Prefer archival containment over destructive rollback:
   - Set route state to internal.
   - Stop mutation routes.
   - Preserve rows and audit tables.
4. If a destructive rollback is explicitly approved, drop dependent tables in reverse dependency order only after export verification and stakeholder signoff.

## Schema Pack Revert

1. Remove `3003_projects_140_collaboration_foundation.sql` from the generated pack only if the migration has not deployed to the target environment.
2. Re-run `bun run --cwd apps/project-management-app/src/app schema:postgres`.
3. Verify both mirrors:
   - `apps/project-management-app/db/postgres-schema`
   - `libraries/artifacts/schema-packs/projects/postgres-transition`
4. Re-run `bun test apps/project-management-app/src/app/projects-collaboration-schema.test.ts` and expect it to fail until the checklist is intentionally reverted.

## Runtime Verification After Rollback

- `bun test apps/app-shell-app/contracts/projects/src/index.test.ts`
- `bun run --cwd apps/app-shell-app/contracts/projects check-types`
- `bun test apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts`
- `./gradlew :compileKotlin` from `services/chat/chat-gateway`
- `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest`

## Open Items

- Add a dedicated runtime feature flag before public launch.
- Add live rollback probes once a staging environment has collaboration tables and authenticated sessions.
- Add endpoint-level API tests after existing chat-gateway test-source compile debt is cleared.
