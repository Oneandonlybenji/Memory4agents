# Project Management Codebase Task Collaboration — Design & Decision (2026-07-22)

**Status:** Accepted, implementation in progress  
**Owners:** Project Management / operations-team  
**Relates to:** [Codebase task collaboration database checklist](../checklists/PROJECT_MANAGEMENT_CODEBASE_TASK_COLLABORATION_DATABASE_CHECKLIST_2026-07-22.md)

## Problem

The Project Management Scrolls surface can enumerate canonical Markdown checklist rows and calculate repository-wide statistics, but its task projection is read-only. Teammates need shared assignment, workflow, comments, conflict handling, and live refresh without turning the app into a competing editor for repo-owned checklists.

## Decision

Use a two-owner model:

- Repo Markdown owns the task definition: source root, document path, section, text, checkbox marker/status, scope, priority hint, and source timestamp.
- PostgreSQL owns organization-and-workspace-scoped collaboration: workflow override, assignee, comments, optimistic version, activity, sync watermark, and collaboration statistics.

The effective status is `workflow_status ?? source_status`. A task follows its Markdown checkbox until a teammate explicitly changes its shared workflow status. The app never writes Markdown.

## Task identity and source sync

Each extracted row gets a deterministic `st_` task key from source root, path, section, normalized task text, and duplicate occurrence. Line number is retained for navigation but excluded from identity, so unrelated inserted lines do not orphan collaboration state.

On a new source revision, the backend performs one transaction:

1. mark the workspace's existing imported work items archived;
2. batch upsert the current canonical task set and clear `archived_at` for matches;
3. preserve workflow overrides, assignees, comments, versions, and activity;
4. update the workspace sync watermark.

Rows that disappear from Markdown remain archived for auditability. They are never silently deleted by source sync.

## Tenant and authorization model

Collaboration requires both an active organization and workspace. All tenant and actor identifiers come from `AuthenticatedSession`; clients cannot submit them.

Every collaboration table has organization and workspace columns, foreign keys, `ENABLE ROW LEVEL SECURITY`, `FORCE ROW LEVEL SECURITY`, and a strict policy requiring both current tenant values (except the platform-admin escape hatch). Reads require Projects read access. Status changes, claims/releases, and comments require Projects write access.

Assignment is deliberately `me` or `unassigned` in this slice. That prevents a caller from injecting another user's ID and still supports safe team coordination. Arbitrary teammate assignment can be added later with membership validation.

## Concurrency and realtime

Task status/assignment updates carry `expectedVersion`. PostgreSQL locks the row, rejects stale versions with `409`, increments the version on success, writes an activity event, and publishes `projects.scrolls-task.updated` to the existing workspace-scoped Projects channel. The app refreshes the shared task index after local mutations and remote events.

Comments are capped at 4,000 characters, stored with the session-derived author, recorded in activity, and returned in chronological order with a bounded 200-comment read.

## Fallback and proof boundaries

The static generated task index remains a read-only fallback. It cannot expose collaboration controls and must say why collaboration is unavailable. Source/test proof, migration/database proof, authenticated API proof, realtime proof, and multi-user browser proof remain separate lanes; one does not imply another.

## Rejected alternatives

- Rewriting Markdown checkboxes from the browser: rejected because it bypasses code review and creates two unsafe Git writers.
- Copying tasks into the existing product task table: rejected because codebase checklist identity and source sync have different lifecycle semantics.
- Client-provided organization, workspace, actor, or arbitrary assignee IDs: rejected because those fields cross the tenant trust boundary.
- Deleting work items missing from the latest import: rejected because it destroys discussions and activity evidence during checklist refactors.
