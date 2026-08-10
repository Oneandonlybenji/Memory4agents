# CRM Contact Enrichment Strategy

Generated: 2026-06-21

Scope: local Docker Postgres `wa_aas`, table `crm_contacts`, with existing CRM enrichment runtime tables, provider catalog, CRM data-pipeline tooling, and backend enrichment endpoints in this checkout.

Execution checklist: [.agents/apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md](../../apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md)

## Current CRM Snapshot

Read path used:

```sh
docker compose -f launch/compose.yaml exec -T postgres psql -U postgres -d wa_aas
```

Observed state:

| Area | Finding |
|---|---:|
| Total `crm_contacts` rows | 3,641 |
| Total `crm_companies` rows | 12,303 |
| Distinct company domains | 6,252 |
| Companies with domain or website | 8,448 |
| `crm_contact_enrichment_results` rows | 0 |
| `crm_company_enrichment_results` rows | 0 |
| `crm_enrichment_providers` rows | 0 |
| `crm_enrichment_rules` rows | 0 |
| Duplicate email groups | 15 |
| Contacts in duplicate email groups | 31 |

Contact completeness:

| Field gap | Missing rows |
|---|---:|
| `url` | 3,638 |
| LinkedIn/social URL | 3,638 |
| lifecycle status | 3,634 |
| sales stage | 3,635 |
| outreach stage | 3,636 |
| lead score | 3,637 |
| phone | 1,349 |
| title | 986 |
| company name | 706 |
| email | 686 |
| display name | 0 |

Source split:

| Source label | Rows | Shape |
|---|---:|---|
| missing source label | 3,317 | Main dataset. Most records have business email domains; 403 missing email, 1,063 missing phone, 667 missing title, 385 missing company. |
| Networking | 271 | Manual/research source. All 271 are missing email, phone, domain, and company; 269 are missing title. Do not send directly to paid enrichment. |
| Leads - Sales Team | 45 | Partially qualified. 38 have email; 29 business-domain rows and 9 consumer-domain rows. All 45 are missing title and company. |
| Rapid Talk AI | 4 | Missing email, phone, title, domain, and company. Review before provider spend. |
| Docker backfill | 3 | Test/runtime seed rows. Keep for smoke tests, not strategy. |
| x - outbound | 1 | Missing core fields. Review before provider spend. |

Actionable segments:

| Segment | Rows | Use |
|---|---:|---|
| Email + business domain + company name | 2,904 | First automated verification/enrichment batch. |
| Email + business domain, no company name | 30 | Infer company from domain before person enrichment. |
| Name + company, no email | 19 | Candidate for email-finder pilot after company normalization. |
| Phone present | 2,292 | Candidate for current Twilio phone validation profile. |
| Missing title with business email | 287 | Candidate for person/title enrichment after email verification. |
| Missing LinkedIn/social with business email | 2,931 | Candidate for licensed person enrichment after provider approval. |
| Networking source | 271 | Manual research/review queue, not provider automation. |

Company context:

| Area | Finding |
|---|---:|
| Contacts with company name | 2,935 |
| Contacts with exact company-name match | 2,935 |
| Contacts with multiple company-name matches | 1,728 |
| Duplicate company-name groups | 2,037 |
| Company rows in duplicate-name groups | 5,168 |

The first strategy decision is provider activation plus CRM hygiene, not broad paid enrichment. The contact table has enough good business-domain rows for a useful first pass, but the company table has heavy duplicate-name ambiguity. Person enrichment should not run at scale until contact-to-company context is canonical enough to avoid spending credits against duplicated or wrong account context.

## Existing System Hooks

Use the existing CRM model instead of creating a parallel enrichment lane:

- `crm_contacts` is the canonical contact table.
- `crm_contact_enrichment_results` already stores per-contact provider output with provider metadata, `verified_at`, `expires_at`, `confidence_score`, `summary`, and `data_json`.
- `crm_enrichment_providers` and `crm_enrichment_rules` exist but are empty in the local database.
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendController.kt` exposes run endpoints:
  - `POST /backend/crm/contacts/{contactRecordKey}/enrichment/run/{providerRecordKey}`
  - `POST /backend/crm/companies/{companyRecordKey}/enrichment/run/{providerRecordKey}`
  - `POST /backend/crm/properties/{propertyRecordKey}/enrichment/run/{providerRecordKey}`
- Runtime contact provider definitions already support `ZeroBounce`, `NeverBounce`, `Bouncer`, `Abstract`, `Hunter`, `Twilio Lookup`, phone-intelligence providers, `People Data Labs`, `Proxycurl`, and background-check providers.
- The model-management provider catalog lives at `services/App-Shell/model-management/generator/src/main/resources/provider-data-catalog.json`.
- `apps/crm-app/src/app/crm-production-real-data.ts` currently sets the production provider profile to `twilio-only`; full Apollo/PDL/Hunter/ZeroBounce/etc. is future.
- `.agents/reports/app-crm/CRM_INGESTION_TOOLS_INDEX.md` lists the existing `services/crm/data-pipeline` and page-view tools that can plan/apply CRM updates through backend endpoints.

Important mismatch:

- The model-management catalog uses canonical provider ids such as `twilio-lookup-phone-validator`, `hunter-email-verifier`, `people-data-labs-person`, and `apollo-people-enrichment`.
- The runtime service resolves providers by row `name` values such as `Twilio Lookup`, `Hunter`, `ZeroBounce`, and `People Data Labs`.
- The local database has no `crm_enrichment_providers` rows, so the run endpoints currently have no provider records to target.

## Target Contact Profile

Every enriched contact should converge toward this shape:

| Block | Fields |
|---|---|
| Identity | display name, first name, last name, normalized email, email domain, phone, country, timezone, source label |
| Company context | canonical company key, company name, company domain, dedupe confidence, role/title, department, seniority |
| Deliverability | email verification status, MX/SMTP signals, disposable/free inbox flags, deliverability score, verification freshness |
| Phone | E.164 phone, line type, carrier, country, phone validity, phone risk signal |
| Social/profile | LinkedIn/profile URL from licensed provider output, title, seniority, location, confidence |
| Routing | lifecycle status, sales stage, outreach stage, owner, lead score, next action |
| Compliance | consent/suppression state, source provenance, provider terms class, confidence, expiry, audit trail |

## Strategy

### P0: Clean And Activate The Enrichment Runtime

1. Seed provider rows before running any contact enrichment.
   - Insert workspace-scoped `crm_enrichment_providers` rows for the current `twilio-only` profile first.
   - Use runtime-compatible provider names: `Twilio Lookup` now; later `ZeroBounce`, `Hunter`, `People Data Labs`, etc.
   - Preserve catalog mapping in `config_json`, for example `catalogProviderId`, `providerType`, `launchStatus`, `ttlDays`, `piiClass`, and `resultSurface`.
   - Do not store credentials in `config_json`; credentials belong in the existing integration credential path.

2. Add a provider/catalog consistency check.
   - Assert every current provider in `provider-data-catalog.json` can map to a runtime provider definition or is explicitly hidden/deferred.
   - Assert every active `crm_enrichment_providers` row has a supported runtime `name`.
   - Keep the CRM UI from showing a runnable provider when the runtime cannot execute it.

3. Build the contact enrichment backlog from SQL, not UI filtering.
   - Batch A: 2,904 contacts with email, business domain, and company name.
   - Batch B: 30 contacts with email/business domain but no company name; derive company from domain before person enrichment.
   - Batch C: 19 contacts with name/company but no email; email-finder pilot only after company normalization.
   - Batch D: 271 Networking rows; route to review/research tasks.

4. Dedupe before paid enrichment.
   - Merge or suppress 15 duplicate email groups covering 31 contacts.
   - Resolve duplicate company-name ambiguity before person/company enrichment. There are 2,037 duplicate company-name groups and 1,728 contacts whose company name maps to multiple company rows.
   - Prefer domain-based company matching over company-name matching where a business email domain exists.

5. Fix source labeling.
   - 3,317 contacts have missing `source_label`.
   - Add a deterministic source classification pass from `sync_run_id`, `raw_payload_json`, import source, email domain, and known pipeline origin.
   - Do not run broad outreach/enrichment automation against records with unknown source until source/compliance status is known.

### P1: First Automated Enrichment Pass

Run a controlled waterfall against Batch A before expanding:

1. Email verification first.
   - Candidates: 2,955 contacts with an email; first batch should be the 2,904 with business email domain and company name.
   - Provider path: `ZeroBounce` or `Hunter` verifier when full provider profile is approved; until then keep this as staging/pilot only.
   - Store all results in `crm_contact_enrichment_results`.
   - Promote only low-risk fields: normalized email, deliverability status, score, and verification timestamp.
   - Suppression or bounce-risk recommendations must not override consent/suppression state automatically.

2. Phone validation second.
   - Candidates: 2,292 contacts with a phone value.
   - Provider path: `Twilio Lookup`, which is the current production launch profile.
   - Store E.164, line type, carrier, country code, and risk signal in enrichment results.
   - Promote normalized phone only when confidence is high and the original phone is not user-entered first-party data that should remain unchanged.

3. Company/domain enrichment third.
   - Normalize company rows before enriching people.
   - Use company domain/website and domain-derived account grouping to choose the canonical company row.
   - For company enrichment, use existing company result surface `crm_company_enrichment_results`; do not duplicate company facts into every contact result.

4. Person/profile enrichment fourth.
   - Candidates: 287 business-domain contacts missing title and 2,931 business-domain contacts missing LinkedIn/social.
   - Provider path: `People Data Labs` or Apollo/PDL equivalent only after full provider profile approval.
   - Start with a capped pilot of 100-250 Batch A records across the highest-value domains.
   - Store title, seniority, company, location, LinkedIn/profile URL, and confidence in `crm_contact_enrichment_results`.
   - Promote title/seniority only when provider confidence and company/domain match are strong.

5. Email finding last.
   - Candidates: 19 name+company records missing email.
   - Provider path: `Hunter` email finder only after source/compliance review.
   - Never create or outreach to guessed identities without review approval.

### P2: Review Queue And Human Research

Use review tasks rather than paid provider automation for low-evidence rows:

- The 271 `Networking` contacts need name/company/source reconstruction before any paid lookup.
- The 45 `Leads - Sales Team` contacts need company/title reconstruction; split by business-domain vs consumer-domain records.
- Rapid Talk AI and x-outbound rows should be reviewed for source legitimacy and consent before enrichment.
- Missing LinkedIn/social should be populated through licensed enrichment providers or human-reviewed source URLs; do not build an ad hoc scraper path.

## Storage Contract

Write enrichment as result records first, then promote stable fields with explicit rules.

Recommended `crm_contact_enrichment_results.data_json` shape:

```json
{
  "identity": {
    "email": "person@example.com",
    "emailDomain": "example.com",
    "phoneE164": "+15550101111",
    "countryCode": "US"
  },
  "company": {
    "name": "Example Company",
    "domain": "example.com",
    "canonicalCompanyRecordKey": "company-example",
    "matchConfidence": 0.92
  },
  "role": {
    "title": "Operations Director",
    "department": "Operations",
    "seniority": "director"
  },
  "deliverability": {
    "status": "verified",
    "score": 0.95,
    "mxRecords": true,
    "freeEmail": false,
    "disposable": false
  },
  "phone": {
    "valid": true,
    "lineType": "mobile",
    "carrier": "..."
  },
  "profile": {
    "linkedinUrl": "https://...",
    "location": "Austin, TX"
  },
  "evidence": {
    "providerId": "zerobounce",
    "catalogProviderId": "zerobounce-email-validator",
    "retrievedAt": "2026-06-21T00:00:00Z",
    "sourceUrl": "https://...",
    "fieldConfidence": {}
  }
}
```

Promotion rules:

- Promote normalized email/phone only after validation confidence clears the agreed threshold.
- Promote title/company/profile only when provider result agrees with existing domain/company context or a human accepts the review item.
- Never overwrite first-party user-entered data without retaining the original in `raw_payload_json` or a change/audit event.
- Use `expires_at` based on provider TTL: 60 days for email validation, 90 days for person/company profile, 180 days for phone validation unless the provider policy says otherwise.

## Implementation Checklist

Execution status is tracked in `.agents/apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md`; this section mirrors the current high-level state.

P0:

- [x] Add a local provider seeding path for `crm_enrichment_providers` using `provider-data-catalog.json` plus runtime-compatible provider names.
- [x] Add provider/catalog/runtime consistency tests.
- [x] Add a read-only contact enrichment backlog query or script that emits the Batch A-D counts above.
- [x] Dedupe the 15 duplicate email groups and create a review plan for duplicate company-name groups.
  - Duplicate-email contacts were soft-suppressed through `crm_suppressed_contacts`; company duplicate hotspots remain in the review plan with canonical recommendations.
- [x] Add source-label classification for the 3,317 contacts with missing `source_label`.

P1:

- [ ] Run Twilio Lookup staging proof against a small phone-validation sample from the 2,292 phone candidates.
- [ ] Pilot email verification on 100-250 Batch A records in staging using a deferred provider only after credentials and compliance approval.
- [ ] Store provider outputs in `crm_contact_enrichment_results`; verify CRM UI renders enrichment entries on contact detail pages.
- [ ] Promote only verified normalized fields and record provider provenance.

P2:

- [x] Add review-queue items for Networking, Rapid Talk AI, x-outbound, and consumer-domain records.
- [ ] Pilot person/profile enrichment only after company dedupe and provider approval.
- [x] Add operational reporting for hit rate, credit cost, invalid email rate, phone validity rate, and stale enrichment count.
- [x] Add rollback steps for provider activation, enrichment result promotion, and bad batch suppression.

## Immediate Next Move

Implement P0 first:

1. Seed the local `Twilio Lookup` provider row from the catalog/profile data.
2. Add a contact-enrichment backlog script under the CRM/app-shell platform-ops lane.
3. Prove the CRM frontend can load provider rows from Postgres and that a test contact can receive a `crm_contact_enrichment_results` row.

Do not start broad Hunter/PDL/Apollo/ZeroBounce runs until the provider profile changes from `twilio-only` or the run is explicitly staged/pilot-scoped.

## Execution Update

2026-06-21 checklist conversion and P0 execution:

- Created CRM-owned checklist artifact at `.agents/apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md`.
- Added provider/catalog/runtime guard: `bun scripts/quality/check-crm-enrichment-provider-catalog.mjs --json`.
- Added local provider seeding path: `bun scripts/dev/seed-crm-enrichment-providers.mjs`.
- Seeded active `twilio-lookup-phone-validator` provider row for imported-contact organization `24b914d2-ff39-4f9e-8e90-8a3501064443`.
- Added source-label classifier and applied it: 3,317 blank contact source labels were set to `Airtable cache`.
- Added live backlog/metrics report: `.agents/reports/data-exports/crm-contact-enrichment-backlog-latest.json`.
- Latest backlog now includes hashed duplicate-email groups with recommended canonical contact keys and top company duplicate hotspots with recommended canonical company keys.
- Applied reversible duplicate-email suppression with `bun scripts/dev/apply-crm-duplicate-email-suppression.mjs --apply --output .agents/reports/data-exports/crm-duplicate-email-suppression-latest.json`: 16 non-canonical contacts suppressed across all 15 duplicate-email groups with no hard deletes; current idempotent refresh inserts 0 and reports `already_suppressed: 16`, `remaining_to_suppress: 0`.
- Follow-up source-label dry-run returns `candidateCount: 0`; latest backlog source classification shows `missing_source_label: 0`.
- Added idempotent contact-enrichment review-queue seeding: `bun scripts/dev/seed-crm-contact-enrichment-review-queue.mjs --apply --json`.
- Latest backlog shows 4 `review_required` service runs representing 295 manual-review contacts across Networking, Rapid Talk AI, x-outbound, and consumer-domain buckets.
- Verified deferred-provider safety with `bun test apps/crm-app/src/app/crm-production-real-data.test.ts`: current production profile remains `twilio-only`, full provider profile remains future/deferred.
- Latest backlog at `2026-06-21T19:19:09.47469+00:00` shows 3,753 contacts, 21,580 companies, 32 enrichment providers, and `contactEnrichmentResults: 0`.
- Credentialed provider execution and CRM UI result proof remain open: `127.0.0.1:8080` is unavailable, sandboxed Gradle cannot inspect Java network interfaces, default-cache Gradle is blocked by a stale file-hash lock, and isolated-cache Gradle reaches `:app-shell:kspKotlin` but stalls until interrupted.
