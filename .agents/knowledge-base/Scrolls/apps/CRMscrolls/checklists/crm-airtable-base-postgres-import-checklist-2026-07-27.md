# CRM Airtable Base Postgres Import Checklist

Goal: verify base `appzqSJLhgJjgAcxX` has every Airtable table represented in
the CRM-owned app/service data model and import every row into the CRM Postgres
database without adding Airtable API access to app runtime paths.

- [x] Inventory the current CRM Airtable metadata snapshot for base `appzqSJLhgJjgAcxX`.
  Evidence: checked-in snapshot contains 22 Airtable tables and 1,669 fields; live shared Postgres has `crm_airtable.base_tables = 22`.
- [x] Identify the canonical operator-only Airtable-to-CRM import path and its database targets.
  Evidence: `services/App-Shell/model-management/scripts/airtable-crm-sync.mjs` is the owner-approved offline snapshot importer for first-class `crm_*` tables; it now also writes all snapshot tables to `crm_airtable.records`.
- [x] Confirm provider access for base metadata and records without printing or committing secrets.
  Evidence: shell env vars were unset, then `.idea/keys` was found as a local token file; only redacted token-length evidence was printed.
- [x] Compare Airtable tables/rows to CRM Postgres target tables and record any schema gaps.
  Evidence: live Airtable fetch returned 22 tables and 45,041 records; nine tables are raw-only because they have no safe first-class CRM entity mapping.
- [x] Import all Airtable rows into CRM Postgres through the owner-approved path.
  Evidence: `airtable:crm-sync` applied snapshot `appzqSJLhgJjgAcxX` to shared Postgres on 2026-07-27 with `rawRowTotal = 45,041` and `applyStatus = applied`.
- [x] Read back CRM Postgres table counts and prove imported rows are present.
  Evidence: independent Postgres readback returned `COUNT(DISTINCT table_id) = 22` and `COUNT(*) = 45,041` from `crm_airtable.records` for base `appzqSJLhgJjgAcxX`; per-table counts matched the Airtable fetch.
- [ ] Verify CRM app/service runtime still reads Postgres-backed APIs rather than Airtable.
  Source proof exists, but live runtime proof is blocked because the running backend container is mounted to a different checkout (`/f7cc...`), not this worktree.
- [ ] Run focused source/security checks and leave any unproven lanes open with exact blockers.
  Evidence: `bun test services/App-Shell/model-management/scripts/airtable-crm-sync.test.ts`, `bun run --cwd services/App-Shell/model-management test`, `bun run --cwd apps/crm-app check-types`, task-scoped `git diff --check`, and task-scoped Airtable-token literal scan passed. Blocked: repo-wide `bun run security:secrets` was stopped after several minutes without output; focused Gradle retry was stopped after the earlier mis-scoped Gradle run failed on unrelated no-test tasks/KSP heap and the corrected retry stayed silent.
