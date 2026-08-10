# CRM Property Enrichment Strategy

Generated: 2026-06-21

Scope: local Docker Postgres `wa_aas`, table `crm_properties`, with existing CRM enrichment tables and data-pipeline code in this checkout.

## Current CRM Snapshot

Read path used:

```sh
docker compose -f launch/compose.yaml exec -T postgres psql -U postgres -d wa_aas
```

Observed state:

| Area | Finding |
|---|---:|
| Total `crm_properties` rows | 774 |
| Organizations represented | 2 |
| Rows with `workspace_id IS NULL` | 772 |
| Rows from `airtable-cache` | 759 |
| Rows from `active-commercial-listings` | 13 |
| Rows from `docker-local-crm-backfill` | 2 |
| `crm_property_enrichment_results` rows | 0 |
| `crm_enrichment_providers` rows | 0 |
| `crm_enrichment_rules` rows | 0 |

Completeness issues:

| Field gap | Missing rows |
|---|---:|
| `name` | 759 |
| `city` | 759 |
| `state` | 759 |
| `postal_code` | 759 |
| `status` | 758 |
| `last_verified_at` | 761 |
| address (`full_address/address/street_address`) | 1 |
| `raw_payload_json` | 0 |

Source split:

| Source | Shape |
|---|---|
| `airtable-cache` | Mostly raw Airtable property payload. Normalized fields are mostly blank, but `raw_payload_json` contains `address`, `type`, `contacts`, `clients`, `sources`, and location references. This source includes two dominant types: `Single Family` and `Mailing Address`. |
| `active-commercial-listings` | Richer normalized records. All 13 have normalized name/address/city/state/type/status, source URL, listing status/type/market, retrieved timestamp, and `last_verified_at`. Most include brokers, lease rate, lot size, year built, and available-space fields. |
| `docker-local-crm-backfill` | Two seed/runtime rows. They should not drive the enrichment design. |

The first strategy decision is data hygiene, not provider selection. The Airtable rows have enough raw input to normalize, score, dedupe, and route, but they should not be sent directly to paid enrichment until the CRM knows whether each row is a physical property, a mailing address, an owner/contact address, or a listing.

## Existing System Hooks

Use the existing CRM model instead of creating a parallel enrichment lane:

- `crm_properties` is the canonical property/listing table.
- `crm_property_enrichment_results` already stores per-property enrichment output with provider metadata, `verified_at`, `expires_at`, `confidence_score`, `summary`, and `data_json`.
- `crm_enrichment_providers` and `crm_enrichment_rules` exist but are empty.
- `services/crm/data-pipeline` already supports local enrichment, provider planning, provider result application, and property research scoring.
- `services/crm/data-pipeline/scripts/page-view/property/page-view.mjs` can inspect property/listing pages and produce CRM-shaped payloads without external enrichment.

Useful repo-owned concepts already exist in `services/crm/data-pipeline/src/pipeline.js`:

- Property research sources: county assessor, county recorder, permits and inspections, zoning GIS, FEMA flood/hazard, utility territory, real estate comps.
- Property output sections: identity, ownership, valuation, physical, utilities, permits, zoning, risk, market.
- Required normalized identity fields: street, city, state, postal code.
- Property completeness scoring and application playbooks.

## Target Property Profile

Every enriched property should converge toward this shape:

| Block | Fields |
|---|---|
| Identity | normalized address, canonical property name, parcel/APN, assessor id, county, jurisdiction, coordinates, property type, listing status, listing URL |
| Ownership | owner name, owner type, owner mailing address, owner company/contact links, contact role, confidence |
| Valuation | assessed value, market estimate, last sale price/date, tax year, annual tax, rent/lease rate, cap rate/NOI when available |
| Physical | building size, lot size, year built, building class, units, condition, available space, occupancy |
| Regulatory | zoning code/description, land use, overlays, permits, inspections, code violations |
| Risk | flood zone, hazard exposure, insurance constraints, data freshness |
| Market | active listing details, comparable sales/rents, nearby demand signals, broker data |
| CRM routing | linked contacts, linked clients/companies, sales stage, enrichment freshness, next action |

## Enrichment Priority

