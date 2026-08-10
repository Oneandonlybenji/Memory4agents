# CRM App — UI-to-DB CRUD Audit

_Generated 2026-06-26. Scope: every `CREATE TABLE` owned by **crm-app** (`apps/crm-app/db/postgres-schema/*.sql`), traced through the aggregated `/backend` Micronaut app to the `apps/crm-app/` UI._

## Summary

The CRM schema declares **70 unique tables**. (The "~138" figure is the raw `CREATE TABLE` **statement** count — `3002_crm_999_crm-schema-pack.sql` re-declares the same tables as `3002_crm_010_crm_core.sql` plus the runtime files; the generated `schema-catalog.md` lists the 68-table pack subset, and the 2 schema-qualified `crm_airtable.*` tables sit outside the pack. This audit has **one row per unique table = 70 rows**.)

Of the 70 tables, **9 have full end-to-end CRUD** (the 7 core entities + automations + forms). A large middle band is **create/read/update but no delete** (lists, segments, tags, custom properties, saved views, accounts, documents, calendar bookings). The notable gaps:

- **17 true orphan tables** — schema exists but **zero SQL references** anywhere in the backend or scripts (no C/R/U/D at all). These are unbuilt features (clauses, renewals, api_keys, media_kits, pitch/property/deck folders, growth_tools, lead_scoring_rules, vsl/webinar templates, etc.).
- **6 write-only "growth tool" tables** — `crm_brand_themes`, `crm_decks`, `crm_lead_magnets`, `crm_script_templates`, `crm_notifications`, `crm_ai_review_results` are `INSERT`-ed by the workspace-write controller but **never read, updated, or deleted** anywhere.
- **Membership join tables are a real gap** — `crm_contact_list_memberships` and `crm_contact_tag_memberships` are only populated by a **dev backfill script**; there is no UI write path for adding a contact to a list/tag (tag memberships are at least read back via a JOIN; list memberships are neither read nor written from product code).
- The **core entity data** (`crm_contacts/companies/deals/properties/locations/sources/offers`) is populated **both** by UI forms (`PostgresCrmEntityWriteRepository`) **and** by the Airtable sync / snapshot ingest, and read back by the dynamic `PostgresCrmFrontendRepository`.

### Where the CRUD actually lives (architecture note)

`apps/crm-app` never touches the DB — it calls `/backend/crm/*` over HTTP. Despite the schema being owned by crm-app, the **Kotlin CRUD is split across the aggregated backend**, not just `services/crm`:

| Layer | Repository | Tables |
| --- | --- | --- |
| `services/crm/crm-service/crm/writes` | `CrmWorkspaceWriteRepository` | accounts, custom_properties, contact_lists, tags, segments, saved_views, suppressed_contacts, units, niches, research_items, payment_links, calendar_bookings + write-only growth tools |
| `services/crm/crm-service/crm/records` | `CrmRecordRepository` | contact_activities (+ notes/tasks, not crm-app tables) |
| `services/crm/crm-service/.../documents` | `CrmDocuments*Repository` | documents, document_recipients, document_events, signing_sessions/deliveries/completions |
| `services/crm/crm-service/.../{forms,sendingdomains,enrichment,invoices}` | feature repos | forms_and_surveys, enrichment results, etc. |
| `services/chat/chat-gateway/.../airtable/frontend` | `PostgresCrmEntityWriteRepository` | 7 core entities (C/U/D) |
| `services/chat/chat-gateway/.../airtable/frontend` | `PostgresCrmFrontendRepository` | **dynamic reads** for ~24 tables via `tableName=` / `loadEntities` |
| `services/chat/chat-gateway/.../airtable/frontend` | `PostgresCrmAutomationRepository`, `PostgresCrmIntegrationManagementRepository` | automations, settings_webhooks |
| `services/App-Shell/**`, `apps/app-shell-app/**/*.mjs`, `*-sync.sql` | snapshot ingest / Airtable sync / dev backfills | sync_runs, channels, agreements, jobs, memberships (backend-only writes) |

Legend: ✅ full UI-to-DB path · 🟡 backend-only (op exists, no UI trigger) · ❌ not implemented.

## CRUD matrix

### Core entities (Contacts / Companies / Deals / Properties / etc.)
Writes: `PostgresCrmEntityWriteRepository` (UI entity forms, `DELETE` via generic `deleteByRecordKey`). Reads: `PostgresCrmFrontendRepository` via `AirtableCrmFrontendController` (`/backend/crm/...`). Also fed by Airtable sync / snapshot ingest.

