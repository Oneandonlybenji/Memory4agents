# CRM Kotlin Generation Gap Report — 2026-07-22

What Kotlin the CRM app/service has today, which of it is generated vs hand-written,
which generator pipelines exist, and which Kotlin files still need to be generated.

Companions:
- Strategy: [`../strategies/CRM_KOTLIN_GENERATION_STRATEGY_2026-07-22.md`](../strategies/CRM_KOTLIN_GENERATION_STRATEGY_2026-07-22.md)
- Checklist: [`../checklists/CRM_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md`](../checklists/CRM_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md)
- Repo-wide Kotlin file index: [`../../../../KOTLIN_SOURCE_INDEX.md`](../../../../KOTLIN_SOURCE_INDEX.md) (regenerate: `bun run index:kotlin-source`)

## 1. CRM Kotlin surface today

### Hand-written service Kotlin (75 files)

`services/crm/crm-service` — 75 `.kt` files, **no standalone Gradle build**: the tree is
compiled inside chat-gateway's source set (`services/chat/chat-gateway/build.gradle.kts:227`
adds `../../crm/crm-service` as a source dir). Tests live in
`services/chat/chat-gateway/src/test/kotlin/chat/gateway/crm/**`.

Domains (each with hand-written `*Models.kt` request/response/record classes):

| Package | Hand-written model file |
| --- | --- |
| `crm/accountplays` | `CrmAccountPlayModels.kt`, `CrmAccountPlayCollaborationModels.kt` |
| `crm/automation` | (models inline in executor/gateway files) |
| `crm/companyniches` | `CrmCompanyNicheModels.kt` |
| `crm/companyqueue` | `CrmCompanyQueueModels.kt` |
| `crm/inbound` | `CrmInboundWebhookNormalizer.kt` (inline models) |
| `crm/invoices` | `CrmInvoiceModels.kt` (+ row classes in `CrmInvoiceRepository.kt`) |
| `crm/outreach` | `CrmOutreachDispatchModels.kt` |
| `crm/records` | `CrmRecordModels.kt` (notes, tasks) |
| `crm/research` | `CrmResearchDocumentModels.kt`, `CrmResearchDocumentLinkModels.kt` |
| `crm/search` | `CrmSearchModels.kt` |
| `crm/sendingdomains` | `CrmSendingDomainModels.kt` |
| `crm/webhooks` | `CrmWebhookRuntime.kt` (22 classes inline) |
| `crm/writes` | `CrmWorkspaceWriteModels.kt` (19 classes) |
| `email/` | `EmailModels.kt` (16 classes) |
| `telephony/` | `TelephonyModels.kt` (27 classes) |
| `outreach/` | (models inline in guard service) |

CRM Kotlin also lives outside `services/crm`:
- `services/App-Shell/app-shell` — `chat.gateway.crm.admin`, `chat.gateway.crm.review`,
  `chat.gateway.forms` (`CrmForms*`), `chat.gateway.frontend` (`CrmBookingManagement*`,
  `LeadCaravanCrmForwarder`), `chat.gateway.workflows.crm.snapshot`.
- `services/chat/chat-gateway` — CRM test classes only (the matching mains are the
  `services/crm/crm-service` files above).

### Generated Kotlin (22 model pairs, frozen)

- JVM: `services/App-Shell/model-management/generator/src/main/kotlin/generator/generated/crm/` (22 files)
- JS DTO: `services/App-Shell/model-management/shared/src/jsMain/kotlin/generated/jsdto/crm/` (22 files)

Files: `AccountsMoveToCreative`, `ActivityLog`, `Agreement`, `ChannelsMergeWithSource`,
`Client`, `CommunicationMatrix`, `Company`, `Contact`, `ConversionLog`, `Event`, `Inbox`,
`JobsMergeWithPost`, `Location`, `Niche`, `Offer`, `Pipeline`, `Post`, `Property`,
`Reporting`, `Research`, `Source`, `Unit`.

