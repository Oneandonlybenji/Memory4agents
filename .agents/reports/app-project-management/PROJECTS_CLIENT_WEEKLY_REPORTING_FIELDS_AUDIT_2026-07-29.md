# Projects Client Weekly Reporting Fields Audit - 2026-07-29

Execution checklist: [PROJECTS_CLIENT_WEEKLY_REPORTING_FIELDS_AUDIT_2026-07-29.md](../../knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_CLIENT_WEEKLY_REPORTING_FIELDS_AUDIT_2026-07-29.md)

## Scope

Audit the current Projects reporting surfaces and the Figma `Lead Caravan` design frame named `Weekly Reporting ` to identify the fields we should use for client reports.

Figma inspected:

- File: `GA0duvVohGBdQ36cKqR9bw`
- Provided node: `32:18964`
- Named frame found: `Weekly Reporting `, node `144:2`
- Local evidence export: `/tmp/claude-1000/figma-images/lead-caravan-weekly-reporting/weekly-reporting-node-32-18964.png`

Repo inspected:

- `apps/project-management-app/README.md`
- `libraries/contracts/projects/src/routes.ts`
- `apps/project-management-app/src/app/routes.ts`
- `apps/project-management-app/src/app/navigation.ts`
- `apps/project-management-app/src/features/projects-reports/api.ts`
- `apps/project-management-app/src/app/project_mangement_components/reports/*`
- `services/chat/chat-gateway/src/main/resources/db/migration/project-management/V268__add_pm_reporting_and_hiring_intake.sql`
- `apps/project-management-app/src/app/store/legacySandboxSeed.ts`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_MARKET_PARITY_GAPS_CHECKLIST.md`

## Current Repo State

Projects already has three authenticated report routes:

| Route | Current title | Current audience note |
| --- | --- | --- |
| `/projects/reports/eod` | End-of-Day Report | Internal shift report authoring |
| `/projects/reports/weekly` | Weekly Management Report | Internal weekly management report authoring |
| `/projects/reports/monthly` | Monthly Report | Internal monthly report authoring |

The current frontend report forms submit to `/backend/projects/reports` with a schemaless `payload: Record<string, unknown>`. The API requires the production source `postgres-projects`.

The backend table is `project_management_team_reports`. It stores:

- `organization_id`
- `workspace_id`
- `user_id`
- `id`
- `author_user_id`
- `author_email`
- `period_type` (`eod`, `weekly`, `monthly`)
- `report_date`
- `payload_json`
- `created_at`
- `updated_at`

Current report-body fields are:

| Report | Payload fields |
| --- | --- |
| EOD | `shiftSummary`, `tasksCompleted`, `blockers`, `hours` |
| Weekly | `wins`, `risks`, `teamHealth`, `nextWeekPriorities` |
| Monthly | `kpiRollup`, `goalsHit`, `goalsMissed`, `headcountNotes` |

Legacy seed data shows client-report intent, but not production proof:

- `TASK-1053` - Google Sheets for client reporting.
- `TASK-1066` - Client reporting workflow.
- `TASK-1079` - Client monthly report template.

The market-parity checklist separately tracks configurable reporting dashboard maturity; that is dashboard/report-builder work, not this weekly client report form.

## Figma Field Signals

The Figma `Weekly Reporting ` frame is a deck template. It includes editable slide frames for:

- Monthly/weekly update cover metadata.
- Updates.
- Feedback needed.
- Items in review.
- Main goal.
- Secondary goals.
- Week-over-week results.
- Results toward next milestone.
- In Queue.
- Active.
- Completed.
- Additional capabilities.

The frame also includes an `IMAGE-SVG` strip under `Weekly Update`; exporting that node produced only a blank white SVG, so there was no additional readable schema text to extract from it. The reliable Figma text fields are therefore the slide-frame labels.

## Recommended Client Weekly Payload

Use the current `periodType = "weekly"` report route and keep the server-side JSON payload boundary, but standardize the client report payload around these keys:

| Key | Type | Source signal |
| --- | --- | --- |
| `clientName` | text | Cover: `COMPANY / TEAM NAME` |
| `reportTitle` | text | Cover: monthly/weekly update title |
| `reportPeriodStart` | date text | Weekly cadence requirement |
| `reportPeriodEnd` | date text | Weekly cadence requirement |
| `reportDate` | date text | Existing table and cover `TODAY'S DATE` |
| `phase` | text/number | Cover: `PHASE: XX` |
| `round` | text/number | Cover: `ROUND: XX` |
| `authors` | list | Cover: presenter/person fields |
| `executiveSummary` | textarea | Updates recap slide |
| `feedbackNeeded` | list | Feedback-needed slide |
| `mainGoal` | object | Main Goal slide |
| `secondaryGoals` | list of objects | Secondary Goals slide |
| `itemsInReview` | list of work items | Items in Review slide |
| `inQueue` | list of work items | In Queue slide |
| `active` | list of work items | Active slide |
| `completed` | list of work items | Completed slide |
| `weekOverWeekResults` | list of metrics | Week Over Week Results slide |
| `nextMilestoneResults` | list of goal-vs-actual metrics | Results Toward Next Milestone slide |
| `risks` | list | Current weekly form |
| `wins` | list | Current weekly form |
| `nextWeekPriorities` | list | Current weekly form |
| `links` | list | Figma notes repeatedly ask for links to docs/files |

