# Database Structure Report — Gaps & Improvements

_Generated 2026-06-08. Scope: every `*.sql` file backing the app surfaces under `apps/**` and
their `services/**` groups. Every finding was confirmed by direct file read / `grep` — each cites
an exact migration (`Vxx__name.sql`) so any claim can be spot-checked in one command._

> Companion to `APP_SHELL_DRIFT_REPORT.md`. That report covers **scaffolding/structure** drift.
> This one covers the **database schema itself**: integrity, indexing, tenancy/RLS, data types,
> and growth.

---

## 0. The one thing to understand first: there is ONE database, and the apps don't own their SQL

The single most important fact for reading this report:

**The apps do not have their own databases.** There is **one canonical schema**, defined as a Flyway
migration set, and every `apps/*/**.sql` file is a **generated mirror** of it.

- **Canonical source of truth** = the Flyway migrations, run by the `chat-gateway` service:
  - `services/chat/chat-gateway/src/main/resources/db/migration/` — `V1`–`V124` (~108 files)
  - `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/` — `V95`–`V120` (~16 files)
  - These two directories are **one shared Flyway version space**. Verified in
    `services/chat/chat-gateway/src/main/resources/application.yml:317`, which loads **both**
    `classpath:db/migration` **and** `classpath:db/app-shell/migration` into a single datasource.
    App-Shell has **no Flyway config of its own** — `chat-gateway` runs everything into one database.
- **Generated mirrors** = `apps/*/db/postgres-schema/`, `apps/*/schema_*/postgres/`,
  `services/finance/personal-db/`, etc. Their headers say so verbatim:
  `-- Mirrored from services/chat/chat-gateway/.../V33__create_crm_schema.sql`,
  `-- Refreshed into apps/crm-tool on 2026-05-05T09:47:21.615Z`. They are produced by
  `package.json` → `db:schema:generate` (`services/sandbox/scripts/db/generate-schema-packs.mjs`).

**Why this matters for every recommendation below:** the fix for almost every gap belongs in the
**canonical migration** (a new `V125+` migration), after which the packs regenerate. "Edit the app's
SQL pack" is almost always wrong — it will be overwritten on the next `db:schema:generate`.

### Scale (canonical schema, scoped counts)

| Metric | Count |
|---|---|
| Tables | ~244 `CREATE TABLE` (270 distinct names incl. schema-qualified) |
| Foreign keys | ~553 |
| `ON DELETE` rules | 376 `CASCADE` · 102 `SET NULL` |
| Indexes | ~495 |
| `updated_at` columns | ~410 |
| `set_updated_at` triggers | ~109 |
| RLS: `ENABLE ROW LEVEL SECURITY` | 278 |
| RLS: `CREATE POLICY` | 1,112 |
| PK types | UUID (dominant) · TEXT/VARCHAR (~confined to external-id/airtable keys) |

### Two things that are genuinely GOOD (so we don't "fix" them)

- **Timestamps are uniformly `timestamptz`.** An early grep suggested ~460 bare `timestamp`
  columns; on verification that was a false positive (the token `timestamp` inside
  `timestamp with time zone`). **Real bare-`timestamp` column defs = 0.** All five domain audits
  independently confirmed their slice is fully timezone-aware. Leave it alone.
- **Idempotency, dedupe, and external-storage offload patterns already exist and are well-built**
  in the ops/workflow/notification layer (`workflow_command_outbox` dedupe_key, `service_runs`
  dedupe_key, `memory_events` idempotency_key, `service_artifacts` external storage + retention,
  `finance_card_webhook_events` double-unique). The gap is **inconsistent application**, not
  absence — the good patterns just need to be copied to the tables that skipped them.

---

## 1. Executive summary — systemic findings, ranked

These cut across every domain; they are the highest-leverage work because one fix touches many tables.