1. Active commercial listings: enrich first.
   - Count: 13.
   - Reason: these are already normalized, verified, URL-backed, and closest to revenue.
   - Work: run listing-page research, extract brokers/tenant-fit/lease/sale details, resolve parcel, add valuation/physical/regulatory blocks, and create owner/contact routing tasks.

2. Single-family Airtable properties: normalize and score before external enrichment.
   - Count: 379.
   - Reason: most have raw address plus linked contact/client records, but normalized CRM fields are blank.
   - Work: parse address into street/city/state/postal, mark source as Airtable, set `last_verified_at` for import verification, resolve parcel/owner only after address quality is high.

3. Mailing-address Airtable rows: do not treat as physical properties by default.
   - Count: 379.
   - Reason: repeated mailing addresses are likely owner/contact mailing destinations, not properties to sell into. Duplicate counts show repeated addresses such as PO boxes and multi-use addresses.
   - Work: classify as `owner_mailing_address` evidence, attach to contact/company/property ownership enrichment, or exclude from property enrichment runs unless linked to a physical property.

4. Runtime seed rows: keep as test data.
   - Count: 2.
   - Reason: useful for smoke tests, not strategy.

## Provider And Source Strategy

Use a staged waterfall. Do not pay for data until the record has enough normalized input to match safely.

### Stage 0: Internal Normalization

Provider record: `internal-property-normalizer`

Rules:

- Apply to all properties with raw payload and missing normalized fields.
- Parse `raw_payload_json.address` into street/city/state/postal.
- Promote `raw_payload_json.type` into `property_type` only after mapping known non-property types like `Mailing Address`.
- Set derived `name` from property name or normalized street/city.
- Set `contact_count` from raw linked contacts.
- Set `last_verified_at` to the import/retrieval timestamp only when the source payload has a trustworthy retrieved/update timestamp.
- Store a `crm_property_enrichment_results` row with `provider_type='address'`, `result_type='address'`, `source='internal-normalization'`, and parsed fields in `data_json`.

### Stage 1: First-Party And Page-View Enrichment

Provider records:

- `property-page-view`
- `active-listing-source-page`

Rules:

- Apply to active listings with `sourceUrl`.
- Use the existing property page-view script for source URL evidence.
- Extract listing status, listing type, broker/contact references, lease/sale rate, available spaces, year built, building/lot size, and date updated.
- Store the complete source-derived output in `crm_property_enrichment_results.data_json`.
- Promote only stable fields to `crm_properties`; keep volatile listing fields in enrichment results unless the frontend needs them as first-class columns.

### Stage 2: Public Property Records

Provider records:

- `county-assessor`
- `county-recorder`
- `municipal-permits`
- `zoning-gis`
- `fema-flood`
- `utility-territory`

Rules:

- Apply only when normalized address quality is acceptable.
- Prefer official county/municipal parcel and assessor sources for owner, APN, assessed value, tax year, building/lot size, year built, and legal description.
- Use permit/zoning/GIS data for regulatory and project-fit signals.
- Store public-record evidence with `provider_type='background'` or `provider_type='address'`.
- Include source URL, scrape/API timestamp, and confidence in `data_json`.

### Stage 3: Paid Or Licensed Data

Candidate provider classes:

- Property/parcel data APIs for parcel, ownership, assessor, valuation, sale history, mortgage, and comps.
- Places/local-presence APIs for operating businesses at an address, phone, website, rating, and opening-hours metadata.
- Company/contact providers only after a property owner or broker company has a domain or reliable name.

Current official docs checked on 2026-06-21:

- Google Place Details requires a field mask and can return address, phone, rating, hours, website, and other place fields by requested SKU: https://developers.google.com/maps/documentation/places/web-service/place-details
- ATTOM API docs list property detail, mortgage, sales history, rental AVM, and assessment detail endpoints keyed by ATTOM ID, ID, FIPS/APN, or address: https://api.developer.attomdata.com/docs
- Estated publishes Property Data API v4 documentation: https://estated.com/developers/docs/v4
- Philadelphia public Carto SQL endpoints were used for OPA parcel data and L&I permit/violation data: https://phl.carto.com/api/v2/sql
- FEMA NFHL Layer 28 was used for flood-zone lookups from official parcel coordinates: https://hazards.fema.gov/arcgis/rest/services/public/NFHL/MapServer/28/query
- Philadelphia Water Department, City water/gas/utilities services, Philadelphia Gas Works, and PECO company-information pages were used for official utility-territory proof:
  - https://www.phila.gov/departments/philadelphia-water-department/
  - https://www.phila.gov/services/water-gas-utilities/
  - https://www.pgworks.com/about-us
  - https://www.peco.com/about-us/company-information
  - PECO content API proof URL used by the adapter: https://eudapi.peco.com/content-api/api/content/products/other/pages?url=/about-us/company-information&environment=live

Decision rule:

- Buy or enable paid property APIs only after Stage 0 produces a matchable address/parcel candidate and Stage 2 public records are insufficient.
- Start with a capped pilot: the 13 active commercial listings plus 25 normalized single-family records.
- Compare provider hit rate, field freshness, confidence, cost, and licensing terms before scaling.

## Storage Contract

Write enrichment output as append/update results, not as untraceable overwrites:

```json
{
  "identity": {
    "street": "...",
    "city": "...",
    "state": "...",
    "postalCode": "...",
    "parcelId": "...",
    "county": "...",
    "latitude": 0,
    "longitude": 0
  },
  "ownership": {
    "ownerName": "...",
    "ownerMailingAddress": "...",
    "ownerCompanyId": "...",
    "ownerContactId": "...",
    "confidence": "medium"
  },
  "valuation": {
    "assessedValue": 0,
    "marketValue": 0,
    "lastSalePrice": 0,
    "lastSaleDate": "YYYY-MM-DD",
    "annualPropertyTax": 0
  },
  "physical": {
    "buildingSqft": 0,
    "lotSizeSqft": 0,
    "yearBuilt": 0,
    "buildingClass": "..."
  },
  "regulatory": {
    "zoningCode": "...",
    "landUse": "...",
    "openPermits": []
  },
  "risk": {
    "floodZone": "...",
    "hazardNotes": []
  },
  "market": {
    "listingUrl": "...",
    "listingType": "...",
    "leaseRate": "...",
    "price": "...",
    "brokerContacts": []
  },
  "evidence": {
    "sourceUrl": "...",
    "retrievedAt": "YYYY-MM-DDTHH:mm:ssZ",
    "providerRecordId": "...",
    "fieldConfidence": {}
  }
}
```

Promotion rules:

- Promote stable identity fields into `crm_properties` only after source confidence is high.
- Keep volatile market/listing/valuation fields in `crm_property_enrichment_results` with freshness windows.
- Use review queue or backend-owned CRM writers for promoted mutations.
- Never erase `raw_payload_json`; treat it as source evidence.

## Execution Plan

### Phase 1: Audit And Normalization Job

Build a small CRM property audit/export command that reads `crm_properties`, groups by source/type/status, and emits:

- missing normalized field counts
- duplicate address clusters
- `Mailing Address` rows excluded from property enrichment
- active listing candidates
- single-family candidates

Then build an idempotent normalizer:

- source: `crm_properties.raw_payload_json`
- output: `crm_property_enrichment_results` plus reviewed updates to normalized columns
- key: `property-normalized:<property_id>:<version>`

Success gate:

- `airtable-cache` rows no longer have 759 missing `city/state/postal_code`.
- `Mailing Address` rows are explicitly classified and excluded or linked.
- no raw payload is lost.

### Phase 2: Seed Providers And Rules

Insert provider rows for:

- internal normalizer
- property page-view
- county assessor
- county recorder
- municipal permits
- zoning GIS
- FEMA flood/hazard
- utility territory
- paid property API pilot
- Google Places local-presence pilot

Insert rules for:

- active commercial listings with source URL
- normalized physical properties missing parcel/owner
- properties with stale `last_verified_at`
- mailing-address rows that should link to owner/contact records instead of enriching as sites

Success gate:

- `crm_enrichment_providers` and `crm_enrichment_rules` are non-empty and scoped by organization/workspace.
- each rule has a clear condition, action, freshness window, and cost guard.

