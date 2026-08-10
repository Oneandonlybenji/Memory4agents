
# SQL File Port-App Naming Checklist

Last updated: 2026-06-13
Strategy: `.agents/knowledge-base/Scrolls/strategies/sql-file-port-app-naming-strategy.md`
Reference index: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-reference-index.md`

## Phase 1 - Inventory And Mapping

- [x] Refresh source SQL inventory.
- [x] Compare refreshed inventory with `.agents/Scrolls/indexes/sql-file-index.md`.
- [x] Build old-path to new-path mapping manifest.
- [x] Add `port`, `owner`, `classification`, `generator`, and `renameRisk` to every manifest row.
- [x] Mark generated mirrors and the scripts that own them.
- [x] Mark Flyway migrations as `alias-only` unless explicitly approved for rename.
- [x] Mark database bootstrap files as `bootstrap-only`.
- [x] Review collisions and ambiguous app ownership.
- [x] Write Phase 1 proof links into this checklist.

Phase 1 proof:

- Refreshed SQL index: `.agents/knowledge-base/Scrolls/indexes/sql-file-index.md`
- Mapping manifest: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase1-mapping.json`
- Phase 1 report: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase1-report.md`
- Generator/checker: `apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs`
- Write command: `node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --write`
- Check command: `node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --check`
- Check result: 310 current source-like SQL files, 310 prior indexed files, 310 mapping rows, 0 new-path collisions, 0 unclassified files, 0 exception rows missing reasons.

## Phase 2 - Safe Rename And Wiring

- [x] Rename approved app-local SQL files with `git mv`.
- [x] Update schema-pack generators.
- [x] Update `sql-docker-connectivity.mjs` family rules.
- [x] Update app-local SQL READMEs.
- [x] Update root/app scripts only when renamed paths are command inputs.
- [x] Rebuild or refresh combined `999_*` packs.
- [x] Refresh the SQL file index.
- [x] Run syntax checks for edited scripts.
- [x] Write Phase 2 proof links into this checklist.

Phase 2 proof:

- Approved rename proof: 156 approved rename rows, 0 approved old paths still present, 0 approved new paths missing, 154 alias/review rows preserved at original paths.
- Phase 2 current mapping: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase2-current-mapping.json`
- Phase 2 report: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase2-report.md`
- Refreshed SQL index: `.agents/knowledge-base/Scrolls/indexes/sql-file-index.md`
- Phase 2 write command: `node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --phase2 --write`
- Phase 2 check command: `node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --phase2 --check`
- Phase 2 check result: 310 current source-like SQL files, 310 prior indexed files, 310 mapping rows, 0 new-path collisions, 0 unclassified files, 0 exception rows missing reasons.
- Schema-pack dry-run command: `bun run db:schema:sync -- --dry-run`
- Schema-pack dry-run result: passed; all 8 schema-pack targets listed as dry-run targets.
- Regenerated packs: platform, chat, CRM, finance Postgres, finance Airtable raw from checked-in snapshot, creative, and Projects.
- Personal DB note: `node ./services/finance/personal-db/scripts/generate-postgres-schema-pack.mjs` could not regenerate because this checkout has no personal Airtable snapshot or Airtable credentials; the checked-in personal DB SQL pack and README were refreshed from the approved rename manifest, and the generator now emits `5433_personal-db_*` names when inputs are available.
- Syntax check result: `node --check` passed for edited generators, apply scripts, smoke scripts, `sql-docker-connectivity.mjs`, and `sql-port-app-phase1-inventory.mjs`.

## Phase 3 - Governance And Runtime Proof

- [x] Add SQL filename convention guard.
- [x] Add exceptions for Flyway alias-only files.
- [x] Add exceptions for bootstrap-only database files.
- [x] Add pack-order validation for prefixed filenames.
- [x] Run schema-pack dry-run or sync check.
- [x] Run connected schema smoke tests where Docker is available.
- [x] Run Flyway source checks without unsafe applied-migration renames.
- [x] Update final counts in the reference index.
- [x] Write final proof links into this checklist.

Phase 3 proof:

- Guard script: `apps/app-shell-app/platform-ops/scripts/db/sql-port-app-filename-guard.mjs`
- Report: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase3-governance-report.json`
- Root script: `bun run db:sql:naming-guard`
- Guard result: passed with 310 current SQL files, 310 manifest rows, 156 prefixed files, 152 alias-only exceptions, 4 bootstrap-only exceptions, 2 review-resource-reference exceptions, 23 pack files checked, 148 pack markers checked, and 0 failures.
- Schema-pack dry-run: `bun run db:schema:sync -- --dry-run` passed for 8 targets.
- Flyway source check: `bun run db:migrations:source-check` passed with 151 source migrations, latest V151, suggested next V152, 0 duplicate versions, 0 version gaps, 2 allowed duplicate bodies, and 10 allowed backward-compat flags.
- Docker connectivity: `bun run db:sql:docker-connectivity -- --json` passed against `wa-aas-postgres/wa_aas` as `postgres`; 308 files across 26 SQL families, 0 failures, launch init mount present, root compose absent/not applicable. This connectivity proof predates V150/V151 and was not rerun in Phase 10.
- Docker schema smokes: platform, chat, CRM, finance, creative, and projects schema smoke scripts passed against temporary databases on `wa-aas-postgres`.
- Personal DB note: live regeneration remains dependent on `AIRTABLE_API_KEY` or a local snapshot, but the checked-in pack is under `5433_personal-db_*`, embedded pack markers match, apply scripts read `5433_personal-db_999_personal-schema-pack.sql`, and the generator now emits the same prefix when inputs exist.