| # | Systemic finding | Severity | Where |
|---|---|---|---|
| S1 | **RLS baseline (V121) is staged but NOT enforced, AND its predicates are wrong** — no `FORCE`, no GUC wiring, app connects as table owner → policies gate nothing today; the predicates that exist scope by *creator/sender* not *membership/recipient*; ~dozen PII tables omitted | **HIGH** | `V121` |
| S2 | **Bare-UUID tenant columns with NO foreign key** on newer tables — orphan + tenant-spoof risk | **HIGH** | V40, V96, V97, V112, V122, V124 |
| S3 | **Unindexed foreign-key columns** — pervasive; cheapest high-ROI fix | **HIGH** | V33, V42, V57, V116, V40 |
| S4 | **Audit/event tables use `ON DELETE CASCADE`** — deleting a parent silently destroys its audit trail; financial/audit events are freely UPDATE/DELETE-able (not append-only) | **HIGH** | V124, V30, V116, V118 |
| S5 | **Idempotency missing at specific ingest points** despite good patterns elsewhere | **MED** | V69, V57, V116, V61 |
| S6 | **Unbounded high-growth tables with no partitioning / retention / TTL** | **MED** | V61, V63, V69, V75, V40, V96 |
| S7 | **Generated schema packs have drifted** — two output dirs disagree; duplicate migrations | **MED** | pack dirs, V98≡V108, V116≡V119 |
| S8 | **Secrets stored plaintext** — TOTP secrets, Google OAuth tokens | **MED** | V83, V6 |
| S9 | **Status modeled three different ways** — `text`+CHECK vs real PG enums vs unconstrained `text` | **MED** | V33/V53–55, V69, V112–114 |
| S10 | **`updated_at` is not trigger-maintained on most tables** (~410 columns, ~109 triggers) | **LOW** | repo-wide |
| S11 | **Two parallel messaging stores** (`chat_*` vs `inbox_os.*`), mid-migration, unlinked | **MED** | V4–V14 vs V69 |
| S12 | **Money integrity gaps** — see Finance section; no immutable ledger | **HIGH** (finance) | V2, V31, V116 |

---

## 2. Systemic findings in detail

### S1 — RLS (V121) is staged but not enforced, and its predicates are wrong (HIGH)

`V121__add_rls_policy_baseline.sql` (4,489 lines) enables RLS on 278 tables and writes 1,112
policies that scope rows via session GUCs: `wa_aas_security.current_organization_id()`,
`current_workspace_id()`, `current_user_id()`, `is_platform_admin()`. The **breadth is impressive**
— but it has a fundamental enforcement problem on top of predicate defects.

**(0) The policies are dormant — they gate nothing at runtime today.** Three facts, all verified:
- V121 contains **zero `FORCE ROW LEVEL SECURITY`** statements — it only `ENABLE`s RLS. Under
  Postgres, the **table owner bypasses non-forced RLS entirely.**
- The application connects as `${DB_USER}` (`application.yml:269`) — the same role Flyway uses to
  run the migrations, i.e. the table owner. So the app's own queries skip every policy.
- **Nothing in the Kotlin codebase sets the `wa_aas.*` GUCs** (no `set_config`/`SET LOCAL` /
  `wa_aas_security` references found under `services/chat/chat-gateway/src/main`). With the GUCs
  unset, `current_setting(..., true)` returns NULL and every policy's OR-branches would evaluate
  false — which would break the app if RLS were enforced. It runs, which corroborates that RLS is
  currently bypassed.

So V121 is **scaffolding that provides no actual row isolation today.** This is important two ways:
it means the tenant-isolation guarantee the schema appears to offer is not real; and it means the
predicate bugs below are **latent** — naively turning on `FORCE` (or pointing the app at a
non-owner role) would simultaneously (i) start enforcing the wrong predicates and (ii) lock everyone
out of rows whose GUCs aren't being set. Enforcement wiring and predicate fixes must land together.

**The predicate defects (latent until RLS is enforced), surfaced independently by four agents:**

**(a) Wrong predicate — scopes by author/creator instead of audience/membership:**
- `chat_chats` SELECT = `created_by_user_id = current_user_id()` → would exclude the
  **`participant_user_id` of a direct/internal DM from their own conversation** (only the creator
  matches). The predicate ignores participants.
- `chat_messages` / `inbox_os.messages` SELECT = `sender_user_id = current_user_id()` → would let a
  user read only messages **they sent**, not messages **sent to them**. Inbox semantics inverted.
- `chat_notifications` scoped by `sender_user_id` instead of `recipient_user_id` (V86 has the
  recipient column; the policy uses the wrong one) → would hide recipients' own notifications.
- `organizations` / `workspaces` scope by `created_by_user_id` only → a **member who didn't create
  the tenant would not match the policy** for their own org/workspace row. The predicate never joins
  `organization_memberships` / `workspace_memberships`.
- Root cause for chat: `chat_chats` / `chat_messages` have **no `workspace_id`** (only `chat_rooms`
  got one in V85), so the generator had no tenant column to scope by and fell back to user-id.