### Phase 3: Active Listing Pilot

Run first against all 13 active commercial listings.

Output expected:

- listing page evidence
- broker/contact extraction
- parcel/address match
- physical fields
- zoning/permit/risk notes
- market summary
- sales next action

Success gate:

- each active listing has at least one `crm_property_enrichment_results` row.
- records include `verified_at`, `expires_at`, `confidence_score`, and source evidence.
- revenue-facing fields are visible or queryable without reading raw JSON by hand.

### Phase 4: Residential Pilot

Run against 25 single-family Airtable records after normalization.

Output expected:

- normalized address
- parcel/APN candidate
- owner/owner mailing address
- valuation/tax baseline
- project-fit/risk notes
- linked contact/client confidence

Success gate:

- match rate and error rate are measured before expanding to all 379 single-family rows.
- mailing-address false positives are prevented.

### Phase 5: Scale And Refresh

Cadence:

- active listings: weekly or on listing `dateUpdated`
- public parcel/assessor data: 90 to 180 days
- permits/code/zoning: monthly for active opportunities, quarterly otherwise
- owner/contact data: 30 to 90 days depending on outreach status
- paid provider refresh: only for stale high-value records

Stop conditions:

- no paid provider calls for rows missing a normalized address or parcel candidate
- no paid provider calls for mailing-address rows unless linked to a physical property
- no promotions without source evidence and confidence

## Measurement Queries

Baseline completeness:

```sql
SELECT
  COUNT(*) AS total,
  COUNT(*) FILTER (WHERE NULLIF(trim(name),'') IS NULL) AS missing_name,
  COUNT(*) FILTER (WHERE NULLIF(trim(city),'') IS NULL) AS missing_city,
  COUNT(*) FILTER (WHERE NULLIF(trim(state),'') IS NULL) AS missing_state,
  COUNT(*) FILTER (WHERE NULLIF(trim(postal_code),'') IS NULL) AS missing_postal,
  COUNT(*) FILTER (WHERE last_verified_at IS NULL) AS missing_verified_at
FROM crm_properties;
```

Enrichment coverage:

```sql
SELECT
  provider_name,
  provider_type,
  result_type,
  status,
  COUNT(*) AS result_count,
  COUNT(DISTINCT property_id) AS property_count,
  AVG(confidence_score) AS avg_confidence
FROM crm_property_enrichment_results
GROUP BY provider_name, provider_type, result_type, status
ORDER BY result_count DESC;
```

Properties with no enrichment:

```sql
SELECT p.record_key, p.property_type, p.status, p.city, p.state
FROM crm_properties p
LEFT JOIN crm_property_enrichment_results r ON r.property_id = p.id
WHERE r.id IS NULL
ORDER BY p.updated_at DESC
LIMIT 100;
```

## Recommended Next Commit

Extend the existing CRM data-pipeline lane instead of creating a parallel process:

- extend FEMA hazard coverage for the `5` OPA-missing active listings after parcel review resolves their coordinates
- extend OPA comparable-sales coverage for the `5` OPA-missing active listings after parcel review resolves their parcels
- extend utility enrichment beyond territory-level provider names only after an approved utility/provider workflow can prove account status, meter/service class, or interconnection data
- use the attached `property-parcel-review-probes` evidence to complete the `5` open parcel-review CRM tasks, then promote only verified parcel corrections back into the public-record, FEMA, and comps lanes
- complete the owner/contact aggregate review task for `379` owner-mailing rows plus `8` OPA owner names before mutating owner/company/contact links
- run a paid-provider pilot only after credentials, cost cap, licensing, and field promotion rules are approved

## Execution Update: 2026-06-21

Checklist artifact: `.agents/reports/checklists/CRM_PROPERTY_ENRICHMENT_CHECKLIST_2026-06-21.md`

Implemented local commands:

```sh
node services/crm/data-pipeline/src/index.js property-audit --output /tmp/crm-property-enrichment-proof
node services/crm/data-pipeline/src/index.js property-normalize --write --output /tmp/crm-property-enrichment-proof --residential-pilot-limit 25
node services/crm/data-pipeline/src/index.js property-audit --output /tmp/crm-property-enrichment-proof-after
node services/crm/data-pipeline/src/index.js property-public-records --write --output /tmp/crm-property-enrichment-public-records-write-rerun
node services/crm/data-pipeline/src/index.js property-municipal-records --write --output /tmp/crm-property-enrichment-municipal-write-rerun
node services/crm/data-pipeline/src/index.js property-refresh-plan --output /tmp/crm-property-enrichment-refresh-plan
node services/crm/data-pipeline/src/index.js property-audit --output /tmp/crm-property-enrichment-proof-final
node services/crm/data-pipeline/src/index.js property-refresh-plan --output /tmp/crm-property-enrichment-refresh-plan-after-municipal
node services/crm/data-pipeline/src/index.js property-audit --output /tmp/crm-property-enrichment-proof-after-municipal
node services/crm/data-pipeline/src/index.js property-flood-hazards --write --output /tmp/crm-property-enrichment-flood-write
node services/crm/data-pipeline/src/index.js property-refresh-plan --output /tmp/crm-property-enrichment-refresh-plan-after-fema
node services/crm/data-pipeline/src/index.js property-audit --output /tmp/crm-property-enrichment-proof-after-fema
node services/crm/data-pipeline/src/index.js property-comps --write --output /tmp/crm-property-enrichment-comps-write-rerun
node services/crm/data-pipeline/src/index.js property-refresh-plan --output /tmp/crm-property-enrichment-refresh-plan-after-comps
node services/crm/data-pipeline/src/index.js property-audit --output /tmp/crm-property-enrichment-proof-after-comps
node services/crm/data-pipeline/src/index.js property-utilities --write --output /tmp/crm-property-utilities-write
node services/crm/data-pipeline/src/index.js property-refresh-plan --output /tmp/crm-property-enrichment-proof-after-utilities
node services/crm/data-pipeline/src/index.js property-audit --output /tmp/crm-property-enrichment-proof-after-utilities
node services/crm/data-pipeline/src/index.js property-review-queues --write --output /tmp/crm-property-review-queues-write-rerun
node services/crm/data-pipeline/src/index.js property-parcel-review-probes --write --output /tmp/crm-property-parcel-review-probes
```

Code paths:

- `services/crm/data-pipeline/src/property-enrichment.js`
- `services/crm/data-pipeline/src/index.js`
- `services/crm/data-pipeline/package.json`
- `services/crm/data-pipeline/scripts/smoke-test.js`

Proof:

- `node services/crm/data-pipeline/scripts/smoke-test.js` passed.
- Before write: `774` properties, `0` property enrichment results, `0` providers, `0` rules.
- After write: `797` property enrichment results, `22` seeded property-enrichment provider rows, and `10` seeded property-enrichment rule rows. The provider table now has `28` rows total because unrelated pre-existing CRM enrichment providers also exist.
- Result rows by source:
  - `internal-normalization`: `759` rows across `759` properties.
  - `active-commercial-listings`: `13` rows across `13` properties.
  - `residential-pilot-local`: `25` rows across `25` properties.