Work item shape:

| Key | Type | Source signal |
| --- | --- | --- |
| `name` | text | `NAME: XX` |
| `priority` | text/select | `PRIORITY: XX` |
| `description` | textarea | `DESCRIPTION:` |
| `statusBucket` | enum | `itemsInReview`, `inQueue`, `active`, `completed` |
| `links` | list | Figma docs/files guidance |

Goal shape:

| Key | Type | Source signal |
| --- | --- | --- |
| `name` | text | `OBJECTIVE NAME` |
| `status` | text/select | `STATUS:` |
| `recap` | textarea | Main objective recap |
| `details` | list/textarea | Objective detail bullets |
| `links` | list | Figma docs/files guidance |

Metric shape:

| Key | Type | Source signal |
| --- | --- | --- |
| `name` | text | Objective/metric label |
| `currentValue` | number/text | `XX.XX`, `XX %` |
| `changePercent` | number/text | `+ XX %`, `- XX %` |
| `goalPercent` | number/text | Goal legend |
| `actualPercent` | number/text | Actual legend |
| `note` | text | Result description |

## Recommended Client Report Types

The repo should keep all three existing period types, but separate client-facing semantics:

| Report type | Keep? | Client-facing use |
| --- | --- | --- |
| EOD / shift | Yes | Internal operations proof only; not a standard client deliverable. |
| Weekly | Yes | Primary client status report. Use the Figma field model above. |
| Monthly | Yes | Client executive rollup. Reuse weekly sections, but aggregate metrics/goals across the month. |

## Gaps To Close Before Implementation Is Called Complete

- Current `/projects/reports/weekly` is titled `Weekly Management Report` and only collects `wins`, `risks`, `teamHealth`, and `nextWeekPriorities`; it does not yet capture the Figma deck fields.
- Current report routes are routed and contract-listed, but not present in the sidebar navigation arrays inspected in `apps/project-management-app/src/app/navigation.ts`.
- Storage is JSON-backed, so the frontend needs a shared field definition or schema guard before reports become a stable client contract.
- No live browser/API/database proof was run in this pass; this is a source-plus-Figma field audit only.

## Suggested Next Implementation Shape

1. Add a client-weekly field-definition module near `apps/project-management-app/src/app/project_mangement_components/reports/` or under `src/features/projects-reports/` if shared by tests/API helpers.
2. Change `WeeklyReportPage` from the sparse management form to the client-report field set above, preserving `periodType = "weekly"`.
3. Add a `MonthlyReportPage` variant that reuses the same sections plus monthly rollup fields.
4. Add focused tests for payload construction and required fields before changing the backend contract.
5. If this becomes an external client contract, add a typed payload interface in `libraries/contracts/projects` and validate server-side before accepting arbitrary `payload_json`.

