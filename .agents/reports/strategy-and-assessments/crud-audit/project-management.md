# Project-Management App — UI-to-DB CRUD Audit

Generated 2026-06-26. Source of truth: `apps/project-management-app/db/postgres-schema/` (schema + `schema-catalog.md`), backend `services/project-management/project-mangement-service/projects/**`, frontend `apps/project-management-app/src/**`, plus the Airtable read path in `services/chat/chat-gateway/.../airtable/frontend/PersonalAirtableProjectsRepository.kt`.

## Summary

The schema owns **44 tables** (the catalog's "~88" estimate was high; 44 distinct `CREATE TABLE` across the 8 migration files, mirrored 1:1 in the `_999` schema pack). Only a minority are wired UI-to-DB. The live surfaces are: the `projects_state` JSON blob (the real workhorse — almost the entire native projects/tasks/sprints model is persisted inside `state_json`, not in dedicated tables), the 6 "parent" collaboration aggregates (whiteboards, mind_maps, approval_requests, docs, integration_accounts, sla_policies), and the templates/saved-views feature. **Every collaboration "child"/detail table (25 of the 33 collaboration tables) is an orphan** — defined in SQL but never read or written by any Kotlin repository; the collaboration repository stores each aggregate's children (whiteboard elements, mind-map nodes, approval reviewers, SLA clocks, etc.) as JSON inside the parent row instead. There are **no hard `DELETE FROM` statements against any in-scope table** — collaboration deletes are soft (archive/restore status flips), and the only physical deletes in the service hit dynamic `$tableName` native tables that are out of scope. The `personal_airtable.*` tables are populated by the external Airtable→Postgres sync agent (no UI writer); only `personal_airtable.tasks` is read back into the UI (via chat-gateway). `scrolls_markdown_documents` is a pure orphan.

Counts: **10 full UI-to-DB · 4 read-only (UI reads / backend|sync writes) · 4 backend-only (no UI) · 26 orphan**.

## CRUD Matrix

Legend: ✅ full UI-to-DB · 🟡 backend-only · ❌ none. C/R/U/D columns: ✅ present & UI-reachable, 🟡 backend/sync/worker only, soft = soft-delete (status flip, no physical row delete), ❌ none.

| Table | C | R | U | D | Class | Notes |
|---|---|---|---|---|---|---|
| projects_state | ✅ | ✅ | ✅ | ❌ | ✅ | Core JSON state store. `ProjectsStateController` `@Get`/`@Put` → `ProjectsStateRepository` upsert (8 INSERT / 6 SELECT). Holds the entire native projects/tasks/sprints/comments model in `state_json`. No delete path. App calls `/backend/projects/state`. |
| personal_airtable.base_tables | 🟡 | ❌ | 🟡 | ❌ | 🟡 | Airtable→Postgres sync metadata. Written only by the external sync agent; no service or UI read. |
| personal_airtable.base_fields | 🟡 | ❌ | 🟡 | ❌ | 🟡 | Same as base_tables — sync-populated field catalog, no UI surface. |
| personal_airtable.tasks | 🟡 | ✅ | 🟡 | ❌ | 🟡 | Written by Airtable sync; **read** into the PM UI via chat-gateway `PersonalAirtableProjectsRepository` (`SELECT FROM personal_airtable.tasks`). No UI writer. |
| project_management.scrolls_markdown_documents | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan — zero references in any `.kt`/`.ts` outside the schema files. Scrolls content actually lives in `projects_state`/native scrolls_approvals. |
| project_collaboration_whiteboards | ✅ | ✅ | ✅ | soft | ✅ | `ProjectsCollaborationRepository` create/update + `selectSql` list/get; archive/restore = soft-delete. App calls `/collaboration/whiteboards/*` (heavy). Child elements/connectors stored as JSON here. |
| project_collaboration_mind_maps | ✅ | ✅ | ✅ | soft | ✅ | Same pattern; app calls `/collaboration/mind-maps/*` incl. markdown/json import. Nodes/edges JSON-inlined. |
| project_collaboration_approval_requests | ✅ | ✅ | ✅ | soft | ✅ | Create/update + list/get; app calls `/collaboration/approvals/*`. Reviewers/decisions/versions JSON-inlined. |
| project_collaboration_docs | ✅ | ✅ | ✅ | soft | ✅ | Create/update + list/get; app calls `/collaboration/docs`. |
| project_collaboration_integration_accounts | ✅ | ✅ | ✅ | soft | ✅ | Create/update + list/get; app calls `/collaboration/integrations/{jira,figma}/*`. |
| project_collaboration_sla_policies | ✅ | ✅ | ✅ | soft | ✅ | Create/update + list/get; app calls `/collaboration/slas/policies` (+ clocks/breach/reports/assignments endpoints that compute over this row, not the child tables). |
| project_collaboration_inbound_emails | 🟡 | 🟡 | 🟡 | soft | 🟡 | Backend create/update + selectSql present, but no frontend caller (email→inbox ingestion path). Backend-only. |
| project_collaboration_audit_events | 🟡 | ❌ | ❌ | ❌ | 🟡 | Append-only audit log — INSERT only, never SELECTed/updated/deleted. |
| project_collaboration_whiteboard_elements | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan — no SQL anywhere; data inlined into `whiteboards`. |
| project_collaboration_whiteboard_connectors | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan (JSON-inlined into parent). |
| project_collaboration_whiteboard_comments | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_whiteboard_versions | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_whiteboard_snapshots | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_whiteboard_share_links | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_mind_map_nodes | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan (inlined into `mind_maps`). |
| project_collaboration_mind_map_conversions | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_mind_map_edges | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_mind_map_comments | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_mind_map_versions | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_approval_reviewers | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan (inlined into `approval_requests`). |
| project_collaboration_approval_versions | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_approval_decisions | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_approval_comments | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_doc_templates | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_doc_links | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_integration_webhooks | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_integration_sync_jobs | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_external_object_links | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_integration_sync_events | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_sla_clocks | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan despite a `/slas/clocks/*` UI endpoint — clock state is computed over `sla_policies`, not persisted here. |
| project_collaboration_sla_clock_events | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_inbound_email_attachments | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan. |
| project_collaboration_notification_events | ❌ | ❌ | ❌ | ❌ | ❌ | Orphan (notifications use the native `project_management_notifications` table, out of scope). |
| project_management_task_templates | ✅ | ✅ | ✅ | ✅ | ✅ | `ProjectsEntityWriteController` GET/POST/PUT/DELETE `/task-templates` + `/apply`; `ProjectsNativeRepository` generic INSERT/SELECT + dynamic `UPDATE/DELETE $tableName`. App calls the endpoints. |
| project_management_task_template_fields | ✅ | ✅ | 🟡 | 🟡 | ✅ | Child of templates — INSERT + SELECT; updated/deleted by replacing the parent template (cascade). UI-reachable via template CRUD. |
| project_management_saved_views | ✅ | ✅ | ✅ | ✅ | ✅ | GET/POST/PUT/DELETE `/saved-views`; full CRUD via native repo. App calls `/backend/projects/saved-views`. |
| project_management_recurring_task_rules | 🟡 | ✅ | ❌ | ❌ | 🟡 | INSERT + SELECT; created via the task-recurrence path and run by the `/recurring-task-rules/run-due` scheduler. Read in UI; no dedicated edit/delete endpoint. |
| project_management_recurrence_instances | 🟡 | ✅ | ❌ | ❌ | 🟡 | Worker-generated by `ProjectRecurringTaskScheduler` (run-due); read in UI. No UI writer. |
| project_management_template_task_lineage | 🟡 | ✅ | ❌ | ❌ | 🟡 | Written on template `apply`; read for provenance. No UI write/edit/delete. |

## Gaps & observations

- **Orphan tables (26):** `scrolls_markdown_documents` + all 25 collaboration child/detail tables. The collaboration subsystem persists every aggregate's children as JSON inside the 8 parent rows, so the normalized child tables (`*_elements`, `*_nodes`, `*_reviewers`, `*_decisions`, `*_versions`, `*_share_links`, `sla_clocks`, `sla_clock_events`, `integration_webhooks`, `integration_sync_jobs/events`, `external_object_links`, `inbound_email_attachments`, `notification_events`, `doc_templates/links`, etc.) are dead schema. These are the biggest cleanup/decision target: either wire the repository to them or drop them.
- **No hard deletes on any in-scope table.** Collaboration "delete" is soft (archive/restore status flip); `projects_state`, templates-fields, and the recurrence/lineage tables have no delete path at all. The only `DELETE FROM` in the service targets dynamic `$tableName` native tables (`ProjectsNativeRepository`/`ProjectsRbacRepository`), which are out of scope.
- **Read-only-from-UI (4):** `personal_airtable.tasks`, `project_management_recurring_task_rules`, `project_management_recurrence_instances`, `project_management_template_task_lineage` — UI displays them but cannot create/edit them directly (writes come from the Airtable sync agent or the recurrence scheduler/template-apply worker).
- **Backend-only, no UI (4):** `personal_airtable.base_tables`, `personal_airtable.base_fields` (sync metadata), `project_collaboration_inbound_emails` (ingestion path, controller exists but no frontend caller), `project_collaboration_audit_events` (write-only audit log, never read).
- **Schema/code ownership split:** much of the "native" projects model the backend writes to (`project_management_tasks/projects/sprints/comments/...`, `project_workflow_*`) lives in `ProjectsNativeRepository` but is **not** defined in `apps/project-management-app/db/` — that surface is persisted inside `projects_state.state_json` and/or schema-defined elsewhere. Conversely, the in-scope schema defines 26 tables with no code. The DB schema and the running data model are substantially out of sync.
- **`sla_clocks` is the sharpest contradiction:** the app calls `/collaboration/slas/clocks/*` yet the dedicated `sla_clocks`/`sla_clock_events` tables receive no SQL — clock/breach state is derived over the `sla_policies` row at request time. Worth confirming whether this is intended (compute-on-read) or an incomplete migration.