- Every created result row has `verified_at`, `expires_at`, and `confidence_score`.
- `Mailing Address` rows are classified as `owner_mailing_address`: `379`.
- Mailing-address rows excluded from property-site enrichment: `379`.
- `Single Family` rows classified as physical properties: `378` of `379`; the remaining row is `needs_address_review`.
- Missing normalized `name` dropped from `759` to `0`.
- Missing normalized `status` dropped from `758` to `0`.
- Missing normalized `city/state/postal_code` dropped from `759` to `380`; this is expected after excluding `379` mailing-address rows and leaving `1` single-family row for address review.
- Empty raw payload count remained `0`.
- Official Philadelphia OPA public-record enrichment now writes `13` `public-records:philadelphia-opa` rows for the active listings: `8` verified parcel/owner/valuation/physical/zoning matches and `5` not-found review rows.
- Official Philadelphia L&I municipal-record enrichment now writes `13` `public-records:philadelphia-li` rows for the active listings: `10` verified permit/violation matches and `3` not-found review rows.
- Official FEMA NFHL flood-hazard enrichment now writes `13` `public-records:fema-nfhl` rows for the active listings: `8` verified Zone `X` flood-zone matches, `0` special flood hazard area rows, and `5` skipped rows where OPA parcel geometry is missing.
- Official Philadelphia OPA comparable-sales enrichment now writes `13` `public-records:philadelphia-opa-comps` rows for the active listings: `8` verified rows, `5` skipped rows where OPA parcel data is missing, and `80` same-ZIP/category sale candidates. Comparable-sale queries filter out nominal transfers below `10000` and sale dates after the command run timestamp.
- Official Philadelphia utility-territory enrichment now writes `13` `public-records:philadelphia-utilities` rows for the active listings: `13` verified PWD water/wastewater/stormwater rows, `13` verified PGW natural-gas rows, and `13` verified PECO electric rows. These are territory-level provider results and intentionally do not claim account status, meter/service class, or interconnection details.
- CRM review-queue routing now writes inspectable queue artifacts and idempotent CRM tasks for the remaining manual work: `5` parcel-review tasks, `1` owner/contact aggregate task, and `1` paid-provider approval task.
- CRM parcel-review probe routing now writes official OPA candidate artifacts and attaches `parcelProbe` evidence to the `5` parcel-review CRM tasks. The latest run found `5` manual-review candidates, `0` single-strong candidates, and `0` safe automated parcel promotions.
- After the OPA write, result rows by source are:
  - `internal-normalization`: `759` rows across `759` properties.
  - `active-commercial-listings`: `13` rows across `13` properties.
  - `public-records:philadelphia-opa`: `13` rows across `13` properties (`8` verified, `5` not found).
  - `residential-pilot-local`: `25` rows across `25` properties.
- After the municipal write, result rows by source are:
  - `internal-normalization`: `759` rows across `759` properties.
  - `active-commercial-listings`: `13` rows across `13` properties.
  - `public-records:philadelphia-opa`: `13` rows across `13` properties (`8` verified, `5` not found).
  - `public-records:philadelphia-li`: `13` rows across `13` properties (`10` verified, `3` not found).
  - `residential-pilot-local`: `25` rows across `25` properties.
- After the FEMA write, result rows by source are:
  - `internal-normalization`: `759` rows across `759` properties.
  - `active-commercial-listings`: `13` rows across `13` properties.
  - `public-records:philadelphia-opa`: `13` rows across `13` properties (`8` verified, `5` not found).
  - `public-records:philadelphia-li`: `13` rows across `13` properties (`10` verified, `3` not found).
  - `public-records:fema-nfhl`: `13` rows across `13` properties (`8` verified, `5` skipped).
  - `residential-pilot-local`: `25` rows across `25` properties.
- After the comparable-sales write, result rows by source are:
  - `internal-normalization`: `759` rows across `759` properties.
  - `active-commercial-listings`: `13` rows across `13` properties.
  - `public-records:philadelphia-opa`: `13` rows across `13` properties (`8` verified, `5` not found).
  - `public-records:philadelphia-li`: `13` rows across `13` properties (`10` verified, `3` not found).
  - `public-records:fema-nfhl`: `13` rows across `13` properties (`8` verified, `5` skipped).
  - `public-records:philadelphia-opa-comps`: `13` rows across `13` properties (`8` verified, `5` skipped).
  - `residential-pilot-local`: `25` rows across `25` properties.
- After the utility write, result rows by source are:
  - `internal-normalization`: `759` rows across `759` properties.
  - `active-commercial-listings`: `13` rows across `13` properties.
  - `public-records:philadelphia-opa`: `13` rows across `13` properties (`8` verified, `5` not found).
  - `public-records:philadelphia-li`: `13` rows across `13` properties (`10` verified, `3` not found).
  - `public-records:fema-nfhl`: `13` rows across `13` properties (`8` verified, `5` skipped).
  - `public-records:philadelphia-opa-comps`: `13` rows across `13` properties (`8` verified, `5` skipped).
  - `public-records:philadelphia-utilities`: `13` rows across `13` properties (`13` verified).
  - `residential-pilot-local`: `25` rows across `25` properties.
