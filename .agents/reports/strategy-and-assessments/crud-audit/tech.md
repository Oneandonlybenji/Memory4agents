# Tech App — UI-to-DB CRUD Audit

## Summary

The **tech-app** owns **14 distinct tables** under `apps/tech-app/db/schema_tech/postgres/` (the same 14 are declared twice — once in `3009_tech_010_tech_core.sql` and again in the `3009_tech_999_tech-schema-pack.sql` pack, which is why a raw `CREATE TABLE` count reads ~28). The owning backend service `services/tech/tech-service` is **read-only against every one of these 14 tables**: there is **no `INSERT`, `UPDATE`, or `DELETE`** against any catalog table anywhere in the service. Every table is read exclusively through `JdbcTechReadRepository` and surfaced through two GET endpoints — `GET /backend/tech` (overview) and `GET /backend/tech/status` — both of which the frontend calls from `src/app/TechPromotedRouteDataBoundary.tsx` — and that boundary is rendered only on **promoted (live) routes** (`App.tsx` wraps it around `promotedRoutePaths`), so the read path is genuinely reachable, unlike the dark `/tech/servers` route. Four tables (`tech_services`, `tech_datasets`, `tech_agents`, `tech_agent_teams`) receive **content reads** (real rows/columns rendered as cards); the other ten receive only a degenerate **`COUNT(*)` / `MAX(updated_at)`** read whose row count is surfaced as `source.rowCounts` metadata. The only tables the backend ever writes to (`tech_servers`, `tech_server_resource_caps`, `tech_server_action_events`) are **not in this schema** and are therefore out of audit scope — and their UI (`/tech/servers`) is a hidden, deferred, internal-only route. Net result: **0 tables have full CRUD; all 14 are read-only; 0 are backend-only; 0 are orphaned.**

## CRUD Matrix

Legend: ✅ full UI-to-DB · 🟡 backend-only · ❌ none

| Table | C | R | U | D | Notes |
|---|---|---|---|---|---|
| tech_services | ❌ | ✅ | ❌ | ❌ | Content read: `findServices()` SELECT id/name/status/owner_team/runtime → overview "services" cards. |
| tech_datasets | ❌ | ✅ | ❌ | ❌ | Content read: `findDatasets()` SELECT id/name/status/source_system → overview "datasets" cards. |
| tech_agents | ❌ | ✅ | ❌ | ❌ | Content read: `findAgents()` SELECT + LEFT JOIN tech_agent_teams → overview "agents" cards. |
| tech_agent_teams | ❌ | ✅ | ❌ | ❌ | Read only via the agents JOIN (team `name` surfaced as owner_team) + `COUNT(*)` metadata. No standalone select. |
| tech_datastores | ❌ | ✅ | ❌ | ❌ | `COUNT(*)`-only read in `findSourceMetadata()`; row count surfaced in overview/status `rowCounts`. No content read. |
| tech_api_specs | ❌ | ✅ | ❌ | ❌ | `COUNT(*)`-only metadata read. |
| tech_schema_artifacts | ❌ | ✅ | ❌ | ❌ | `COUNT(*)`-only metadata read. |
| tech_event_definitions | ❌ | ✅ | ❌ | ❌ | `COUNT(*)`-only metadata read. |
| tech_automation_rules | ❌ | ✅ | ❌ | ❌ | `COUNT(*)`-only metadata read. |
| tech_integrations | ❌ | ✅ | ❌ | ❌ | `COUNT(*)`-only metadata read. |
| tech_agent_schedules | ❌ | ✅ | ❌ | ❌ | `COUNT(*)`-only metadata read. |
| tech_agent_training_assets | ❌ | ✅ | ❌ | ❌ | `COUNT(*)`-only metadata read. |
| tech_agent_quality_reviews | ❌ | ✅ | ❌ | ❌ | `COUNT(*)`-only metadata read. |
| tech_agent_availability | ❌ | ✅ | ❌ | ❌ | `COUNT(*)`-only metadata read. |

Per-table overall classification: all 14 are **read-only with a UI-wired read path** (the R column is ✅ because the overview/status endpoints that issue the read are called from the app). The "✅" in the R column above means the read endpoint is reachable from the UI; it does **not** imply full CRUD — no table has any write path.

## Gaps & Observations

- **No write path for any owned table (0/14 full CRUD).** The entire tech schema is a read-only reporting surface. There is no controller verb, repository method, or SQL statement that creates, updates, or deletes rows in any of the 14 catalog tables. These tables are populated out-of-band (e.g. seed/migration/external loaders), not through the app.
- **Ten tables are reduced to a row-count.** `tech_datastores`, `tech_api_specs`, `tech_schema_artifacts`, `tech_event_definitions`, `tech_automation_rules`, `tech_integrations`, `tech_agent_schedules`, `tech_agent_training_assets`, `tech_agent_quality_reviews`, and `tech_agent_availability` are never selected for content — only `COUNT(*)`/`MAX(updated_at)` for the `rowCounts`/freshness metadata. Their columns never reach the UI. Effectively "declared and counted, but not consumed."
- **The only tables that get written live outside this schema.** `tech_servers`, `tech_server_resource_caps`, and `tech_server_action_events` are the sole tables with `INSERT` (in `services/tech/.../servers/ServerRepository.kt`), but they are **not defined under `apps/tech-app/db/`** — they are listed in `TECH_OWNED_TABLES`/`TECH_STATUS_OWNED_TABLES` (the ownership inventory) without a CREATE TABLE in the tech-app schema pack. This is a schema/ownership drift worth flagging: the backend claims ownership of tables the app's own DB folder does not define. None of these have `UPDATE`/`DELETE` either (caps are versioned by insert; action events are append-only).
- **The server feature's UI is dark.** The `/tech/servers` ServersPage (the only surface that would exercise the server-table writes) is classified hidden / deferred / internal-only and excluded from admin preview (`src/app/route-contract.ts`, `route-contract.test.ts`). So even the write-capable feature has no live UI-to-DB path in the app today.
- **The agent-workflow execution seam is a 501 stub.** `POST /backend/tech/agent-workflows/run` is wired from the frontend (`src/app/api/agent-workflows/run/route.next.ts`) but `AgentWorkflowController` returns `501 Not Implemented` and touches no database — so it is not a CRUD path for any table.
- **No orphan tables within scope.** Every one of the 14 catalog tables is referenced by at least the metadata read, so none are wholly unreferenced by the backend.
