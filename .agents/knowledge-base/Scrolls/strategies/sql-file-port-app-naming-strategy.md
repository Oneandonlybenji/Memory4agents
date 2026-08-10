# SQL File Port-App Naming Strategy

Last updated: 2026-06-12
Status: planning contract

## Goal

Rename SQL files to a predictable convention that makes ownership visible at the filename level:

`{port}_{app-name}_{sql-file-name}.sql`

The existing SQL basename stays recognizable. The new prefix adds the local app/service port and the stable app owner.

Examples:

- `010_tenancy.sql` for Chat becomes `3001_chat_010_tenancy.sql`.
- `999_crm-schema-pack.sql` for CRM becomes `3002_crm_999_crm-schema-pack.sql`.
- `010_auth_core.sql` for App Shell becomes `3000_shell_010_auth_core.sql`.
- Existing Flyway files such as `V33__create_crm_schema.sql` should first get a catalog alias such as `8080_backend_V33__create_crm_schema.sql`; do not rename applied Flyway files until migration-history proof says it is safe.

## Reference Points

- Active SQL inventory: `.agents/Scrolls/indexes/sql-file-index.md`
- Existing SQL gap plan: `.agents/Scrolls/strategies/sql-schema-improvement-strategy.md`
- Existing SQL cleanup checklist: `.agents/Scrolls/checklists/sql-gap-improvement-checklist.md`
- App port source of truth: `libraries/platform/app-shell/src/manifest/subapps.json`
- Runtime port helper: `apps/app-shell-app/platform-ops/scripts/config/ports.mjs`
- SQL Docker connectivity map: `apps/app-shell-app/platform-ops/scripts/db/sql-docker-connectivity.mjs`
- Execution checklist for this rename: `.agents/knowledge-base/Scrolls/checklists/sql-file-port-app-naming-checklist.md`
- Naming reference index: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-reference-index.md`

## Naming Rules

- App-owned SQL uses the app's local development port from the App Shell subapp manifest.
- The app name uses the manifest id or the established short owner slug: `chat`, `crm`, `projects`, `finance`, `creative`, `success`, `product`, `legal`, `tech`, `game`, `front-end`, or `shell`.
- Keep the original SQL filename after the prefix so existing sequence markers remain visible.
- Preserve existing Flyway `V...__...sql` names unless a live migration-history review proves the file was never applied anywhere that matters.
- Preserve generator ownership: if a file is generated, update the generator instead of hand-renaming only the generated output.
- Keep `999_*` pack names semantically recognizable after the prefix; pack generation must still order member SQL files by their original sequence portion.
- Bootstrap-only database files such as `000_create_database.sql` must be labeled bootstrap-only and excluded from ordinary schema-pack concatenation.

## Backend/Flyway Alias Policy

Backend Flyway migration roots remain permanently alias-only for this naming cleanup:

- `services/chat/chat-gateway/src/main/resources/db/migration`
- `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration`

Reason: Flyway treats the version, description, and checksum of applied `V...__*.sql` files as migration history. Renaming or editing an applied migration changes that identity/checksum and can fail backend startup during validation. Use catalog aliases, mapping manifests, and allowlist metadata to expose the `8080_backend_*` owner prefix; create a new migration for behavior changes instead of editing or renaming an existing migration body.

Verification commands:

```bash
bun run db:migrations:source-check
bun run db:sql:naming-guard
bun run db:migrations:applied-edit-check -- --base HEAD --json
```

## Port Map

| Owner | Port | Base Path | Notes |
|---|---:|---|---|
| shell | 3000 | `/` | App Shell runtime and shell-owned schema packs. |
| sandbox | 3000 | `/sandbox` | Shares shell runtime port; include `sandbox` owner slug to avoid ambiguity. |
| chat | 3001 | `/chat` | Chat app SQL and chat schema-pack mirrors. |
| crm | 3002 | `/crm` | CRM app SQL and CRM schema-pack mirrors. |
| projects | 3003 | `/projects` | Project Management SQL and transition packs. |
| finance | 3004 | `/finance` | Finance app SQL and finance provider bootstrap packs. |
| creative | 3005 | `/creative` | Creative app SQL and creative schema-pack mirrors. |
| product | 3006 | `/product` | Product app candidate schema packs. |
| success | 3007 | `/success` | Customer Success app candidate schema packs. |
| legal | 3008 | `/legal` | Legal app candidate schema packs. |
| tech | 3009 | `/tech` | Tech app candidate schema packs. |
| game | 3010 | `/game` | Game app SQL if added. |
| front-end | 3013 | `/` | Public front-end SQL if added. |
| backend | 8080 | `/backend` | Backend/Flyway catalog alias only unless explicitly approved for file rename. |

## Phase 1 - Inventory And Mapping

Purpose: build the rename manifest before touching filenames.

- [ ] Refresh the SQL inventory from source files and compare it to `.agents/Scrolls/indexes/sql-file-index.md`.
- [ ] Classify each SQL family as canonical source, generated mirror, Flyway migration root, provider bootstrap, Drizzle migration, or reference-only candidate.
- [ ] Create an old-path to new-path mapping manifest with `oldPath`, `newPath`, `port`, `owner`, `classification`, `generator`, and `renameRisk`.
- [ ] Mark generated files with the script that owns them.
- [ ] Mark Flyway files as `alias-only` unless migration-history proof permits a real rename.
- [ ] Mark bootstrap files as `bootstrap-only`.
- [ ] Review path collisions before any filesystem move.

Exit proof:

- [ ] Mapping manifest exists and covers every indexed source SQL file.
- [ ] No two files map to the same new path.
- [ ] Every exception has a written reason.

## Phase 2 - Safe Rename And Wiring

Purpose: rename only the safe surfaces and keep scripts/docs in sync.

- [ ] Rename app-local schema pack sources and mirrors with `git mv` from the approved manifest.
- [ ] Update schema-pack generators so regenerated outputs keep the port-app prefix.
- [ ] Update smoke scripts and SQL family rules in `sql-docker-connectivity.mjs`.
- [ ] Update README files beside each renamed SQL family.
- [ ] Update app package scripts or root package scripts only if command paths change.
- [ ] Leave applied Flyway migration files unchanged unless Phase 1 explicitly approved them.
- [ ] Rebuild or refresh `999_*` combined packs after member filenames change.
- [ ] Refresh the SQL file index after the rename.

Exit proof:

- [ ] `node --check` passes for every edited `.mjs` script.
- [ ] `bun run db:schema:sync -- --dry-run` reports no unintended drift, or its intended drift is captured in the checklist.
- [ ] The SQL index count matches the filesystem count after generated/build outputs are excluded.

## Phase 3 - Governance And Runtime Proof

Purpose: prevent the convention from drifting after the cleanup.

- [ ] Add a guard that validates SQL filenames against `{port}_{app-name}_{sql-file-name}.sql` for app-local SQL.
- [ ] Add or update allowlists for Flyway alias-only files and bootstrap-only files.
- [ ] Add a pack-order guard so `999_*` packs still follow the original sequence markers after prefixes.
- [ ] Run targeted schema smoke tests for connected app schema packs.
- [ ] Run Flyway source checks without renaming applied migrations.
- [ ] Update the knowledge-base reference index with final counts and exception list.
- [ ] Update the local Scrolls SQL index and gap checklist with completion evidence.

Exit proof:

- [ ] Filename guard passes.
- [ ] Schema-pack generation/check commands pass.
- [ ] Connected Docker schema smoke commands pass or have a documented environment blocker.
- [ ] The checklist links to final mapping, final index, and verification output.

## Stop Rules

- Do not bulk-rename SQL files without a reviewed mapping manifest.
- Do not rename applied Flyway migrations unless live migration-history proof says the rename cannot break existing databases.
- Do not rename generated schema packs without updating the generator.
- Do not let the port prefix replace the original sequence marker; the original marker stays in the basename after the owner prefix.
- Do not call the rename complete until the SQL index and checklist both point to verification evidence.
