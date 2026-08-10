# Database Hardening — Execution Checklist

> Parent: [DATABASE_STRUCTURE_REPORT.md](../data-security-compliance/DATABASE_STRUCTURE_REPORT.md)
> Status: in progress · Scope: all 15 action items (P0→P2) from the report's §4.

**Ground rules (read once):**
- The canonical schema is the Flyway set under
  `services/chat/chat-gateway/src/main/resources/db/migration/` (+ `…/db/app-shell/migration/`),
  run by `chat-gateway` into **one** database. **Every fix here is a new `V125+` migration** — do
  **not** hand-edit `apps/*/**.sql`; those are generated mirrors and get overwritten by
  `bun run db:schema:generate`.
- After any schema change: `bun run db:schema:generate` to refresh packs, then
  `bun run check:repo-structure` and the smallest relevant `lint`/`check-types`.
- Each item cites the migration that introduced the shape so you can read it in one command.
- `[ ]` = todo. Mark `[x]` as you land each piece. "Acceptance" = the check that proves it's done.

---

## Phase P0 — correctness & security (do first)

### 1. Resolve the RLS posture (V121 is currently inert) · Effort: L · Risk: HIGH

V121 enables RLS on 278 tables but it gates nothing today (no `FORCE`, app connects as table owner,
GUCs never set) **and** the predicates that exist are wrong. Pick a track and execute it fully —
half-measures either protect nothing or lock everyone out.

**1.0 — Decide the posture**
- [ ] Confirm runtime reality: `grep -ri "force row level security" services/chat/chat-gateway` (expect none);
      confirm the app's `DB_USER` is the table owner; confirm no `set_config('wa_aas.*' …)` in app code.
- [ ] **Decision:** (A) treat V121 as dormant defense-in-depth and remove any doc/claim that implies
      tenant isolation is enforced by the DB; **or** (B) make RLS live. Record the choice + owner here.

**If (A) dormant — minimum:**
- [ ] Add a comment banner to `V121` (or a follow-up migration) stating RLS is not enforced for the
      app role and is defense-in-depth only.
- [ ] Ensure app-layer tenant scoping (every query filters `organization_id`/`workspace_id`) is the
      real control; note where that lives.
- [ ] **Acceptance:** no doc/report claims DB-enforced isolation that isn't true.

**If (B) live — all of the following must ship together (one coordinated migration + app change):**
- [ ] Add `workspace_id` to `chat_chats` and `chat_messages` (pattern: `V85` did this for
      `chat_rooms`); backfill from the owning room/chat.
- [ ] Fix predicates in a new RLS migration:
  - [ ] `chat_messages` / `inbox_os.messages` SELECT → scope by recipient/participant/workspace, not `sender_user_id`.
  - [ ] `chat_notifications` → scope by `recipient_user_id`, not `sender_user_id` (`V86`).
  - [ ] `chat_chats` → include `participant_user_id` (`V12`), not just `created_by_user_id`.
  - [ ] `organizations` / `workspaces` → join `organization_memberships` / `workspace_memberships`, not just `created_by_user_id` (`V23`).
- [ ] Add policies for tables omitted from V121: `users`, `contact_identities`, `chat_attachment_objects`,
      `chat_message_attachments`, `inbox_os.attachments`, `twilio_call_logs`, `outreach_action_queue`,
      `outreach_audit_events`, `outreach_suppression_rules`, `chat_conversation_control_actions`,
      `chat_conversation_control_analysis_artifacts`, `airtable_cache`, `scheduled_job_runs`,
      `ops_dead_letter_summary_snapshots`, `creative_marketing_asset_campaigns`, `creative_uploaded_asset_campaigns`.
- [ ] Give polymorphic-tenancy tables real columns so the generator can scope them:
      `twilio_call_logs` (`V58`), `google_calendar_connections` (`V6`) → add `organization_id`/`workspace_id` (+FKs), or hand-write their policies.
