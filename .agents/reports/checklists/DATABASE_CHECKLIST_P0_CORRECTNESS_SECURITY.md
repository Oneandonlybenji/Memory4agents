# Database Checklist — P0: Correctness & Security

> Parent report: [DATABASE_STRUCTURE_REPORT.md](../data-security-compliance/DATABASE_STRUCTURE_REPORT.md) (§4 "P0")
> Sibling phases: [P1 — Integrity & Performance](./DATABASE_CHECKLIST_P1_INTEGRITY_PERFORMANCE.md) ·
> [P2 — Consistency & Scale](./DATABASE_CHECKLIST_P2_CONSISTENCY_SCALE.md)
> Status: **not started** · Do this phase first — every item is a correctness or security defect.

**Ground rules (read once):**
- The canonical schema is the Flyway set under
  `services/chat/chat-gateway/src/main/resources/db/migration/` (+ `…/db/app-shell/migration/`),
  run by `chat-gateway` into **one** database. **Every fix is a new `V125+` migration** — do **not**
  hand-edit `apps/*/**.sql`; those are generated mirrors and get overwritten by
  `bun run db:schema:generate`.
- After any schema change: `bun run db:schema:generate`, then `bun run check:repo-structure` plus the
  smallest relevant `lint`/`check-types`.
- Each item cites the migration that introduced the shape. `[ ]` = todo; "Acceptance" = the check that
  proves it's done.

---

## 1. Resolve the RLS posture (V121 is currently inert) · Effort: L · Risk: HIGH · (report S1)

V121 enables RLS on 278 tables but gates nothing today (no `FORCE`, app connects as table owner, GUCs
never set) **and** the predicates that exist are wrong. Pick one track and execute it fully — a
half-measure either protects nothing or locks everyone out.

**1.0 — Decide the posture**
- [ ] Confirm runtime reality: `grep -ri "force row level security" services/chat/chat-gateway`
      (expect none); confirm the app's `DB_USER` is the table owner; confirm no
      `set_config('wa_aas.*', …)` in app code.
- [ ] **Decision:** (A) treat V121 as dormant defense-in-depth and remove any doc/claim that implies
      DB-enforced tenant isolation; **or** (B) make RLS live. Record the choice + owner here.

**If (A) dormant — minimum:**
- [ ] Add a comment banner to V121 (or a follow-up migration) stating RLS is not enforced for the app
      role and is defense-in-depth only.
- [ ] Confirm app-layer tenant scoping (every query filters `organization_id`/`workspace_id`) is the
      real control; note where that lives.
- [ ] **Acceptance:** no doc/report claims DB-enforced isolation that isn't true.

**If (B) live — all of the following ship together (one coordinated migration + app change):**
- [ ] Add `workspace_id` to `chat_chats` and `chat_messages` (pattern: V85 did this for `chat_rooms`);
      backfill from the owning room/chat.
- [ ] Fix predicates in a new RLS migration:
  - [ ] `chat_messages` / `inbox_os.messages` SELECT → scope by recipient/participant/workspace, not `sender_user_id`.
  - [ ] `chat_notifications` → scope by `recipient_user_id`, not `sender_user_id` (V86).
  - [ ] `chat_chats` → include `participant_user_id` (V12), not just `created_by_user_id`.
  - [ ] `organizations` / `workspaces` → join `organization_memberships` / `workspace_memberships`, not just `created_by_user_id` (V23).
- [ ] Add policies for tables omitted from V121: `users`, `contact_identities`, `chat_attachment_objects`,
      `chat_message_attachments`, `inbox_os.attachments`, `twilio_call_logs`, `outreach_action_queue`,
      `outreach_audit_events`, `outreach_suppression_rules`, `chat_conversation_control_actions`,
      `chat_conversation_control_analysis_artifacts`, `airtable_cache`, `scheduled_job_runs`,
      `ops_dead_letter_summary_snapshots`, `creative_marketing_asset_campaigns`, `creative_uploaded_asset_campaigns`.
- [ ] Give polymorphic-tenancy tables real columns so the generator can scope them: `twilio_call_logs`
      (V58), `google_calendar_connections` (V6) → add `organization_id`/`workspace_id` (+FKs), or hand-write policies.
- [ ] `ALTER TABLE … FORCE ROW LEVEL SECURITY` on every protected table.
- [ ] Run the app as a **non-owner** DB role (no `BYPASSRLS`); grant least-privilege.
- [ ] Wire per-request `set_config('wa_aas.current_user_id' | 'current_organization_id' |
      'current_workspace_id' | 'platform_admin', …, true)` in the request/transaction setup.
- [ ] **Acceptance (B):** integration test — a tenant member reads their org/workspace/messages/
      notifications rows; a non-member reads zero; a platform admin reads all; with GUCs unset the
      service **fails closed**, not open.

## 2. Money integrity on orders & invoices · Effort: M · Risk: HIGH · (report §3.4)

