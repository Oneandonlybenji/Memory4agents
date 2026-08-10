# SQL File Index

Generated from the source tree on 2026-07-18T22:55:02.719Z with generated/build outputs excluded. Total source-like SQL files: 472.

Scope: source SQL files visible under `apps`, `services`, and `libraries`, excluding `.git`, `node_modules`, `.next`, `build`, `dist`, `out`, `.turbo`, and `.gradle-local`.

Naming cleanup reference: `.agents/knowledge-base/Scrolls/strategies/sql-file-port-app-naming-strategy.md`
Phase 1 mapping: `.agents/knowledge-base/Scrolls/indexes/sql-file-port-app-phase1-mapping.json`

## Directory Summary

- apps/app-shell-app/db/postgres/init: 1
- apps/app-shell-app/platform-ops/scripts/db: 1
- apps/app-shell-app/schema_shell/postgres: 7
- apps/app-shell-app/src/sandbox/schema_sandbox/postgres: 3
- apps/chat-app/db/chat-messaging: 18
- apps/chat-app/db/postgres-schema: 17
- apps/creative-app/db/postgres-schema: 6
- apps/crm-app/db/postgres-schema: 11
- apps/customer-success-app/schema_customer-success/postgres: 3
- apps/desktop/src/database/migrations: 1
- apps/finance-app/db/airtable-raw-postgres: 5
- apps/finance-app/db/postgres-schema: 17
- apps/legal-app/schema_legal/postgres: 5
- apps/product-app/schema_product/postgres: 5
- apps/product-app/scripts: 1
- apps/project-management-app/db/postgres-schema: 12
- apps/project-management-app/src/app/drizzle: 3
- apps/tech-app/db/schema_tech/postgres: 3
- libraries/artifacts/schema-packs/chat/postgres: 17
- libraries/artifacts/schema-packs/creative/postgres: 6
- libraries/artifacts/schema-packs/crm/postgres: 11
- libraries/artifacts/schema-packs/finance/airtable-raw: 5
- libraries/artifacts/schema-packs/finance/postgres: 17
- libraries/artifacts/schema-packs/platform/postgres: 7
- libraries/artifacts/schema-packs/projects/postgres-transition: 12
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm: 14
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success: 13
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance: 23
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform: 13
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/product: 4
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/shared: 1
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/tech: 2
- services/App-Shell/app-shell/src/main/resources/db/app-shell/seed: 2
- services/App-Shell/model-management/generated-airtable/intake/appbase123-tblcontacts123-viwgrid123/sql: 2
- services/App-Shell/scripts/repo: 1
- services/chat/chat-gateway/src/main/resources/db/migration/chat: 26
- services/chat/chat-gateway/src/main/resources/db/migration/creative: 18
- services/chat/chat-gateway/src/main/resources/db/migration/crm: 32
- services/chat/chat-gateway/src/main/resources/db/migration/experience: 5
- services/chat/chat-gateway/src/main/resources/db/migration/finance: 2
- services/chat/chat-gateway/src/main/resources/db/migration/game: 9
- services/chat/chat-gateway/src/main/resources/db/migration/legal: 9
- services/chat/chat-gateway/src/main/resources/db/migration/platform: 39
- services/chat/chat-gateway/src/main/resources/db/migration/project-management: 23
- services/chat/chat-gateway/src/main/resources/db/migration/shared: 30
- services/chat/chat-gateway/src/main/resources/db/migration/telephony: 5
- services/finance/db/personal-db/db/postgres-schema: 5

## Source File Index

### apps/app-shell-app/db/postgres/init (1)

- apps/app-shell-app/db/postgres/init/3000_shell_001_cloudflare_dns.sql (schema; 116 lines; create tables: 2; alter tables: 0)

### apps/app-shell-app/platform-ops/scripts/db (1)

- apps/app-shell-app/platform-ops/scripts/db/creative-compatibility-retirement.sql (schema; 111 lines; create tables: 0; alter tables: 0)

### apps/app-shell-app/schema_shell/postgres (7)

- apps/app-shell-app/schema_shell/postgres/3000_shell_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- apps/app-shell-app/schema_shell/postgres/3000_shell_010_auth_core.sql (schema; 91 lines; create tables: 4; alter tables: 0)
- apps/app-shell-app/schema_shell/postgres/3000_shell_020_tenancy_access.sql (schema; 106 lines; create tables: 4; alter tables: 3)
- apps/app-shell-app/schema_shell/postgres/3000_shell_030_org_admin_invites.sql (schema; 58 lines; create tables: 2; alter tables: 0)
- apps/app-shell-app/schema_shell/postgres/3000_shell_040_orders_preferences_company.sql (schema; 141 lines; create tables: 3; alter tables: 0)
- apps/app-shell-app/schema_shell/postgres/3000_shell_050_billing_domains_integrations.sql (schema; 166 lines; create tables: 5; alter tables: 0)
- apps/app-shell-app/schema_shell/postgres/3000_shell_999_platform-schema-pack.sql (combined pack; 576 lines; create tables: 18; alter tables: 3)

### apps/app-shell-app/src/sandbox/schema_sandbox/postgres (3)

- apps/app-shell-app/src/sandbox/schema_sandbox/postgres/3000_sandbox_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- apps/app-shell-app/src/sandbox/schema_sandbox/postgres/3000_sandbox_010_sandbox_core.sql (schema; 96 lines; create tables: 9; alter tables: 0)
- apps/app-shell-app/src/sandbox/schema_sandbox/postgres/3000_sandbox_999_sandbox-schema-pack.sql (combined pack; 102 lines; create tables: 9; alter tables: 0)

### apps/chat-app/db/chat-messaging (18)

- apps/chat-app/db/chat-messaging/3001_chat_000_extensions.sql (extension bootstrap; 2 lines; create tables: 0; alter tables: 0)
- apps/chat-app/db/chat-messaging/3001_chat_001_shared.sql (schema; 133 lines; create tables: 0; alter tables: 0)
- apps/chat-app/db/chat-messaging/3001_chat_010_tenancy.sql (schema; 48 lines; create tables: 2; alter tables: 0)
- apps/chat-app/db/chat-messaging/3001_chat_020_iam.sql (schema; 48 lines; create tables: 2; alter tables: 0)
- apps/chat-app/db/chat-messaging/3001_chat_030_channels.sql (schema; 123 lines; create tables: 5; alter tables: 0)
- apps/chat-app/db/chat-messaging/3001_chat_040_inbox.sql (schema; 9 lines; create tables: 0; alter tables: 0)
- apps/chat-app/db/chat-messaging/3001_chat_050_crm.sql (schema; 58 lines; create tables: 2; alter tables: 0)
- apps/chat-app/db/chat-messaging/3001_chat_055_chat_directory.sql (schema; 306 lines; create tables: 9; alter tables: 8)
- apps/chat-app/db/chat-messaging/3001_chat_060_conversations.sql (schema; 75 lines; create tables: 2; alter tables: 0)
- apps/chat-app/db/chat-messaging/3001_chat_070_messages.sql (schema; 101 lines; create tables: 3; alter tables: 0)
- apps/chat-app/db/chat-messaging/3001_chat_080_routing.sql (schema; 53 lines; create tables: 2; alter tables: 0)
- apps/chat-app/db/chat-messaging/3001_chat_090_automation.sql (schema; 28 lines; create tables: 1; alter tables: 0)
- apps/chat-app/db/chat-messaging/3001_chat_100_templates_tags.sql (schema; 79 lines; create tables: 3; alter tables: 1)
- apps/chat-app/db/chat-messaging/3001_chat_110_compliance_integrations.sql (schema; 57 lines; create tables: 2; alter tables: 0)
- apps/chat-app/db/chat-messaging/3001_chat_120_outreach_identity_orchestration.sql (schema; 257 lines; create tables: 10; alter tables: 0)
- apps/chat-app/db/chat-messaging/3001_chat_121_outreach_identity_orchestration_rls.sql (schema; 130 lines; create tables: 0; alter tables: 10)
- apps/chat-app/db/chat-messaging/3001_chat_999_views.sql (combined pack; 40 lines; create tables: 0; alter tables: 0)
- apps/chat-app/db/chat-messaging/3001_chat_inbox-os-schema-pack.sql (combined pack; 30 lines; create tables: 0; alter tables: 0)