**(b) Coverage holes — sensitive tables with NO RLS at all** (verified absent from V121):
`users` (holds `password_hash`, `email`, global `role`), `contact_identities` (email/phone PII),
`chat_attachment_objects` / `chat_message_attachments` / `inbox_os.attachments`, `twilio_call_logs`
(numbers + recordings), `outreach_action_queue` / `outreach_audit_events` / `outreach_suppression_rules`,
`chat_conversation_control_actions` / `_analysis_artifacts`, `airtable_cache`, `scheduled_job_runs`,
`ops_dead_letter_summary_snapshots`, `creative_marketing_asset_campaigns` / `creative_uploaded_asset_campaigns`.

**(c) Generator blind spot:** the RLS generator keys off an `organization_id` column. Tables that
encode tenancy as polymorphic `owner_scope` / `owner_key` text (`twilio_call_logs`,
`google_calendar_connections`) are silently skipped → call-log and calendar PII sit outside the
tenant-isolation baseline. Fix: give those tables real `organization_id`/`workspace_id` columns, or
hand-write their policies.

> **Note on card/tax tables:** the finance audit assumed App-Shell was a separate database and that
> V121's `to_regclass`-guarded RLS for `finance_card_*` / `finance_tax_*` would no-op. That premise
> is incorrect — `application.yml:317` proves the App-Shell tables co-reside in the same database,
> so **V121 RLS does apply** to them. The guards are belt-and-suspenders, not a gap.

### S2 — Bare-UUID tenant columns with no foreign key (HIGH)

Newer tables declare `organization_id uuid NOT NULL`, `workspace_id uuid`, `actor_user_id uuid`
etc. as **plain UUIDs with no `REFERENCES`** — so org/user deletion orphans the rows and nothing
prevents a write with a bogus tenant id:
- `chat_conversation_control_actions` (V122) — org/workspace/actor/approver all bare UUID.
- `outreach_action_queue` / `outreach_suppression_rules` / `outreach_audit_events` (V124).
- `chat_manager_override_requests` (V97) — **zero FKs at all**.
- **All 14 `crm_airtable.*` tables** (V40) — `organization_id`/`workspace_id` `NOT NULL` but `grep`
  finds **0** `REFERENCES organizations|workspaces`.
- `legal_*.crm_document_id` (V112), `project_management_*` task/project keys (V96, `text` keys, no FK).

### S3 — Unindexed foreign-key columns (HIGH, cheapest ROI)

The single most mechanical win. Confirmed unindexed FKs / hot-path columns:
- `crm_form_submissions(form_id, contact_id, company_id)` — **all three unindexed** (V57).
- **All 8 `creative_reporting_*` child tables** — `snapshot_id` FK unindexed (V42); every snapshot
  fan-out read is a seq scan.
- `finance_card_transactions(card_id, authorization_id)`, `finance_card_authorizations(card_id)` (V116).
- `crm_airtable.sync_runs` — **no indexes at all** (V40), vs the public `crm_sync_runs` which V47 hardened.
- `memory_events.ttl_at` unindexed (V63) → TTL sweeps full-scan a high-growth table.
- Scattered CRM/creative FKs: `crm_company_targets.company_id`, `crm_property_decks.property_id`,
  `crm_api_keys.integration_id`, `creative_ad_groups.campaign_id`, `creative_ab_tests.campaign_id`,
  `organization_billing_settings.managed_by_user_id`, `organizations.created_by_user_id` (now load-bearing for RLS).

### S4 — Audit/event tables cascade-delete and are mutable (HIGH)

Audit trails should outlive their subjects and be append-only. Here they don't and aren't:
- `outreach_audit_events.action_id → outreach_action_queue ON DELETE CASCADE` **and**
  `.chat_id → chat_chats ON DELETE CASCADE` (V124) → deleting a chat erases its compliance audit.
- Finance/tax/card **audit and event tables are freely UPDATE/DELETE-able** — only
  `finance_tax_documents.source_file_hash` has an immutability trigger (V115). `finance_card_audit_events`,
  `finance_tax_audit_events` (V118), `finance_card_authorization_events` (V116/V119) have no append-only enforcement.
- General pattern: `chat_messages.sender_user_id ON DELETE CASCADE` (V4) wipes a departing user's
  messages out of everyone's history; `SET NULL` (the denormalized `sender_name` already exists) would preserve threads.

### S5 — Idempotency gaps at ingest points (MED)

Good patterns exist (see §0); these specific ingest points skipped them:
- `inbox_os.messages.external_message_id` is indexed **non-unique** (V69) → retried provider
  webhooks duplicate messages. The older `chat_messages` got it right (`uq_chat_messages_external_message`, V5).