- [ ] `ALTER TABLE … FORCE ROW LEVEL SECURITY` on every protected table.
- [ ] Run the app as a **non-owner** DB role (no `BYPASSRLS`); grant least-privilege.
- [ ] Wire per-request `set_config('wa_aas.current_user_id' | 'current_organization_id' |
      'current_workspace_id' | 'platform_admin', …, true)` in the request/transaction setup.
- [ ] **Acceptance (B):** integration test — a tenant member reads their org/workspace/messages/
      notifications rows; a non-member reads zero; a platform admin reads all; with GUCs unset the
      service fails closed (not open).

### 2. Money integrity on orders & invoices · Effort: M · Risk: HIGH

- [ ] `organization_billing_invoices` (`V31`): make `amount_cents` **NOT NULL**, widen to `bigint`,
      add `CHECK (amount_cents >= 0)`; make `currency` **NOT NULL** (default + backfill first).
- [ ] `orders` (`V2`): add an amount column (minor units `bigint`) + `currency`; add
      `organization_id` **NOT NULL** + index (today orders are scoped only by nullable `user_id`).
- [ ] Backfill existing `orders`/invoices; verify no row violates the new checks before enforcing.
- [ ] **Acceptance:** `\d organization_billing_invoices` / `orders` show NOT NULL + CHECK; a test
      insert of null/negative amount or null currency is rejected.

### 3. Encrypt reversible secrets at rest · Effort: M · Risk: MED

- [x] `user_mfa_settings.totp_secret` (`V83`): encrypt (pgcrypto / app-layer envelope / KMS) — it
      must stay reversible to verify TOTP, so **encrypt, do not hash**. Migrate existing rows.
- [x] `google_calendar_connections.access_token` / `refresh_token` (`V6`): encrypt at rest (or store
      a vault reference instead of the token).
- [x] Update read/write paths in the service to encrypt/decrypt.
- [x] **Acceptance:** a raw `SELECT totp_secret, access_token …` returns ciphertext/opaque refs, not usable secrets.

Evidence: [`REVERSIBLE_SECRET_ENCRYPTION_AUDIT_2026-07-17.md`](../data-security-compliance/REVERSIBLE_SECRET_ENCRYPTION_AUDIT_2026-07-17.md).
The shared AES-256-GCM envelope protects new writes, production startup requires
the external master key, transactional startup listeners migrate plaintext and
old-key rows, and 11 focused tests pass. The PostgreSQL 16 acceptance test proves
raw stored values use the `enc:v1:v1:` envelope while service reads recover the
original values.

### 4. Close idempotency gaps at ingest points · Effort: M · Risk: MED

- [ ] `inbox_os.messages.external_message_id` (`V69`): add a UNIQUE constraint scoped by
      channel/account (mirror `uq_chat_messages_external_message` from `V5`) so retried webhooks dedupe.
- [ ] `crm_form_submissions` (`V57`): add a provider/submission idempotency key column + UNIQUE
      (its only unique today is `(organization_id, record_key)` on an app-generated key).
- [ ] `finance_card_authorization_events` (`V116`/`V119`): add UNIQUE
      (e.g. `(provider_authorization_id, event_type, raw_payload_hash)`).
- [ ] CRM enrichment results (`V53`/`V54`/`V55`): add UNIQUE `(entity_id, provider_id, provider_type)`.
- [ ] Confirm `platform_event_log` (`V61`) producers supply a stable `event_id` (or add a natural-key unique).
- [ ] **Acceptance:** replaying the same inbound webhook/form/auth-event twice inserts one row.

### 5. Protect audit/financial trails (no cascade, append-only) · Effort: M · Risk: HIGH

- [x] `outreach_audit_events` (`V124`): V261 changes `action_id` and `chat_id`
      from `ON DELETE CASCADE` to `ON DELETE RESTRICT`.
