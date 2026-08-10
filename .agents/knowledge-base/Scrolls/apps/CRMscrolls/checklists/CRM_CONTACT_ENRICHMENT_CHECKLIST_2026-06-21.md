# CRM Contact Enrichment Execution Checklist

Date: 2026-06-21
Owner: CRM
Source strategy: [.agents/reports/app-crm/CRM_CONTACT_ENRICHMENT_STRATEGY_2026-06-21.md](../../../reports/app-crm/CRM_CONTACT_ENRICHMENT_STRATEGY_2026-06-21.md)
Latest backlog evidence: [.agents/reports/data-exports/crm-contact-enrichment-backlog-latest.json](../../../reports/data-exports/crm-contact-enrichment-backlog-latest.json)
Duplicate suppression manifest: [.agents/reports/data-exports/crm-duplicate-email-suppression-latest.json](../../../reports/data-exports/crm-duplicate-email-suppression-latest.json)
Status: P0 tooling, safe data hygiene, duplicate-email suppression, and contact-enrichment review-queue seeding landed; credentialed provider execution remains open.

## Completion Definition

- [x] The strategy is converted into this CRM-owned checklist artifact.
- [x] The source strategy links to this checklist.
- [x] Provider seeding is idempotent and catalog-backed.
- [x] Provider catalog/runtime mapping is covered by a runnable guard.
- [x] Contact enrichment backlog counts are generated from live CRM Postgres, not copied by hand.
- [x] Blank contact source labels are classified from authoritative sync-run source data.
- [x] Duplicate-review packet exists without exposing full email addresses.
- [x] Duplicate contacts are merged or suppressed after review approval.
- [ ] Current `twilio-only` staging proof includes a real Twilio auth probe and phone lookup artifact.
- [ ] At least one contact enrichment result is written through the backend/provider path.
- [ ] CRM contact detail UI rendering of contact enrichment entries is proven against live backend data.
- [x] Deferred providers remain hidden/deferred or the full provider profile is approved with credentials and proof.

## Evidence Snapshot

Current live evidence from 2026-06-21:

| Evidence | Result |
|---|---|
| `bun scripts/quality/check-crm-enrichment-provider-catalog.mjs --json` | PASS, current Twilio catalog provider maps to backend runtime `Twilio Lookup`; deferred unimplemented providers are warnings only. |
| `bun scripts/dev/seed-crm-enrichment-providers.mjs --apply --json --organization-id 24b914d2-ff39-4f9e-8e90-8a3501064443` | PASS, seeded active `twilio-lookup-phone-validator` provider row for imported-contact organization. |
| `bun scripts/dev/classify-crm-contact-sources.mjs --apply --json` | PASS, updated 3,317 blank source labels to `Airtable cache`; follow-up dry-run returns `candidateCount: 0`. |
| `bun scripts/dev/apply-crm-duplicate-email-suppression.mjs --apply --output .agents/reports/data-exports/crm-duplicate-email-suppression-latest.json` | PASS, initial apply inserted 16 reversible `crm_suppressed_contacts` rows for 15 duplicate-email groups; current idempotent refresh inserted 0 and manifest shows `already_suppressed: 16`, `remaining_to_suppress: 0`. |
| `bun scripts/dev/seed-crm-contact-enrichment-review-queue.mjs --apply --json` | PASS, seeded 4 idempotent review-required service runs for 295 manual-review contacts. |
| `bun scripts/quality/check-crm-contact-enrichment-backlog.mjs --output .agents/reports/data-exports/crm-contact-enrichment-backlog-latest.json` | PASS, regenerated latest backlog JSON at `2026-06-21T19:19:09.47469+00:00`. |
| `docker compose -f launch/compose.yaml exec -T postgres psql -U postgres -d wa_aas -Atqc "SELECT COUNT(*), COUNT(DISTINCT data_json->>'emailHash') FROM crm_suppressed_contacts ..."` | PASS, direct database proof returned `16|15` for duplicate-email suppression batch rows and email-hash groups. |
| `bun test apps/crm-app/src/app/crm-production-real-data.test.ts` | PASS, current production profile remains `twilio-only`; full provider profile remains future/deferred. |
| `./gradlew --no-daemon --project-cache-dir /tmp/wa-aas-gradle/chat-gateway-project-cache-20260621 :compileKotlin --console=plain --stacktrace` from `services/chat/chat-gateway` | INCONCLUSIVE, sandboxed Gradle fails on Java socket inspection, escalated default-cache Gradle hits stale file-hash lock owner PID 187, and isolated-cache Gradle reaches `:app-shell:kspKotlin` but stays silent until interrupted. |