| Table | C | R | U | D | Notes |
| --- | :-: | :-: | :-: | :-: | --- |
| crm_contacts | ✅ | ✅ | ✅ | ✅ | Contacts pages; entity write + frontend read. |
| crm_companies | ✅ | ✅ | ✅ | ✅ | Companies pages. |
| crm_deals | ✅ | ✅ | ✅ | ✅ | Pipeline board; explicit `DELETE FROM crm_deals`. |
| crm_properties | ✅ | ✅ | ✅ | ✅ | Properties pages. |
| crm_locations | ✅ | ✅ | ✅ | ✅ | Locations. |
| crm_sources | ✅ | ✅ | ✅ | ✅ | Sources. |
| crm_offers | ✅ | ✅ | ✅ | ✅ | Offers. |
| crm_contact_activities | ✅ | ✅ | ✅ | ❌ | `/backend/crm/activities`; also written by telephony/outreach. No delete. |

### Lists / segments / tags / custom fields / views
Writes: `CrmWorkspaceWriteRepository` (`/backend/crm` list/segment/tag/etc. endpoints). None expose a delete.

| Table | C | R | U | D | Notes |
| --- | :-: | :-: | :-: | :-: | --- |
| crm_contact_lists | ✅ | ✅ | ✅ | ❌ | `/backend/crm/lists`. No delete path. |
| crm_segments | ✅ | ✅ | ✅ | ❌ | `/backend/crm/segments`. |
| crm_tags | ✅ | ✅ | ✅ | ❌ | `/backend/crm/tags`. |
| crm_custom_properties | ✅ | ✅ | ✅ | ❌ | Workspace-write; read by frontend + niche catalog. |
| crm_saved_views | ✅ | ✅ | ✅ | ❌ | Workspace-write. |
| crm_contact_list_memberships | 🟡 | ❌ | ❌ | ❌ | **GAP**: inserted only by `backfill-docker-crm-data.mjs`; no UI write, no read. |
| crm_contact_tag_memberships | 🟡 | ✅ | ❌ | ❌ | **GAP**: insert only via backfill script; read via JOIN in frontend repo. No UI write. |

### Workspace objects (accounts / units / niches / calendar / suppression)

| Table | C | R | U | D | Notes |
| --- | :-: | :-: | :-: | :-: | --- |
| crm_accounts | ✅ | ✅ | ✅ | ❌ | `/backend/crm/accounts`; workspace-write + frontend read. |
| crm_units | ✅ | ✅ | ❌ | ❌ | `/backend/crm/units`; create + read only. |
| crm_niches | ✅ | ✅ | ❌ | ❌ | Workspace-write create + frontend read; also sync/backfill. No update/delete. |
| crm_calendar_bookings | ✅ | ✅ | ✅ | ❌ | `/backend/crm/calendars`. |
| crm_suppressed_contacts | ✅ | ✅ | ❌ | ✅ | `/backend/crm/suppression`; create + read + delete (no update). |
| crm_research_items | ✅ | ✅ | ❌ | ❌ | Workspace-write (`/backend/crm/competitive-research`) + frontend read; also sync. |
| crm_payment_links | ✅ | ✅ | ✅ | ❌ | `/backend/crm/payment-links`. |

### Documents & e-signature
Writes: `CrmDocuments*Repository`/`CrmDocumentDeliveryRepository`/`CrmDocumentCompletionWriter`. UI: `/backend/crm/documents`, `/backend/crm/documents/signing/session`. Completions/deliveries are driven by the recipient signing flow (public controller).

| Table | C | R | U | D | Notes |
| --- | :-: | :-: | :-: | :-: | --- |
| crm_documents | ✅ | ✅ | ✅ | ❌ | Documents feature. |
| crm_document_recipients | ✅ | ✅ | ✅ | ❌ | Signing recipients. |
| crm_document_events | ✅ | ✅ | ❌ | ❌ | Append-only audit trail. |
| crm_document_signing_sessions | ✅ | ✅ | ✅ | ❌ | Signing sessions. |
| crm_document_signing_deliveries | ✅ | ✅ | ❌ | ❌ | Send/delivery records (delivery runtime). |
| crm_document_signing_completions | ✅ | ✅ | ❌ | ❌ | Completion writer (recipient signs). |
| crm_document_folders | 🟡 | ❌ | ❌ | ❌ | **GAP**: inserted only by dev backfill; no folder UI. |
| crm_document_team_members | ❌ | ❌ | ❌ | ❌ | Orphan — no refs. |

