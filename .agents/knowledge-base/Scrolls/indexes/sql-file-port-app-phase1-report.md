# SQL File Port-App Naming Phase 1 Report

Generated: 2026-06-24T21:15:12.511Z

## Artifacts

- Refreshed SQL index: `.agents/knowledge-base/Scrolls/indexes/sql-file-index.md`
- Current mapping manifest: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase1-mapping.json`
- Approved Phase 1 rename manifest: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase1-mapping.json`
- Strategy: `.agents/knowledge-base/Scrolls/strategies/sql-file-port-app-naming-strategy.md`
- Checklist: `.agents/knowledge-base/Scrolls/checklists/sql-file-port-app-naming-checklist.md`

## Phase 1 Results

- Current source-like SQL files: 418
- Prior local SQL index files: 310
- Mapping rows: 418
- New-path collisions: 0
- Unclassified SQL files: 1
- Exceptions with written reasons: 393
- Current files not in prior index: 131
- Prior-index files not found in current scan: 23

## Classification Counts

- backend-seed-sql: 2
- canonical-app-schema-source: 25
- database-bootstrap: 3
- docker-entrypoint-bootstrap: 1
- drizzle-migration: 3
- flyway-migration-root: 227
- generated-artifact-mirror: 69
- generated-schema-mirror: 48
- provider-bootstrap-pack: 8
- reference-only-candidate: 6
- schema-pack-candidate: 13
- transition-schema-pack: 12
- unclassified: 1

## Rename Policy Counts

- alias-only: 230
- blocked-unclassified: 1
- bootstrap-only: 4
- direct-rename-after-manifest-review: 25
- direct-rename-after-ownership-review: 19
- generator-owned: 137
- review-resource-references: 2

## Collision Review

- No duplicate `newPath` values were found.

## Exception Review

Every non-direct or high-risk row in the mapping includes `exceptionReason`. The main categories are generated mirrors, Flyway/Drizzle alias-only history files, provider/bootstrap SQL, reference-only candidates, and backend seed resources.

## Prior Index Drift

The prior local index is retained as history, but the current tree has moved and expanded. The refreshed index is the Phase 1 reference for the rename.

### Current Files Not In Prior Index

