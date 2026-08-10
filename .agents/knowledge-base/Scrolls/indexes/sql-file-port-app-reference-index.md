# SQL File Port-App Naming Reference Index

Last updated: 2026-06-13

## Canonical Plan

- Strategy: `.agents/knowledge-base/Scrolls/strategies/sql-file-port-app-naming-strategy.md`
- Checklist: `.agents/knowledge-base/Scrolls/checklists/sql-file-port-app-naming-checklist.md`
- Active local SQL index: `.agents/Scrolls/indexes/sql-file-index.md`
- Existing local SQL strategy: `.agents/Scrolls/strategies/sql-schema-improvement-strategy.md`
- Existing local SQL checklist: `.agents/Scrolls/checklists/sql-gap-improvement-checklist.md`
- Phase 1 refreshed SQL index: `.agents/knowledge-base/Scrolls/indexes/sql-file-index.md`
- Phase 1 mapping manifest: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase1-mapping.json`
- Phase 1 report: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase1-report.md`
- Phase 2 current mapping: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase2-current-mapping.json`
- Phase 2 report: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase2-report.md`
- Phase 3 governance report: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase3-governance-report.json`
- Phase 4 ownership/drift report: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase4-ownership-report.json`
- Phase 1 generator/checker: `apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs`
- Phase 3 filename guard: `apps/app-shell-app/platform-ops/scripts/db/sql-port-app-filename-guard.mjs`
- Phase 4 ownership/drift guard: `apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs`

## Filename Target

`{port}_{app-name}_{sql-file-name}.sql`

The prefix identifies the owner. The original SQL filename remains after the prefix so existing order markers and semantic names remain visible.

## App Port Reference

| Owner slug | Port | Source |
|---|---:|---|
| shell | 3000 | App Shell runtime |
| sandbox | 3000 | `subapps.json` `/sandbox` entry |
| chat | 3001 | `subapps.json` `/chat` entry |
| crm | 3002 | `subapps.json` `/crm` entry |
| projects | 3003 | `subapps.json` `/projects` entry |
| finance | 3004 | `subapps.json` `/finance` entry |
| creative | 3005 | `subapps.json` `/creative` entry |
| product | 3006 | `subapps.json` `/product` entry |
| success | 3007 | `subapps.json` `/success` entry |
| legal | 3008 | `subapps.json` `/legal` entry |
| tech | 3009 | `subapps.json` `/tech` entry |
| game | 3010 | `subapps.json` `/game` entry |
| front-end | 3013 | `subapps.json` public front-end entry |
| backend | 8080 | Backend Flyway migration roots are alias-only for this cleanup |
| personal-db | 5433 | `PORTS.personalDb` provider database service |

## Rename Classifications

| Classification | Rename policy |
|---|---|
| App-local schema source | Rename after Phase 1 mapping and collision check. |
| Generated schema mirror | Update generator first, then regenerate or rename as generated output. |
| Combined `999_*` pack | Rename after member files and generator are updated; verify pack ordering. |
| Flyway migration root | Permanent alias-only policy for this cleanup. Do not rename or edit applied `V...__*.sql` files; create a new migration instead. |
| Provider bootstrap | Rename only with bootstrap-only label and script updates. |
| Drizzle migration | Treat like migration history; do not rename if already applied. |
| Reference-only candidate | Rename only after owner and promotion status are documented. |

## Backend/Flyway Alias Policy

The active backend Flyway migration roots remain alias-only:

- `services/chat/chat-gateway/src/main/resources/db/migration`
- `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration`

Use the mapping manifests and catalog aliases for `8080_backend_*` visibility. Do not rename or edit existing `V...__*.sql` files for this port-app naming cleanup, because applied Flyway migrations are checksum history and can fail backend startup if their identity or body changes. Compatibility decisions for duplicate migration bodies belong in `apps/app-shell-app/platform-ops/scripts/db/migration-duplicate-body-allowlist.json`, not in migration-body comments.

## Initial Reference Commands

```bash
node -e 'const fs=require("fs"); const apps=JSON.parse(fs.readFileSync("libraries/platform/app-shell/src/manifest/subapps.json","utf8")); for (const a of apps) if (a.id&&a.port) console.log(a.id+" "+a.port+" "+(a.basePath||""));'
```

```bash
bun run db:schema:sync -- --dry-run
```

