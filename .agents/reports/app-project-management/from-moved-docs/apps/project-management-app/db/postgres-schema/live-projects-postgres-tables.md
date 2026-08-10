# Live Projects Postgres Table Catalog

Generated: 2026-04-27T19:44:07Z

Source: local Docker Postgres container `wa-aas-postgres`, database `wa_aas_db`.

Scope: project-management related tables currently present in local Postgres: `public.projects_state` and `personal_airtable.tasks`.

## personal_airtable.tasks

- Rows: 39
- Columns: 72

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `airtable_record_id` | `text` | no |  |
| 2 | `airtable_created_time` | `timestamp with time zone` | yes |  |
| 3 | `raw_fields_json` | `jsonb` | no | `'{}'::jsonb` |
| 4 | `task_id` | `text` | yes |  |
| 5 | `clients` | `text` | yes |  |
| 6 | `task_status` | `text` | yes |  |
| 7 | `task_type` | `text` | yes |  |
| 8 | `freq` | `text` | yes |  |
| 9 | `importance` | `text` | yes |  |
| 10 | `urgency` | `text` | yes |  |
| 11 | `dfficulty` | `text` | yes |  |
| 12 | `task_value` | `text` | yes |  |
| 13 | `task_cost` | `text` | yes |  |
| 14 | `estimated_time_to_complete` | `text` | yes |  |
| 15 | `assigned_too` | `text` | yes |  |
| 16 | `sop` | `text` | yes |  |
| 17 | `script` | `text` | yes |  |
| 18 | `recording_explaining_tasks` | `text` | yes |  |
| 19 | `link_to_sop` | `text` | yes |  |
| 20 | `inital_recording_date` | `text` | yes |  |
| 21 | `doc_creation_dates` | `text` | yes |  |
| 22 | `approved_date` | `text` | yes |  |
| 23 | `scripting_dates` | `text` | yes |  |
| 24 | `video_creation_dates` | `text` | yes |  |
| 25 | `edit_started_dates` | `text` | yes |  |
| 26 | `edit_completed_date` | `text` | yes |  |
| 27 | `personals` | `text` | yes |  |
| 28 | `notes` | `text` | yes |  |
| 29 | `relevent_info` | `text` | yes |  |
| 30 | `automation_value` | `text` | yes |  |
| 31 | `automation_type` | `text` | yes |  |
| 32 | `automation_status` | `text` | yes |  |
| 33 | `projects` | `text` | yes |  |
| 34 | `niche` | `text` | yes |  |
| 35 | `brands` | `text` | yes |  |
| 36 | `software` | `text` | yes |  |
| 37 | `accounts` | `text` | yes |  |
| 38 | `locations` | `text` | yes |  |
| 39 | `targets` | `text` | yes |  |
| 40 | `offer` | `text` | yes |  |
| 41 | `channels` | `text` | yes |  |
| 42 | `campaigns` | `text` | yes |  |
| 43 | `targeting` | `text` | yes |  |
| 44 | `creatives` | `text` | yes |  |
| 45 | `concepts` | `text` | yes |  |
| 46 | `assets` | `text` | yes |  |
| 47 | `swipe_file` | `text` | yes |  |
| 48 | `events` | `text` | yes |  |
| 49 | `optimizations` | `text` | yes |  |
| 50 | `reporting` | `text` | yes |  |
| 51 | `assgining_due_team` | `text` | yes |  |
| 52 | `due_date` | `timestamp with time zone` | yes |  |
| 53 | `products` | `text` | yes |  |
| 54 | `payment_processors` | `text` | yes |  |
| 55 | `complete` | `text` | yes |  |
| 56 | `in_progress_team` | `text` | yes |  |
| 57 | `filtered_date` | `text` | yes |  |
| 58 | `in_review` | `text` | yes |  |
| 59 | `in_queue_team` | `text` | yes |  |
| 60 | `in_progress_strat` | `text` | yes |  |
| 61 | `in_queue_strat` | `text` | yes |  |
| 62 | `assigning_due_strat` | `text` | yes |  |
| 63 | `acutal_time_log` | `text` | yes |  |
| 64 | `workflow_status` | `text` | yes |  |
| 65 | `department` | `text` | yes |  |
| 66 | `view_standard_fields` | `boolean` | yes |  |
| 67 | `view_date_fields` | `boolean` | yes |  |
| 68 | `view_kpi_fields` | `boolean` | yes |  |
| 69 | `view_formula_fields` | `boolean` | yes |  |
| 70 | `view_agentic_fields` | `boolean` | yes |  |
| 71 | `view_id_fields` | `boolean` | yes |  |
| 72 | `view_linked_fields` | `boolean` | yes |  |

## public.projects_state

- Rows: 3
- Columns: 7

| # | Column | Type | Nullable | Default |
|---:|---|---|---|---|
| 1 | `id` | `uuid` | no | `gen_random_uuid()` |
| 2 | `organization_id` | `uuid` | yes |  |
| 3 | `user_id` | `uuid` | no |  |
| 4 | `state_json` | `text` | no |  |
| 5 | `created_at` | `timestamp with time zone` | no | `now()` |
| 6 | `updated_at` | `timestamp with time zone` | no | `now()` |
| 7 | `workspace_id` | `uuid` | yes |  |

