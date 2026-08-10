# CRM Airtable To Postgres Merge Plan

## Purpose

This document inventories the current Airtable-backed CRM payload, shows what already lands in Postgres, and defines the safest merge plan for making Postgres the primary CRM source.

This is not a greenfield migration plan. The repo already has:

- a tenant-scoped CRM schema in `services/chat-gateway/src/main/resources/db/migration/V33__create_crm_schema.sql`
- a snapshot importer in `services/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmSnapshotImportService.kt`
- a Postgres read repository in `services/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmFrontendRepository.kt`

The main work left is closing parity gaps and changing the read-path order safely.

## Actual Current State

The current path is:

1. Airtable merged JSON is written into the Airtable cache row by `AirtableCachePersistenceService`.
2. The CRM aggregate is rebuilt from the Airtable cache by `AirtableFrontendAggregationService`.
3. `CrmSnapshotImportService` imports that aggregate into tenant-scoped Postgres CRM tables.
4. `/backend/crm` reads Airtable first by default, but can prefer Postgres for allowlisted orgs/workspaces and still falls back across the two sources when the preferred path is unavailable.

Important constraints:

- The app is not globally Postgres-first yet. `CrmFrontendReadService` now supports a gated Postgres-first mode, but Airtable remains the default path until rollout is widened.
- `locations` now persist through `AirtableCachePersistenceService`, so the retained location slice can be imported and read back from Postgres.
- Many CRM routes still depend on mock data even though matching Postgres tables already exist.

## Airtable Snapshot Coverage

### Snapshot metadata

Current Airtable/response fields:

- `generatedAt`
- `snapshotVersion`
- `source`
- `counts`
- `featureFlags`
- `currentUser` is added by the controller, not part of the frontend DTO type

Current Postgres handling:

- `crm_sync_runs` stores `source`, `snapshot_version`, `generated_at`, `counts_json`, and `raw_snapshot_json`
- `featureFlags` and `currentUser` are not persisted in Postgres and are added at response time

Recommendation:

- Keep `featureFlags` and `currentUser` out of the snapshot tables
- Treat `crm_sync_runs` as the source of snapshot identity and import audit state

### Contacts

Current Airtable DTO fields:

- scalar: `id`, `externalId`, `displayName`, `firstName`, `lastName`, `title`, `email`, `phone`, `companyName`, `createdAt`, `updatedAt`, `status`, `lifecycleStatus`, `salesStage`, `outreachStage`, `leadScore`, `url`
- nested/json: `social`
- relations: `companies`, `sources`, `properties`, `offers`
- tag array: `tags`

Current Postgres landing:

- `crm_contacts` stores the scalar fields plus `social_json`, `source_label`, and `raw_payload_json`
- `crm_record_refs` stores the relation arrays
- `crm_tags` and `crm_contact_tag_memberships` store tag membership derived from the contact tag array

Current gaps:

- `custom_fields_json` is always written as `{}` and is not fed from Airtable
- no contact activity history is imported into `crm_contact_activities`

Assessment:

- Contact parity is good enough for cutover on the retained read-only slice

### Companies

Current Airtable DTO fields:

- scalar: `id`, `name`, `firmType`, `industry`, `stage`, `website`, `secondaryWebsite`, `hq`, `address`, `yearFounded`, `employeeCount`, `assetsUnderManagement`, `investmentRegion`, `areaOfInvestment`, `about`, `overview`, `notes`, `url`
- relations: `contacts`, `locations`, `sources`, `jobs`, `clients`

Current Postgres landing:

- `crm_companies` stores the main descriptive fields and `raw_payload_json`
- `crm_record_refs` stores the relation arrays

Current gaps:

- `external_id`, `domain`, `phone`, `status`, `owner_name`, `contact_count`, `avg_engagement`, `avg_lead_score`, `total_ltv`, `plan_tier`, and `source_*` timestamps are not populated by the importer
- the frontend still derives company analytics client-side from contacts instead of reading these columns

Assessment:

- Raw company parity is partial
- analytics columns should either be populated deliberately or removed from the cutover boundary for now

