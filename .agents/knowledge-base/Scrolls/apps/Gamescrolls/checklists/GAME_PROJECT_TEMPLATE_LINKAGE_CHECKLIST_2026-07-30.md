# Game Project Template Linkage Checklist

Date: 2026-07-30

Goal: link Docker Postgres Project Management rows whose project type is `game` into `game_titles` as usable Game Studio launch templates.

- [x] Identify the live Docker database tables that hold Project Management project type data.
  - Evidence 2026-07-30: `project_management.projects` and `public.project_management_projects` do not carry `project_types`; `airtable_raw.projects` and `airtable_mirror.projects` do, and both have 17 rows where `project_types`/`client_project_type` contains game.
- [x] Confirm the Game app launch catalog target.
  - Evidence 2026-07-30: `game_titles` is empty before seeding; `GameTitleService.listTitles` reads `game_titles` by `organization_id`, and `TitleCatalog` launches rows that contain valid `definition` JSON.
- [ ] Seed all 17 game project rows into `game_titles` as preview templates for the Project Management org/workspace pairs.
- [ ] Verify row counts and sample definitions directly in Docker Postgres.
- [ ] Verify the backend Game titles endpoint returns the seeded templates if an authenticated dev session is available.