- [ ] `organization_billing_invoices` (V31): make `amount_cents` **NOT NULL**, widen to `bigint`, add
      `CHECK (amount_cents >= 0)`; make `currency` **NOT NULL** (default + backfill first).
- [ ] `orders` (V2): add an amount column (minor units `bigint`) + `currency`; add `organization_id`
      **NOT NULL** + index (orders are scoped today only by nullable `user_id`).
- [ ] Backfill existing rows; verify none violate the new checks before enforcing.
- [ ] **Acceptance:** `\d organization_billing_invoices` / `orders` show NOT NULL + CHECK; a test insert
      of null/negative amount or null currency is rejected.

## 3. Encrypt reversible secrets at rest · Effort: M · Risk: MED · (report S8)

- [x] `user_mfa_settings.totp_secret` (V83): **encrypt** (pgcrypto / app-layer envelope / KMS) — it must
      stay reversible to verify TOTP, so encrypt, do **not** hash. Migrate existing rows.
- [x] `google_calendar_connections.access_token` / `refresh_token` (V6): encrypt at rest (or store a
      vault reference instead of the token).
- [x] Update read/write paths in the service to encrypt/decrypt.
- [x] **Acceptance:** a raw `SELECT totp_secret, access_token …` returns ciphertext/opaque refs, not usable secrets.

Evidence: [`REVERSIBLE_SECRET_ENCRYPTION_AUDIT_2026-07-17.md`](../data-security-compliance/REVERSIBLE_SECRET_ENCRYPTION_AUDIT_2026-07-17.md).
The shared AES-256-GCM envelope protects new writes, production startup requires
the external master key, transactional startup listeners migrate plaintext and
old-key rows, and 11 focused tests pass. The PostgreSQL 16 acceptance test proves
raw stored values use the `enc:v1:v1:` envelope while service reads recover the
original values.

## 4. Close idempotency gaps at ingest points · Effort: M · Risk: MED · (report S5)

- [ ] `inbox_os.messages.external_message_id` (V69): add a UNIQUE scoped by channel/account (mirror
      `uq_chat_messages_external_message`, V5) so retried webhooks dedupe.
- [ ] `crm_form_submissions` (V57): add a provider/submission idempotency key column + UNIQUE (its only
      unique today is `(organization_id, record_key)` on an app-generated key).
- [ ] `finance_card_authorization_events` (V116/V119): add UNIQUE (e.g.
      `(provider_authorization_id, event_type, raw_payload_hash)`).
- [ ] CRM enrichment results (V53/V54/V55): add UNIQUE `(entity_id, provider_id, provider_type)`.
- [ ] Confirm `platform_event_log` (V61) producers supply a stable `event_id` (or add a natural-key unique).
- [ ] **Acceptance:** replaying the same inbound webhook/form/auth-event twice inserts one row.

## 5. Protect audit/financial trails — no cascade, append-only · Effort: M · Risk: HIGH · (report S4)

- [x] `outreach_audit_events` (V124): V261 changes `action_id` and `chat_id` from
      `ON DELETE CASCADE` to `ON DELETE RESTRICT`.
- [x] Enforce append-only on financial/audit event tables via `REVOKE UPDATE, DELETE` (app role) or
      block triggers — pattern exists in V115: `finance_card_authorization_events`,
      `finance_card_audit_events`, `finance_tax_audit_events`, `finance_card_lifecycle_events`.
      V261 attaches owner-role-safe `BEFORE UPDATE OR DELETE` triggers and removes
      all 10 cascading parent-delete constraints across these four tables.
- [ ] `chat_messages.sender_user_id` (V4): change `ON DELETE CASCADE` → `SET NULL` (denormalized
      `sender_name` already preserves attribution) so a user delete doesn't wipe conversation history.
- [ ] **Acceptance:** deleting a parent leaves its audit rows intact; an UPDATE/DELETE against an
      append-only event table is rejected for the app role.

Evidence: [`APPEND_ONLY_AUDIT_2026-07-16.md`](../data-security-compliance/APPEND_ONLY_AUDIT_2026-07-16.md).
The strict audit failed against V260 with 17 findings, then passed V261 with
the first five registered tables protected. V262-V263 complete the reviewed
scope: 12/12 registered tables are protected with zero findings and
rolled-back UPDATE/DELETE probes rejected with SQLSTATE `55000`. Fresh V263
and V262-to-V263 Flyway smoke paths both validated. The acceptance row remains
open until the separate `chat_messages` cascade is resolved.

---

### Exit criteria for P0
All five items landed as `V125+` migrations, packs regenerated cleanly, and the RLS posture decision
recorded. Verify `__P1` work isn't blocked by an unmade RLS decision (item 1 gates several P1/P2 items).
**Suggested order within phase:** 2 → 3 → 4 → 5 (each self-contained), then 1 (needs posture decision + app change).