These are **Airtable-era entities** (names come from the legacy Airtable base), not the
live `crm_*` PostgreSQL schema. They are checked in but can no longer be regenerated —
see §3.

## 2. The live schema the generated set should cover

`libraries/artifacts/schema-packs/crm/postgres/` (mirrored at
`apps/crm-app/db/postgres-schema/`; regenerate packs with `bun run db:schema:generate`)
defines **75 `crm_*` tables**. The 22 generated models roughly cover the ~15 Airtable-era
core tables (`crm_companies`, `crm_contacts`, `crm_locations`, `crm_niches`, `crm_offers`,
`crm_sources`, `crm_units`, `crm_properties`, `crm_agreements`, `crm_channels`, `crm_jobs`,
`crm_research_items`, `crm_accounts`, `crm_deals`≈`Pipeline`, activity log). Several
generated models (`Inbox`, `Reporting`, `CommunicationMatrix`, `ConversionLog`, `Event`,
`Post`) have **no matching live table** at all.

**~60 live `crm_*` tables have no generated Kotlin model.** Grouped, with where their
Kotlin lives today:

| Domain (tables) | Kotlin today |
| --- | --- |
| Account plays: `crm_account_play_audit_log`, `_buying_roles`, `_evidence_links`, `_meddpicc`, `_members`, `crm_company_contact_relationships` | hand-written `CrmAccountPlayModels.kt` / collaboration models |
| Invoicing/payments: `crm_payment_links` (+ invoice tables in chat pack) | hand-written `CrmInvoiceModels.kt` |
| Documents: `crm_documents`, `_document_events`, `_folders`, `_recipients`, `_signing_sessions`, `_team_members`, `crm_clauses`, `crm_templates` | hand-written models in app-shell document flows |
| Enrichment: `crm_company_enrichment_results`, `crm_contact_enrichment_results`, `crm_property_enrichment_results`, `crm_enrichment_providers`, `crm_enrichment_rules` | hand-written / repository row classes |
| Automation: `crm_automations`, `crm_automation_templates`, `crm_workflow_insights` | hand-written in `crm/automation` |
| Lists/segments/tags: `crm_contact_lists`, `_list_memberships`, `_tag_memberships`, `crm_tags`, `crm_segments`, `crm_suppressed_contacts`, `crm_custom_properties`, `crm_saved_views` | hand-written `CrmWorkspaceWriteModels.kt` |
| Marketing kits: `crm_decks`, `crm_deck_categories`, `_folders`, `crm_pitch_decks`, `crm_property_decks`, `crm_lead_magnets`, `_folders`, `crm_media_kits`, `crm_webinar_kits`, `crm_vsl_templates`, `crm_growth_tools`, `crm_script_templates`, `crm_brand_themes` | little/no Kotlin (frontend-driven) |
| Ops/runtime: `crm_sync_runs`, `crm_airtable`, `crm_api_keys`, `crm_integrations`, `crm_notifications`, `crm_renewals`, `crm_settings_webhooks`, `crm_record_refs`, `crm_admin_analytics_snapshots`, `crm_ai_review_results`, `crm_calendar_bookings`, `crm_company_targets`, `crm_company_niche_relationships`, `crm_niche_aliases`, `crm_forms_and_surveys`, `crm_lead_scoring_rules`, `crm_contact_activities` | mixed: booking + forms Kotlin in app-shell, rest hand-written or none |