- `crm_form_submissions` (V57) has no provider idempotency key — only `(org, record_key)` on an
  app-generated key → a retried inbound POST creates a duplicate lead.
- `finance_card_authorization_events` (V116/V119) has no unique key → webhook redelivery duplicates
  the approve/decline audit spine.
- `platform_event_log` (V61) dedupes only on caller-supplied `event_id` PK — no natural-key uniqueness.
- CRM enrichment results (V53/54/55) have no `(entity_id, provider, type)` uniqueness → unbounded duplicate result rows.

### S6 — No retention / partitioning on unbounded tables (MED)

No table in the schema is partitioned, and these grow without bound with no TTL/archival:
`platform_event_log` (V61/V72), `memory_events` (V63), `chat_messages` + `inbox_os.messages` (V4/V69),
`chat_notifications` + delivery attempts (V86/V88), `scheduled_job_runs` (V75), `service_runs` (V78),
`crm_airtable.*` (V40), `project_management_activity_logs` (V96), `outreach_audit_events` (V124).
The right model already exists in `service_artifacts`/`asset_records` (external storage +
`retention_expires_at` + `legal_hold` + partial cleanup index, V80/V111) — extend it.

### S7 — Generated schema packs have drifted (MED)

The packs are generated, but the generator emits to **two different per-app paths** that have
**diverged — and the drift is schema-meaningful, not cosmetic**:
`apps/crm-tool/schema_crm/postgres/010_crm_core.sql` is **stale** relative to
`apps/crm-tool/db/postgres-schema/010_crm_core.sql` — the former is **missing two whole tables**
(`crm_automation_versions`, `crm_automation_runs`, from V92) **and two columns**
(`crm_companies.niche_record_key` / `niche_name`, from V94), despite identical "Refreshed on"
headers. A consumer reading the wrong pack gets an older schema. Also:
- `V98__add_creative_landing_page_projects.sql` ≡ `V108__add_creative_landing_page_projects.sql` —
  byte-identical duplicate migration.
- `finance_card_authorization_events` created in **both** `V116` and `V119`.
- `V120__repair_finance_card_transaction_reconciliation_columns.sql` re-adds 13 columns + FK + 4
  CHECKs that `V116` already declares — evidence `V116` was **edited after it shipped**, so deployed
  DBs were missing reconciliation columns for a window (rows written then need backfill verification).
- Finance schema is mirrored in **three** places (`apps/finance-app`, `apps/tech/schema_finance`,
  `services/finance/personal-db`) — the misplaced `apps/tech/schema_finance` is already flagged in
  `APP_SHELL_DRIFT_REPORT.md`.

**Fix:** make `db:schema:generate` emit one canonical pack path per app, fail CI if a second copy
drifts, and stop committing duplicate/no-op migrations.

### S8 — Secrets stored plaintext (MED)

Auth **token** hashing is otherwise excellent (sessions, email-verify, password-reset, invites, MFA
recovery codes all hashed). Two reversible secrets are stored plaintext:
- `user_mfa_settings.totp_secret TEXT` (V83) — a DB read compromises every user's second factor.
  (Must be **encrypted**, not hashed — it has to stay reversible to verify codes.)
- `google_calendar_connections.access_token` / `refresh_token` (V6) — plaintext `TEXT`.

### S9 — Status modeled three inconsistent ways (MED)

The same concept ("status") is expressed as: (a) `text`/`varchar` + `CHECK (… IN (...))` lists in
chat-gateway (`chat_messages.delivery_status` V11, `orders.status` V2 — whose CHECK is rewritten by
four migrations V15–V18); (b) **real PostgreSQL enums** in `inbox_os` (V69: `message_status`,
`conversation_status`); (c) **unconstrained `text` with no CHECK** in the newest runtime packs
(`legal_*` V112, `product_*` V113, `tech_*` V114) and on core CRM status columns (V33, V53–55, V92).
Two parallel vocabularies for chat/conversation state, and a regression to unconstrained text in the
latest tables. Pick one (PG enums or shared reference tables) and converge.

---

## 3. Per-domain findings (condensed)

Full per-table detail backs each line; severities are domain-local.

### 3.1 Identity, Access & Tenancy
- **HIGH** `users` absent from RLS; `totp_secret` plaintext (V83); `organizations`/`workspaces` RLS
  scopes by creator not membership (V121).