- apps/crm-app/db/postgres-schema/3002_crm_000_extensions.sql
- apps/crm-app/db/postgres-schema/3002_crm_010_crm_core.sql
- apps/crm-app/db/postgres-schema/3002_crm_015_crm_document_runtime.sql
- apps/crm-app/db/postgres-schema/3002_crm_017_crm_contact_enrichment_runtime.sql
- apps/crm-app/db/postgres-schema/3002_crm_018_crm_property_enrichment_runtime.sql
- apps/crm-app/db/postgres-schema/3002_crm_019_crm_company_enrichment_runtime.sql
- apps/crm-app/db/postgres-schema/3002_crm_020_crm_airtable_metadata.sql
- apps/crm-app/db/postgres-schema/3002_crm_021_crm_document_delivery_runtime.sql
- apps/crm-app/db/postgres-schema/3002_crm_022_crm_document_completion_runtime.sql
- apps/crm-app/db/postgres-schema/3002_crm_999_crm-schema-pack.sql
- apps/customer-success-app/schema_customer-success/postgres/3007_success_000_extensions.sql
- apps/customer-success-app/schema_customer-success/postgres/3007_success_010_customer_success_core.sql
- apps/customer-success-app/schema_customer-success/postgres/3007_success_999_customer-success-schema-pack.sql
- apps/finance-app/db/postgres-schema/3004_finance_050_finance_accounting_core.sql
- apps/finance-app/db/postgres-schema/3004_finance_060_finance_close_core.sql
- apps/finance-app/db/postgres-schema/3004_finance_070_finance_adjustment_workflows.sql
- apps/finance-app/db/postgres-schema/3004_finance_080_finance_bank_reconciliation.sql
- apps/finance-app/db/postgres-schema/3004_finance_090_finance_multi_entity_intercompany.sql
- apps/finance-app/db/postgres-schema/3004_finance_100_finance_financial_statements.sql
- apps/finance-app/db/postgres-schema/3004_finance_110_finance_budget_versions.sql
- apps/finance-app/db/postgres-schema/3004_finance_120_finance_forecast_assumptions.sql
- apps/product-app/schema_product/postgres/3006_product_030_product_erp_supply_chain.sql
- apps/product-app/scripts/golden-scenario-inventory.sql
- apps/project-management-app/db/postgres-schema/3003_projects_000_extensions.sql
- apps/project-management-app/db/postgres-schema/3003_projects_010_projects_state_core.sql
- apps/project-management-app/db/postgres-schema/3003_projects_020_projects_state_workspace_scope.sql
- apps/project-management-app/db/postgres-schema/3003_projects_030_projects_state_workspace_backfill.sql
- apps/project-management-app/db/postgres-schema/3003_projects_110_personal_airtable_metadata.sql
- apps/project-management-app/db/postgres-schema/3003_projects_120_personal_airtable_tasks.sql
- apps/project-management-app/db/postgres-schema/3003_projects_130_scrolls_markdown_documents.sql
- apps/project-management-app/db/postgres-schema/3003_projects_140_collaboration_foundation.sql
- apps/project-management-app/db/postgres-schema/3003_projects_150_recurring_tasks_and_templates.sql
- apps/project-management-app/db/postgres-schema/3003_projects_160_saved_views.sql
- apps/project-management-app/db/postgres-schema/3003_projects_170_attachment_asset_metadata.sql
- apps/project-management-app/db/postgres-schema/3003_projects_999_project-management-schema-pack.sql
- apps/project-management-app/src/app/drizzle/0000_warm_clint_barton.sql
- apps/project-management-app/src/app/drizzle/0001_foamy_piledriver.sql
- apps/project-management-app/src/app/drizzle/0002_worthless_norman_osborn.sql
- apps/tech-app/db/schema_tech/postgres/3009_tech_000_extensions.sql
- apps/tech-app/db/schema_tech/postgres/3009_tech_010_tech_core.sql
- apps/tech-app/db/schema_tech/postgres/3009_tech_999_tech-schema-pack.sql
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_050_finance_accounting_core.sql
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_060_finance_close_core.sql
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_070_finance_adjustment_workflows.sql
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_080_finance_bank_reconciliation.sql
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_090_finance_multi_entity_intercompany.sql
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_100_finance_financial_statements.sql
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_110_finance_budget_versions.sql
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_120_finance_forecast_assumptions.sql
- libraries/artifacts/schema-packs/platform/postgres/3000_shell_060_agency_hierarchy.sql
- libraries/artifacts/schema-packs/platform/postgres/3000_shell_061_agency_invites.sql
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_140_collaboration_foundation.sql
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_150_recurring_tasks_and_templates.sql
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_160_saved_views.sql
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_170_attachment_asset_metadata.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V161__add_phone_verification.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V172__seed_lead_caravan_tenant.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V180__add_product_erp_supply_chain_tables.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V181__add_lead_caravan_booking_niche_fields.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V182__seed_lead_caravan_solar_niche.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V183__add_front_end_template_examples.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V184__allow_lead_caravan_digital_payment_kind.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V187__promote_benjilee_crm_permissions_admin.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V188__add_finance_accounting_core.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V192__add_finance_bank_reconciliation.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V193__add_finance_close_core.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V194__add_finance_adjustment_workflows.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V199__add_finance_multi_entity_intercompany.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V200__add_finance_financial_statements.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V201__add_finance_budget_versions.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V206__add_finance_forecast_assumptions.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V207__add_customer_success_escalations.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V208__add_customer_success_qbrs.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V209__add_customer_success_portal_workspace_fields.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V210__add_customer_success_ownership_events.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V211__add_customer_success_lifecycle_reason_fields.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V212__add_customer_success_renewal_stage_events.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V213__add_customer_success_feedback.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V214__add_customer_success_portal_publish_events.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V215__add_customer_success_qbr_action_items.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V216__add_customer_success_onboarding_templates.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V217__add_customer_success_audit_events.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V219__add_lead_caravan_bookings.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V220__add_booking_tenant_dimension.sql
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V221__seed_bookwithbenji_tenant.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V152__create_game_economy_tables.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V153__enable_rls_for_game_economy_tables.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V154__create_game_session_persistence_tables.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V155__enable_rls_for_game_session_persistence_tables.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V156__create_game_asset_catalog_tables.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V157__enable_rls_for_game_asset_catalog_tables.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V158__add_crm_sending_domains.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V159__create_email_sending_tables.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V160__add_email_event_provider_identity.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V162__add_game_system_org_and_manifest_function.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V163__create_creative_video_editor_tables.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V164__create_creative_ai_generation_jobs.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V165__create_creative_ai_workflows.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V166__extend_creative_ai_generation_operations.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V167__harden_creative_ai_workflows_rls.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V170__add_project_management_notifications.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V171__add_crm_pipeline_forecasting.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V173__add_agency_account_hierarchy.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V174__exempt_agency_tables_from_rls.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V175__add_project_management_recurring_tasks_and_templates.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V176__add_project_management_saved_views.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V177__add_agency_invites.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V178__add_project_attachment_removed_notification_event.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V185__add_project_management_attachment_asset_metadata.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V186__harden_project_management_recurring_template_rls.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V190__add_legal_operating_backbone.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V191__add_crm_sales_leaderboards.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V195__add_legal_contract_handoff_state.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V196__deepen_legal_compliance_ip_litigation.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V197__add_legal_access_policy_fields.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V198__add_legal_litigation_child_records.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V203__add_legal_operations_records.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V204__extend_crm_sales_leaderboard_visibility.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V205__add_legal_contract_edit_collections.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V218__add_meeting_booked_activity_type.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V222__add_crm_document_signing_deliveries.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V223__add_crm_document_signing_completions.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V224__create_creative_live_platforms.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V225__create_creative_live_accounts.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V226__create_creative_live_events.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V227__create_creative_live_destinations.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V228__create_creative_live_stream_jobs.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V229__create_creative_live_chat_messages.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V230__create_creative_live_metrics_snapshots.sql
- services/chat/chat-gateway/src/main/resources/db/migration/V231__add_crm_customer_invoices.sql