- [x] Enforce append-only on financial/audit event tables via `REVOKE UPDATE, DELETE` (for the app
      role) or block triggers — pattern already exists in `V115`:
      `finance_card_authorization_events`, `finance_card_audit_events`, `finance_tax_audit_events`,
      `finance_card_lifecycle_events`. V261 attaches owner-role-safe
      `BEFORE UPDATE OR DELETE` triggers and removes all 10 cascading
      parent-delete constraints across these four tables.
- [ ] `chat_messages.sender_user_id` (`V4`): change `ON DELETE CASCADE` → `SET NULL` (denormalized
      `sender_name` already preserves attribution) so a user delete doesn't wipe conversation history.
- [ ] **Acceptance:** deleting a parent row leaves its audit rows intact; an UPDATE/DELETE against an
      append-only event table is rejected for the app role.

Evidence: [`APPEND_ONLY_AUDIT_2026-07-16.md`](../data-security-compliance/APPEND_ONLY_AUDIT_2026-07-16.md).
The strict audit failed against V260 with 17 findings, then passed V261 with
the first five registered tables protected. V262-V263 complete the reviewed
scope: 12/12 registered tables are protected with zero findings and
rolled-back UPDATE/DELETE probes rejected with SQLSTATE `55000`. Fresh V263
and V262-to-V263 Flyway smoke paths both validated. The acceptance row remains
open until the separate `chat_messages` cascade is resolved.

---

## Phase P1 — integrity & performance

### 6. Add FKs to bare-UUID tenant/actor columns · Effort: M · Risk: MED

Each is a plain `uuid` with no `REFERENCES` today — add FK (CASCADE for tenant scope, SET NULL for actor):
- [ ] `chat_conversation_control_actions` (`V122`): `organization_id`, `workspace_id`, `actor_user_id`, `approved_by_user_id`.
- [ ] `outreach_action_queue` / `outreach_suppression_rules` / `outreach_audit_events` (`V124`):
      `organization_id`, `workspace_id`, `manager_override_request_id`.
