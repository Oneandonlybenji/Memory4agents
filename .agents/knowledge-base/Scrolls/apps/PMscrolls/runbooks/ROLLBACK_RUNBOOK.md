# Projects Rollback Runbook

This runbook covers rollback for Projects state and entity write issues during Full GA Wave 1.

## Trigger Conditions

- `/backend/projects/state` returns sustained `409`, `400`, or `5xx` responses for production users.
- Entity write endpoints under `/backend/projects` or `/backend/projects/tasks` fail after deploy.
- Native Postgres-backed reads unexpectedly stop returning `source="postgres-projects"` for scopes with saved project state.
- Users report missing tasks, duplicated projects, stale favorites, or failed task deletes.
- Launch smoke detects `offline-mock`, `lab-seed`, or `not-yet-implemented` sources in production.

## Immediate Containment

1. Stop promotion and keep the current production version pinned.
2. Disable new Projects write exposure at the shell or route flag layer if the failure affects all users.
3. Preserve the failing `updatedAt`, `baseUpdatedAt`, workspace id, user id, request path, and response body.
4. Do not replay writes until the conflict or schema cause is known.

## State Contract Rollback

Projects still uses the versioned state contract during backend cutover:

- Frontend writes must send `CURRENT_PROJECTS_STATE_VERSION`.
- The backend must reject unsupported versions instead of coercing unknown payloads.
- Conflict responses must return the server state and `updatedAt` so clients can recover without overwriting newer data.

Rollback steps:

1. Revert the frontend build to the last version that wrote the accepted state contract.
2. Keep the backend accepting the current version until all clients have drained.
3. If a backend migration caused the issue, restore the last good schema backup before replaying writes.
4. Re-run state normalization tests and the Projects launch readiness gate before re-enabling writes.

## Entity Write Rollback

Entity writes currently covered by Wave 1:

- `POST /backend/projects`
- `PUT /backend/projects/:projectId`
- `DELETE /backend/projects/:projectId`
- `POST /backend/projects/:projectId/favorite`
- `POST /backend/projects/tasks`
- `PUT /backend/projects/tasks/:taskId`
- `DELETE /backend/projects/tasks/:taskId`
- `POST /backend/projects/tasks/:taskId/comments`
- `DELETE /backend/projects/tasks/:taskId/comments/:commentId`
- `POST|PUT|DELETE /backend/projects/tasks/:taskId/subtasks/:subtaskId`
- `PUT /backend/projects/tasks/:taskId/dependencies`
- `POST /backend/projects/time-entries`
- `PUT /backend/projects/time-entries/:entryId`
- `DELETE /backend/projects/time-entries/:entryId`

The native entity tables are synchronized back into `/backend/projects/state` after each entity write. If native entity writes need to be disabled, keep `/backend/projects/state` available as the compatibility bridge for rollback and reconciliation.

Rollback steps:

1. Disable affected write UI paths while leaving read-only route access available.
   Removing workspace content edit/admin permissions or revoking `app.projects.access` from affected cohorts fails closed at the shell/backend boundary.
2. Validate whether failures are request-shape, auth/session, conflict, or backend persistence errors.
3. Revert the frontend writer if it changed payload shape.
4. Revert the backend handler or migration if persisted rows are invalid.
5. Reconcile affected workspaces from the latest valid state snapshot and confirm lazy native backfill does not reintroduce the bad rows.

## Verification Before Re-Enable

Run:

```bash
bun test apps/project-management/src/features/projects-entities/api.test.ts
bun run check:projects-launch-readiness
```

For a deployed staging target, also run:

```bash
bun run check:projects-launch-readiness -- \
  --base-url https://staging.example.com \
  --smoke-running \
  --e2e
```

Production can resume only after entity writes return live backend responses and smoke probes do not report fallback sources.