### Enrichment
Results written by `Crm{Contact,Company,Property}EnrichmentRepository`, triggered by UI enrichment-run endpoints (e.g. `/backend/crm/companies/.../enrichment/run/proxycurl`); read back via joins in detail views. Providers/rules are seeded/background only.

| Table | C | R | U | D | Notes |
| --- | :-: | :-: | :-: | :-: | --- |
| crm_contact_enrichment_results | ✅ | ✅ | ❌ | ❌ | UI-triggered enrichment; read via join. |
| crm_company_enrichment_results | ✅ | ✅ | ❌ | ❌ | UI-triggered; read via join. |
| crm_property_enrichment_results | ✅ | ✅ | ❌ | ❌ | UI-triggered; heavy read/write in enrichment pipeline. |
| crm_enrichment_providers | 🟡 | ✅ | ❌ | ❌ | Create only via seed scripts / property-enrichment job; read everywhere. |
| crm_enrichment_rules | 🟡 | ✅ | ❌ | ❌ | Create via seed/background; read by enrichment engine. |

### Automations / forms / webhooks / integrations

| Table | C | R | U | D | Notes |
| --- | :-: | :-: | :-: | :-: | --- |
| crm_automations | ✅ | ✅ | ✅ | ✅ | `/backend/crm/automations`; `PostgresCrmAutomationRepository` full CRUD. |
| crm_automation_templates | ❌ | ✅ | ❌ | ❌ | Read-only template library (frontend `tableName=`); no writer. |
| crm_workflow_insights | ❌ | ✅ | ❌ | ❌ | Read-only via frontend repo; no writer found. |
| crm_forms_and_surveys | ✅ | ✅ | ✅ | ✅ | `/backend/crm/forms`; `CrmFormsRepository` + lander/forwarder writes. |
| crm_settings_webhooks | ✅ | ✅ | ❌ | ✅ | `/backend/crm/webhooks`; integration-management repo (no update). |
| crm_integrations | ❌ | ✅ | ❌ | ❌ | Read-only via integration management; managed elsewhere. |
| crm_record_refs | ❌ | ✅ | ❌ | ❌ | Internal ref index; read by frontend repo + backfill insert. |

### Sync / ingestion infra & Airtable metadata

| Table | C | R | U | D | Notes |
| --- | :-: | :-: | :-: | :-: | --- |
| crm_sync_runs | 🟡 | 🟡 | 🟡 | ❌ | Snapshot ingest / Airtable sync plumbing; read internally to resolve active snapshot. No UI. |
| crm_channels | ❌ | ✅ | ❌ | ❌ | Read-only via frontend `tableName=`; only `countSnapshotRows` (SELECT) elsewhere. No insert. |
| crm_agreements | 🟡 | ✅ | ❌ | ❌ | Create via Airtable sync (`airtable-crm-sync.mjs` / `crm-sync.sql`); read via frontend repo. |
| crm_jobs | 🟡 | ✅ | ❌ | ❌ | Create via job tooling / sync (`site-jobs.mjs`); read via frontend repo. |
| crm_airtable.base_tables | 🟡 | ✅ | ❌ | ❌ | Populated by Flyway migration; read by integration-management UI (Airtable view). |
| crm_airtable.base_fields | 🟡 | ✅ | ❌ | ❌ | Migration-populated metadata; read by integration-management UI. |

### Write-only "growth tool" tables
Inserted by `CrmWorkspaceWriteRepository` (status/create endpoints exist) but **never read, updated, or deleted** anywhere in the backend.

| Table | C | R | U | D | Notes |
| --- | :-: | :-: | :-: | :-: | --- |
| crm_brand_themes | ✅ | ❌ | ❌ | ❌ | `/backend/crm/brand-themes/theme` write; no read-back. |
| crm_decks | ✅ | ❌ | ❌ | ❌ | Insert only. |
| crm_lead_magnets | ✅ | ❌ | ❌ | ❌ | `/backend/crm/lead-magnets/.../status`; insert only. |
| crm_script_templates | ✅ | ❌ | ❌ | ❌ | Insert only. |
| crm_notifications | ✅ | ❌ | ❌ | ❌ | Insert only; no read/dismiss path. |
| crm_ai_review_results | ✅ | ❌ | ❌ | ❌ | `/backend/crm/review-queue` writes; no DB read-back found. |

### Orphan tables (schema only — zero SQL refs anywhere)