## Phase 4 - Ownership And Drift Hardening

- [x] Add a guard for app-to-artifact schema-pack mirror drift.
- [x] Wire the guard through root and launch package scripts.
- [x] Write a Phase 4 ownership/drift report.
- [x] Audit rerunnable SQL trigger guard coverage.
- [x] Remediate or allowlist unguarded rerunnable `CREATE TRIGGER` statements so strict trigger mode can become the default guard.

Phase 4 proof:

- Guard script: `apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs`
- Report: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase4-ownership-report.json`
- Root script: `bun run db:sql:ownership-guard`
- Guard result: passed with 6 app-to-artifact mirror pairs checked, 0 mirror drift failures, 157 rerunnable SQL files scanned for triggers, 396 `CREATE TRIGGER` statements, and 0 unguarded trigger statements.
- Strict trigger result: `bun run db:sql:ownership-guard` now runs `--strict-triggers` by default and passed.

## Phase 5 - Strict Trigger Hardening

- [x] Add `DROP TRIGGER IF EXISTS ... ON ...;` guards before the canonical Chat rerunnable `CREATE TRIGGER` statements.
- [x] Regenerate `apps/chat-app/db/postgres-schema` and `libraries/artifacts/schema-packs/chat/postgres` from the guarded source.
- [x] Make `db:sql:ownership-guard` strict by default in root and launch package scripts.
- [x] Refresh SQL index, mapping manifests, governance report, and ownership report.
- [x] Prove the guarded Chat pack applies in Docker Postgres.

Phase 5 proof:

- `node apps/chat-app/scripts/generate-postgres-schema-pack.mjs` regenerated the Chat app-local schema pack and artifact mirror.
- `bun run db:sql:ownership-guard` passed in strict mode with 396 `CREATE TRIGGER` statements and 0 unguarded statements.
- `bun apps/app-shell-app/platform-ops/scripts/db/chat-schema-smoke.mjs --container wa-aas-postgres --json` passed against `wa-aas-postgres` and returned true for inboxes, channels, conversations, and messages.
- `node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --check` and `--phase2 --check` passed with 310 current SQL files, 310 prior-index files, 310 mapping rows, 0 collisions, 0 unclassified files, and 0 exception rows missing reasons.

## Phase 6 - Ownership Decision Closure

- [x] Document the V98/V108 creative landing-page compatibility duplicate in the duplicate-body allowlist.
- [x] Document the V106/V109 auth throttle bucket compatibility duplicate in the duplicate-body allowlist.
- [x] Preserve duplicate migration bodies without adding comments to existing Flyway SQL files.
- [x] Add ownership notes beside major SQL families.
- [x] Regenerate app-local and artifact schema-pack README mirrors where local inputs are available.
- [x] Refresh SQL inventory, mapping manifests, governance report, ownership report, and local Scrolls SQL index mirror.
- [x] Rerun SQL source, naming, ownership, phase inventory, and schema sync checks.

Phase 6 proof:

- Duplicate-body allowlist: `apps/app-shell-app/platform-ops/scripts/db/migration-duplicate-body-allowlist.json`
- Ownership README notes: Chat, CRM, Finance normalized, Finance Airtable raw, Creative, Projects, and Personal DB schema families.
- Regenerated packs: Chat, CRM, Finance normalized, Finance Airtable raw from checked-in snapshot, Creative, and Projects.
- Personal DB note: generator template was updated, but live regeneration remains blocked in this checkout by missing Airtable credentials or a local personal snapshot; the checked-in Personal DB README was updated manually.
- `node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --check` passed with 310 current SQL files, 310 prior-index files, 310 mapping rows, 0 collisions, 0 unclassified files, and 0 exception rows missing reasons.
- `node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --phase2 --check` passed with the same 310/310/310 counts and 0 failures.
- `bun run db:schema:sync -- --dry-run` passed for 8 schema-pack targets.
- `bun run db:migrations:source-check` passed with 151 source migrations, latest V151, suggested next V152, 0 duplicate versions, 0 version gaps, 2 allowed duplicate bodies, and 10 allowed backward-compat flags.
- `bun run db:sql:naming-guard` passed with 310 current SQL files, 310 manifest rows, 156 prefixed files, 152 alias-only exceptions, 4 bootstrap-only exceptions, 23 pack files checked, and 148 pack markers checked.
- `bun run db:sql:ownership-guard` passed with 6 mirror pairs checked, 0 mirror drift failures, 157 rerunnable SQL files scanned for triggers, 396 `CREATE TRIGGER` statements, and 0 unguarded trigger statements.

## Phase 7 - Backend Flyway Alias Policy

- [x] Decide that backend Flyway roots remain permanently alias-only for this naming cleanup.
- [x] Document why applied `V...__*.sql` files are not renamed or edited.
- [x] Keep duplicate migration compatibility decisions in allowlist metadata instead of migration-body comments.
- [x] Verify source migration ordering, duplicate-body allowlists, filename exceptions, and applied-edit guard wiring.

Phase 7 proof:

- Policy docs: `.agents/knowledge-base/Scrolls/strategies/sql-file-port-app-naming-strategy.md` and `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-reference-index.md`
- Alias-only roots: `services/chat/chat-gateway/src/main/resources/db/migration` and `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration`
- `bun run db:migrations:source-check` passed with 151 source migrations, latest V151, suggested next V152, 0 duplicate versions, 0 version gaps, 2 allowed duplicate bodies, and 10 allowed backward-compat flags.
- `bun run db:sql:naming-guard` passed with 310 current SQL files, 310 manifest rows, 156 prefixed files, 152 alias-only exceptions, 4 bootstrap-only exceptions, 23 pack files checked, and 148 pack markers checked.
- `bun run db:migrations:applied-edit-check -- --base HEAD --json` passed with 0 violations.

## Phase 8 - Production Flyway Smoke

- [x] Update `flyway-smoke.mjs` so default smoke targets track the highest current migration version instead of the stale V112 default.
- [x] Run syntax/help checks for the smoke script.
- [x] Run fresh production Flyway smoke against an empty disposable Postgres database.
- [x] Run non-empty upgrade smoke from the previous version to the current latest version.
- [x] Record fresh/upgrade proof in the local SQL gap checklist and reference index.

Phase 8 proof:

- Smoke script: `apps/app-shell-app/platform-ops/scripts/db/flyway-smoke.mjs`
- `node --check apps/app-shell-app/platform-ops/scripts/db/flyway-smoke.mjs` passed.
- `bun apps/app-shell-app/platform-ops/scripts/db/flyway-smoke.mjs --help` passed and documents auto-discovered `--latest`/`--previous` defaults.
- `bun run db:migrations:smoke -- --scenario both` passed with ephemeral Docker containers: fresh applied and validated 151 migrations through V151; upgrade applied 150 migrations through V150, applied the pending V151 migration, and validated 151 migrations.

## Phase 9 - RLS Architecture Decision

- [x] Decide that tenant-scoped DB-backed tables require SQL-level PostgreSQL RLS policy coverage in addition to app-layer authorization.
- [x] Add forward-only RLS coverage for the post-baseline `telephony_destination_blocklist` gap.
- [x] Refresh SQL inventory, mapping manifests, governance report, ownership report, and local Scrolls SQL index mirror after adding the migration.
- [x] Rerun SQL source, naming, ownership, phase inventory, RLS, and production Flyway smoke checks.
- [ ] Keep application DB-session context and live cross-tenant direct-object denial probes open in the security checklists.

Phase 9 proof:

- Forward migration: `services/chat/chat-gateway/src/main/resources/db/migration/V150__enable_rls_for_telephony_destination_blocklist.sql`
- RLS architecture decision: app-level tenancy alone is not sufficient for tenant-scoped persistence; tenant-scoped DB-backed tables need SQL-level RLS policy coverage plus app-layer permissions.
- `bun run security:rls` passed for 751 tenant-scoped tables across 254 SQL files.
- `bun run db:migrations:source-check` passed with 151 source migrations, latest V151, suggested next V152, 0 duplicate versions, 0 version gaps, 2 allowed duplicate bodies, and 10 allowed backward-compat flags.
- `bun run db:sql:naming-guard` passed with 310 current SQL files, 310 manifest rows, 156 prefixed files, 152 alias-only exceptions, 4 bootstrap-only exceptions, 23 pack files checked, and 148 pack markers checked.
- Phase 1/2 inventory checks passed with 310 current SQL files, 310 prior-index files, 310 mapping rows, 0 collisions, 0 unclassified files, and 0 exception rows missing reasons.
- `node apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs --strict-triggers` passed with 6 mirror pairs checked, 0 mirror drift failures, 157 rerunnable SQL files scanned for triggers, 396 `CREATE TRIGGER` statements, and 0 unguarded trigger statements.
- `bun run db:migrations:smoke -- --scenario both` passed after V151: fresh applied and validated 151 migrations through V151; upgrade applied 150 migrations through V150, applied V151, and validated 151 migrations.

## Phase 10 - High-Value Table Comments

- [x] Add forward-only table comments for high-value non-finance operator tables.
- [x] Keep existing Flyway migration bodies unchanged.
- [x] Refresh SQL inventory, mapping manifests, governance report, ownership report, and local Scrolls SQL index mirror after adding the migration.
- [x] Rerun SQL source, naming, ownership, phase inventory, RLS, and production Flyway smoke checks.

Phase 10 proof:

- Forward migration: `services/chat/chat-gateway/src/main/resources/db/migration/V151__add_high_value_table_comments.sql`
- Comment coverage: V151 adds conditional `COMMENT ON TABLE` metadata for high-value non-finance tables across tenancy, sessions, platform events, service runs/artifacts, Chat, Inbox OS, CRM, Creative, Project Management, and Telephony.
- `bun run db:migrations:source-check` passed with 151 source migrations, latest V151, suggested next V152, 0 duplicate versions, 0 version gaps, 2 allowed duplicate bodies, and 10 allowed backward-compat flags.
- `bun run db:sql:naming-guard` passed with 310 current SQL files, 310 manifest rows, 156 prefixed files, 152 alias-only exceptions, 4 bootstrap-only exceptions, 23 pack files checked, and 148 pack markers checked.
- Phase 1/2 inventory checks passed with 310 current SQL files, 310 prior-index files, 310 mapping rows, 0 collisions, 0 unclassified files, and 0 exception rows missing reasons.
- `node apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs --strict-triggers` passed with 6 mirror pairs checked, 0 mirror drift failures, 157 rerunnable SQL files scanned for triggers, 396 `CREATE TRIGGER` statements, and 0 unguarded trigger statements.
- `bun run security:rls` passed for 751 tenant-scoped tables across 254 SQL files.
- `bun run db:migrations:smoke -- --scenario both` passed after V151: fresh applied and validated 151 migrations through V151; upgrade applied 150 migrations through V150, applied V151, and validated 151 migrations.

## Required Completion Evidence

- [x] Final mapping manifest path: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase1-mapping.json`
- [x] Final SQL index path: `.agents/knowledge-base/Scrolls/indexes/sql-file-index.md`
- [x] Filename guard command and result: `bun run db:sql:naming-guard` passed with 310 current SQL files, 310 manifest rows, 156 prefixed files, 152 alias-only exceptions, 4 bootstrap-only exceptions, 23 pack files checked, and 148 pack markers checked.
- [x] Phase 1 mapping check command and result: `node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --check` passed with 310 rows and 0 collisions.
- [x] Schema-pack command and result: `bun run db:schema:sync -- --dry-run` passed; targeted generators refreshed where local inputs existed, with personal-db live regeneration blocked by missing local snapshot/credentials.
- [x] Docker/Flyway command and result or blocker: `bun run db:migrations:source-check`, `bun run db:sql:docker-connectivity -- --json`, and the six Docker schema smoke scripts passed; no Docker blocker remains.
- [x] Exception list path: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase1-mapping.json` (`files[].exceptionReason`)
- [x] Follow-up issues/checklists: local SQL gap checklist updated at `.agents/Scrolls/checklists/sql-gap-improvement-checklist.md`.
