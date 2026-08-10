# CRM SQL Panel Model Strategy

Last updated: 2026-06-07

## Objective

Map every CRM SQL source group to the app model, UI panel, route owner, and migration role that should own it while CRM moves from imported Airtable compatibility data toward backend-owned Postgres-first runtime truth.

The long-term target is still backend-owned CRM persistence. The CRM app must not create app-owned persistence tables in the first pass. App-local models, panels, and routes should make source ownership visible while reads and writes continue through backend CRM, document, growth, and admin endpoints.

## Source Groups

### Backend-Owned Core CRM

Authority paths: `apps/crm-tool/db/postgres-schema/010_crm_core.sql`, `services/chat/chat-gateway/src/main/resources/db/migration`, and backend CRM frontend repository code.

These tables are the canonical core CRM read/write model targets:

| SQL source | App model owner | Panel owner | Route owner | Migration status |
| --- | --- | --- | --- | --- |
| `crm_contacts` | `CrmContactDTO`, `Contact` | Contacts list/detail, chat Contacts panel | `/contacts`, `/contacts/:contactId`, `/sales/contacts` | Core live entity; live backend writes supported |
| `crm_companies` | `CrmCompanyDTO`, `Company` | Companies list/detail, chat Companies panel | `/companies`, `/companies/:companyId` | Core live entity; live backend writes supported |
| `crm_properties` | `CrmPropertyDTO`, `Property` | Properties list/detail, chat Properties panel | `/properties`, `/properties/:propertyId` | Core live entity; live backend writes supported for retained property slice |
| `crm_locations` | `CrmLocationDTO` | Locations/account-management panels | `/locations`, `/locations/:locationId`, `/account-management/locations` | Core live entity; good retained-slice parity |
| `crm_sources` | `CrmSourceDTO` | Source operations, sales sources, source diagnostics | `/sales/sources`, `/account-management/routes`, `/data-map` | Core live read model; write policy stays backend-owned |
| `crm_offers` | `CrmOfferDTO`, offer records | Offers list/detail, pipeline, chat Offers panel | `/offers`, `/offers/:offerId`, `/pipeline` | Core live entity; raw offer parity acceptable, analytics still derived |
| `crm_niches` | `CrmNicheDTO` | Niches/account management, offer segmentation | `/niches`, `/account-management/niches` | Core live read model; presentation fields still partly derived |
| `crm_research_items` | `CrmResearchDTO` | Research workspaces | `/research/*` | Core live read model for retained research slice |
| `crm_jobs` | `CrmJobDTO` | Content/source operations | `/sales/sources`, research/source-adjacent panels | Core imported read model; no first-pass CRM-owned write expansion |
| `crm_agreements` | `CrmAgreementDTO` | Documents/contracts adjacency, deal/offer context | `/documents`, `/legal/contracts`, `/offers/:offerId` | Core imported read model; document runtime owns signing workflow |
| `crm_units` | `CrmUnitDTO` | Properties/locations adjacency, chat Units panel | Property/location detail panels | Relationship read model; not a standalone first-pass route owner |
| `crm_channels` | `CrmChannelDTO` | Source/channel diagnostics | `/data-map`, `/sales/sources` | Relationship read model; channels should not become a new primary panel yet |
| `crm_record_refs` | `CrmRefDTO` relationship graph | Detail pages, dashboard, data map | Entity detail routes and `/data-map` | Relationship authority for imported refs |
| `crm_sync_runs` | Snapshot metadata and counts | CRM Data Map, Schema, Metrics | `/data-map`, `/schema`, `/metrics` | Import audit and freshness source |

### Sales And Pipeline Read Models

Authority paths: core CRM tables plus derived frontend flow mappers in `apps/crm-tool/src/features/crm-core`.

| SQL source | App model owner | Panel owner | Route owner | Migration status |
| --- | --- | --- | --- | --- |
| `crm_deals` | Deal projections, `DealRecord` | Deals, sales pipeline, salesperson detail | `/deals`, `/deals/:dealId`, `/pipeline`, `/sales/pipeline` | Target backend deal model; current deal surfaces are partly derived from offers/refs |
| `crm_contact_activities` | Activity/event rollups | Activity timeline, contact detail | `/activity`, `/contacts/:contactId` | Target activity history model; importer parity remains a gap |
| `crm_lead_scoring_rules` | Lead scoring rules | Lead scoring, sales management | `/sales`, `/sales/management` | Backend-owned rules; do not store rule truth in UI-only mocks |
| `crm_saved_views` | Saved filters/views | Entity list panels | Contacts, companies, properties, offers lists | Target list-view persistence; registry should show view ownership per entity |
| `crm_custom_properties` | Custom field metadata | Fields, entity detail metadata | `/fields`, entity detail routes | Backend-owned custom field catalog |

