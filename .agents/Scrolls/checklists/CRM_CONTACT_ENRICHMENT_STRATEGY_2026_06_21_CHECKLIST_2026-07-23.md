---
status: active
source-report: .agents/reports/app-crm/CRM_CONTACT_ENRICHMENT_STRATEGY_2026-06-21.md
source-basename: CRM_CONTACT_ENRICHMENT_STRATEGY_2026-06-21.md
category: app-crm
lane: CRMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/CRM_CONTACT_ENRICHMENT_STRATEGY_2026_06_21_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CRM_CONTACT_ENRICHMENT_STRATEGY_2026_06_21 — execution checklist

Source report: `CRM_CONTACT_ENRICHMENT_STRATEGY_2026-06-21.md` (`.agents/reports/app-crm/CRM_CONTACT_ENRICHMENT_STRATEGY_2026-06-21.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM Contact Enrichment Strategy — sections: Current CRM Snapshot; Existing System Hooks; Target Contact Profile; Strategy; Storage Contract; Implementation Checklist; Immediate Next Move; Execution Update.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md` — 17/25 done (68%), name-overlap score 3
  - `.agents/Scrolls/checklists/leadcarvan-crm-contact-sync-2026-07-21.md` — 19/37 done (51%), name-overlap score 2
  - `.agents/Scrolls/checklists/crm-competitor-research-enrichment-2026-07-16.md` — 12/21 done (57%), name-overlap score 2
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-crm/CRM_CONTACT_ENRICHMENT_STRATEGY_2026-06-21.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Run Twilio Lookup staging proof against a small phone-validation sample from the 2,292 phone candidates.
- [ ] Pilot email verification on 100-250 Batch A records in staging using a deferred provider only after credentials and compliance approval.
- [ ] Store provider outputs in `crm_contact_enrichment_results`; verify CRM UI renders enrichment entries on contact detail pages.
- [ ] Promote only verified normalized fields and record provider provenance.
- [ ] Pilot person/profile enrichment only after company dedupe and provider approval.

### Phase 3 — Existing System Hooks

- [ ] Assess & close: `crm_contacts` is the canonical contact table.
- [ ] Assess & close: `crm_contact_enrichment_results` already stores per-contact provider output with provider metadata, `verified_at`, `expires_at`, `confidence_score`, `summary`, and `data_json`.
- [ ] Assess & close: `crm_enrichment_providers` and `crm_enrichment_rules` exist but are empty in the local database.
- [ ] Assess & close: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendController.kt` exposes run endpoints:
- [ ] Assess & close: `POST /backend/crm/contacts/{contactRecordKey}/enrichment/run/{providerRecordKey}`
- [ ] Assess & close: `POST /backend/crm/companies/{companyRecordKey}/enrichment/run/{providerRecordKey}`
- [ ] Assess & close: `POST /backend/crm/properties/{propertyRecordKey}/enrichment/run/{providerRecordKey}`
- [ ] Assess & close: Runtime contact provider definitions already support `ZeroBounce`, `NeverBounce`, `Bouncer`, `Abstract`, `Hunter`, `Twilio Lookup`, phone-intelligence providers, `People Data Labs`, `Proxycurl`, and background-check providers.

### Phase 4 — Strategy

- [ ] Assess & close: Seed provider rows before running any contact enrichment.
- [ ] Assess & close: Insert workspace-scoped `crm_enrichment_providers` rows for the current `twilio-only` profile first.
- [ ] Assess & close: Use runtime-compatible provider names: `Twilio Lookup` now; later `ZeroBounce`, `Hunter`, `People Data Labs`, etc.
- [ ] Assess & close: Preserve catalog mapping in `config_json`, for example `catalogProviderId`, `providerType`, `launchStatus`, `ttlDays`, `piiClass`, and `resultSurface`.
- [ ] Assess & close: Do not store credentials in `config_json`; credentials belong in the existing integration credential path.
- [ ] Assess & close: Add a provider/catalog consistency check.
- [ ] Assess & close: Assert every current provider in `provider-data-catalog.json` can map to a runtime provider definition or is explicitly hidden/deferred.
- [ ] Assess & close: Assert every active `crm_enrichment_providers` row has a supported runtime `name`.

### Phase 5 — Storage Contract

- [ ] Assess & close: Promote normalized email/phone only after validation confidence clears the agreed threshold.
- [ ] Assess & close: Promote title/company/profile only when provider result agrees with existing domain/company context or a human accepts the review item.
- [ ] Assess & close: Never overwrite first-party user-entered data without retaining the original in `raw_payload_json` or a change/audit event.
- [ ] Assess & close: Use `expires_at` based on provider TTL: 60 days for email validation, 90 days for person/company profile, 180 days for phone validation unless the provider policy says otherwise.

### Phase 6 — Implementation Checklist

- [ ] Assess & close: Duplicate-email contacts were soft-suppressed through `crm_suppressed_contacts`; company duplicate hotspots remain in the review plan with canonical recommendations.

### Phase 7 — Immediate Next Move

- [ ] Assess & close: Seed the local `Twilio Lookup` provider row from the catalog/profile data.
- [ ] Assess & close: Add a contact-enrichment backlog script under the CRM/app-shell platform-ops lane.
- [ ] Assess & close: Prove the CRM frontend can load provider rows from Postgres and that a test contact can receive a `crm_contact_enrichment_results` row.

### Phase 8 — Execution Update

- [ ] Assess & close: Created CRM-owned checklist artifact at `.agents/apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md`.
- [ ] Assess & close: Added provider/catalog/runtime guard: `bun scripts/quality/check-crm-enrichment-provider-catalog.mjs --json`.
- [ ] Assess & close: Added local provider seeding path: `bun scripts/dev/seed-crm-enrichment-providers.mjs`.
- [ ] Assess & close: Seeded active `twilio-lookup-phone-validator` provider row for imported-contact organization `24b914d2-ff39-4f9e-8e90-8a3501064443`.
- [ ] Assess & close: Added source-label classifier and applied it: 3,317 blank contact source labels were set to `Airtable cache`.
- [ ] Assess & close: Added live backlog/metrics report: `.agents/reports/data-exports/crm-contact-enrichment-backlog-latest.json`.
- [ ] Assess & close: Latest backlog now includes hashed duplicate-email groups with recommended canonical contact keys and top company duplicate hotspots with recommended canonical company keys.
- [ ] Assess & close: Applied reversible duplicate-email suppression with `bun scripts/dev/apply-crm-duplicate-email-suppression.mjs --apply --output .agents/reports/data-exports/crm-duplicate-email-suppression-latest.json`: 16 non-canonical contacts suppressed across all 15 duplicate-email groups with no hard deletes; current idempotent refresh inserts 0 and reports `already_suppressed: 16`, `remaining_to_suppress: 0`.

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-crm/CRM_CONTACT_ENRICHMENT_STRATEGY_2026-06-21.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
