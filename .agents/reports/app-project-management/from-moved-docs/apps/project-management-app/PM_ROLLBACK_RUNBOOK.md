# Projects Rollback Runbook

This runbook covers rollback for Projects state persistence, entity writes, and production launch readiness.

## State Contract

- Treat `CURRENT_PROJECTS_STATE_VERSION` as the persisted Projects state contract.
- If a deploy changes the state shape, verify older payloads normalize before release.
- If state normalization fails after release, roll back the app and backend together so clients and persisted payloads agree.

## Entity Writes

- Verify `POST /backend/projects` creates a project without corrupting the full Projects state payload.
- Verify `PUT /backend/projects/:projectId` updates only the selected project and preserves related tasks.
- Verify `DELETE /backend/projects/tasks/:taskId` removes the task and leaves project metadata intact.

## Launch Checks

- Run `bun run check:projects-launch-readiness` before promoting a Projects build.
- Confirm production data comes from the live Projects backend, not `offline-mock`.
- Confirm fallback responses remain visibly degraded when the source is `not-yet-implemented`.