- **MED** `permissions_json` is `text` not `jsonb` on both membership tables (V23) — V91/V97 reparse
  it defensively; no CHECK/enum on `users.role|access_status|plan_tier` (V1) or membership roles (V23);
  email uniqueness is case-sensitive (V1 — `Foo@x.com` ≠ `foo@x.com`); `sessions` has no `revoked_at`
  (revocation is delete-only, no audit, no "log out all devices"); `company_settings.organization_id`
  nullable (V24) → legacy rows escape org scoping.
- **LOW** `updated_at` never refreshed on core auth/tenancy tables (only billing wires the trigger);
  no enforced auth-event audit (a generic `platform_event_log` sink exists but nothing guarantees
  login/MFA/role-change events are written).

### 3.2 Chat, Messaging & Notifications
- **Structural:** two disconnected stores — legacy `chat_*` (V4–V14…) and the richer `inbox_os.*`
  (V69) — with no FK linking them; app appears mid-migration. Most RLS defects (S1) trace to
  `chat_chats`/`chat_messages` lacking `workspace_id`.
- **HIGH** wrong RLS predicates (S1); attachment/PII tables unprotected (S1b); bare-UUID FKs on
  V122/V124 (S2); `inbox_os.messages` no unique `external_message_id` (S5); audit cascade (S4);
  V77 attachment `public_token_hash` is **derived from the non-secret `storage_key`** → predictable/
  forgeable if used as the live token — **verify**.
- **MED** no `(conversation_id, sent_at)` composite on `inbox_os.messages` (V69); no `edited_at`/
  `deleted_at`/edit-history on `chat_messages` (V4) though `inbox_os` has `deleted_at`; `channels_json`
  (V86) and `metadata_json` (V13) are `text` not `jsonb`; partitioning candidates (S6).

### 3.3 CRM, Enrichment & Creative
- **HIGH** `crm_form_submissions` FKs unindexed + no provider idempotency key (V57); all
  `creative_reporting_*` `snapshot_id` unindexed (V42).
- **MED** `twilio_call_logs` has no `organization_id` → only table in slice outside V121 RLS (V58);
  lander-pixel PII uses `ON DELETE SET NULL` (V66) so org-delete strands RLS-invisible PII past the
  V67 180-day retention sweep; no dedupe key on enrichment results (V53–55); core CRM `status`
  columns lack CHECKs; custom-field `jsonb` blobs aren't linked to the `crm_custom_properties`
  definition table; **no soft-delete anywhere** → org-CASCADE hard-purges all CRM/creative data.
- **LOW** string `record_key` cross-entity refs unenforced (`crm_record_refs`, V93/V94 keys);
  `crm_documents` duplicates `crm_document_recipients/_events` (V51) as in-row jsonb arrays (dual-source
  drift); no template/landing-page version history; `V98`≡`V108` duplicate.

### 3.4 Finance, Billing & Payments (most correctness-sensitive)
- **GOOD** no float/`money` types anywhere — all amounts are integer/`bigint` minor units or
  `numeric` for rates; card-webhook idempotency is double-unique (V116).
- **HIGH** `organization_billing_invoices.amount_cents` **and** `currency` are **both nullable with
  no `>= 0` check** (V31) — a money record can be null/negative/uncurrencied; `integer` cents caps
  ~$21.4M. `orders` (V2) stores **no amount at all** and has **no org scoping** (RLS keys on nullable
  `user_id` → orphaned orders are unscoped). `finance_card_authorization_events` no idempotency key
  (S5). Backfill verification needed for pre-`V120` card transactions (S7).
- **MED, conditional (architectural)** there is no immutable / double-entry ledger — money is
  mutable per-row balances (`finance_bank_accounts.balance`, `finance_currency_balances.balance`,
  `finance_department_budgets.spent`) + per-provider transaction rows with no enforced sign
  convention and no balancing counter-entry. **Caveat:** the finance schema leads with
  `finance_reporting_snapshots` carrying `source_system` / `source_export_id` / `ingestion_run_id`
  lineage (V30/V101) — i.e. finance here is largely a **reporting mirror of external books** (Airtable/
  accounting), not the system of record for money. If that's accurate, re-ledgering mirrored figures
  is the *wrong* move and this drops to a non-issue; the real ask is just immutability of the
  snapshot rows. It rises back to HIGH only for any flow where this DB *is* the money system of
  record (e.g. the card program, if authorizations are decided here rather than mirrored).
- **MED** append-only not enforced on financial event tables (S4); most minor-unit amounts lack
  `>= 0`/currency checks; missing card indexes (S3); `organization_billing_settings` has no currency
  (V29); human-label CHECK values (`'Active'`,`'Under Review'`) leak UI strings into constraints (V30).