### apps/chat-app/db/postgres-schema (17)

- apps/chat-app/db/postgres-schema/3001_chat_000_extensions.sql (extension bootstrap; 2 lines; create tables: 0; alter tables: 0)
- apps/chat-app/db/postgres-schema/3001_chat_001_shared.sql (schema; 133 lines; create tables: 0; alter tables: 0)
- apps/chat-app/db/postgres-schema/3001_chat_030_channels.sql (schema; 123 lines; create tables: 5; alter tables: 0)
- apps/chat-app/db/postgres-schema/3001_chat_040_inbox.sql (schema; 9 lines; create tables: 0; alter tables: 0)
- apps/chat-app/db/postgres-schema/3001_chat_050_crm.sql (schema; 58 lines; create tables: 2; alter tables: 0)
- apps/chat-app/db/postgres-schema/3001_chat_055_chat_directory.sql (schema; 306 lines; create tables: 9; alter tables: 8)
- apps/chat-app/db/postgres-schema/3001_chat_060_conversations.sql (schema; 75 lines; create tables: 2; alter tables: 0)
- apps/chat-app/db/postgres-schema/3001_chat_070_messages.sql (schema; 101 lines; create tables: 3; alter tables: 0)
- apps/chat-app/db/postgres-schema/3001_chat_080_routing.sql (schema; 53 lines; create tables: 2; alter tables: 0)
- apps/chat-app/db/postgres-schema/3001_chat_090_automation.sql (schema; 28 lines; create tables: 1; alter tables: 0)
- apps/chat-app/db/postgres-schema/3001_chat_100_templates_tags.sql (schema; 79 lines; create tables: 3; alter tables: 1)
- apps/chat-app/db/postgres-schema/3001_chat_110_compliance_integrations.sql (schema; 57 lines; create tables: 2; alter tables: 0)
- apps/chat-app/db/postgres-schema/3001_chat_120_outreach_identity_orchestration.sql (schema; 257 lines; create tables: 10; alter tables: 0)
- apps/chat-app/db/postgres-schema/3001_chat_121_outreach_identity_orchestration_rls.sql (schema; 130 lines; create tables: 0; alter tables: 10)
- apps/chat-app/db/postgres-schema/3001_chat_999_chat-app-schema-pack.sql (combined pack; 1484 lines; create tables: 39; alter tables: 19)
- apps/chat-app/db/postgres-schema/3001_chat_999_views.sql (combined pack; 40 lines; create tables: 0; alter tables: 0)
- apps/chat-app/db/postgres-schema/3001_chat_inbox-os-schema-pack.sql (combined pack; 28 lines; create tables: 0; alter tables: 0)

### apps/creative-app/db/postgres-schema (6)

- apps/creative-app/db/postgres-schema/3005_creative_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- apps/creative-app/db/postgres-schema/3005_creative_010_creative_core.sql (schema; 1151 lines; create tables: 44; alter tables: 0)
- apps/creative-app/db/postgres-schema/3005_creative_015_creative_template_expansion.sql (schema; 60 lines; create tables: 0; alter tables: 5)
- apps/creative-app/db/postgres-schema/3005_creative_016_creative_landing_page_projects.sql (schema; 32 lines; create tables: 1; alter tables: 0)
- apps/creative-app/db/postgres-schema/3005_creative_020_creative_airtable_metadata.sql (schema; 14795 lines; create tables: 2; alter tables: 0)
- apps/creative-app/db/postgres-schema/3005_creative_999_creative-schema-pack.sql (combined pack; 16054 lines; create tables: 47; alter tables: 5)

### apps/crm-app/db/postgres-schema (11)

- apps/crm-app/db/postgres-schema/3002_crm_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- apps/crm-app/db/postgres-schema/3002_crm_010_crm_core.sql (schema; 1827 lines; create tables: 60; alter tables: 0)
- apps/crm-app/db/postgres-schema/3002_crm_015_crm_document_runtime.sql (schema; 128 lines; create tables: 3; alter tables: 0)
- apps/crm-app/db/postgres-schema/3002_crm_017_crm_contact_enrichment_runtime.sql (schema; 60 lines; create tables: 1; alter tables: 0)
- apps/crm-app/db/postgres-schema/3002_crm_018_crm_property_enrichment_runtime.sql (schema; 60 lines; create tables: 1; alter tables: 0)
- apps/crm-app/db/postgres-schema/3002_crm_019_crm_company_enrichment_runtime.sql (schema; 60 lines; create tables: 1; alter tables: 0)
- apps/crm-app/db/postgres-schema/3002_crm_020_crm_airtable_metadata.sql (schema; 42267 lines; create tables: 2; alter tables: 0)
- apps/crm-app/db/postgres-schema/3002_crm_021_crm_document_delivery_runtime.sql (schema; 52 lines; create tables: 1; alter tables: 0)
- apps/crm-app/db/postgres-schema/3002_crm_022_crm_document_completion_runtime.sql (schema; 45 lines; create tables: 1; alter tables: 0)
- apps/crm-app/db/postgres-schema/3002_crm_023_crm_saved_view_ownership.sql (schema; 51 lines; create tables: 0; alter tables: 1)
- apps/crm-app/db/postgres-schema/3002_crm_999_crm-schema-pack.sql (combined pack; 44576 lines; create tables: 70; alter tables: 1)

### apps/customer-success-app/schema_customer-success/postgres (3)

- apps/customer-success-app/schema_customer-success/postgres/3007_success_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- apps/customer-success-app/schema_customer-success/postgres/3007_success_010_customer_success_core.sql (schema; 108 lines; create tables: 7; alter tables: 0)
- apps/customer-success-app/schema_customer-success/postgres/3007_success_999_customer-success-schema-pack.sql (combined pack; 114 lines; create tables: 7; alter tables: 0)

### apps/desktop/src/database/migrations (1)

- apps/desktop/src/database/migrations/0000_initial.sql (Flyway migration; 289 lines; create tables: 18; alter tables: 0)

### apps/finance-app/db/airtable-raw-postgres (5)

- apps/finance-app/db/airtable-raw-postgres/3004_finance_000_create_database.sql (database bootstrap; 6 lines; create tables: 0; alter tables: 0)
- apps/finance-app/db/airtable-raw-postgres/3004_finance_010_finance_airtable_metadata.sql (schema; 13672 lines; create tables: 2; alter tables: 0)
- apps/finance-app/db/airtable-raw-postgres/3004_finance_020_finance_airtable_tables.sql (schema; 549 lines; create tables: 13; alter tables: 0)
- apps/finance-app/db/airtable-raw-postgres/3004_finance_030_finance_airtable_records.sql (schema; 25265 lines; create tables: 0; alter tables: 0)
- apps/finance-app/db/airtable-raw-postgres/3004_finance_999_finance-airtable-raw-pack.sql (combined pack; 39495 lines; create tables: 15; alter tables: 0)

### apps/finance-app/db/postgres-schema (17)

