# CRUD Status Audit — All Apps (Full UI-to-DB Path)

Generated 2026-06-26. Scope: every table owned by an app's schema pack, traced
frontend page/form → API route → service controller → repository SQL, for each
of Create / Read / Update / Delete.

**Legend:** ✅ full UI-to-DB path · 🟡 backend-only (op exists in service but no
frontend trigger) · ❌ not implemented.

Per-app matrices (one row per table) live alongside this file:
[crm.md](./crm.md) · [finance.md](./finance.md) · [chat.md](./chat.md) ·
[creative.md](./creative.md) · [project-management.md](./project-management.md) ·
[tech.md](./tech.md)

## Headline correction: ~295 tables, not ~600

The raw `CREATE TABLE` count (~600) is roughly **2× inflated** in every app: each
app's `_999_*-schema-pack.sql` re-declares the same tables already defined in the
numbered migration files. Distinct table counts are about half.

## Cross-app rollup

| App | Distinct tables | Full CRUD ✅ | Read-only | Backend-only 🟡 | Orphan (no SQL refs) |
|-----|----------------:|-------------:|----------:|----------------:|---------------------:|
| CRM | 70 | 9 | 6 | ~7 | 17 |
| Finance | 77 | 1 | 27 | 34 | 15 |
| Chat | 43 | 0 | 0 | 5 | 27 |
| Creative | 47 | 2 | 23 | 2 | 11 |
| Project-mgmt | 44 | 10 | 4 | 4 | 26 |
| Tech | 14 | 0 | 14 | 0 | 0 |
| **Total** | **295** | **22** | **74** | **~52** | **96** |

(Rows don't always sum to the table count: some apps have a "partial UI write"
bucket — at least one op wired but not full CRUD — folded into the per-app reports.)

## What this says at a glance

- **Full end-to-end CRUD is rare: ~22 of 295 tables (7%).** Mostly CRM core
  entities (contacts/companies/deals/properties/locations/sources/offers + a few
  more) and the PM native projects/tasks surface.
- **~96 tables (~33%) are orphans** — schema is declared but **zero** SQL touches
  them anywhere in the services. These are unbuilt feature areas shipped as empty
  schema (CRM sales-collateral & admin/governance; chat's superseded `inbox_os`
  conversation tables; creative ab-tests/decks; PM's normalized collaboration
  child tables stored instead as JSON blobs).
- **Hard DELETE is nearly absent.** Almost every app "deletes" via a soft
  archive/status flip. Only a handful of tables have a real `DELETE FROM`
  reachable from the UI (CRM core entities + a couple creative tables).
- **Sync/snapshot-fed, not UI-written.** Finance, creative, chat-directory, and
  PM's `personal_airtable.*` tables are largely populated by Airtable→Postgres
  sync agents or snapshot imports — their screens are read-only and several
  live-write paths are disabled (creative `POST /sync-airtable` → 410, finance
  cards are an in-memory sandbox).

## Important caveats discovered during the audit

These materially affect how to read the numbers:

1. **CRUD often lives outside the app's named service.** CRM core-entity writes
   and reads live in `services/chat/chat-gateway`, not `services/crm`. The entire
   finance Kotlin repository layer lives under
   `services/App-Shell/app-shell/.../chat/gateway/finance/`, not `services/finance/`
   (which is JS/TS tooling only). All `/backend/*` is one aggregated Micronaut JVM.
2. **Schema packs are out of sync with the live data model in both directions.**
   - *Missing schema:* creative writes ~13 tables (review/approval/video/live/ai)
     and tech writes 3 server tables that are **not** defined in the app's
     `db/` pack. PM's real projects/tasks model lives in a `projects_state.state_json`
     blob, not the normalized tables.
   - *Superseded schema:* chat's app pack deploys as the `inbox_os` schema, but the
     live messaging UI runs on a separate `chat_*` schema owned by Flyway
     migrations — the pack's `conversations`/`messages`/`inboxes` are dead.
3. **Dynamic-table SQL is invisible to literal grep.** Creative and PM use
   `UPDATE $tableName` / `queryScoped(tableName, …)` helpers; finance/chat use
   schema-qualified SQL (`inbox_os.`). Cells affected were verified by reading the
   helper bodies, not just grepping table names.
4. **Chat UI-trigger evidence is inferential** for the directory feature — routes
   are confirmed wired (controller + whitelist + tests) but the bootstrap fetch is
   built through a proxy facade, so no literal call-site string was read.

## Per-app one-liners

- **CRM** ([crm.md](./crm.md)) — Best CRUD coverage in the repo. 9 full-CRUD
  tables (7 core entities + automations + forms). Delete almost universally
  missing elsewhere; 6 write-only "growth tool" tables; contact→list/tag
  membership has no product write path; 17 orphan tables (~24%).
- **Finance** ([finance.md](./finance.md)) — Only 1 full-CRUD table
  (`finance_tax_form_outputs`). 27 normalized accounting/close/statements tables
  have a read endpoint but **no writer** (empty screens). `finance_cards` issuance
  is an in-memory map, never INSERTed. 15 raw airtable tables are sync-only orphans.
- **Chat** ([chat.md](./chat.md)) — 0 full-CRUD on pack tables; no Update path on
  any. Only the "Chat App Directory" feature (11 tables) is wired, all partial.
  27 of 43 tables are pure orphans; the real messaging schema is elsewhere (`chat_*`).
- **Creative** ([creative.md](./creative.md)) — Only 2 tables with real
  end-to-end delete. Reporting/swipe/writer-room group is read-only fed by a
  snapshot loader that's **only invoked from tests**; live ingest is 410. 11 orphan
  tables back UI screens running on mock data. App schema is incomplete vs runtime.
- **Project-management** ([project-management.md](./project-management.md)) — 10
  full UI-to-DB tables (native projects/tasks/sprints, mostly via a `state_json`
  blob). No hard delete in scope. 25 of 33 collaboration child tables are orphans
  (children persisted as JSON in parent rows). `personal_airtable.*` is sync-owned.
- **Tech** ([tech.md](./tech.md)) — Entirely read-only: 0 writes against any of
  the 14 owned tables anywhere. 10 of 14 are reduced to a `COUNT(*)` metadata read.
  The 3 tables the backend actually writes aren't in the app schema.

## Apps with no owned schema

`app-shell-app`, `customer-success-app`, `game-app`, `legal-app`, `product-app`
are thin shells / not-yet-built surfaces with no `CREATE TABLE` of their own — no
CRUD to audit. (`app-shell-app` has 2 infra tables only.)