```bash
bun run db:sql:docker-connectivity -- --json
```

## Phase 1 Verification

```bash
node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --write
node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --check
```

Latest Phase 1 check result:

- Current source-like SQL files: 310
- Prior local SQL index files: 310
- Mapping rows: 310
- New-path collisions: 0
- Unclassified SQL files: 0
- Exception rows missing reasons: 0

## Phase 2 Verification

```bash
node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --phase2 --write
node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --phase2 --check
bun run db:schema:sync -- --dry-run
```

Latest Phase 2 check result:

- Approved rename rows: 156
- Approved old paths still present: 0
- Approved new paths missing: 0
- Alias/review rows preserved at original paths: 154
- Current source-like SQL files: 310
- Prior local SQL index files: 310
- Mapping rows: 310
- New-path collisions: 0
- Unclassified SQL files: 0
- Exception rows missing reasons: 0
- Schema-pack dry run: passed for 8 targets.
- Personal DB generator limitation: live regeneration needs `AIRTABLE_API_KEY` or a personal Airtable snapshot; checked-in personal DB SQL was refreshed from the rename manifest for Phase 2.

## Phase 3 Verification

```bash
bun run db:sql:naming-guard
bun run db:schema:sync -- --dry-run
bun run db:migrations:source-check
bun run db:sql:docker-connectivity -- --json
bun apps/app-shell-app/platform-ops/scripts/db/platform-schema-smoke.mjs --container wa-aas-postgres --json
bun apps/app-shell-app/platform-ops/scripts/db/chat-schema-smoke.mjs --container wa-aas-postgres --json
bun apps/app-shell-app/platform-ops/scripts/db/crm-schema-smoke.mjs --container wa-aas-postgres --json
bun apps/app-shell-app/platform-ops/scripts/db/finance-schema-smoke.mjs --container wa-aas-postgres --json
bun apps/app-shell-app/platform-ops/scripts/db/creative-schema-smoke.mjs --container wa-aas-postgres --json
bun apps/app-shell-app/platform-ops/scripts/db/projects-schema-smoke.mjs --container wa-aas-postgres --json
```

Latest Phase 3 check result:

- Current SQL files: 310
- Manifest rows: 310
- Prefixed files: 156
- Alias-only exceptions: 152
- Bootstrap-only exceptions: 4
- Review-resource-reference exceptions: 2
- Pack files checked: 23
- Pack markers checked: 148
- Missing current/manifest paths: 0
- Guard failures: 0
- Schema-pack dry run: passed for 8 targets.
- Flyway source check: passed with 151 migrations, latest V151, suggested next V152, 0 duplicate versions, 0 version gaps, 2 allowed duplicate bodies, and 10 allowed backward-compat flags.
- Docker connectivity: passed against `wa-aas-postgres/wa_aas`; 308 files, 26 SQL families, all command files present, 0 failures, launch init mount present. This connectivity proof predates V150/V151 and was not rerun in Phase 10.
- Docker schema smokes: platform, chat, CRM, finance, creative, and projects packs all passed against temporary databases on `wa-aas-postgres`.
- Final local SQL index mirror: `.agents/Scrolls/indexes/sql-file-index.md` matches `.agents/knowledge-base/Scrolls/indexes/sql-file-index.md`.

## Phase 4 Verification

```bash
bun run db:sql:ownership-guard
```

Latest Phase 4 check result:

- Ownership/drift guard: passed.
- Mirror pairs checked: 6.
- Mirror drift failures: 0.
- Rerunnable SQL files scanned for triggers: 157.
- `CREATE TRIGGER` statements audited: 396.
- Unguarded trigger statements: 0.
- Strict trigger mode: enabled by default for `bun run db:sql:ownership-guard`.

## Phase 5 Verification

```bash
node apps/chat-app/scripts/generate-postgres-schema-pack.mjs
bun run db:sql:ownership-guard
bun apps/app-shell-app/platform-ops/scripts/db/chat-schema-smoke.mjs --container wa-aas-postgres --json
node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --check
node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --phase2 --check
```

Latest Phase 5 check result:

- Chat trigger remediation: canonical Chat SQL source guarded and generated mirrors refreshed.
- Ownership guard: strict mode passed with 6 mirror pairs checked, 0 mirror drift failures, 396 trigger statements audited, and 0 unguarded trigger statements.
- Chat schema smoke: passed against `wa-aas-postgres`; inboxes, channels, conversations, and messages tables returned true.
- Phase 1/2 inventory checks: passed with 310 current SQL files, 310 prior-index files, 310 mapping rows, 0 collisions, 0 unclassified files, and 0 exception rows missing reasons.