### Properties

Current Airtable DTO fields:

- scalar: `id`, `streetAddress`, `type`, `status`, `address`, `locationName`, `occupancy`, `occupancyLabel`, `notes`, `url`
- relations: `locations`, `contacts`, `clients`, `sources`, `units`

Current Postgres landing:

- `crm_properties` stores `street_address`, `address`, `location_name`, `property_type`, `status`, `occupancy`, `occupancy_label`, `contact_count`, `full_address`, `notes`, and `raw_payload_json`
- `crm_record_refs` stores the relation arrays

Current gaps:

- `external_id`, `name`, `city`, `state`, `postal_code`, and `last_verified_at` are not populated
- `units` only exist as refs; `crm_units` is never populated

Assessment:

- Good enough for retained property list/detail pages
- not good enough for a full property domain cutover

### Locations

Current Airtable DTO fields:

- scalar: `id`, `externalId`, `name`, `type`, `label`, `status`, `enhancedStatus`, `address`, `createdAt`, `lastActivityAt`, `totalContactsLinked`, `totalClientsLinked`, `totalDealsLinked`, `totalPropertiesLinked`, `url`
- relations: `properties`, `companies`, `contacts`, `clients`

Current Postgres landing:

- `crm_locations` has matching coverage for the current DTO
- `crm_record_refs` stores the relation arrays

Current gaps:

- the importer coverage is good
- no retained-slice gaps currently block location import/read parity

Assessment:

- good enough for the retained location slice

### Sources

Current Airtable DTO fields:

- scalar: `id`, `name`, `type`, `status`, `action`, `nicheStatus`, `link`, `latestDealStage`, `activeOfferNames`, `dateLastUpdated`, `totalPostsLinked`, `totalContactsLinked`, `totalOffersLinked`, `totalLinkedDeals`, `docsSent`, `docsSigned`
- relations: `companies`, `contacts`, `properties`, `offers`, `jobs`

Current Postgres landing:

- `crm_sources` stores the current scalar fields and `raw_payload_json`
- `crm_record_refs` stores the relation arrays

Current gaps:

- `external_id` and source timestamps are not populated

Assessment:

- good raw parity for read surfaces

### Offers

Current Airtable DTO fields:

- scalar: `id`, `externalId`, `name`, `type`, `status`, `paymentMethod`, `performanceType`, `deliveryType`, `deliveryApproach`, `templateStage`, `owner`, `primaryOutcome`, `details`, `price`, `compensationAmount`, `createdAt`, `updatedAt`
- json: `support`
- relations: `research`, `contacts`, `locations`, `sources`, `agreements`, `deals`

Current Postgres landing:

- `crm_offers` stores the current raw fields, `support_json`, and `raw_payload_json`
- `crm_record_refs` stores the relation arrays

Current gaps:

- `crm_offers` also has `niche_name`, `revenue`, `conversions`, `views`, `clicks`, `conversion_rate`, `average_order_value`, `start_date`, `color`, `description`, `target_audience`, `channel_name`, `tags_json`, `daily_revenue_json`, and `daily_conversions_json`, but the importer does not populate them
- the current CRM offer pages synthesize those analytics client-side in `apps/crm-tool/src/app/utils/offer-records.ts`
- `deals` exist only as refs; `crm_deals` is never populated

Assessment:

- raw offer parity is acceptable
- offer analytics are still a separate merge wave

### Niches

Current Airtable DTO fields:

- scalar: `id`, `name`, `status`, `createdAt`, `updatedAt`, `reportingCount`, `offerCount`, `dealCount`, `sourceCount`, `clientCount`, `channelCount`
- json: `reportingIds`
- relations: `offers`, `deals`, `sources`, `clients`, `channels`

Current Postgres landing:

- `crm_niches` stores the counts, timestamps, `reporting_ids_json`, and `raw_payload_json`
- `crm_record_refs` stores the relation arrays

Current gaps:

- `color`, `description`, and `top_tags_json` are not populated
- `total_linked_records` is recomputed during import rather than coming from Airtable
- `channels` and `deals` are refs only; `crm_channels` and `crm_deals` stay empty
- the current niches page still derives description, status normalization, color, and tags in `apps/crm-tool/src/app/utils/niche-records.ts`

Assessment:

- raw niche parity is acceptable
- niche presentation fields are still derived, not persisted

### Research, Jobs, Agreements

Current Postgres landing:

- `crm_research_items`, `crm_jobs`, and `crm_agreements` each receive the current Airtable DTO scalar fields plus `raw_payload_json`
- relation arrays are written into `crm_record_refs`

Current gaps:

- none that block the current read-only shape

Assessment:

- these entities are the cleanest part of the current importer

## CRM Tables Already In Schema But Not In The Snapshot Import

These tables exist in `V33__create_crm_schema.sql` but are not populated by the current Airtable snapshot importer:

- `crm_deals`
- `crm_units`
- `crm_channels`
- `crm_contact_activities`
- `crm_contact_lists`
- `crm_contact_list_memberships`
- `crm_segments`
- `crm_saved_views`

Notes:

- `crm_deals`, `crm_units`, and `crm_channels` already have live relationship refs flowing through `crm_record_refs`, but the primary tables stay empty
- `lists`, `segments`, and `savedViews` are still derived in the frontend from contact data in `apps/crm-tool/src/features/crm-core/mappers.ts`
- contact activity is also synthesized in the frontend instead of being stored in `crm_contact_activities`

## Wider CRM Schema Families Still Outside The Airtable Merge Boundary

These tables should stay out of the Airtable-to-Postgres merge boundary for now because the frontend is still mock-backed or the API contract does not exist yet:

- account and billing-like CRM surfaces:
  - `crm_accounts`
  - `crm_payment_links`
- integrations and settings:
  - `crm_integrations`
  - `crm_api_keys`
  - `crm_custom_properties`
  - `crm_lead_scoring_rules`
  - `crm_settings_webhooks`
  - `crm_suppressed_contacts`
  - `crm_enrichment_providers`
  - `crm_enrichment_rules`
- growth tooling:
  - `crm_calendar_bookings`
  - `crm_forms_and_surveys`
  - `crm_growth_tools`
  - `crm_automations`
  - `crm_automation_templates`
  - `crm_workflow_insights`
  - `crm_company_targets`
- content and enablement:
  - `crm_clauses`
  - `crm_templates`
  - `crm_renewals`
  - `crm_document_folders`
  - `crm_documents`
  - `crm_document_team_members`
  - `crm_deck_folders`
  - `crm_deck_categories`
  - `crm_decks`
  - `crm_lead_magnet_folders`
  - `crm_lead_magnets`
  - `crm_pitch_decks`
  - `crm_property_decks`
  - `crm_media_kits`
  - `crm_vsl_templates`
  - `crm_webinar_kits`
  - `crm_script_templates`
- admin and branding:
  - `crm_brand_themes`
  - `crm_notifications`
  - `crm_admin_analytics_snapshots`
  - `crm_ai_review_results`

These tables are fine to keep in schema, but they should not be treated as “merged” just because migrations exist.

## Recommended Merge Boundary

### Merge now

Treat these as the Airtable snapshot merge boundary:

- `crm_sync_runs`
- `crm_contacts`
- `crm_companies`
- `crm_properties`
- `crm_locations`
- `crm_sources`
- `crm_offers`
- `crm_niches`
- `crm_research_items`
- `crm_jobs`
- `crm_agreements`
- `crm_record_refs`
- `crm_tags`
- `crm_contact_tag_memberships`

### Merge later

Treat these as secondary waves:

- `crm_deals`
- `crm_units`
- `crm_channels`
- `crm_contact_activities`
- `crm_contact_lists`
- `crm_contact_list_memberships`
- `crm_segments`
- `crm_saved_views`

### Keep out of scope for this merge

- all mock-backed route families listed in the previous section

## Execution Plan

### Wave 0: Make the current path truthful

Required before any cutover:

- fix the docs so they describe the real read-path order and the correct migration file
- add importer/read-path tests for `CrmSnapshotImportService`, `PostgresCrmFrontendRepository`, and `CrmFrontendReadService`
- add a parity test that imports one snapshot, reads it back from Postgres, and compares the returned `CrmFrontendModel` to the Airtable aggregate

Why:

- right now the repo documentation says the read path is Postgres-first, but the code is Airtable-first
- there is no durable safety net for field drift during future changes

### Wave 1: Close current parity gaps on the retained slice

Completed in the backend on 2026-04-11:

- stop skipping `locations` during cache persistence
- persist and read back `company.url`
- persist and read back `property.url`

Remaining changes:

- decide whether `external_id` and `source_*` timestamps for companies, sources, research, jobs, and agreements should be populated from Airtable or dropped from the schema for now
- add a small field-coverage assertion per entity in tests

Exit criteria:

- the retained CRM payload from Postgres is field-for-field usable for contacts, companies, properties, locations, sources, offers, niches, research, jobs, and agreements

### Wave 2: Flip the backend read order

Completed in the backend on 2026-04-11:

- add a gated Postgres-first mode to `CrmFrontendReadService`
- keep Airtable fallback in place when no tenant snapshot exists or the snapshot rollout is not enabled for the current org/workspace
- add explicit logs for Postgres hits, Postgres misses with Airtable fallback, and Airtable failures with no fallback available

Remaining changes:

- validate the gated Postgres-first path against a real tenant snapshot
- widen or remove the allowlist once parity is proven for a real tenant, not just fixture parity

Suggested order:

1. ship Postgres-first behind a feature flag or org allowlist
2. validate one real tenant after the importer-to-repository parity test is green
3. remove the allowlist once parity is proven

Exit criteria:

- `/backend/crm` serves the retained slice from Postgres in normal operation

### Wave 3: Import the graph-only entities

Required changes:

- add importer logic for:
  - `crm_deals`
  - `crm_units`
  - `crm_channels`
- add repository loaders for those tables instead of relying on `crm_record_refs` counts alone
- decide whether they should become part of the top-level CRM payload or remain internal supporting entities

Why:

- today the refs prove the graph exists, but the primary tables are empty
- this is the clean next step after core snapshot parity

### Wave 4: Move derived CRM metadata out of the frontend

Candidates:

- `crm_contact_activities`
- `crm_contact_lists`
- `crm_contact_list_memberships`
- `crm_segments`
- `crm_saved_views`

Decision point:

- if these are truly user-owned and editable, persist them as first-class entities
- if they are just computed UI helpers, move the derivation to the backend response and do not pretend they are stored records

Why:

- the current frontend still synthesizes lists, segments, company rollups, offer analytics, and activity
- that is acceptable for a read-only MVP, but not for a real Postgres-owned CRM

### Wave 5: Add the wider CRM feature families one route family at a time

Do not merge these as one giant data move.

Recommended order:

1. growth surfaces with clear CRUD ownership
2. document and content systems
3. admin and integrations surfaces

For each route family:

- define the backend ownership
- define the persistent schema usage
- add read APIs
- add write APIs
- remove mock data from the frontend
- only then expose the route in navigation

## Do-Not-Split Rules

- Do not switch `/backend/crm` to Postgres-first until Wave 1 parity gaps are closed.
- Do not treat `crm_deals`, `crm_units`, or `crm_channels` as complete just because refs exist.
- Do not treat any mock-backed route family as part of this merge just because a table already exists in `V33__create_crm_schema.sql`.
- Do not remove Airtable fallback until at least one real tenant snapshot has been validated after a full sync/import cycle.

## Recommended Next PR Scope

The next clean PR for this work should stay intentionally narrow:

1. Add the snapshot parity test that imports one CRM aggregate and reads it back from Postgres.
2. Add per-entity field-coverage assertions for the retained slice.
3. Decide whether to populate or defer `external_id` and `source_*` timestamp columns.
4. Prepare the Postgres-first read flip behind an allowlist or feature flag.

That PR keeps the retained snapshot boundary moving toward cutover without expanding the product surface.