### Growth And Automation

Authority paths: `apps/crm-tool/db/postgres-schema/010_crm_core.sql`, growth feature models, and backend growth endpoints.

| SQL source | App model owner | Panel owner | Route owner | Migration status |
| --- | --- | --- | --- | --- |
| `crm_contact_lists` | `CrmContactListDTO` | Lists | `/lists` | Backend-owned live feature surface |
| `crm_contact_list_memberships` | List membership graph | Lists, contacts detail | `/lists`, `/contacts/:contactId` | Relationship source for audience membership |
| `crm_tags` | `CrmTagDTO` | Tags, contacts list/detail | `/tags`, `/contacts` | Backend-owned live feature surface |
| `crm_contact_tag_memberships` | Tag membership graph | Tags, contacts detail | `/tags`, `/contacts/:contactId` | Relationship source for tag membership |
| `crm_segments` | `CrmSegmentDTO` | Segments | `/segments` | Backend-owned segmentation model |
| `crm_suppressed_contacts` | `SuppressedContact` | Suppression | `/suppression` | Backend-owned compliance/audience exclusion model |
| `crm_payment_links` | `CrmPaymentLinkDTO` | Payment links | `/payment-links` | Backend-owned growth commerce surface |
| `crm_calendar_bookings` | `CrmCalendarBookingDTO` | Calendar bookings | `/calendars` | Backend-owned scheduling surface |
| `crm_forms_and_surveys` | `CrmFormSurveyDTO` | Forms and surveys | `/forms` | Backend-owned form definition/read surface |
| `crm_form_submissions` | Form submission records | Forms analytics/detail | `/forms` | Submission read/write evidence required before launch claims |
| `crm_automations` | `Automation` | Automations workspace | `/automations`, `/automations/solid` | Backend-owned automation graph/runtime target |
| `crm_automation_versions` | Automation version history | Automations detail/editor | `/automations` | Target versioning source; UI must not invent version truth |
| `crm_automation_runs` | Automation run history | Automations analytics, workflow insights | `/automations` | Runtime evidence source for automation execution |
| `crm_automation_templates` | `AutomationTemplate` | Automation templates | `/automations` | Template catalog |
| `crm_workflow_insights` | `WorkflowInsight` | Workflow insights | `/automations`, `/metrics` | Derived/observability source |

### Documents, Signing, And Content

Authority paths: `apps/crm-tool/db/postgres-schema/015_crm_document_runtime.sql`, document feature models, and backend document endpoints.

| SQL source | App model owner | Panel owner | Route owner | Migration status |
| --- | --- | --- | --- | --- |
| `crm_documents` | Document DTO/model | Documents list/detail/editor | `/documents`, `/documents/:documentId`, `/documents/new` | Backend-owned document runtime |
| `crm_document_folders` | Document folder model | Documents library | `/documents` | Folder/catalog source |
| `crm_document_team_members` | Document collaborator model | Document detail/editor | `/documents/:documentId` | Collaboration source |
| `crm_document_recipients` | Recipient/signing participant model | Document editor/signing | `/documents/new`, `/sign/:documentId` | Signing recipient source |
| `crm_document_events` | Signing/audit events | Document detail/signing audit | `/documents/:documentId`, `/sign/:documentId` | Audit trail source |
| `crm_document_signing_sessions` | Signing session model | Public signing route | `/sign/:documentId` | Signing session authority |
| `crm_clauses` | Clause library model | Clause library | `/documents/clause-library` | Backend-owned document content catalog |
| `crm_templates` | Template model | Document templates | `/documents/templates` | Backend-owned template catalog |
| `crm_renewals` | Renewal model | Renewals | `/documents/renewals` | Backend-owned renewal tracking |
| `crm_decks`, `crm_deck_folders`, `crm_deck_categories` | Deck models | Decks workspace | `/decks`, `/decks/*` | Backend-owned deck/catalog target; current route parity requires live evidence |
| `crm_lead_magnets`, `crm_lead_magnet_folders` | Lead magnet models | Lead magnets workspace | `/lead-magnets`, `/lead-magnets/*` | Backend-owned content offer target |
| `crm_pitch_decks`, `crm_property_decks`, `crm_media_kits`, `crm_vsl_templates`, `crm_webinar_kits` | Specialized content models | Deck subtype panels | `/decks/pitch-decks`, `/decks/property-decks`, `/decks/media-kits`, `/decks/vsl-templates`, `/decks/webinar-kits` | Specialized content catalogs |
| `crm_script_templates` | Script model | Scripts/growth tools | `/scripts` | Backend-owned script catalog target |
| `crm_growth_tools` | Growth tool model | Growth tools/content | Growth/content routes | Backend-owned growth content target |