Latest backlog counts:

| Area | Count |
|---|---:|
| Contacts | 3,753 |
| Companies | 21,580 |
| Contact enrichment results | 0 |
| Company enrichment results | 9,982 |
| Enrichment providers | 32 |
| Enrichment rules | 10 |
| Missing source labels | 0 |
| Tier A: email + business domain + company | 2,904 |
| Tier C: name + company, no email | 131 |
| Phone validation candidates | 2,292 |
| LinkedIn/profile candidates | 2,931 |
| Duplicate email groups | 15 |
| Contacts in duplicate email groups | 31 |
| Suppressed duplicate-email contacts | 16 |
| Suppressed duplicate-email groups | 15 |
| Contacts with multiple company-name matches | 1,731 |
| Contact enrichment review queue service runs | 4 |
| Contacts represented by review queue service runs | 295 |

## P0: Clean And Activate The Enrichment Runtime

- [x] Add a local provider seeding path for `crm_enrichment_providers` using `provider-data-catalog.json` plus runtime-compatible provider names.
  - Evidence: [seed-crm-enrichment-providers.mjs](../../../../apps/app-shell-app/platform-ops/scripts/dev/seed-crm-enrichment-providers.mjs)
  - Proof: seeded `twilio-lookup-phone-validator` as active `Twilio Lookup` for organization `24b914d2-ff39-4f9e-8e90-8a3501064443`.

- [x] Add provider/catalog/runtime consistency tests.
  - Evidence: [check-crm-enrichment-provider-catalog.mjs](../../../../apps/app-shell-app/platform-ops/scripts/quality/check-crm-enrichment-provider-catalog.mjs)
  - Proof: guard passes; deferred provider gaps are warnings instead of hidden runtime failures.

- [x] Add a read-only contact enrichment backlog query or script that emits Batch A-D counts.
  - Evidence: [check-crm-contact-enrichment-backlog.mjs](../../../../apps/app-shell-app/platform-ops/scripts/quality/check-crm-contact-enrichment-backlog.mjs)
  - Proof: latest JSON evidence records Batch A `2,904`, Batch B `30`, Batch C `19`, and Batch D `271`.

- [x] Dedupe the 15 duplicate email groups and create a review plan for duplicate company-name groups.
  - Current evidence: latest backlog identifies 15 duplicate email groups / 31 contacts and 2,131 duplicate company-name groups.
  - Completed sub-scope: latest backlog JSON includes hashed duplicate-email groups, affected record keys, source labels, company names, recommended canonical record keys for email duplicate groups, and top 25 company duplicate hotspots with recommended canonical company record keys.
  - Completion proof: `crm_suppressed_contacts` contains 16 `duplicate_email` rows for batch `crm-contact-duplicate-email-suppression-2026-06-21`, covering all 15 duplicate-email groups with no hard deletes.
  - Company-name review plan: top 25 company duplicate hotspots include recommended canonical company record keys; broader company merge remains a separate company/account dedupe task outside contact suppression.

- [x] Add source-label classification for the 3,317 contacts with missing `source_label`.
  - Evidence: [classify-crm-contact-sources.mjs](../../../../apps/app-shell-app/platform-ops/scripts/dev/classify-crm-contact-sources.mjs)
  - Proof: `updatedCount: 3317`; latest backlog shows `missing_source_label: 0`.

## P1: First Automated Enrichment Pass

- [ ] Run Twilio Lookup staging proof against a small phone-validation sample from the 2,292 phone candidates.
  - Current evidence: provider row is seeded and runnable by name.
  - Completion blocker: no real Twilio auth probe or lookup artifact has been captured in this run.
  - Runtime blocker: `127.0.0.1:8080` is not listening; App Shell proxies to `host.docker.internal:8080` and returns 500/ECONNREFUSED. Backend compile remains inconclusive: default-cache Gradle is blocked by a stale file-hash lock and isolated-cache Gradle stalls in `:app-shell:kspKotlin`.

- [ ] Pilot email verification on 100-250 Batch A records in staging using a deferred provider only after credentials and compliance approval.
  - Current evidence: Batch A size is repeatably generated as 2,904.
  - Completion blocker: ZeroBounce/Hunter remain deferred under the production profile and need credentials/compliance approval.
  - Deferred-provider safety proof: `bun test apps/crm-app/src/app/crm-production-real-data.test.ts` passes and confirms the current production profile enables only `twilioLookupPhoneValidator`.

