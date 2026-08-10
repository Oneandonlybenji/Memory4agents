---
status: active
source-report: .agents/reports/app-crm/CRM_PROPERTY_ENRICHMENT_STRATEGY_2026-06-21.md
source-basename: CRM_PROPERTY_ENRICHMENT_STRATEGY_2026-06-21.md
category: app-crm
lane: CRMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/CRM_PROPERTY_ENRICHMENT_STRATEGY_2026_06_21_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CRM_PROPERTY_ENRICHMENT_STRATEGY_2026_06_21 — execution checklist

Source report: `CRM_PROPERTY_ENRICHMENT_STRATEGY_2026-06-21.md` (`.agents/reports/app-crm/CRM_PROPERTY_ENRICHMENT_STRATEGY_2026-06-21.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM Property Enrichment Strategy — sections: Current CRM Snapshot; Existing System Hooks; Target Property Profile; Enrichment Priority; Provider And Source Strategy; Storage Contract; Execution Plan; Measurement Queries.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md` — 17/25 done (68%), name-overlap score 2
  - `.agents/Scrolls/checklists/crm-competitor-research-enrichment-2026-07-16.md` — 12/21 done (57%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-crm/CRM_PROPERTY_ENRICHMENT_STRATEGY_2026-06-21.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Existing System Hooks

- [ ] Assess & close: `crm_properties` is the canonical property/listing table.
- [ ] Assess & close: `crm_property_enrichment_results` already stores per-property enrichment output with provider metadata, `verified_at`, `expires_at`, `confidence_score`, `summary`, and `data_json`.
- [ ] Assess & close: `crm_enrichment_providers` and `crm_enrichment_rules` exist but are empty.
- [ ] Assess & close: `services/crm/data-pipeline` already supports local enrichment, provider planning, provider result application, and property research scoring.
- [ ] Assess & close: `services/crm/data-pipeline/scripts/page-view/property/page-view.mjs` can inspect property/listing pages and produce CRM-shaped payloads without external enrichment.
- [ ] Assess & close: Property research sources: county assessor, county recorder, permits and inspections, zoning GIS, FEMA flood/hazard, utility territory, real estate comps.
- [ ] Assess & close: Property output sections: identity, ownership, valuation, physical, utilities, permits, zoning, risk, market.
- [ ] Assess & close: Required normalized identity fields: street, city, state, postal code.

### Phase 3 — Enrichment Priority

- [ ] Assess & close: Active commercial listings: enrich first.
- [ ] Assess & close: Count: 13.
- [ ] Assess & close: Reason: these are already normalized, verified, URL-backed, and closest to revenue.
- [ ] Assess & close: Work: run listing-page research, extract brokers/tenant-fit/lease/sale details, resolve parcel, add valuation/physical/regulatory blocks, and create owner/contact routing tasks.
- [ ] Assess & close: Single-family Airtable properties: normalize and score before external enrichment.
- [ ] Assess & close: Count: 379.
- [ ] Assess & close: Reason: most have raw address plus linked contact/client records, but normalized CRM fields are blank.
- [ ] Assess & close: Work: parse address into street/city/state/postal, mark source as Airtable, set `last_verified_at` for import verification, resolve parcel/owner only after address quality is high.

### Phase 4 — Provider And Source Strategy

- [ ] Assess & close: Apply to all properties with raw payload and missing normalized fields.
- [ ] Assess & close: Parse `raw_payload_json.address` into street/city/state/postal.
- [ ] Assess & close: Promote `raw_payload_json.type` into `property_type` only after mapping known non-property types like `Mailing Address`.
- [ ] Assess & close: Set derived `name` from property name or normalized street/city.
- [ ] Assess & close: Set `contact_count` from raw linked contacts.
- [ ] Assess & close: Set `last_verified_at` to the import/retrieval timestamp only when the source payload has a trustworthy retrieved/update timestamp.
- [ ] Assess & close: Store a `crm_property_enrichment_results` row with `provider_type='address'`, `result_type='address'`, `source='internal-normalization'`, and parsed fields in `data_json`.
- [ ] Assess & close: `property-page-view`

### Phase 5 — Storage Contract

- [ ] Assess & close: Promote stable identity fields into `crm_properties` only after source confidence is high.
- [ ] Assess & close: Keep volatile market/listing/valuation fields in `crm_property_enrichment_results` with freshness windows.
- [ ] Assess & close: Use review queue or backend-owned CRM writers for promoted mutations.
- [ ] Assess & close: Never erase `raw_payload_json`; treat it as source evidence.

### Phase 6 — Execution Plan

- [ ] Assess & close: missing normalized field counts
- [ ] Assess & close: duplicate address clusters
- [ ] Assess & close: `Mailing Address` rows excluded from property enrichment
- [ ] Assess & close: active listing candidates
- [ ] Assess & close: single-family candidates
- [ ] Assess & close: source: `crm_properties.raw_payload_json`
- [ ] Assess & close: output: `crm_property_enrichment_results` plus reviewed updates to normalized columns
- [ ] Assess & close: key: `property-normalized:<property_id>:<version>`

### Phase 7 — Recommended Next Commit

- [ ] Assess & close: extend FEMA hazard coverage for the `5` OPA-missing active listings after parcel review resolves their coordinates
- [ ] Assess & close: extend OPA comparable-sales coverage for the `5` OPA-missing active listings after parcel review resolves their parcels
- [ ] Assess & close: extend utility enrichment beyond territory-level provider names only after an approved utility/provider workflow can prove account status, meter/service class, or interconnection data
- [ ] Assess & close: use the attached `property-parcel-review-probes` evidence to complete the `5` open parcel-review CRM tasks, then promote only verified parcel corrections back into the public-record, FEMA, and comps lanes
- [ ] Assess & close: complete the owner/contact aggregate review task for `379` owner-mailing rows plus `8` OPA owner names before mutating owner/company/contact links
- [ ] Assess & close: run a paid-provider pilot only after credentials, cost cap, licensing, and field promotion rules are approved

### Phase 8 — Execution Update: 2026-06-21

- [ ] Assess & close: `services/crm/data-pipeline/src/property-enrichment.js`
- [ ] Assess & close: `services/crm/data-pipeline/src/index.js`
- [ ] Assess & close: `services/crm/data-pipeline/package.json`
- [ ] Assess & close: `services/crm/data-pipeline/scripts/smoke-test.js`
- [ ] Assess & close: `node services/crm/data-pipeline/scripts/smoke-test.js` passed.
- [ ] Assess & close: Before write: `774` properties, `0` property enrichment results, `0` providers, `0` rules.
- [ ] Assess & close: After write: `797` property enrichment results, `22` seeded property-enrichment provider rows, and `10` seeded property-enrichment rule rows. The provider table now has `28` rows total because unrelated pre-existing CRM enrichment providers also exist.
- [ ] Assess & close: Result rows by source:

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-crm/CRM_PROPERTY_ENRICHMENT_STRATEGY_2026-06-21.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