### Admin, Settings, Integrations, And Observability

Authority paths: core CRM schema, admin feature models, and backend settings/integration endpoints.

| SQL source | App model owner | Panel owner | Route owner | Migration status |
| --- | --- | --- | --- | --- |
| `crm_accounts` | `CrmAccountDTO` | Account management | `/accounts`, `/account-management/*` | Backend-owned account/workspace context |
| `crm_brand_themes` | Brand theme model | Brand themes admin | `/admin/brand-themes` | Backend-owned brand theme target |
| `crm_notifications` | `Notification` | Notifications center | `/notifications`, `/manager/notifications` | Backend-owned notification target |
| `crm_admin_analytics_snapshots` | Admin analytics model | Admin analytics | `/admin/analytics`, `/metrics` | Snapshot/observability source |
| `crm_ai_review_results` | AI review model | AI review | `/ai-review`, `/admin/ai-review` | Backend-owned review result source |
| `crm_integrations` | Integration model | Integrations/settings | `/integrations`, `/settings` | Backend-owned integration configuration |
| `crm_api_keys` | API key metadata | Settings/integrations | `/settings`, `/integrations` | Security-sensitive backend-owned source |
| `crm_settings_webhooks` | Webhook setting model | Webhooks/settings | `/settings`, `/integrations` | Webhook configuration source |
| `crm_webhook_deliveries` | Webhook delivery audit | Webhooks diagnostics | `/settings`, `/metrics` | Delivery observability source |
| `crm_enrichment_providers` | `CrmEnrichmentProviderDTO` | Enrichment | `/enrichment` | Backend-owned enrichment provider catalog |
| `crm_enrichment_rules` | `CrmEnrichmentRuleDTO` | Enrichment | `/enrichment` | Backend-owned enrichment rules |
| `crm_contact_enrichment_results` | Contact enrichment result | Contact detail/enrichment | `/contacts/:contactId`, `/enrichment` | Runtime enrichment evidence source |
| `crm_property_enrichment_results` | Property enrichment result | Property detail/enrichment | `/properties/:propertyId`, `/enrichment` | Runtime enrichment evidence source |
| `crm_company_enrichment_results` | Company enrichment result | Company detail/enrichment | `/companies/:companyId`, `/enrichment` | Runtime enrichment evidence source |
| `crm_platform_events` | Platform event audit | Metrics/admin diagnostics | `/metrics`, `/data-map` | Observability/event stream source |
| `crm_lander_pixel_events` | Landing/pixel event model | Campaigns/metrics | `/campaigns`, `/metrics` | Tracking/event source; do not conflate with core CRM entities |

### Airtable Transition Metadata

Authority paths: `apps/crm-tool/db/postgres-schema/020_crm_airtable_metadata.sql`, `apps/crm-tool/db/postgres-schema/live-crm-airtable-fields.md`, and backend import code.

| SQL source | App model owner | Panel owner | Route owner | Migration status |
| --- | --- | --- | --- | --- |
| `crm_airtable.base_tables` | Airtable table catalog | CRM Data Map, Schema | `/data-map`, `/schema` | Transition metadata only |
| `crm_airtable.base_fields` | Airtable field catalog | CRM Fields, Data Map, Schema | `/fields`, `/data-map`, `/schema` | Transition metadata only |
| `crm_airtable.*` source tables | Airtable snapshot compatibility | Data Map diagnostics | `/data-map`, `/schema` | Compatibility/read-path diagnostics; not app-native ownership |

These sources should preserve import visibility and rollback diagnostics. They should not receive new product ownership unless the product surface is explicitly about transition visibility.

## Panel Ownership

