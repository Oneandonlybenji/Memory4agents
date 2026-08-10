# Database Checklist — P2: Consistency & Scale

> Parent report: [DATABASE_STRUCTURE_REPORT.md](../data-security-compliance/DATABASE_STRUCTURE_REPORT.md) (§4 "P2")
> Sibling phases: [P0 — Correctness & Security](./DATABASE_CHECKLIST_P0_CORRECTNESS_SECURITY.md) ·
> [P1 — Integrity & Performance](./DATABASE_CHECKLIST_P1_INTEGRITY_PERFORMANCE.md)
> Status: **not started** · Do after P0/P1. These are larger, lower-urgency structural improvements.

**Ground rules (read once):**
- Canonical schema is the Flyway set under
  `services/chat/chat-gateway/src/main/resources/db/migration/` (+ `…/db/app-shell/migration/`), run by
  `chat-gateway` into **one** database. **Every fix is a new `V125+` migration** — never hand-edit the
  generated `apps/*/**.sql` mirrors.
- After any schema change: `bun run db:schema:generate`, then `bun run check:repo-structure` plus the
  smallest relevant `lint`/`check-types`.
- Each item cites the migration that introduced the shape. `[ ]` = todo; "Acceptance" = the proof it's done.

---

## 9. Converge `status` modeling · Effort: M · Risk: MED · (report S9)

Today the same concept is modeled three ways: `text`+CHECK (chat-gateway), real PG enums (`inbox_os`,
V69), and unconstrained `text` (newest packs).
- [ ] Inventory all status/state/risk columns and their current modeling.
- [ ] Choose one standard (PG enums **or** shared reference tables); document it in the DB policy doc.
- [ ] Backfill CHECK/enum on unconstrained columns in `legal_*` (V112), `product_*` (V113), `tech_*`
      (V114), and core CRM status columns (V33, V53–V55, V92).
- [ ] Reconcile the duplicate vocabularies between `chat_*` CHECK-lists and `inbox_os` enums.
- [ ] Replace human-label CHECK values (`'Active'`, `'Under Review'`, `'Flagged'`) in V30 with machine tokens.
- [ ] **Acceptance:** every status column has an enforced domain; one documented convention.

## 10. Retention & partitioning for unbounded tables · Effort: L · Risk: MED · (report S6)

Reuse the `service_artifacts`/`asset_records` model (`retention_expires_at` + `legal_hold` + partial
cleanup index, V80/V111).
- [ ] Confirm the growth set: `platform_event_log` (V61), `memory_events` (V63),
      `chat_messages`/`inbox_os.messages` (V4/V69), `chat_notifications` + delivery attempts (V86/V88),
      `scheduled_job_runs` (V75), `service_runs` (V78), `crm_airtable.*` (V40),
      `project_management_activity_logs` (V96), `outreach_audit_events` (V124).
- [ ] Add retention columns/policy to each; index `memory_events.ttl_at` (overlaps P1 item 7) as the first step.
- [ ] Add native time-range **partitioning** to the highest-write tables (messages, notifications, event log).
- [ ] Implement a retention/archival sweep job (or wire to existing `scheduled_job_runs`).
- [ ] **Acceptance:** each growth table has a documented retention policy and a working purge/archive
      path; partitioned tables prune by dropping partitions.

## 11. Consolidate the two messaging stores · Effort: L · Risk: MED · (report S11)

`chat_*` (V4–V14…) and `inbox_os.*` (V69) coexist with no FK link, mid-migration.
- [ ] Document which store is authoritative for which surface (decision + owner).
- [ ] Write the migration/backfill plan from the legacy store to `inbox_os.*` (or vice-versa).
- [ ] Either add a FK/bridge between them or formally deprecate the legacy tables with a cutover date.
- [ ] **Acceptance:** one authoritative store per surface, documented; no silent dual-writes.

## 12. Add soft-delete to top-level entities · Effort: M · Risk: LOW · (report §3.3)

Org-CASCADE currently hard-purges all CRM/creative/finance data with no recovery window.
- [ ] Add `deleted_at timestamptz` to top-level CRM/creative/finance entities (contacts, companies, campaigns, etc.).
- [ ] Update queries/RLS/uniqueness to respect `deleted_at` (partial indexes `WHERE deleted_at IS NULL`).
- [ ] Define a purge job that hard-deletes after the retention window.
- [ ] **Acceptance:** deleting an entity hides it from reads but keeps the row for the recovery window.

## 13. Trigger-maintain `updated_at` · Effort: S · Risk: LOW · (report S10)

~410 `updated_at` columns but only ~109 `set_updated_at` triggers → most are create-time only.
- [ ] List tables with `updated_at` but no trigger (`grep` columns vs `set_updated_at` usage).
- [ ] Attach the existing `set_updated_at()` trigger to each (the billing tables in V29 are the template),
      **or** drop `updated_at` where the app maintains it.
- [ ] **Acceptance:** an UPDATE to any such table bumps `updated_at`; no column claims freshness it doesn't have.

## 14. Finance immutability & (conditional) ledger · Effort: M · Risk: MED · (report §3.4)

- [ ] Add an immutability trigger to `finance_reporting_snapshots` (and children) so "read-only"
      snapshots can't be silently edited (pattern: V115).
- [ ] **Only** for flows where this DB is the money system of record (e.g. card-program authorizations
      decided here, not mirrored): evaluate an append-only double-entry `entries` table with a
      debit=credit invariant instead of mutable balances. **Skip** for reporting-mirror data
      (`source_system`/`ingestion_run_id` rows) — re-ledgering mirrored books is the wrong move.
- [ ] **Acceptance:** snapshot figures can't be mutated post-hoc; a decision is recorded on whether any
      flow needs a true ledger (with rationale).

---

### Exit criteria for P2
One documented status convention enforced everywhere, a working retention/partition story on the growth
set, a resolved messaging-store ownership decision, soft-delete on top-level entities, trigger-maintained
`updated_at`, and finance snapshot immutability. **Suggested order within phase:** 13 → 9 → 12 → 10 → 11 → 14
(13 and 9 are cheap; 10 and 11 are the large structural items).