- [ ] Store provider outputs in `crm_contact_enrichment_results`; verify CRM UI renders enrichment entries on contact detail pages.
  - Current evidence: latest backlog shows `contactEnrichmentResults: 0`.
  - Completion blocker: no contact provider run has written a result row yet through the backend/provider endpoint.
  - Runtime blocker: the backend endpoint is unavailable until the chat-gateway compile/start path finishes cleanly; current isolated-cache compile stalls in `:app-shell:kspKotlin`.

- [ ] Promote only verified normalized fields and record provider provenance.
  - Current evidence: provider result surfaces and data contract are defined.
  - Completion blocker: no verified contact provider results exist, so there is nothing safe to promote.

## P2: Review Queue And Human Research

- [x] Add review-queue items for Networking, Rapid Talk AI, x-outbound, and consumer-domain records.
  - Evidence: [seed-crm-contact-enrichment-review-queue.mjs](../../../../apps/app-shell-app/platform-ops/scripts/dev/seed-crm-contact-enrichment-review-queue.mjs)
  - Proof: latest backlog JSON shows `reviewQueueServiceRuns.total_runs: 4`, `review_required_runs: 4`, and `represented_contacts: 295`.
  - Seeded buckets: Networking `271`, Rapid Talk AI `4`, x-outbound `1`, and consumer-domain `19`.

- [ ] Pilot person/profile enrichment only after company dedupe and provider approval.
  - Current evidence: LinkedIn/profile candidate count is 2,931.
  - Completion blocker: company duplicate ambiguity remains high and person/profile providers are deferred.

- [x] Add operational reporting for hit rate, invalid email rate, phone validity rate, and stale enrichment count.
  - Evidence: latest backlog JSON includes `operationalMetrics.hitRate`, `invalidEmailRate`, `phoneValidityRate`, and `staleEnrichmentCount`.
  - Current state: rates are `null` because `contactEnrichmentResults` is still `0`; stale enrichment count is `0`.

- [x] Add rollback steps for provider activation, enrichment result promotion, and bad batch suppression.
  - Evidence: rollback section below.

## Rollback

Provider activation rollback:

```sql
DELETE FROM crm_enrichment_providers
WHERE organization_id = '24b914d2-ff39-4f9e-8e90-8a3501064443'::uuid
  AND workspace_id IS NULL
  AND record_key = 'twilio-lookup-phone-validator';
```

Source-label classification rollback:

```sql
UPDATE crm_contacts contact
   SET source_label = NULL,
       updated_at = now()
  FROM crm_sync_runs sync_run
 WHERE contact.sync_run_id = sync_run.id
   AND sync_run.source = 'airtable-cache'
   AND contact.source_label = 'Airtable cache'
   AND contact.organization_id = '24b914d2-ff39-4f9e-8e90-8a3501064443'::uuid
   AND contact.workspace_id IS NULL;
```

Provider result promotion rollback:

- Revert promoted fields only from a captured batch manifest.
- Keep `crm_contact_enrichment_results` rows for audit unless the batch is legally/compliance-invalid.
- If a provider batch is invalid, mark affected results `status='error'` or insert a corrective result row rather than deleting provenance by default.

Bad duplicate/suppression rollback:

- Do not hard-delete duplicate contacts without a backup/export.
- Any suppress/merge batch must write a before/after manifest containing canonical contact key, suppressed contact keys, reason, operator, and timestamp.
- Roll back by replaying the before-state manifest or restoring from the latest local Postgres backup if the merge changed linked activity/list/tag rows.

Duplicate-email suppression rollback:

```sql
DELETE FROM crm_suppressed_contacts
WHERE organization_id = '24b914d2-ff39-4f9e-8e90-8a3501064443'::uuid
  AND reason = 'duplicate_email'
  AND data_json->>'suppressionBatchId' = 'crm-contact-duplicate-email-suppression-2026-06-21';
```

Contact enrichment review-queue rollback:

```sql
DELETE FROM service_runs
WHERE organization_id = '24b914d2-ff39-4f9e-8e90-8a3501064443'::uuid
  AND service_name = 'data-pipeline'
  AND command_name = 'crm.enrich_entity'
  AND dedupe_key LIKE 'crm-contact-enrichment-review:%'
  AND status = 'review_required';
```