## Phase 6 Verification

```bash
node apps/chat-app/scripts/generate-postgres-schema-pack.mjs
node apps/crm-tool/scripts/generate-postgres-schema-pack.mjs
node apps/finance-app/scripts/generate-postgres-schema-pack.mjs
node apps/finance-app/scripts/generate-airtable-raw-postgres-pack.mjs --snapshot-json=libraries/artifacts/schema-packs/finance/airtable-raw/airtable-snapshot.json
node apps/creative-app/scripts/generate-postgres-schema-pack.mjs
node apps/project-management/scripts/generate-postgres-schema-pack.mjs
bun run db:schema:sync -- --dry-run
bun run db:migrations:source-check
bun run db:sql:naming-guard
bun run db:sql:ownership-guard
node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --check
node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --phase2 --check
```

Latest Phase 6 check result:

- V98/V108 and V106/V109 compatibility duplicates are documented in `migration-duplicate-body-allowlist.json`; migration bodies remain unedited checksum history.
- Ownership README notes are present beside Chat, CRM, Finance normalized, Finance Airtable raw, Creative, Projects, and Personal DB SQL families.
- Schema-pack regeneration passed for Chat, CRM, Finance normalized, Finance Airtable raw from checked-in snapshot, Creative, and Projects.
- Personal DB generator limitation: live regeneration still needs `AIRTABLE_API_KEY` or a local personal Airtable snapshot; the generator template and checked-in Personal DB README were updated.
- Phase 1/2 inventory checks passed with 310 current SQL files, 310 prior-index files, 310 mapping rows, 0 collisions, 0 unclassified files, and 0 exception rows missing reasons.
- Schema-pack dry run: passed for 8 targets.
- Flyway source check: passed with 151 migrations, latest V151, suggested next V152, 0 duplicate versions, 0 version gaps, 2 allowed duplicate bodies, and 10 allowed backward-compat flags.
- Naming guard: passed with 310 current SQL files, 310 manifest rows, 156 prefixed files, 152 alias-only exceptions, 4 bootstrap-only exceptions, 23 pack files checked, and 148 pack markers checked.
- Ownership guard: passed with 6 mirror pairs checked, 0 mirror drift failures, 157 rerunnable SQL files scanned for triggers, 396 `CREATE TRIGGER` statements, and 0 unguarded trigger statements.

## Phase 7 Verification

```bash
bun run db:migrations:source-check
bun run db:sql:naming-guard
bun run db:migrations:applied-edit-check -- --base HEAD --json
node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --check
node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --phase2 --check
```

Latest Phase 7 check result:

- Backend Flyway roots are permanently alias-only for this cleanup: chat-gateway migrations and App Shell migrations.
- Duplicate migration compatibility reasons live in `migration-duplicate-body-allowlist.json`; existing migration bodies stay checksum-stable.
- Flyway source check: passed with 151 migrations, latest V151, suggested next V152, 0 duplicate versions, 0 version gaps, 2 allowed duplicate bodies, and 10 allowed backward-compat flags.
- Naming guard: passed with 310 current SQL files, 310 manifest rows, 156 prefixed files, 152 alias-only exceptions, 4 bootstrap-only exceptions, 23 pack files checked, and 148 pack markers checked.
- Applied-edit guard: passed against `HEAD` with 0 violations.
- Phase 1/2 inventory checks: passed with 310 current SQL files, 310 prior-index files, 310 mapping rows, 0 collisions, 0 unclassified files, and 0 exception rows missing reasons.

## Phase 8 Verification

```bash
node --check apps/app-shell-app/platform-ops/scripts/db/flyway-smoke.mjs
bun apps/app-shell-app/platform-ops/scripts/db/flyway-smoke.mjs --help
bun run db:migrations:smoke -- --scenario both
```

Latest Phase 8 check result:

- `flyway-smoke.mjs` now discovers the latest source migration version by default instead of pinning V112.
- Fresh disposable Flyway smoke passed through current V151 and validated 151 migrations.
- Non-empty upgrade smoke passed by applying through V150, applying pending V151, and validating 151 migrations.
- The smoke ran against ephemeral Docker Postgres/Flyway containers and cleaned up after completion.

