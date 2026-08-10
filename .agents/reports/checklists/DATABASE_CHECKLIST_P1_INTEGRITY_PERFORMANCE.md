# Database Checklist — P1: Integrity & Performance

> Parent report: [DATABASE_STRUCTURE_REPORT.md](../data-security-compliance/DATABASE_STRUCTURE_REPORT.md) (§4 "P1")
> Sibling phases: [P0 — Correctness & Security](./DATABASE_CHECKLIST_P0_CORRECTNESS_SECURITY.md) ·
> [P2 — Consistency & Scale](./DATABASE_CHECKLIST_P2_CONSISTENCY_SCALE.md)
> Status: **in progress** · Item 7 has a complete catalog and its P0 batch is remediated; P1/P2 work remains workload-gated.

**Ground rules (read once):**
- Canonical schema is the Flyway set under
  `services/chat/chat-gateway/src/main/resources/db/migration/` (+ `…/db/app-shell/migration/`), run by
  `chat-gateway` into **one** database. **Every fix is a new `V125+` migration** — never hand-edit the
  generated `apps/*/**.sql` mirrors.
- After any schema change: `bun run db:schema:generate`, then `bun run check:repo-structure` plus the
  smallest relevant `lint`/`check-types`.
- Each item cites the migration that introduced the shape. `[ ]` = todo; "Acceptance" = the proof it's done.

---

## 6. Add FKs to bare-UUID tenant/actor columns · Effort: M · Risk: MED · (report S2)

Each column below is a plain `uuid` with no `REFERENCES` today — add an FK (CASCADE for tenant scope,
SET NULL for actor). Backfill/clean orphans **before** adding each constraint.
- [ ] `chat_conversation_control_actions` (V122): `organization_id`, `workspace_id`, `actor_user_id`, `approved_by_user_id`.
- [ ] `outreach_action_queue` / `outreach_suppression_rules` / `outreach_audit_events` (V124):
      `organization_id`, `workspace_id`, `manager_override_request_id`.
- [ ] `chat_manager_override_requests` (V97): `organization_id`, `workspace_id`, `requester_user_id`,
      `approver_user_id` (zero FKs today).
- [ ] All 14 `crm_airtable.*` tables (V40): `organization_id`, `workspace_id` → `organizations`/`workspaces`.
- [ ] `legal_contract_records.crm_document_id`, `legal_obligations.crm_document_id` (V112) →
      `crm_documents` (or document the deliberate denormalization).
- [ ] `project_management_*` task/project `text` keys (V96): add FKs to parent rows (or document why they're app-side).
- [ ] **Acceptance:** `grep "REFERENCES"` on each new migration shows the FKs; an insert with a bogus
      tenant id is rejected.

## 7. Index unindexed foreign-key & hot-path columns · Effort: S · Risk: LOW · (report S3)

The cheapest high-ROI batch — one migration of `CREATE INDEX` statements.
- [x] `crm_form_submissions(form_id)`, `(contact_id)`, `(company_id)` (V57) — added by V125.
- [x] All 8 `creative_reporting_*` child tables: `(snapshot_id)` (V42) — added by V125.
- [x] `finance_card_transactions(card_id)`, `(authorization_id)`; `finance_card_authorizations(card_id)` (V116) — added by V128.
- [ ] `crm_airtable.sync_runs(organization_id, workspace_id, snapshot_version)` (V40, parity with V47).
- [ ] `memory_events(ttl_at)` (V63) — needed for TTL sweeps (also unblocks P2 item 10).
- [ ] Remaining FKs: `crm_company_targets.company_id`, `crm_property_decks.property_id`,
      `crm_api_keys.integration_id`, `crm_suppressed_contacts.contact_id`, `crm_documents.template_id` (V33);
      `creative_ad_groups.campaign_id`, `creative_ab_tests.campaign_id`,
      `creative_ab_test_variants.ab_test_id`/`asset_id` (V42);
      `organization_billing_settings.managed_by_user_id` (V29); `organizations.created_by_user_id` (V23, now load-bearing for RLS).
- [x] Inventory all current foreign keys and remove the first high-write/high-read batch: the
      [2026-07-16 audit](../data-security-compliance/FOREIGN_KEY_INDEX_AUDIT_2026-07-16.md)
      found 753/1,417 unindexed FKs at V259; V260 adds 45 P0 indexes and the
      clean V260 audit reports 708 remaining with P0/P1/P2 = 0/95/613.
- [ ] Work through the 95 P1 and 613 P2 candidates only after owner review,
      production workload/lock evidence, and write-cost assessment.
- [ ] **Acceptance:** `EXPLAIN` on a representative per-FK lookup uses an Index Scan, not a Seq Scan.

Runtime proof: fresh V260 and V259-to-V260 Flyway migrations both validated on
disposable PostgreSQL 16 databases. The root `db:foreign-key-index-audit` alias
passes `--fail-on-p0`. Generated schema packs were refreshed for offline-capable
targets, but their current generators omit later index-only migrations such as
V125, V128, and V260; item 8 therefore remains open.

## 8. Fix the schema-pack generation pipeline · Effort: M · Risk: MED · (report S7)

The generator emits to two per-app paths that have drifted — e.g. `crm-tool/schema_crm/postgres` is
**stale**, missing `crm_automation_versions`/`crm_automation_runs` (V92) and
`crm_companies.niche_record_key`/`niche_name` (V94) that the `db/postgres-schema` copy has.
- [ ] Pick **one** canonical pack path per app (`db/postgres-schema/` or `schema_*/postgres/`); record the choice.
- [ ] Update `services/sandbox/scripts/db/generate-schema-packs.mjs` to emit only that path; delete the redundant copies.
- [ ] Regenerate (`bun run db:schema:generate`) and confirm no two copies of a pack exist.
- [ ] Add a CI check that fails if a committed pack differs from a fresh generate (drift guard).
- [ ] Remove duplicate/no-op migrations: `V108` (≡ `V98`); resolve the
      `finance_card_authorization_events` double-create across V116/V119.
- [ ] Verify backfill of reconciliation/fee/refund columns for `finance_card_transactions` rows written
      **before** V120 (the "repair" migration proves a window where they were missing).
- [ ] **Acceptance:** `db:schema:generate` is idempotent (clean git diff after running); no two packs
      disagree; no duplicate migration versions.

---

### Exit criteria for P1
Orphan-free FKs in place, hot-path indexes verified via `EXPLAIN`, and the pack pipeline emits a single
canonical copy per app guarded by CI. **Suggested order within phase:** 7 (indexes) → 6 (FKs) → 8 (pipeline).