Per repo rule (CLAUDE.md: "Prefer generated clients/contracts over hand-written
duplicates"), every hand-written `*Models.kt` that mirrors a `crm_*` table shape is a
generation candidate.

## 3. Generator pipelines and their state

All three Kotlin generators live in `services/App-Shell/model-management/generator`
(Gradle tasks in `generator/build.gradle.kts`; run via
`bun run --cwd services/App-Shell/model-management gradle -- <task>`):

| Task | Purpose | State |
| --- | --- | --- |
| `generateUsedFieldModels` | Strips Airtable client models to used fields → the 22 JVM + 22 JS pairs | 🔴 **BROKEN inputs** — defaults `schema_input-data/_USED_FIELDS.md` and `generated-schema_input/client` (see `GenerateUsedFieldModels.kt:47-48`) no longer exist in the repo. The 22 pairs are frozen output. |
| `generateKotlinModelsFromTsInventory` | Kotlin backend models from the normalized TS model inventory JSON | 🔴 **STALE defaults** — points at `tools/model-inventory/out/inventory.json` and outputs to `services/sandbox/model-management/...` (`GenerateKotlinModelsFromTsInventory.kt:49-52`); neither path exists. Real inventory: `apps/app-shell-app/model-inventory/out/model-inventory.json` (5,039 declarations, 179 CRM-related incl. `CrmInvoiceLineItemInput`, `CRM_API_ENDPOINTS`) — **but (2026-07-22 repair pass) that file is schema-incompatible with `TsInventoryLoader`** (summary shape, not the loader's `ModelInventory` format); a loader-format inventory writer must be wired. ~~No generated output tree exists anywhere~~ — an untracked `generated/models/financeapp/` tree (30 files) from a prior run exists. Repaired 2026-07-22: workingDir + output/report defaults fixed, dry-run green with a loader-format probe. |
| `generateBackendCrudScaffolding` | Backend CRUD scaffolding + runtime models + Flyway SQL from generated frontend Kotlin models | 🟡 Untested against current layout. ~~Consumes the frozen 22 as input~~ **Correction (2026-07-22 repair pass):** it path-scans tsinventory's `generated/models` OUTPUT tree, not the frozen 22; an untracked `generated/models/financeapp/` tree (30 files, prior real run) proves the pipeline once ran end-to-end. |

Related non-Kotlin generators that feed the picture:
- `bun run db:schema:generate` — schema packs (source of the 75-table truth).
- `bun run index:model-contracts` / `:check` — TS model-inventory contracts
  (`apps/app-shell-app/model-inventory/out/contracts/*crm*.json`).
- `bun run index:kotlin-source` — regenerates `KOTLIN_SOURCE_INDEX.md`. ⚠️ Takes
  >2 min on the WSL bind mount; run with a generous timeout.

## 4. Kotlin files that need to be generated (the answer)

1. **Nothing can be regenerated until inputs are repaired.** Both model generators
   have dead default input paths. First fix: re-point
   `generateKotlinModelsFromTsInventory` at `apps/app-shell-app/model-inventory/out/model-inventory.json`
   and a real output root, or pass `--inventory-path=`/`--output-root=` overrides.
2. **Regenerate or retire the frozen 22 Airtable-era pairs.** Six of them model
   tables that don't exist. Decision needed (see strategy doc): either restore a
   `_USED_FIELDS.md` input derived from the live schema pack, or mark the
   `generated/crm` + `jsdto/crm` trees as legacy-frozen and stop treating them as
   the CRM contract.
3. **Generate models for the ~60 uncovered `crm_*` tables**, starting where
   hand-written duplicates already exist (highest drift risk):
   `CrmInvoiceModels.kt`, `CrmAccountPlayModels.kt`, `CrmWorkspaceWriteModels.kt`,
   `CrmSendingDomainModels.kt`, `CrmRecordModels.kt`, `EmailModels.kt`,
   `TelephonyModels.kt`, `CrmWebhookRuntime.kt` record classes.
4. **Regenerate `KOTLIN_SOURCE_INDEX.md`** after any of the above
   (`bun run index:kotlin-source`) — done as part of this report's change.

## 5. Verification commands used

```bash
rg -o "CREATE TABLE (IF NOT EXISTS )?([a-z_]+)" -r '$2' --no-filename \
  libraries/artifacts/schema-packs/crm/postgres/*.sql | sort -u        # 75 tables
ls services/App-Shell/model-management/generator/src/main/kotlin/generator/generated/crm  # 22 files
rg -n "crm-service" services/chat/chat-gateway/build.gradle.kts        # line 227 source-dir include
```