- [ ] `chat_manager_override_requests` (`V97`): `organization_id`, `workspace_id`, `requester_user_id`, `approver_user_id` (zero FKs today).
- [ ] All 14 `crm_airtable.*` tables (`V40`): `organization_id`, `workspace_id` → `organizations`/`workspaces`.
- [ ] `legal_contract_records.crm_document_id`, `legal_obligations.crm_document_id` (`V112`) → `crm_documents` (or document the deliberate denormalization).
- [ ] `project_management_*` task/project `text` keys (`V96`): add FKs to parent rows (or document why they're app-side).
- [ ] Backfill/clean orphans before adding each FK.
- [ ] **Acceptance:** `grep "REFERENCES" ` on each migration shows the new FKs; an insert with a bogus tenant id is rejected.

### 7. Index unindexed foreign-key & hot-path columns · Effort: S · Risk: LOW

Cheapest high-ROI batch — one migration of `CREATE INDEX`:
- [x] `crm_form_submissions(form_id)`, `(contact_id)`, `(company_id)` (`V57`) — added by V125.
- [x] All 8 `creative_reporting_*` child tables: `(snapshot_id)` (`V42`) — added by V125.
- [x] `finance_card_transactions(card_id)`, `(authorization_id)`; `finance_card_authorizations(card_id)` (`V116`) — added by V128.
- [ ] `crm_airtable.sync_runs(organization_id, workspace_id, snapshot_version)` (`V40`, parity with `V47`).
- [x] `memory_events(ttl_at)` (`V63`) — V265 adds the partial cleanup index and
      the governed memory retention scheduler uses it for bounded TTL sweeps.
- [ ] Remaining FKs: `crm_company_targets.company_id`, `crm_property_decks.property_id`,
      `crm_api_keys.integration_id`, `crm_suppressed_contacts.contact_id`, `crm_documents.template_id` (`V33`);
      `creative_ad_groups.campaign_id`, `creative_ab_tests.campaign_id`, `creative_ab_test_variants.ab_test_id`/`asset_id` (`V42`);
      `organization_billing_settings.managed_by_user_id` (`V29`); `organizations.created_by_user_id` (`V23`).
- [x] Catalog and prioritize all current foreign keys. The
      [2026-07-16 audit](../data-security-compliance/FOREIGN_KEY_INDEX_AUDIT_2026-07-16.md)
      found 753/1,417 unindexed FKs at V259; V260 adds all 45 P0 indexes and a
      clean V260 audit reports 708 remaining with P0/P1/P2 = 0/95/613.
- [ ] Add P1/P2 indexes only with owner review, workload/lock evidence, and
      representative read/write plan validation.
- [ ] **Acceptance:** `EXPLAIN` on a representative per-FK lookup uses an Index Scan, not Seq Scan.

Runtime proof: fresh V260 and explicit V259-to-V260 Flyway smoke paths migrated
and validated successfully on disposable PostgreSQL 16 databases. The root
`db:foreign-key-index-audit` alias passes `--fail-on-p0`. Offline-capable schema
packs were regenerated, but the generators still omit later index-only
migrations such as V125, V128, and V260, so item 8 remains open.

### 8. Fix the schema-pack generation pipeline · Effort: M · Risk: MED

The generator emits to two per-app paths that have drifted (e.g. `crm-tool/schema_crm/postgres` is
**stale** — missing `crm_automation_versions`/`crm_automation_runs` (V92) and
`crm_companies.niche_record_key`/`niche_name` (V94) that the `db/postgres-schema` copy has).
- [ ] Pick **one** canonical pack path per app (`db/postgres-schema/` or `schema_*/postgres/`); record the choice.
- [ ] Update `services/sandbox/scripts/db/generate-schema-packs.mjs` to emit only that path; delete the redundant copies.
- [ ] Regenerate (`bun run db:schema:generate`) and confirm no two copies of a pack exist.
- [ ] Add a CI check that fails if a committed pack differs from a fresh generate (drift guard).
- [ ] Remove duplicate/no-op migrations: `V108` (≡ `V98`); resolve the `finance_card_authorization_events`
      double-create across `V116`/`V119`.
- [ ] Verify backfill of reconciliation/fee/refund columns for `finance_card_transactions` rows written
      **before** `V120` (the "repair" migration proves a window where they were missing).
- [ ] **Acceptance:** `db:schema:generate` is idempotent (clean git diff after running); no two packs disagree; no duplicate migration versions.

---

## Phase P2 — consistency & scale

### 9. Converge `status` modeling · Effort: M · Risk: MED

Today: `text`+CHECK (chat-gateway), real PG enums (`inbox_os`, V69), and unconstrained `text` (newest packs).
- [ ] Inventory all status/state/risk columns and their current modeling.
- [ ] Choose one standard (PG enums **or** shared reference tables); document it in the DB policy doc.
- [ ] Backfill CHECK/enum on unconstrained columns in `legal_*` (`V112`), `product_*` (`V113`), `tech_*` (`V114`), and core CRM status columns (`V33`, `V53`–`V55`, `V92`).
- [ ] Reconcile the duplicate vocabularies between `chat_*` CHECK-lists and `inbox_os` enums.
- [ ] Replace human-label CHECK values (`'Active'`, `'Under Review'`, `'Flagged'`) in `V30` with machine tokens.
- [ ] **Acceptance:** every status column has an enforced domain; one documented convention.

### 10. Retention & partitioning for unbounded tables · Effort: L · Risk: MED

Reuse the `service_artifacts`/`asset_records` model (`retention_expires_at` + `legal_hold` + partial cleanup index, `V80`/`V111`).
- [x] Confirm the growth set: `platform_event_log` (`V61`), `memory_events` (`V63`),
      `chat_messages`/`inbox_os.messages` (`V4`/`V69`), `chat_notifications` + delivery attempts (`V86`/`V88`),
      `scheduled_job_runs` (`V75`), `service_runs` (`V78`), `crm_airtable.*` (`V40`),
      `project_management_activity_logs` (`V96`), `outreach_audit_events` (`V124`).
- [ ] Add retention columns/policy to each; index `memory_events.ttl_at` (overlaps item 7) as the first step.
- [ ] Add native time-range **partitioning** to the highest-write tables (messages, notifications, event log).
- [ ] Implement a retention/archival sweep job (or wire to existing `scheduled_job_runs`).
- [ ] **Acceptance:** each growth table has a documented retention policy and a working purge/archive path; partitioned tables prune by dropping partitions.

Progress evidence:
[`HIGH_GROWTH_RETENTION_AUDIT_2026-07-17.md`](../data-security-compliance/HIGH_GROWTH_RETENTION_AUDIT_2026-07-17.md).
The matrix is source-confirmed. `platform_event_log` already has a 90-day purge;
`memory_events` now has its indexed, advisory-locked, bounded TTL sweep with
seven focused tests. The remaining table policies, fresh V265 migration smoke,
legal-hold/archive behavior, and partitioning acceptance stay open.

### 11. Consolidate the two messaging stores · Effort: L · Risk: MED

`chat_*` (V4–V14…) and `inbox_os.*` (V69) coexist with no FK link, mid-migration.
- [ ] Document which store is authoritative for which surface (decision + owner).
- [ ] Write the migration/backfill plan from the legacy store to `inbox_os.*` (or vice-versa).
- [ ] Either add a FK/bridge between them or formally deprecate the legacy tables with a cutover date.
- [ ] **Acceptance:** one authoritative store per surface, documented; no silent dual-writes.

### 12. Add soft-delete to top-level entities · Effort: M · Risk: LOW

Org-CASCADE currently hard-purges all CRM/creative/finance data with no recovery window.
- [ ] Add `deleted_at timestamptz` to top-level CRM/creative/finance entities (contacts, companies, campaigns, etc.).
- [ ] Update queries/RLS/uniqueness to respect `deleted_at` (partial indexes `WHERE deleted_at IS NULL`).
- [ ] Define a purge job that hard-deletes after the retention window.
- [ ] **Acceptance:** deleting an entity hides it from reads but keeps the row for the recovery window.

### 13. Trigger-maintain `updated_at` · Effort: S · Risk: LOW

~410 `updated_at` columns but only ~109 `set_updated_at` triggers → most are create-time only.
- [ ] List tables with `updated_at` but no trigger (`grep` columns vs `set_updated_at` usage).
- [ ] Attach the existing `set_updated_at()` trigger to each (the billing tables in `V29` are the template), **or** drop `updated_at` where the app maintains it.
- [ ] **Acceptance:** an UPDATE to any such table bumps `updated_at`; no column claims freshness it doesn't have.

### 14. Finance immutability & (conditional) ledger · Effort: M · Risk: MED

- [ ] Add an immutability trigger to `finance_reporting_snapshots` (and children) so "read-only" snapshots can't be silently edited (pattern: `V115`).
- [ ] **Only** for flows where this DB is the money system of record (e.g. card-program authorizations
      decided here, not mirrored): evaluate an append-only double-entry `entries` table with a
      debit=credit invariant instead of mutable balances. **Skip** for reporting-mirror data
      (`source_system`/`ingestion_run_id` rows) — re-ledgering mirrored books is the wrong move.
- [ ] **Acceptance:** snapshot figures can't be mutated post-hoc; a decision is recorded on whether any flow needs a true ledger (with rationale).

---

## Suggested sequencing

1. **Item 7 first** (indexes — fast, zero-risk, immediate perf win).
2. Then P0 items **2, 3, 4, 5** (each a self-contained migration).
3. **Item 1 (RLS)** as a focused project — it needs the posture decision + coordinated app change.
4. P1 **6, 8**; then P2 in priority order (10 and 11 are the large ones).
