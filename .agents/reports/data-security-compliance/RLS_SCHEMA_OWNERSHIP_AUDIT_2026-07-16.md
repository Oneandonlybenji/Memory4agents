# RLS And Schema Ownership Audit

Date: 2026-07-16 (America/New_York)

Checkout:
`/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/030b4058661a168e5de36cd4b36e76dd3b5cca0144f482a9239d6350b8137e1f`

Program checklist:
[`repo-wide-improvement-execution-checklist-2026-07-16.md`](../../Scrolls/checklists/repo-wide-improvement-execution-checklist-2026-07-16.md)

## Decision

The canonical RLS gate is now source-aware and passes with zero unapproved
findings. That does not close production tenant isolation. Thirty-three tables
remain under owner-tagged, dated exceptions, and restricted-role runtime proof
is still open.

## Why The Previous Result Was Misleading

The previous checker scanned every historical `CREATE TABLE` definition as an
independent current table. It mixed authoritative migrations, generated schema
packs, and desktop SQLite, matched tenant-like columns inside foreign-key
targets, ignored migration order, and could collide schema-qualified and
unqualified table names.

Its 224 findings across 382 SQL files classified as:

| Legacy finding class | Definition rows |
| --- | ---: |
| Authoritative policy gaps | 98 |
| Generated mirrors | 116 |
| Desktop SQLite/non-PostgreSQL | 10 |
| Reviewed exceptions | 0 |
| Total | 224 |

Those 224 historical definition rows represented 108 unique table names, not
224 current authoritative PostgreSQL tables.

## Corrected Enforcement Model

[`rls-policy-analysis.mjs`](../../../apps/app-shell-app/platform-ops/scripts/quality/rls-policy-analysis.mjs)
now:

- replays the final table and policy state in migration order;
- keeps schema-qualified table identities distinct;
- recognizes Chat Gateway Flyway, App Shell Flyway, and Projects Drizzle as
  authoritative migration runtimes;
- treats generated schema packs and desktop SQLite as classified audit inputs,
  not enforcement duplicates;
- requires reviewed exceptions to include an owner, reason, and current review
  date;
- rejects stale, malformed, or no-longer-matching exceptions.

Before forward hardening, the corrected analyzer found 112 current
authoritative gaps:

| Runtime source | Gaps |
| --- | ---: |
| Chat Gateway Flyway | 50 |
| App Shell Flyway | 35 |
| Projects Drizzle | 27 |
| Total | 112 |

## Forward Hardening

Generated forward migration
[`V259__harden_current_tenant_table_rls.sql`](../../../services/chat/chat-gateway/src/main/resources/db/migration/shared/V259__harden_current_tenant_table_rls.sql)
adds 79 direct-key `FOR ALL` policies and records the six Flyway exceptions in
the migration itself. The deterministic generator is
[`generate-rls-forward-hardening.mjs`](../../../apps/app-shell-app/platform-ops/scripts/quality/generate-rls-forward-hardening.mjs).

Current canonical result:

| Metric | Result |
| --- | ---: |
| Authoritative SQL files | 258 |
| Final tenant-scoped tables | 496 |
| Unapproved findings | 0 |
| Invalid or stale exceptions | 0 |
| Approved exceptions | 33 |

Approved exception ownership:

| Owner | Tables | Review date | Required closure |
| --- | ---: | --- | --- |
| `project-management` | 27 | 2026-08-15 | Reconcile the Drizzle journal, schema declarations, and snapshots; then add native policies in the Projects migration runtime. |
| `finance-platform` | 4 | 2026-08-15 | Add parent-join policies through `adjustment_id`, `reconciliation_id`, or `close_period_id`, with restricted-role tests. |
| `identity-platform` | 2 | 2026-10-15 | Re-review pre-auth token/verification lookup design and prove the minimum required database privilege. |

The machine-readable exception registry is
[`rls-policy-exceptions.json`](../../../apps/app-shell-app/platform-ops/scripts/quality/rls-policy-exceptions.json).

## Audit-Only Definitions

The corrected audit also classifies definitions outside the canonical runtime
gate:

| Classification/owner | Definitions |
| --- | ---: |
| CRM generated schema mirrors | 126 |
| Finance generated schema mirrors | 74 |
| Legal generated schema mirrors | 38 |
| Projects generated schema mirrors | 80 |
| Desktop SQLite local tables | 11 |
| Total | 329 |

These rows are not silently ignored. They remain visible through
`--json --include-audit`, but they cannot inflate or satisfy authoritative
PostgreSQL policy coverage.

## Verification

- `bun run security:rls`: pass for 496 authoritative tenant-scoped tables across
  262 SQL files with 33 approved exceptions.
- Analyzer and generator tests: 9 pass, 0 fail.
- Generator reproducibility: current with 79 policies and 6 migration comments.
- Duplicate Flyway versions: zero.
- Disposable PostgreSQL/Flyway fresh apply: 255 migrations applied through
  V259, then validation passed.
- Disposable PostgreSQL/Flyway upgrade apply: schema applied through V258,
  V259 applied as one forward migration, then validation passed.
- Scoped `git diff --check`: pass.
- SQL port-app filename guard: pass for 460 current SQL files and 460 manifest
  rows, with zero unclassified rows or collisions.
- SQL ownership drift guard: all six mirror pairs exact; 420 trigger statements
  in rerunnable SQL have zero unguarded cases.
- Migration doctor source/compatibility gate: 255 migrations, zero duplicate
  versions, zero unapproved duplicate bodies or gaps, and zero unapproved
  backward-compatibility findings.
- Platform, Chat, CRM, Finance, Creative, and Projects disposable PostgreSQL
  schema smokes: pass.

## Remaining Work

1. Reconcile Projects Drizzle ownership. Its journal records only `0000` while
   later migration files and snapshots exist, and the TypeScript schema does not
   declare all 27 current tables. Running generation before reconciliation could
   produce destructive drift.
2. Replace the four Finance exceptions with parent-join RLS predicates and
   restricted-role integration tests.
3. Prove the two pre-auth identity exceptions use a narrowly privileged role and
   cannot expose another user's token state.
4. Supply an approved snapshot or live provider input for the Finance Airtable
   Raw and Personal DB generators. All other offline-capable schema-pack
   generators were refreshed on 2026-07-16.
5. Define and activate the restricted database role, tenant-context GUC
   contract, table-owner bypass removal, worker/migration context, rollback, and
   same-tenant/cross-tenant runtime tests.

## Sprint Recommendation

Treat the next sprint as exception burn-down, not new schema expansion:

1. Projects Drizzle journal/schema/snapshot reconciliation.
2. Finance parent-join policies and focused database tests.
3. Restricted-role staging harness and cross-tenant denial proof.
4. Check in approved provider snapshots so Finance Airtable Raw and Personal DB
   can participate in deterministic offline regeneration.
5. Pre-auth identity privilege review before the 2026-10-15 exception date.