- apps/finance-app/db/postgres-schema/3004_finance_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_010_finance_core.sql (schema; 386 lines; create tables: 16; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_020_finance_workflows.sql (schema; 120 lines; create tables: 3; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_030_finance_snapshot_lineage.sql (schema; 44 lines; create tables: 0; alter tables: 2)
- apps/finance-app/db/postgres-schema/3004_finance_040_finance_card_program.sql (schema; 318 lines; create tables: 8; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_040_finance_personal_taxes.sql (schema; 234 lines; create tables: 8; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_050_finance_accounting_core.sql (schema; 175 lines; create tables: 3; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_060_finance_close_core.sql (schema; 206 lines; create tables: 5; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_070_finance_adjustment_workflows.sql (schema; 158 lines; create tables: 3; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_080_finance_bank_reconciliation.sql (schema; 178 lines; create tables: 3; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_090_finance_multi_entity_intercompany.sql (schema; 266 lines; create tables: 5; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_100_finance_financial_statements.sql (schema; 142 lines; create tables: 3; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_110_finance_budget_versions.sql (schema; 103 lines; create tables: 3; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_120_finance_forecast_assumptions.sql (schema; 111 lines; create tables: 2; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_130_finance_merchant_domain.sql (schema; 190 lines; create tables: 5; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_140_finance_payfac_money_movement.sql (schema; 392 lines; create tables: 9; alter tables: 0)
- apps/finance-app/db/postgres-schema/3004_finance_999_finance-schema-pack.sql (combined pack; 3061 lines; create tables: 76; alter tables: 2)

### apps/legal-app/schema_legal/postgres (5)

- apps/legal-app/schema_legal/postgres/3008_legal_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- apps/legal-app/schema_legal/postgres/3008_legal_010_legal_core.sql (schema; 578 lines; create tables: 19; alter tables: 0)
- apps/legal-app/schema_legal/postgres/3008_legal_020_legal_indexes.sql (schema; 105 lines; create tables: 0; alter tables: 0)
- apps/legal-app/schema_legal/postgres/3008_legal_030_legal_bootstrap_seed.sql (seed; 1257 lines; create tables: 0; alter tables: 0)
- apps/legal-app/schema_legal/postgres/3008_legal_999_legal-schema-pack.sql (combined pack; 690 lines; create tables: 19; alter tables: 0)

### apps/product-app/schema_product/postgres (5)

- apps/product-app/schema_product/postgres/3006_product_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- apps/product-app/schema_product/postgres/3006_product_010_product_core.sql (schema; 176 lines; create tables: 14; alter tables: 0)
- apps/product-app/schema_product/postgres/3006_product_020_product_local_seed.sql (seed; 436 lines; create tables: 0; alter tables: 0)
- apps/product-app/schema_product/postgres/3006_product_030_product_erp_supply_chain.sql (schema; 423 lines; create tables: 29; alter tables: 0)
- apps/product-app/schema_product/postgres/3006_product_999_product-schema-pack.sql (combined pack; 607 lines; create tables: 43; alter tables: 0)

### apps/product-app/scripts (1)

- apps/product-app/scripts/golden-scenario-inventory.sql (schema; 353 lines; create tables: 0; alter tables: 0)

### apps/project-management-app/db/postgres-schema (12)

- apps/project-management-app/db/postgres-schema/3003_projects_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- apps/project-management-app/db/postgres-schema/3003_projects_010_projects_state_core.sql (schema; 32 lines; create tables: 1; alter tables: 0)
- apps/project-management-app/db/postgres-schema/3003_projects_020_projects_state_workspace_scope.sql (schema; 45 lines; create tables: 0; alter tables: 2)
- apps/project-management-app/db/postgres-schema/3003_projects_030_projects_state_workspace_backfill.sql (schema; 39 lines; create tables: 0; alter tables: 0)
- apps/project-management-app/db/postgres-schema/3003_projects_110_personal_airtable_metadata.sql (schema; 2204 lines; create tables: 2; alter tables: 0)
- apps/project-management-app/db/postgres-schema/3003_projects_120_personal_airtable_tasks.sql (schema; 85 lines; create tables: 1; alter tables: 0)
- apps/project-management-app/db/postgres-schema/3003_projects_130_scrolls_markdown_documents.sql (schema; 52 lines; create tables: 1; alter tables: 0)
- apps/project-management-app/db/postgres-schema/3003_projects_140_collaboration_foundation.sql (schema; 1181 lines; create tables: 33; alter tables: 1)
- apps/project-management-app/db/postgres-schema/3003_projects_150_recurring_tasks_and_templates.sql (schema; 356 lines; create tables: 5; alter tables: 5)
- apps/project-management-app/db/postgres-schema/3003_projects_160_saved_views.sql (schema; 106 lines; create tables: 1; alter tables: 1)
- apps/project-management-app/db/postgres-schema/3003_projects_170_attachment_asset_metadata.sql (schema; 85 lines; create tables: 0; alter tables: 5)
- apps/project-management-app/db/postgres-schema/3003_projects_999_project-management-schema-pack.sql (combined pack; 4213 lines; create tables: 44; alter tables: 14)

### apps/project-management-app/src/app/drizzle (3)

- apps/project-management-app/src/app/drizzle/0000_warm_clint_barton.sql (Drizzle migration; 247 lines; create tables: 12; alter tables: 16)
- apps/project-management-app/src/app/drizzle/0001_foamy_piledriver.sql (Drizzle migration; 260 lines; create tables: 15; alter tables: 27)
- apps/project-management-app/src/app/drizzle/0002_worthless_norman_osborn.sql (Drizzle migration; 3 lines; create tables: 0; alter tables: 3)

### apps/tech-app/db/schema_tech/postgres (3)

- apps/tech-app/db/schema_tech/postgres/3009_tech_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- apps/tech-app/db/schema_tech/postgres/3009_tech_010_tech_core.sql (schema; 152 lines; create tables: 14; alter tables: 0)
- apps/tech-app/db/schema_tech/postgres/3009_tech_999_tech-schema-pack.sql (combined pack; 158 lines; create tables: 14; alter tables: 0)

### libraries/artifacts/schema-packs/chat/postgres (17)

- libraries/artifacts/schema-packs/chat/postgres/3001_chat_000_extensions.sql (extension bootstrap; 2 lines; create tables: 0; alter tables: 0)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_001_shared.sql (schema; 133 lines; create tables: 0; alter tables: 0)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_030_channels.sql (schema; 123 lines; create tables: 5; alter tables: 0)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_040_inbox.sql (schema; 9 lines; create tables: 0; alter tables: 0)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_050_crm.sql (schema; 58 lines; create tables: 2; alter tables: 0)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_055_chat_directory.sql (schema; 306 lines; create tables: 9; alter tables: 8)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_060_conversations.sql (schema; 75 lines; create tables: 2; alter tables: 0)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_070_messages.sql (schema; 101 lines; create tables: 3; alter tables: 0)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_080_routing.sql (schema; 53 lines; create tables: 2; alter tables: 0)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_090_automation.sql (schema; 28 lines; create tables: 1; alter tables: 0)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_100_templates_tags.sql (schema; 79 lines; create tables: 3; alter tables: 1)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_110_compliance_integrations.sql (schema; 57 lines; create tables: 2; alter tables: 0)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_120_outreach_identity_orchestration.sql (schema; 257 lines; create tables: 10; alter tables: 0)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_121_outreach_identity_orchestration_rls.sql (schema; 130 lines; create tables: 0; alter tables: 10)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_999_chat-app-schema-pack.sql (combined pack; 1484 lines; create tables: 39; alter tables: 19)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_999_views.sql (combined pack; 40 lines; create tables: 0; alter tables: 0)
- libraries/artifacts/schema-packs/chat/postgres/3001_chat_inbox-os-schema-pack.sql (combined pack; 28 lines; create tables: 0; alter tables: 0)

### libraries/artifacts/schema-packs/creative/postgres (6)

- libraries/artifacts/schema-packs/creative/postgres/3005_creative_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- libraries/artifacts/schema-packs/creative/postgres/3005_creative_010_creative_core.sql (schema; 1151 lines; create tables: 44; alter tables: 0)
- libraries/artifacts/schema-packs/creative/postgres/3005_creative_015_creative_template_expansion.sql (schema; 60 lines; create tables: 0; alter tables: 5)
- libraries/artifacts/schema-packs/creative/postgres/3005_creative_016_creative_landing_page_projects.sql (schema; 32 lines; create tables: 1; alter tables: 0)
- libraries/artifacts/schema-packs/creative/postgres/3005_creative_020_creative_airtable_metadata.sql (schema; 14795 lines; create tables: 2; alter tables: 0)
- libraries/artifacts/schema-packs/creative/postgres/3005_creative_999_creative-schema-pack.sql (combined pack; 16054 lines; create tables: 47; alter tables: 5)

### libraries/artifacts/schema-packs/crm/postgres (11)

- libraries/artifacts/schema-packs/crm/postgres/3002_crm_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- libraries/artifacts/schema-packs/crm/postgres/3002_crm_010_crm_core.sql (schema; 1827 lines; create tables: 60; alter tables: 0)
- libraries/artifacts/schema-packs/crm/postgres/3002_crm_015_crm_document_runtime.sql (schema; 128 lines; create tables: 3; alter tables: 0)
- libraries/artifacts/schema-packs/crm/postgres/3002_crm_017_crm_contact_enrichment_runtime.sql (schema; 60 lines; create tables: 1; alter tables: 0)
- libraries/artifacts/schema-packs/crm/postgres/3002_crm_018_crm_property_enrichment_runtime.sql (schema; 60 lines; create tables: 1; alter tables: 0)
- libraries/artifacts/schema-packs/crm/postgres/3002_crm_019_crm_company_enrichment_runtime.sql (schema; 60 lines; create tables: 1; alter tables: 0)
- libraries/artifacts/schema-packs/crm/postgres/3002_crm_020_crm_airtable_metadata.sql (schema; 42267 lines; create tables: 2; alter tables: 0)
- libraries/artifacts/schema-packs/crm/postgres/3002_crm_021_crm_document_delivery_runtime.sql (schema; 52 lines; create tables: 1; alter tables: 0)
- libraries/artifacts/schema-packs/crm/postgres/3002_crm_022_crm_document_completion_runtime.sql (schema; 45 lines; create tables: 1; alter tables: 0)
- libraries/artifacts/schema-packs/crm/postgres/3002_crm_023_crm_saved_view_ownership.sql (schema; 51 lines; create tables: 0; alter tables: 1)
- libraries/artifacts/schema-packs/crm/postgres/3002_crm_999_crm-schema-pack.sql (combined pack; 44576 lines; create tables: 70; alter tables: 1)

### libraries/artifacts/schema-packs/finance/airtable-raw (5)

- libraries/artifacts/schema-packs/finance/airtable-raw/3004_finance_000_create_database.sql (database bootstrap; 6 lines; create tables: 0; alter tables: 0)
- libraries/artifacts/schema-packs/finance/airtable-raw/3004_finance_010_finance_airtable_metadata.sql (schema; 13672 lines; create tables: 2; alter tables: 0)
- libraries/artifacts/schema-packs/finance/airtable-raw/3004_finance_020_finance_airtable_tables.sql (schema; 549 lines; create tables: 13; alter tables: 0)
- libraries/artifacts/schema-packs/finance/airtable-raw/3004_finance_030_finance_airtable_records.sql (schema; 25265 lines; create tables: 0; alter tables: 0)
- libraries/artifacts/schema-packs/finance/airtable-raw/3004_finance_999_finance-airtable-raw-pack.sql (combined pack; 39495 lines; create tables: 15; alter tables: 0)

### libraries/artifacts/schema-packs/finance/postgres (17)

- libraries/artifacts/schema-packs/finance/postgres/3004_finance_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_010_finance_core.sql (schema; 386 lines; create tables: 16; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_020_finance_workflows.sql (schema; 120 lines; create tables: 3; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_030_finance_snapshot_lineage.sql (schema; 44 lines; create tables: 0; alter tables: 2)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_040_finance_card_program.sql (schema; 318 lines; create tables: 8; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_040_finance_personal_taxes.sql (schema; 234 lines; create tables: 8; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_050_finance_accounting_core.sql (schema; 175 lines; create tables: 3; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_060_finance_close_core.sql (schema; 206 lines; create tables: 5; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_070_finance_adjustment_workflows.sql (schema; 158 lines; create tables: 3; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_080_finance_bank_reconciliation.sql (schema; 178 lines; create tables: 3; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_090_finance_multi_entity_intercompany.sql (schema; 266 lines; create tables: 5; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_100_finance_financial_statements.sql (schema; 142 lines; create tables: 3; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_110_finance_budget_versions.sql (schema; 103 lines; create tables: 3; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_120_finance_forecast_assumptions.sql (schema; 111 lines; create tables: 2; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_130_finance_merchant_domain.sql (schema; 190 lines; create tables: 5; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_140_finance_payfac_money_movement.sql (schema; 392 lines; create tables: 9; alter tables: 0)
- libraries/artifacts/schema-packs/finance/postgres/3004_finance_999_finance-schema-pack.sql (combined pack; 3061 lines; create tables: 76; alter tables: 2)

### libraries/artifacts/schema-packs/platform/postgres (7)

- libraries/artifacts/schema-packs/platform/postgres/3000_shell_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- libraries/artifacts/schema-packs/platform/postgres/3000_shell_010_auth_core.sql (schema; 91 lines; create tables: 4; alter tables: 0)
- libraries/artifacts/schema-packs/platform/postgres/3000_shell_020_tenancy_access.sql (schema; 106 lines; create tables: 4; alter tables: 3)
- libraries/artifacts/schema-packs/platform/postgres/3000_shell_030_org_admin_invites.sql (schema; 58 lines; create tables: 2; alter tables: 0)
- libraries/artifacts/schema-packs/platform/postgres/3000_shell_060_agency_hierarchy.sql (schema; 80 lines; create tables: 2; alter tables: 2)
- libraries/artifacts/schema-packs/platform/postgres/3000_shell_061_agency_invites.sql (schema; 86 lines; create tables: 1; alter tables: 1)
- libraries/artifacts/schema-packs/platform/postgres/3000_shell_999_platform-schema-pack.sql (combined pack; 439 lines; create tables: 13; alter tables: 6)

### libraries/artifacts/schema-packs/projects/postgres-transition (12)

- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_000_extensions.sql (extension bootstrap; 3 lines; create tables: 0; alter tables: 0)
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_010_projects_state_core.sql (schema; 32 lines; create tables: 1; alter tables: 0)
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_020_projects_state_workspace_scope.sql (schema; 45 lines; create tables: 0; alter tables: 2)
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_030_projects_state_workspace_backfill.sql (schema; 39 lines; create tables: 0; alter tables: 0)
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_110_personal_airtable_metadata.sql (schema; 2204 lines; create tables: 2; alter tables: 0)
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_120_personal_airtable_tasks.sql (schema; 85 lines; create tables: 1; alter tables: 0)
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_130_scrolls_markdown_documents.sql (schema; 52 lines; create tables: 1; alter tables: 0)
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_140_collaboration_foundation.sql (schema; 1181 lines; create tables: 33; alter tables: 1)
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_150_recurring_tasks_and_templates.sql (schema; 356 lines; create tables: 5; alter tables: 5)
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_160_saved_views.sql (schema; 106 lines; create tables: 1; alter tables: 1)
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_170_attachment_asset_metadata.sql (schema; 85 lines; create tables: 0; alter tables: 5)
- libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_999_project-management-schema-pack.sql (combined pack; 4213 lines; create tables: 44; alter tables: 14)

### services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm (14)

- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm/V107__add_lead_caravan_inquiries.sql (Flyway migration; 23 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm/V145__add_lead_caravan_inquiry_qualification.sql (Flyway migration; 6 lines; create tables: 0; alter tables: 1)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm/V147__add_lead_caravan_payments.sql (Flyway migration; 46 lines; create tables: 2; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm/V172__seed_lead_caravan_tenant.sql (Flyway migration; 26 lines; create tables: 0; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm/V181__add_lead_caravan_booking_niche_fields.sql (Flyway migration; 29 lines; create tables: 0; alter tables: 1)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm/V182__seed_lead_caravan_solar_niche.sql (Flyway migration; 89 lines; create tables: 0; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm/V184__allow_lead_caravan_digital_payment_kind.sql (Flyway migration; 13 lines; create tables: 0; alter tables: 2)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm/V187__promote_benjilee_crm_permissions_admin.sql (Flyway migration; 33 lines; create tables: 0; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm/V219__add_lead_caravan_bookings.sql (Flyway migration; 49 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm/V220__add_booking_tenant_dimension.sql (Flyway migration; 33 lines; create tables: 0; alter tables: 1)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm/V246__add_lead_caravan_refunds.sql (Flyway migration; 32 lines; create tables: 1; alter tables: 1)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm/V247__generalize_lead_caravan_payment_providers.sql (Flyway migration; 31 lines; create tables: 0; alter tables: 3)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm/V267__add_lead_caravan_job_applications.sql (Flyway migration; 34 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/crm/V272__add_booking_schedule_config.sql (Flyway migration; 114 lines; create tables: 2; alter tables: 0)

### services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success (13)

- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/V100__add_customer_success_lifecycle_tables.sql (Flyway migration; 126 lines; create tables: 7; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/V207__add_customer_success_escalations.sql (Flyway migration; 22 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/V208__add_customer_success_qbrs.sql (Flyway migration; 20 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/V209__add_customer_success_portal_workspace_fields.sql (Flyway migration; 13 lines; create tables: 0; alter tables: 1)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/V210__add_customer_success_ownership_events.sql (Flyway migration; 15 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/V211__add_customer_success_lifecycle_reason_fields.sql (Flyway migration; 3 lines; create tables: 0; alter tables: 2)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/V212__add_customer_success_renewal_stage_events.sql (Flyway migration; 16 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/V213__add_customer_success_feedback.sql (Flyway migration; 15 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/V214__add_customer_success_portal_publish_events.sql (Flyway migration; 14 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/V215__add_customer_success_qbr_action_items.sql (Flyway migration; 15 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/V216__add_customer_success_onboarding_templates.sql (Flyway migration; 13 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/V217__add_customer_success_audit_events.sql (Flyway migration; 13 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/V242__add_customer_success_search_fts_indexes.sql (Flyway migration; 39 lines; create tables: 0; alter tables: 0)

### services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance (23)

- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V101__add_finance_snapshot_lineage.sql (Flyway migration; 40 lines; create tables: 0; alter tables: 2)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V115__add_finance_personal_tax_tables.sql (Flyway migration; 249 lines; create tables: 6; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V116__create_finance_card_program_tables.sql (Flyway migration; 318 lines; create tables: 8; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V117__add_finance_tax_payments.sql (Flyway migration; 38 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V118__add_finance_tax_audit_events.sql (Flyway migration; 32 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V119__add_finance_card_authorization_events.sql (Flyway migration; 45 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V120__repair_finance_card_transaction_reconciliation_columns.sql (Flyway migration; 63 lines; create tables: 0; alter tables: 5)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V128__add_finance_card_fk_indexes.sql (Flyway migration; 17 lines; create tables: 0; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V188__add_finance_accounting_core.sql (Flyway migration; 171 lines; create tables: 3; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V192__add_finance_bank_reconciliation.sql (Flyway migration; 174 lines; create tables: 3; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V193__add_finance_close_core.sql (Flyway migration; 202 lines; create tables: 5; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V194__add_finance_adjustment_workflows.sql (Flyway migration; 154 lines; create tables: 3; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V199__add_finance_multi_entity_intercompany.sql (Flyway migration; 262 lines; create tables: 5; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V200__add_finance_financial_statements.sql (Flyway migration; 138 lines; create tables: 3; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V201__add_finance_budget_versions.sql (Flyway migration; 99 lines; create tables: 3; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V206__add_finance_forecast_assumptions.sql (Flyway migration; 107 lines; create tables: 2; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V235__add_finance_merchant_domain.sql (Flyway migration; 186 lines; create tables: 5; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V236__add_finance_payfac_money_movement.sql (Flyway migration; 388 lines; create tables: 9; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V240__add_finance_search_fts_indexes.sql (Flyway migration; 26 lines; create tables: 0; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V244__add_finance_merchant_risk_alerts.sql (Flyway migration; 74 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V248__add_finance_transaction_provider.sql (Flyway migration; 13 lines; create tables: 0; alter tables: 1)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V250__add_finance_planning_scenarios_and_variance.sql (Flyway migration; 130 lines; create tables: 2; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/finance/V251__add_finance_settlement_reconciliation.sql (Flyway migration; 101 lines; create tables: 2; alter tables: 0)

### services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform (13)

- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V102__add_company_settings_feature_flags_json.sql (Flyway migration; 3 lines; create tables: 0; alter tables: 1)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V103__add_profile_onboarding_progress.sql (Flyway migration; 6 lines; create tables: 0; alter tables: 1)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V106__add_auth_public_throttle_buckets.sql (Flyway migration; 19 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V130__exempt_identity_tables_from_rls.sql (Flyway migration; 64 lines; create tables: 0; alter tables: 1)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V161__add_phone_verification.sql (Flyway migration; 62 lines; create tables: 1; alter tables: 2)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V183__add_front_end_template_examples.sql (Flyway migration; 73 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V221__seed_bookwithbenji_tenant.sql (Flyway migration; 28 lines; create tables: 0; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V234__add_email_change_tokens.sql (Flyway migration; 54 lines; create tables: 1; alter tables: 1)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V245__add_user_settings_feature_flags_json.sql (Flyway migration; 73 lines; create tables: 1; alter tables: 1)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V249__add_site_payment_provider_settings.sql (Flyway migration; 21 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V252__create_lead_caravan_site_content.sql (Flyway migration; 31 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V95__harden_app_shell_user_runtime_indexes.sql (Flyway migration; 26 lines; create tables: 0; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/platform/V99__add_client_dns_and_email_domains.sql (Flyway migration; 68 lines; create tables: 1; alter tables: 1)

### services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/product (4)

- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/product/V113__create_product_runtime_tables.sql (Flyway migration; 271 lines; create tables: 14; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/product/V136__create_product_seasonal_offers_table.sql (Flyway migration; 44 lines; create tables: 1; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/product/V180__add_product_erp_supply_chain_tables.sql (Flyway migration; 792 lines; create tables: 29; alter tables: 29)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/product/V241__add_product_search_fts_indexes.sql (Flyway migration; 30 lines; create tables: 0; alter tables: 0)

### services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/shared (1)

- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/shared/V146__enable_rls_for_tech_and_product_tables.sql (Flyway migration; 59 lines; create tables: 0; alter tables: 4)

### services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/tech (2)

- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/tech/V114__create_tech_runtime_tables.sql (Flyway migration; 194 lines; create tables: 14; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/tech/V126__create_tech_server_registry.sql (Flyway migration; 82 lines; create tables: 3; alter tables: 0)

### services/App-Shell/app-shell/src/main/resources/db/app-shell/seed (2)

- services/App-Shell/app-shell/src/main/resources/db/app-shell/seed/finance-card-program-seed.sql (seed; 574 lines; create tables: 0; alter tables: 0)
- services/App-Shell/app-shell/src/main/resources/db/app-shell/seed/tech-runtime-seed.sql (seed; 125 lines; create tables: 0; alter tables: 0)

### services/App-Shell/model-management/generated-airtable/intake/appbase123-tblcontacts123-viwgrid123/sql (2)

- services/App-Shell/model-management/generated-airtable/intake/appbase123-tblcontacts123-viwgrid123/sql/000_airtable_source.sql (schema; 52 lines; create tables: 1; alter tables: 0)
- services/App-Shell/model-management/generated-airtable/intake/appbase123-tblcontacts123-viwgrid123/sql/010_airtable_schema.sql (schema; 4 lines; create tables: 1; alter tables: 0)

### services/App-Shell/scripts/repo (1)

- services/App-Shell/scripts/repo/search-platform-fts-proof.sql (schema; 264 lines; create tables: 0; alter tables: 0)

### services/chat/chat-gateway/src/main/resources/db/migration/chat (26)

- services/chat/chat-gateway/src/main/resources/db/migration/chat/V104__allow_multi_channel_contact_chats.sql (Flyway migration; 15 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V10__add_chat_attachment_objects.sql (Flyway migration; 17 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V11__add_chat_message_delivery_state.sql (Flyway migration; 12 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V122__add_chat_conversation_control_actions.sql (Flyway migration; 73 lines; create tables: 2; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V123__extend_chat_conversation_control_runtime_proof.sql (Flyway migration; 48 lines; create tables: 1; alter tables: 4)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V12__add_internal_direct_chats.sql (Flyway migration; 30 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V13__add_chat_integration_management.sql (Flyway migration; 72 lines; create tables: 4; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V148__create_messaging_asset_bridge_links.sql (Flyway migration; 382 lines; create tables: 4; alter tables: 4)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V149__harden_inbox_os_message_authority.sql (Flyway migration; 192 lines; create tables: 0; alter tables: 5)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V14__link_chat_message_attachments_to_objects.sql (Flyway migration; 7 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V19__add_chat_integration_credentials.sql (Flyway migration; 21 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V34__scope_chat_integration_credentials.sql (Flyway migration; 40 lines; create tables: 0; alter tables: 7)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V47__harden_sync_run_scope_and_chat_search.sql (Flyway migration; 33 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V4__create_ably_chat_tables.sql (Flyway migration; 129 lines; create tables: 4; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V5__add_twilio_chat_integration.sql (Flyway migration; 19 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V69__create_chat_app_inbox_os_schema.sql (Flyway migration; 1148 lines; create tables: 33; alter tables: 9)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V76__add_chat_attachment_public_token_lifecycle.sql (Flyway migration; 16 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V77__hash_chat_attachment_public_tokens.sql (Flyway migration; 10 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V7__add_chat_conversation_state.sql (Flyway migration; 27 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V85__scope_chat_rooms_to_workspaces.sql (Flyway migration; 52 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V86__add_chat_notifications.sql (Flyway migration; 40 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V87__add_chat_push_subscriptions.sql (Flyway migration; 29 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V88__add_chat_notification_delivery_attempts.sql (Flyway migration; 35 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V89__add_chat_message_comments.sql (Flyway migration; 39 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V97__add_chat_rbac_and_manager_overrides.sql (Flyway migration; 179 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/chat/V9__add_chat_message_attachments.sql (Flyway migration; 15 lines; create tables: 1; alter tables: 0)

### services/chat/chat-gateway/src/main/resources/db/migration/creative (18)

- services/chat/chat-gateway/src/main/resources/db/migration/creative/V108__add_creative_landing_page_projects.sql (Flyway migration; 30 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V163__create_creative_video_editor_tables.sql (Flyway migration; 174 lines; create tables: 3; alter tables: 3)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V164__create_creative_ai_generation_jobs.sql (Flyway migration; 102 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V165__create_creative_ai_workflows.sql (Flyway migration; 37 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V166__extend_creative_ai_generation_operations.sql (Flyway migration; 20 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V167__harden_creative_ai_workflows_rls.sql (Flyway migration; 16 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V224__create_creative_live_platforms.sql (Flyway migration; 54 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V225__create_creative_live_accounts.sql (Flyway migration; 75 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V226__create_creative_live_events.sql (Flyway migration; 70 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V227__create_creative_live_destinations.sql (Flyway migration; 77 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V228__create_creative_live_stream_jobs.sql (Flyway migration; 72 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V229__create_creative_live_chat_messages.sql (Flyway migration; 57 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V230__create_creative_live_metrics_snapshots.sql (Flyway migration; 59 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V233__create_visitor_fingerprint_demo_snapshots.sql (Flyway migration; 44 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V42__create_creative_schema.sql (Flyway migration; 1147 lines; create tables: 44; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V56__expand_creative_content_templates.sql (Flyway migration; 56 lines; create tables: 0; alter tables: 5)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V62__add_creative_write_workflow_tables.sql (Flyway migration; 93 lines; create tables: 4; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/creative/V98__add_creative_landing_page_projects.sql (Flyway migration; 30 lines; create tables: 1; alter tables: 0)

### services/chat/chat-gateway/src/main/resources/db/migration/crm (32)

- services/chat/chat-gateway/src/main/resources/db/migration/crm/V133__add_crm_notes_and_tasks.sql (Flyway migration; 99 lines; create tables: 2; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V134__add_crm_offer_checkout_routing.sql (Flyway migration; 15 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V135__add_email_sent_activity_type.sql (Flyway migration; 31 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V158__add_crm_sending_domains.sql (Flyway migration; 48 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V159__create_email_sending_tables.sql (Flyway migration; 372 lines; create tables: 8; alter tables: 8)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V160__add_email_event_provider_identity.sql (Flyway migration; 11 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V171__add_crm_pipeline_forecasting.sql (Flyway migration; 256 lines; create tables: 5; alter tables: 4)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V191__add_crm_sales_leaderboards.sql (Flyway migration; 189 lines; create tables: 3; alter tables: 3)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V204__extend_crm_sales_leaderboard_visibility.sql (Flyway migration; 11 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V218__add_meeting_booked_activity_type.sql (Flyway migration; 38 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V222__add_crm_document_signing_deliveries.sql (Flyway migration; 48 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V223__add_crm_document_signing_completions.sql (Flyway migration; 41 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V231__add_crm_customer_invoices.sql (Flyway migration; 121 lines; create tables: 3; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V232__add_crm_ui_backed_fields.sql (Flyway migration; 46 lines; create tables: 0; alter tables: 5)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V237__add_crm_search_fts_indexes.sql (Flyway migration; 30 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V258__seed_crm_competitor_research_enrichment_provider.sql (Flyway migration; 17 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V266__harden_crm_saved_view_ownership.sql (Flyway migration; 47 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V33__create_crm_schema.sql (Flyway migration; 1823 lines; create tables: 60; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V49__add_company_settings_points_of_contact.sql (Flyway migration; 8 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V51__add_crm_document_runtime_tables.sql (Flyway migration; 124 lines; create tables: 3; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V52__add_mailgun_event_runtime_tables.sql (Flyway migration; 22 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V53__add_crm_contact_enrichment_runtime_tables.sql (Flyway migration; 56 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V54__add_crm_property_enrichment_runtime_tables.sql (Flyway migration; 56 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V55__add_crm_company_enrichment_runtime_tables.sql (Flyway migration; 56 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V57__add_crm_form_submissions_and_company_custom_fields.sql (Flyway migration; 44 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V59__add_crm_webhook_runtime_tables.sql (Flyway migration; 93 lines; create tables: 2; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V66__add_lander_pixel_tracking.sql (Flyway migration; 92 lines; create tables: 1; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V67__harden_lander_pixel_privacy.sql (Flyway migration; 18 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V68__add_lander_pixel_identity_stitching.sql (Flyway migration; 8 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V70__refresh_crm_airtable_metadata_from_app_schema_pack.sql (Flyway migration; 42271 lines; create tables: 2; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V92__add_crm_automation_versions_and_runs.sql (Flyway migration; 48 lines; create tables: 2; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/crm/V94__add_company_niche_fields.sql (Flyway migration; 7 lines; create tables: 0; alter tables: 1)

### services/chat/chat-gateway/src/main/resources/db/migration/experience (5)

- services/chat/chat-gateway/src/main/resources/db/migration/experience/V253__create_experience_graph_definitions.sql (Flyway migration; 285 lines; create tables: 6; alter tables: 6)
- services/chat/chat-gateway/src/main/resources/db/migration/experience/V254__create_experience_telemetry.sql (Flyway migration; 404 lines; create tables: 9; alter tables: 9)
- services/chat/chat-gateway/src/main/resources/db/migration/experience/V255__create_experience_decisioning_reward.sql (Flyway migration; 225 lines; create tables: 5; alter tables: 5)
- services/chat/chat-gateway/src/main/resources/db/migration/experience/V256__create_experience_identity_consent.sql (Flyway migration; 109 lines; create tables: 2; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/experience/V257__create_site_tenant_map.sql (Flyway migration; 74 lines; create tables: 1; alter tables: 1)

### services/chat/chat-gateway/src/main/resources/db/migration/finance (2)

- services/chat/chat-gateway/src/main/resources/db/migration/finance/V30__create_finance_schema.sql (Flyway migration; 382 lines; create tables: 16; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/finance/V38__add_finance_workflows.sql (Flyway migration; 116 lines; create tables: 3; alter tables: 0)

### services/chat/chat-gateway/src/main/resources/db/migration/game (9)

- services/chat/chat-gateway/src/main/resources/db/migration/game/V152__create_game_economy_tables.sql (Flyway migration; 137 lines; create tables: 9; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/game/V153__enable_rls_for_game_economy_tables.sql (Flyway migration; 123 lines; create tables: 0; alter tables: 9)
- services/chat/chat-gateway/src/main/resources/db/migration/game/V154__create_game_session_persistence_tables.sql (Flyway migration; 45 lines; create tables: 2; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/game/V155__enable_rls_for_game_session_persistence_tables.sql (Flyway migration; 30 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/game/V156__create_game_asset_catalog_tables.sql (Flyway migration; 53 lines; create tables: 3; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/game/V157__enable_rls_for_game_asset_catalog_tables.sql (Flyway migration; 43 lines; create tables: 0; alter tables: 3)
- services/chat/chat-gateway/src/main/resources/db/migration/game/V162__add_game_system_org_and_manifest_function.sql (Flyway migration; 59 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/game/V270__create_game_titles_table.sql (Flyway migration; 39 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/game/V271__enable_rls_for_game_titles_table.sql (Flyway migration; 18 lines; create tables: 0; alter tables: 1)

### services/chat/chat-gateway/src/main/resources/db/migration/legal (9)

- services/chat/chat-gateway/src/main/resources/db/migration/legal/V112__create_legal_runtime_tables.sql (Flyway migration; 110 lines; create tables: 7; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/legal/V190__add_legal_operating_backbone.sql (Flyway migration; 118 lines; create tables: 2; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/legal/V195__add_legal_contract_handoff_state.sql (Flyway migration; 42 lines; create tables: 0; alter tables: 5)
- services/chat/chat-gateway/src/main/resources/db/migration/legal/V196__deepen_legal_compliance_ip_litigation.sql (Flyway migration; 65 lines; create tables: 0; alter tables: 5)
- services/chat/chat-gateway/src/main/resources/db/migration/legal/V197__add_legal_access_policy_fields.sql (Flyway migration; 89 lines; create tables: 0; alter tables: 18)
- services/chat/chat-gateway/src/main/resources/db/migration/legal/V198__add_legal_litigation_child_records.sql (Flyway migration; 92 lines; create tables: 4; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/legal/V203__add_legal_operations_records.sql (Flyway migration; 140 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/legal/V205__add_legal_contract_edit_collections.sql (Flyway migration; 254 lines; create tables: 5; alter tables: 5)
- services/chat/chat-gateway/src/main/resources/db/migration/legal/V243__add_legal_search_fts_indexes.sql (Flyway migration; 39 lines; create tables: 0; alter tables: 0)

### services/chat/chat-gateway/src/main/resources/db/migration/platform (39)

- services/chat/chat-gateway/src/main/resources/db/migration/platform/V109__add_auth_public_throttle_buckets.sql (Flyway migration; 19 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V129__add_recurring_billing_subscriptions.sql (Flyway migration; 133 lines; create tables: 3; alter tables: 5)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V15__allow_square_orders.sql (Flyway migration; 7 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V16__allow_authorizenet_orders.sql (Flyway migration; 7 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V173__add_agency_account_hierarchy.sql (Flyway migration; 76 lines; create tables: 2; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V174__exempt_agency_tables_from_rls.sql (Flyway migration; 46 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V177__add_agency_invites.sql (Flyway migration; 82 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V17__allow_sezzle_orders.sql (Flyway migration; 7 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V18__allow_paddle_orders.sql (Flyway migration; 7 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V1__initial_auth_schema.sql (Flyway migration; 86 lines; create tables: 4; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V20__extend_profile_for_settings.sql (Flyway migration; 5 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V21__add_user_preferences.sql (Flyway migration; 15 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V22__add_company_settings.sql (Flyway migration; 25 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V239__add_stripe_connect_merchant_orders.sql (Flyway migration; 38 lines; create tables: 0; alter tables: 3)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V23__add_organization_workspace_access.sql (Flyway migration; 102 lines; create tables: 4; alter tables: 3)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V24__scope_company_settings_to_organizations.sql (Flyway migration; 17 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V25__add_organization_admin_and_invites.sql (Flyway migration; 54 lines; create tables: 2; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V264__align_canonical_rbac_membership_grants.sql (Flyway migration; 142 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V27__add_session_security_metadata.sql (Flyway migration; 3 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V28__add_login_challenges.sql (Flyway migration; 20 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V29__add_organization_billing_settings.sql (Flyway migration; 35 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V2__create_orders_table.sql (Flyway migration; 58 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V31__add_organization_billing_invoices.sql (Flyway migration; 44 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V32__add_billing_provider_enrichment.sql (Flyway migration; 16 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V35__add_profile_onboarding_status.sql (Flyway migration; 18 lines; create tables: 0; alter tables: 3)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V36__add_profile_onboarding_workspace.sql (Flyway migration; 7 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V37__add_profile_onboarding_activity_log.sql (Flyway migration; 15 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V41__harden_auth_login_attempts.sql (Flyway migration; 20 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V45__create_password_reset_tokens.sql (Flyway migration; 23 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V46__tokenize_organization_invites.sql (Flyway migration; 12 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V48__add_organization_admin_compliance_programs.sql (Flyway migration; 3 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V50__add_company_settings_operating_mode.sql (Flyway migration; 10 lines; create tables: 0; alter tables: 3)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V60__add_google_calendar_oauth_state_context.sql (Flyway migration; 17 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V64__add_company_settings_release_and_cohort.sql (Flyway migration; 21 lines; create tables: 0; alter tables: 5)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V65__add_session_device_location_metadata.sql (Flyway migration; 10 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V83__add_user_mfa_settings.sql (Flyway migration; 20 lines; create tables: 2; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V90__backfill_user_access_memberships.sql (Flyway migration; 292 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V91__apply_approved_rbac_policy_changes.sql (Flyway migration; 115 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/platform/V93__add_front_end_preview_drafts.sql (Flyway migration; 52 lines; create tables: 1; alter tables: 0)

### services/chat/chat-gateway/src/main/resources/db/migration/project-management (23)

- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V105__add_personal_airtable_tasks_compatibility.sql (Flyway migration; 80 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V110__add_project_scrolls_approval_reviews.sql (Flyway migration; 53 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V131__create_project_management_agent_runs.sql (Flyway migration; 115 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V132__create_project_workflow_builder.sql (Flyway migration; 202 lines; create tables: 4; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V137__create_project_management_rbac.sql (Flyway migration; 109 lines; create tables: 2; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V138__add_project_management_custom_fields.sql (Flyway migration; 72 lines; create tables: 1; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V139__add_project_management_sprints.sql (Flyway migration; 72 lines; create tables: 1; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V140__add_project_management_attachments_and_hierarchy.sql (Flyway migration; 76 lines; create tables: 1; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V141__enable_rls_for_project_and_outreach_tables.sql (Flyway migration; 239 lines; create tables: 0; alter tables: 15)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V168__create_project_collaboration_tables.sql (Flyway migration; 1177 lines; create tables: 33; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V170__add_project_management_notifications.sql (Flyway migration; 112 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V175__add_project_management_recurring_tasks_and_templates.sql (Flyway migration; 342 lines; create tables: 5; alter tables: 5)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V176__add_project_management_saved_views.sql (Flyway migration; 100 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V178__add_project_attachment_removed_notification_event.sql (Flyway migration; 17 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V185__add_project_management_attachment_asset_metadata.sql (Flyway migration; 44 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V186__harden_project_management_recurring_template_rls.sql (Flyway migration; 98 lines; create tables: 0; alter tables: 5)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V238__add_project_management_search_fts_indexes.sql (Flyway migration; 19 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V268__add_pm_reporting_and_hiring_intake.sql (Flyway migration; 118 lines; create tables: 2; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V26__add_projects_state.sql (Flyway migration; 28 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V273__add_project_management_project_members.sql (Flyway migration; 118 lines; create tables: 1; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V43__scope_projects_state_by_workspace.sql (Flyway migration; 31 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V44__backfill_projects_state_workspace_scope.sql (Flyway migration; 35 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/project-management/V96__create_project_management_entities.sql (Flyway migration; 342 lines; create tables: 7; alter tables: 0)

### services/chat/chat-gateway/src/main/resources/db/migration/shared (30)

- services/chat/chat-gateway/src/main/resources/db/migration/shared/V111__add_asset_storage_records.sql (Flyway migration; 248 lines; create tables: 4; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V121__add_rls_policy_baseline.sql (Flyway migration; 4490 lines; create tables: 0; alter tables: 278)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V124__add_outreach_action_queue_runtime.sql (Flyway migration; 78 lines; create tables: 3; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V125__add_crm_creative_fk_indexes.sql (Flyway migration; 36 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V127__add_workflow_command_outbox_relayed_at.sql (Flyway migration; 7 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V151__add_high_value_table_comments.sql (Flyway migration; 66 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V259__harden_current_tenant_table_rls.sql (Flyway migration; 1438 lines; create tables: 0; alter tables: 79)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V260__index_priority_foreign_key_paths.sql (Flyway migration; 59 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V261__protect_priority_audit_trails.sql (Flyway migration; 94 lines; create tables: 0; alter tables: 5)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V262__protect_remaining_insert_only_audit_trails.sql (Flyway migration; 74 lines; create tables: 0; alter tables: 5)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V263__protect_creative_and_inbox_audit_trails.sql (Flyway migration; 28 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V265__index_memory_event_retention.sql (Flyway migration; 4 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V39__add_workflow_runtime_tables.sql (Flyway migration; 122 lines; create tables: 3; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V3__create_airtable_cache_table.sql (Flyway migration; 26 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V40__create_airtable_full_schema.sql (Flyway migration; 8999 lines; create tables: 16; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V61__add_platform_event_log.sql (Flyway migration; 30 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V63__add_memory_runtime_tables.sql (Flyway migration; 124 lines; create tables: 4; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V6__create_google_calendar_connections.sql (Flyway migration; 55 lines; create tables: 2; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V71__promote_reserved_admin_users.sql (Flyway migration; 10 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V72__add_platform_event_log_security_dashboard_index.sql (Flyway migration; 5 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V73__add_company_custom_domains.sql (Flyway migration; 32 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V74__add_google_calendar_source_context.sql (Flyway migration; 4 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V75__add_scheduled_job_runs.sql (Flyway migration; 35 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V78__add_service_runs.sql (Flyway migration; 67 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V79__add_service_artifacts.sql (Flyway migration; 57 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V80__add_service_artifact_external_storage.sql (Flyway migration; 33 lines; create tables: 0; alter tables: 5)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V81__add_integration_provider_freshness_cursors.sql (Flyway migration; 46 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V82__add_ops_dead_letter_summary_snapshots.sql (Flyway migration; 23 lines; create tables: 1; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V84__share_google_calendar_org_team_connections.sql (Flyway migration; 14 lines; create tables: 0; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/shared/V8__expand_airtable_cache_for_renamed_tables.sql (Flyway migration; 14 lines; create tables: 0; alter tables: 1)

### services/chat/chat-gateway/src/main/resources/db/migration/telephony (5)

- services/chat/chat-gateway/src/main/resources/db/migration/telephony/V142__create_telephony_sip_edge_beta.sql (Flyway migration; 190 lines; create tables: 4; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/telephony/V143__add_telephony_call_activity_types.sql (Flyway migration; 30 lines; create tables: 0; alter tables: 2)
- services/chat/chat-gateway/src/main/resources/db/migration/telephony/V144__extend_telephony_production_readiness.sql (Flyway migration; 346 lines; create tables: 8; alter tables: 0)
- services/chat/chat-gateway/src/main/resources/db/migration/telephony/V150__enable_rls_for_telephony_destination_blocklist.sql (Flyway migration; 17 lines; create tables: 0; alter tables: 1)
- services/chat/chat-gateway/src/main/resources/db/migration/telephony/V58__add_twilio_call_logs.sql (Flyway migration; 56 lines; create tables: 1; alter tables: 0)

### services/finance/db/personal-db/db/postgres-schema (5)

- services/finance/db/personal-db/db/postgres-schema/5433_personal-db_000_create_database.sql (database bootstrap; 6 lines; create tables: 0; alter tables: 0)
- services/finance/db/personal-db/db/postgres-schema/5433_personal-db_010_personal_airtable_metadata.sql (schema; 2200 lines; create tables: 2; alter tables: 0)
- services/finance/db/personal-db/db/postgres-schema/5433_personal-db_020_personal_airtable_tables.sql (schema; 81 lines; create tables: 1; alter tables: 0)
- services/finance/db/personal-db/db/postgres-schema/5433_personal-db_030_personal_airtable_records.sql (schema; 8633 lines; create tables: 0; alter tables: 0)
- services/finance/db/personal-db/db/postgres-schema/5433_personal-db_999_personal-schema-pack.sql (combined pack; 10923 lines; create tables: 3; alter tables: 0)