### Prior Files Not Found In Current Scan

- apps/crm-tool/db/postgres-schema/3002_crm_000_extensions.sql
- apps/crm-tool/db/postgres-schema/3002_crm_010_crm_core.sql
- apps/crm-tool/db/postgres-schema/3002_crm_015_crm_document_runtime.sql
- apps/crm-tool/db/postgres-schema/3002_crm_017_crm_contact_enrichment_runtime.sql
- apps/crm-tool/db/postgres-schema/3002_crm_018_crm_property_enrichment_runtime.sql
- apps/crm-tool/db/postgres-schema/3002_crm_019_crm_company_enrichment_runtime.sql
- apps/crm-tool/db/postgres-schema/3002_crm_020_crm_airtable_metadata.sql
- apps/crm-tool/db/postgres-schema/3002_crm_999_crm-schema-pack.sql
- apps/customer-success/schema_customer-success/postgres/3007_success_000_extensions.sql
- apps/customer-success/schema_customer-success/postgres/3007_success_010_customer_success_core.sql
- apps/customer-success/schema_customer-success/postgres/3007_success_999_customer-success-schema-pack.sql
- apps/project-management/db/postgres-schema/3003_projects_000_extensions.sql
- apps/project-management/db/postgres-schema/3003_projects_010_projects_state_core.sql
- apps/project-management/db/postgres-schema/3003_projects_020_projects_state_workspace_scope.sql
- apps/project-management/db/postgres-schema/3003_projects_030_projects_state_workspace_backfill.sql
- apps/project-management/db/postgres-schema/3003_projects_110_personal_airtable_metadata.sql
- apps/project-management/db/postgres-schema/3003_projects_120_personal_airtable_tasks.sql
- apps/project-management/db/postgres-schema/3003_projects_130_scrolls_markdown_documents.sql
- apps/project-management/db/postgres-schema/3003_projects_999_project-management-schema-pack.sql
- apps/project-management/src/app/drizzle/0000_warm_clint_barton.sql
- apps/tech/db/schema_tech/postgres/3009_tech_000_extensions.sql
- apps/tech/db/schema_tech/postgres/3009_tech_010_tech_core.sql
- apps/tech/db/schema_tech/postgres/3009_tech_999_tech-schema-pack.sql

## Phase 1 Exit Proof

- [x] Mapping manifest exists and covers every current source-like SQL file in the refreshed inventory.
- [x] No two files map to the same `newPath`.
- [x] Every exception has a written `exceptionReason` in the mapping manifest.