| Table | C | R | U | D | Notes |
| --- | :-: | :-: | :-: | :-: | --- |
| crm_admin_analytics_snapshots | ❌ | ❌ | ❌ | ❌ | Unbuilt. |
| crm_api_keys | ❌ | ❌ | ❌ | ❌ | Unbuilt. |
| crm_clauses | ❌ | ❌ | ❌ | ❌ | Unbuilt (document clause library). |
| crm_company_targets | ❌ | ❌ | ❌ | ❌ | Unbuilt (ABM targets). |
| crm_deck_categories | ❌ | ❌ | ❌ | ❌ | Unbuilt. |
| crm_deck_folders | ❌ | ❌ | ❌ | ❌ | Unbuilt. |
| crm_growth_tools | ❌ | ❌ | ❌ | ❌ | Unbuilt. |
| crm_lead_magnet_folders | ❌ | ❌ | ❌ | ❌ | Unbuilt. |
| crm_lead_scoring_rules | ❌ | ❌ | ❌ | ❌ | Unbuilt (note: lead_score column exists on contacts, but no rules engine). |
| crm_media_kits | ❌ | ❌ | ❌ | ❌ | Unbuilt. |
| crm_pitch_decks | ❌ | ❌ | ❌ | ❌ | Unbuilt. |
| crm_property_decks | ❌ | ❌ | ❌ | ❌ | Unbuilt. |
| crm_renewals | ❌ | ❌ | ❌ | ❌ | Unbuilt. |
| crm_templates | ❌ | ❌ | ❌ | ❌ | Unbuilt. |
| crm_vsl_templates | ❌ | ❌ | ❌ | ❌ | Unbuilt. |
| crm_webinar_kits | ❌ | ❌ | ❌ | ❌ | Unbuilt. |

## Gaps & observations

- **17 orphan tables (24% of the schema)** have no SQL anywhere — a large "schema ahead of code" surface. Concentrated in two unbuilt feature clusters: **sales collateral** (decks/folders/categories, pitch_decks, property_decks, media_kits, vsl/webinar/lead-magnet templates & folders) and **admin/governance** (api_keys, admin_analytics_snapshots, lead_scoring_rules, company_targets, clauses, renewals, templates, growth_tools).
- **No table in the entire CRM schema has a real user-facing DELETE except** the 7 core entities (`deleteByRecordKey`), `crm_deals`, `crm_automations`, `crm_forms_and_surveys`, `crm_suppressed_contacts`, and `crm_settings_webhooks`. Everything else (lists, segments, tags, custom properties, saved views, accounts, documents, calendar bookings, notes/tasks-adjacent) is **create/read/update only** — users can accumulate records but not remove them from the UI.
- **6 write-only growth-tool tables** (`brand_themes`, `decks`, `lead_magnets`, `script_templates`, `notifications`, `ai_review_results`) accept writes but are never read back from the DB — either dead writes or the corresponding list views read from the Airtable snapshot rather than these tables. `crm_notifications` write-only is the most user-visible smell (no way to fetch/dismiss notifications).
- **Membership is broken/UI-less:** `crm_contact_list_memberships` (no read or UI write at all) and `crm_contact_tag_memberships` (read via JOIN, but only written by a dev backfill). Adding a contact to a list/tag has no product write path; the list/tag rows themselves are CRU but the join is not.
- **Read-only tables (no writer in product code):** `crm_channels`, `crm_automation_templates`, `crm_workflow_insights`, `crm_integrations`, `crm_record_refs`, and the `crm_airtable.*` metadata pair — these are surfaced in the UI but seeded by migrations / sync / snapshot rather than user actions.
- **Backend-only (sync/ingest, no UI trigger):** `crm_sync_runs` (snapshot plumbing), `crm_agreements` and `crm_jobs` (Airtable sync / job tooling create), `crm_enrichment_providers`/`crm_enrichment_rules` (seeded/background). Their reads are UI-visible but no UI creates them.
- **Dual write paths to watch:** the 7 core entities are written both by the UI (`PostgresCrmEntityWriteRepository`) and by Airtable sync + snapshot ingest + numerous `platform-ops/scripts/dev/backfill-*.mjs` scripts. The dev backfill scripts write a much wider set of tables than the UI does (incl. the membership join tables) — they are the only writers for several of them.

---

Execution checklist: `CRM_CHECKLIST_2026-07-23.md` (`.agents/Scrolls/checklists/CRM_CHECKLIST_2026-07-23.md`)