## Phase 9 Verification

```bash
bun run security:rls
bun run db:migrations:source-check
bun run db:sql:naming-guard
node apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs --strict-triggers
node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --check
node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --phase2 --check
bun run db:migrations:smoke -- --scenario both
```

Latest Phase 9 check result:

- RLS architecture decision: tenant-scoped DB-backed tables require SQL-level PostgreSQL RLS policy coverage in addition to app-layer tenancy and permission checks.
- Forward migration: `services/chat/chat-gateway/src/main/resources/db/migration/V150__enable_rls_for_telephony_destination_blocklist.sql`.
- RLS coverage: `bun run security:rls` passed for 751 tenant-scoped tables across 254 SQL files.
- Phase 1/2 inventory checks: passed with 310 current SQL files, 310 prior-index files, 310 mapping rows, 0 collisions, 0 unclassified files, and 0 exception rows missing reasons.
- Naming guard: passed with 310 current SQL files, 310 manifest rows, 156 prefixed files, 152 alias-only exceptions, 4 bootstrap-only exceptions, 23 pack files checked, and 148 pack markers checked.
- Ownership guard: passed with 6 mirror pairs checked, 0 mirror drift failures, 157 rerunnable SQL files scanned for triggers, 396 `CREATE TRIGGER` statements, and 0 unguarded trigger statements.
- Flyway source check: passed with 151 migrations, latest V151, suggested next V152, 0 duplicate versions, 0 version gaps, 2 allowed duplicate bodies, and 10 allowed backward-compat flags.
- Flyway smoke: fresh applied and validated 151 migrations through V151; upgrade applied 150 migrations through V150, applied V151, and validated 151 migrations.
- Open runtime security proof remains tracked outside this naming index: DB-session RLS context and live cross-tenant direct-object denial probes.

## Phase 10 Verification

```bash
bun run db:migrations:source-check
bun run db:sql:naming-guard
node apps/app-shell-app/platform-ops/scripts/db/sql-ownership-drift-guard.mjs --strict-triggers
node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --check
node apps/app-shell-app/platform-ops/scripts/db/sql-port-app-phase1-inventory.mjs --phase2 --check
bun run security:rls
bun run db:migrations:smoke -- --scenario both
```

Latest Phase 10 check result:

- High-value table comments migration: `services/chat/chat-gateway/src/main/resources/db/migration/V151__add_high_value_table_comments.sql`.
- V151 adds conditional table comments for high-value non-finance operator surfaces across tenancy, sessions, platform events, service runs/artifacts, Chat, Inbox OS, CRM, Creative, Project Management, and Telephony.
- Phase 1/2 inventory checks: passed with 310 current SQL files, 310 prior-index files, 310 mapping rows, 0 collisions, 0 unclassified files, and 0 exception rows missing reasons.
- Naming guard: passed with 310 current SQL files, 310 manifest rows, 156 prefixed files, 152 alias-only exceptions, 4 bootstrap-only exceptions, 23 pack files checked, and 148 pack markers checked.
- Ownership guard: passed with 6 mirror pairs checked, 0 mirror drift failures, 157 rerunnable SQL files scanned for triggers, 396 `CREATE TRIGGER` statements, and 0 unguarded trigger statements.
- RLS coverage: `bun run security:rls` passed for 751 tenant-scoped tables across 254 SQL files.
- Flyway source check: passed with 151 migrations, latest V151, suggested next V152, 0 duplicate versions, 0 version gaps, 2 allowed duplicate bodies, and 10 allowed backward-compat flags.
- Flyway smoke: fresh applied and validated 151 migrations through V151; upgrade applied 150 migrations through V150, applied V151, and validated 151 migrations.

## Open Decisions

- [x] Confirm whether the separator should remain `_` or change to `-` before Phase 2 renames: `_` was used for Phase 2.
- [x] Confirm whether backend/Flyway files should remain alias-only permanently: yes, active Flyway roots remain alias-only for this cleanup because applied migration filenames and bodies are checksum history.
- [x] Confirm where the final mapping manifest should live: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase1-mapping.json`.
- [x] Confirm whether generated mirrors should be kept, symlinked, or removed after canonical paths are renamed: generated mirrors were kept and refreshed with prefixed filenames for Phase 2.