| Panel | Owned model surface |
| --- | --- |
| `/` and `/dashboard` | Aggregate CRM counts, freshness, and core entity rollups |
| `/contacts`, `/contacts/:contactId` | Contacts, contact refs, tags, lists, activities, enrichment |
| `/companies`, `/companies/:companyId` | Companies, related contacts/locations/sources/jobs/news, enrichment |
| `/properties`, `/properties/:propertyId` | Properties, units, locations, related contacts/sources, enrichment |
| `/offers`, `/offers/:offerId` | Offers, agreements, research refs, source refs, offer analytics when backend-owned |
| `/pipeline`, `/deals`, `/deals/:dealId`, `/sales/pipeline` | Deal and pipeline projections; target `crm_deals`, currently partly derived |
| `/activity` | Contact activity and cross-entity event timeline |
| `/locations`, `/account-management/locations` | Locations and related properties/companies/contacts |
| `/niches`, `/account-management/niches` | Niches, offers/sources/channels/deal refs |
| `/lists`, `/tags`, `/segments`, `/suppression` | Audience membership, segmentation, suppression, and compliance |
| `/automations`, `/automations/solid` | Automation definitions, versions, runs, templates, workflow insights |
| `/forms`, `/calendars`, `/payment-links` | Growth capture, scheduling, and payment link records |
| `/documents`, `/documents/*`, `/sign/:documentId` | Documents, templates, clauses, recipients, events, signing sessions |
| `/decks`, `/lead-magnets`, `/scripts` | CRM content catalogs and conversion assets |
| `/notifications`, `/manager/notifications` | Notification center and manager notification workflow |
| `/admin/brand-themes`, `/ai-review`, `/admin/ai-review` | Admin review/theme surfaces |
| `/integrations`, `/settings`, `/enrichment` | Integration, webhook, API key, and enrichment configuration |
| `/fields`, `/schema`, `/data-map`, `/metrics` | SQL authority, source freshness, field catalog, model coverage, route/panel ownership, and transition status |
| Chat CRM panels | Embedded entity panels for contacts, companies, properties, offers, units, and source-adjacent CRM references |

Diagnostics routes own visibility and auditability. They do not take write or model ownership away from the entity route that edits or primarily consumes the record.

## Import Pack Position

`apps/crm-tool/db/postgres-schema/999_crm-schema-pack.sql` is an import pack only. It combines CRM schema fragments for loading and inspection, but it is not a separate model, panel owner, migration owner, or source of product truth.

The mirrored `apps/crm-tool/schema_crm/postgres` files are generated/packaged schema artifacts. They should stay aligned with `apps/crm-tool/db/postgres-schema`, not become a second strategy source.

## Registry Recommendation

Extend the CRM entity registry and diagnostics routes to expose the same ownership fields this strategy uses:

- `sqlSource`: concrete SQL table or grouped SQL source.
- `schemaStatus`: backend core, sales pipeline, growth automation, document runtime, admin/settings, transition metadata, diagnostics, or derived.
- `modelOwner`: DTO/model or derivation that owns the app shape.
- `panelOwner`: human panel/workspace owner for the surface.
- `routeOwner`: canonical route that owns the panel.
- `migrationRole`: backend-owned live, target backend model, imported compatibility, transition metadata, document runtime, observability, or derived.
- `writeAuthority`: live backend writes, backend read-only, derived, disabled, or not applicable.

Keep the existing entity registry fields for status, surface, baseline status, API, write mode, relationships, models, and panels. Add SQL ownership without diluting the current policy in `crm-data-ownership.ts`: CRM persistence remains backend-owned until a separate app-owned slice is deliberately approved.

## Endpoint Contract

No public API change is required for this strategy. Future implementation should preserve and make ownership visible for:

- `/backend/crm`
- `/backend/crm/*` entity write and feature endpoints
- `/backend/crm/documents/*`
- `/backend/crm/forms`, `/backend/crm/calendars`, `/backend/crm/automations`
- `/backend/crm/webhooks`, `/backend/crm/integrations`, `/backend/crm/enrichment`

Postgres-first CRM reads should be promoted by endpoint evidence, row counts, source freshness, route-visible behavior, and write/read round trips. Do not retire Airtable transition metadata until rollback and diagnostics no longer depend on it.

## Migration Stance

- Do not change SQL in the first pass.
- Treat backend-owned Postgres CRM tables as the long-term source of truth.
- Keep Airtable metadata and imported compatibility sources visible for diagnostics until Postgres-first runtime evidence is stable.
- Use existing panels before adding new panels; improve registry coverage and clarity first.
- Do not add app-owned CRM persistence while `crmDataOwnershipPolicy.persistenceStrategy` is `backend-owned`.
- Promote derived sales/deal/activity models only after backend source rows, endpoint contracts, and browser-visible panels prove parity.
- Close transition status only with authenticated runtime evidence from backend sources and browser-visible route behavior.

## Verification Plan

- `node services/sandbox/scripts/db/check-data-authority.mjs --domain crm`
- `node services/sandbox/scripts/db/check-schema-model-contracts.mjs`
- `bun test apps/crm-tool/src/app/crm-data-ownership.test.ts apps/crm-tool/src/app/crm-entity-registry.test.ts`
- `bun run --cwd apps/crm-tool check-types`
- `bun run --cwd apps/crm-tool test:readiness`
- `bun run quality:crm-e2e`
- CRM registry tests confirming SQL-backed rows have model, panel, route, migration, and write-authority owners.
- Browser smoke `/data-map`, `/schema`, `/fields`, `/metrics`, `/contacts`, `/companies`, `/properties`, `/offers`, `/pipeline`, `/documents`, `/automations`, `/notifications`, and at least one entity detail route.