### 3.5 Platform, Ops, Workflows & Storage
- **GOOD** workflow/service/artifact layer is the best-built part of the schema — dedupe keys, DLQ,
  poller indexes (`status, created_at DESC`), external-storage offload with retention + legal-hold,
  freshness cursors. Use it as the reference pattern.
- **HIGH** `crm_airtable.*` zero org/workspace FKs (S2); RLS/tenancy holes on ops tables (S1b);
  unbounded growth set with no retention (S6).
- **MED** `crm_airtable.sync_runs` unindexed (S3); `legal_*.crm_document_id` and PM task/project keys
  lack FKs (S2); `google_calendar_connections` has no tenancy columns so RLS scopes only by user (S1c);
  unconstrained `text` status in V112/V113/V114 (S9); legacy `airtable_cache` singleton (V3/V8)
  superseded by V40 — deprecate and confirm it's no longer written.
- **LOW** `lead_caravan_inquiries` (V107) is public/no-RLS with PII — confirm intentional + admin-gated reads.

---

## 4. Recommended action plan (prioritized, all as new `V125+` canonical migrations)

**P0 — correctness & security (do first)**
1. **Decide whether RLS is meant to be a live control.** Today it's inert (no `FORCE`, app connects
   as owner, GUCs never set). Either (a) formally treat V121 as dormant defense-in-depth and stop
   relying on it for isolation, or (b) make it live — and if (b), it must ship as one change:
   fix the predicates (recipient/participant/membership, add `workspace_id` to `chat_chats`/
   `chat_messages`), cover the omitted PII tables incl. `users`, add `FORCE`, run the app as a
   non-owner role, and wire per-request `set_config('wa_aas.*', …)`. Doing any of these alone either
   protects nothing or locks everyone out. (S1)
2. (Folded into 1) Add RLS to the omitted sensitive/PII tables, incl. `users`. (S1b)
3. Fix money integrity: `NOT NULL` + `>= 0` + non-null `currency` on `organization_billing_invoices`;
   give `orders` an amount + `organization_id`; widen cents to `bigint`. (3.4)
4. Encrypt `totp_secret` (V83) and Google OAuth tokens (V6) at rest. (S8)
5. Add idempotency uniques: `inbox_os.messages.external_message_id`, `crm_form_submissions`,
   `finance_card_authorization_events`. (S5)
6. Stop audit cascade / enforce append-only on audit & financial-event tables. (S4)

**P1 — integrity & performance**
7. Add FKs to all bare-UUID tenant/actor columns (V40, V96, V97, V112, V122, V124). (S2)
8. Index the unindexed FKs — start with `crm_form_submissions`, `creative_reporting_*`,
   `finance_card_*`, `crm_airtable.sync_runs`, `memory_events.ttl_at`. (S3)
9. Fix the generated-pack pipeline: one canonical pack path per app, CI drift-check, delete the
   duplicate/no-op migrations (`V108`, the `V116/V119` overlap). (S7)

**P2 — consistency & scale**
10. Converge status modeling on PG enums or shared reference tables; backfill CHECKs on V112–114. (S9)
11. Introduce partitioning/retention on the unbounded growth set, reusing the `service_artifacts`/
    `asset_records` retention model. (S6)
12. Decide and execute on the `chat_*` → `inbox_os.*` consolidation; until then, document which is
    authoritative. (S11)
13. Add soft-delete (`deleted_at`) to top-level CRM/creative/finance entities for a recovery window
    before org-CASCADE. (3.3)
14. Trigger-maintain `updated_at` (or drop the columns where app-maintained). (S10)
15. Enforce immutability on the finance reporting snapshots; evaluate an append-only double-entry
    ledger **only** for flows where this DB is the money system of record (not mirrored books). (3.4)

---

## 5. How findings were produced

Canonical migrations were partitioned into five domains (identity/access, chat/messaging,
CRM/creative, finance/billing, platform/ops) and each audited against a **fixed dimension checklist**
(inventory · referential integrity · indexing · tenancy/RLS · data types · constraints/idempotency ·
domain-specific gaps · prioritized improvements). Cross-cutting metrics and the RLS/Flyway/timestamp
claims were verified directly against the canonical migration directory. Generated `apps/**` mirrors
were excluded from per-table analysis (except to measure pack drift). Every cited `Vxx` file is in
`services/chat/chat-gateway/src/main/resources/db/migration/` or
`services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/`.