- L&I result summaries contain `169` current permits, `117` legacy permits, `173` violations, and `30` open violations.
- Final audit after public-record and municipal enrichment: `774` properties, `823` property enrichment results, `30` enrichment providers, and `10` enrichment rules.
- Direct FEMA DB readback: `13` rows, `8` Zone `X` rows, `0` special flood hazard area rows, and `5` skipped rows.
- Final audit after FEMA enrichment: `774` properties, `836` property enrichment results, `32` enrichment providers, and `10` enrichment rules.
- Direct comparable-sales DB readback: `13` rows, `8` verified rows, `80` comparable-sale candidates, min sale price `55000`, and max sale price `79500000`.
- Final audit after comparable-sales enrichment: `774` properties, `849` property enrichment results, `32` enrichment providers, and `10` enrichment rules.
- Direct utility DB readback: `13` rows, `13` verified rows, `13` PWD rows, `13` PGW rows, and `13` PECO rows.
- Final audit after utility enrichment: `774` properties, `862` property enrichment results, `32` enrichment providers, and `10` enrichment rules.
- Direct CRM task readback after `property-review-queues --write` idempotency rerun: `7` open CRM property tasks total, with `5` parcel-review tasks, `1` owner/contact task, and `1` paid-provider approval task.
- `property-parcel-review-probes --write` generated `/tmp/crm-property-parcel-review-probes/property-parcel-review-probes.json` and `.md`, queried the official Philadelphia OPA Carto dataset for `333 S Broad`, `401 Market`, `2329 Cottman`, `3401 N I`, and `3525 I`, attached evidence to all `5` parcel-review tasks, and returned `0` single-strong candidates.
- Direct CRM task readback after parcel probe writeback: `5` parcel-review tasks, `5` with `parcelProbe`, `5` still `manual_review_required`, `0` single-strong candidates, and `5` open tasks.
- `property-refresh-plan` now emits the refresh due queue:
  - active listing source: `13` ready, `0` due, status `current`.
  - parcel/assessor public records: `13` ready, `5` due/review, `8` verified.
  - municipal permits and zoning GIS: `13` ready, `0` due, status `current`, `10` verified L&I matches, `10` properties with permits, `10` properties with violations, and `8` OPA zoning matches.
  - FEMA flood hazard: `13` ready, `0` due, status `current`, `8` flood-zone matches, and `0` special flood hazard area rows.
  - OPA comparable sales: `13` ready, `0` due, status `current`, `8` verified matches, and `80` comparable-sale candidates.
  - utility territory public sources: `13` ready, `0` due, status `current`, `13` verified utility rows, `13` water provider rows, `13` natural-gas provider rows, and `13` electric provider rows.
  - owner/contact linkage: `387` review candidates (`379` mailing-address rows plus `8` public owner names).
  - paid property provider refresh: `38` candidates, `0` paid-provider results, status `approval_required`.

Still not complete:

- Public-record enrichment is still partially complete: Philadelphia OPA resolved parcel/owner/valuation/physical/zoning for `8` of `13` active listings, while `5` active listings remain in not-found review.
- The `5` OPA not-found active listings now have open high-priority CRM parcel-review tasks with attached official OPA probe evidence, but the parcel corrections themselves have not been completed or promoted because the probe found `0` single-strong candidates.
- Philadelphia L&I resolved permit/violation history for `10` of `13` active listings, while `3` active listings remain in not-found review.
- FEMA flood-zone enrichment resolved `8` of `13` active listings; the remaining `5` are skipped until parcel review supplies reliable coordinates.
- OPA comparable-sales enrichment resolved `8` of `13` active listings; the remaining `5` are skipped until parcel review supplies reliable OPA parcels.
- Utility enrichment is complete only at public territory level: PWD, PGW, and PECO providers are stored for all `13` active Philadelphia listings, but account status, meter/service class, and interconnection details still require an approved utility/provider workflow or customer-authorized source.
- Paid-provider hit-rate, freshness, confidence, cost, and licensing comparison has not been executed because provider credentials, cost cap, and approved provider scope are not configured in this local run. A CRM approval task now tracks this gate.
- Owner/contact linkage remains a human-review task; the data pipeline now identifies the `387` candidates and creates an aggregate CRM task, but it does not mutate owner/company/contact links automatically.
