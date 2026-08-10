# Projects SQL Panel Model Strategy

Last updated: 2026-06-07

## Objective

Map every Projects SQL source to the app model, UI panel, route owner, and migration role that should own it during the transition from compatibility state into the native Projects schema.

The long-term target is the native Projects schema in `apps/project-management/src/app/drizzle`. The `projects_state` table and `personal_airtable.*` tables remain compatibility sources until backend native reads and writes are proven and the rollback path is retired.

## Source Groups

### Native Core

Authority path: `apps/project-management/src/app/drizzle`.

These tables are the native app model target:

| SQL source | App model owner | Panel owner | Route owner | Migration status |
| --- | --- | --- | --- | --- |
| `project_management.projects` | `Project`, `ProjectHealthSnapshot` | Projects Manager | `/projects/manager` | Target native project model |
| `project_management.tasks` | `Task` | Projects Tasks | `/projects/tasks` | Target native task model |
| `project_management.team_members` | `TeamMember`, `ProjectDirectoryEntry`, `TeamCapacitySignal` | Projects Team, Team Management | `/projects/team`, `/projects/team/management` | Target native team model |
| `project_management.task_comments` | `Comment` | Projects Tasks | `/projects/tasks` | Target native task detail model |
| `project_management.task_subtasks` | `Subtask` | Projects Tasks | `/projects/tasks` | Target native task detail model |
| `project_management.task_dependencies` | `Task.dependencies` | Projects Tasks, Projects Metrics | `/projects/tasks`, `/projects/manager/metrics` | Target native dependency model |
| `project_management.schedule_items` | `ProjectScheduleItem` | Projects Schedule | `/projects/schedule` | Target native schedule model |
| `project_management.schedule_item_tasks` | `ProjectScheduleItem.taskIds` | Projects Schedule | `/projects/schedule` | Target native schedule-task join |
| `project_management.time_entries` | `ProjectTimeEntry`, workload projections | Operations Time Log, Projects Workload | `/projects/operations/time-log`, `/projects/workload` | Target native time model |
| `project_management.activity_logs` | `LogEntry` | Projects Metrics | `/projects/manager/metrics` | Target native audit model |
| `project_management.custom_log_types` | `CustomLogType` | Projects Metrics | `/projects/manager/metrics` | Target native log taxonomy |
| `project_management.entity_crm_refs` | `ProjectCrmRef`, related deal/conversation projections | Projects Manager, Operations Deals, Operations Conversations | `/projects/manager`, `/projects/operations/deals`, `/projects/operations/conversations` | Target native CRM reference model |

### Compatibility Bridge

Authority path: `services/chat/chat-gateway/src/main/resources/db/migration`.

| SQL source | App model owner | Panel owner | Route owner | Migration status |
| --- | --- | --- | --- | --- |
| `projects_state` | Projects state bridge payload | Projects Manager, Projects Tasks, Projects Data | `/projects/manager`, `/projects/tasks`, `/projects/data` | Rollback compatibility bridge |

`projects_state` remains useful for rollback, pending-state reconciliation, and preserving current endpoints while native entity reads mature. It should not be treated as the long-term Projects model.

### Airtable Transition Read Model

Authority path: `apps/project-management/db/postgres-schema` transition pack and mirrored backend compatibility SQL.

| SQL source | App model owner | Panel owner | Route owner | Migration status |
| --- | --- | --- | --- | --- |
| `personal_airtable.base_tables` | Airtable metadata catalog | Projects Data | `/projects/data` | Airtable transition metadata |
| `personal_airtable.base_fields` | Airtable field catalog | Projects Data | `/projects/data` | Airtable transition metadata |
| `personal_airtable.tasks` | Task transition read model | Projects Tasks, Projects Data | `/projects/tasks`, `/projects/data` | Airtable transition read model |

These sources exist to preserve historical Airtable task shape and diagnostics. They should not receive new app-native feature ownership unless the feature is explicitly about transition visibility.

### Scrolls Document Layer

Authority paths: `apps/project-management/db/postgres-schema/130_scrolls_markdown_documents.sql` and `services/chat/chat-gateway/src/main/resources/db/migration/V110__add_project_scrolls_approval_reviews.sql`.

| SQL source | App model owner | Panel owner | Route owner | Migration status |
| --- | --- | --- | --- | --- |
| `project_management.scrolls_markdown_documents` | Scrolls markdown document search | Scrolls Library | Scrolls library route | Document ingestion layer |
| `project_management_scrolls_approvals` | Scrolls approval state | Scrolls Library | Scrolls library route | Approval workflow compatibility |

The Scrolls library owns markdown search, document status, and approval state. It is adjacent to Projects execution data but should not become the owner for project/task persistence.

## Panel Ownership

| Panel | Owned model surface |
| --- | --- |
| `/projects/manager` | Portfolio, project model, project CRM references, project health |
| `/projects/tasks` | Task, subtask, comment, dependency, task filters, task detail |
| `/projects/team` | Team overview, assignee coverage, workload-adjacent team signals |
| `/projects/team/management` | Directory and team management model |
| `/projects/schedule` | Schedule items and schedule-task joins |
| `/projects/workload` | Capacity projections derived from tasks, schedules, team members, and time entries |
| `/projects/operations/time-log` | Time entries |
| `/projects/manager/metrics` | Activity logs, custom log types, dependency/risk audit views |
| `/projects/data` | SQL authority, diagnostics, model coverage, source freshness, write mode, and transition status |
| Scrolls library | Markdown document search and approval status |

## Import Pack Position

`apps/project-management/db/postgres-schema/999_project-management-schema-pack.sql` is an import pack only. It combines transition compatibility SQL for loading a database, but it is not a separate app model, migration owner, or source of product truth.

## Registry Recommendation

Extend the Projects Data registry to expose the same ownership fields the strategy uses:

- `sqlSource`: concrete SQL table or grouped source.
- `schemaStatus`: native core, compatibility bridge, transition read model, document layer, or derived.
- `panelOwner`: human panel owner for the model surface.
- `routeOwner`: canonical route that owns the panel.
- `migrationRole`: target native, rollback compatibility, Airtable transition, Scrolls document layer, or derived.

The registry should keep existing source and write-mode columns, but every SQL-backed row should show a panel owner and model owner. `/projects/data` owns diagnostics and transition visibility; it should not take ownership away from the route that edits or primarily consumes the entity.

## Endpoint Contract

No public API change is required for this strategy. Future implementation should preserve:

- `/backend/projects`
- `/backend/projects/tasks`
- `/backend/projects/state`
- `/backend/projects/time-entries`

Native Projects reads should be promoted by endpoint evidence, row counts, source freshness, and browser-visible behavior, not by removing compatibility sources prematurely.

## Migration Stance

- Do not change SQL in the first pass.
- Treat native Drizzle tables as the long-term Projects schema.
- Keep `projects_state` and `personal_airtable.tasks` as rollback/read-model compatibility until backend native reads are fully proven.
- Use existing panels before adding new panels; improve registry coverage and clarity first.
- Close transition status only with authenticated runtime evidence from the backend source and browser-visible route behavior.

## Verification Plan

- `node services/sandbox/scripts/db/check-data-authority.mjs --domain projects`
- `node services/sandbox/scripts/db/check-schema-model-contracts.mjs`
- `bun run --cwd libraries/contracts/projects check-types`
- `bun run --cwd apps/project-management/src/app check-types`
- Projects Data registry tests confirming SQL-backed rows have panel and model owners.
- Browser smoke `/projects/data`, `/projects/manager/schema`, `/projects/tasks`, `/projects/schedule`, `/projects/workload`, and Scrolls library.
