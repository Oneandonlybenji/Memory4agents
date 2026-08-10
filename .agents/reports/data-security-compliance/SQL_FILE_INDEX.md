# SQL File Index

_Index of every `*.sql` file tracked in the repo. Generated 2026-06-25 via `git ls-files '*.sql'`._

**Total: 418 SQL files across 27 directories.**

Regenerate with: `git ls-files '*.sql'`

## Summary by area

| Area | Files |
| --- | ---: |
| `services/chat` | 174 |
| `libraries/artifacts` | 70 |
| `services/App-Shell` | 55 |
| `apps/chat-app` | 35 |
| `apps/finance-app` | 20 |
| `apps/project-management-app` | 15 |
| `apps/app-shell-app` | 11 |
| `apps/crm-app` | 10 |
| `apps/product-app` | 6 |
| `apps/creative-app` | 6 |
| `services/finance` | 5 |
| `apps/legal-app` | 5 |
| `apps/tech-app` | 3 |
| `apps/customer-success-app` | 3 |

## Files by directory

### `services/chat/chat-gateway/src/main/resources/db/migration/` — 174 file(s)

- `V104__allow_multi_channel_contact_chats.sql`
- `V105__add_personal_airtable_tasks_compatibility.sql`
- `V108__add_creative_landing_page_projects.sql`
- `V109__add_auth_public_throttle_buckets.sql`
- `V10__add_chat_attachment_objects.sql`
- `V110__add_project_scrolls_approval_reviews.sql`
- `V111__add_asset_storage_records.sql`
- `V112__create_legal_runtime_tables.sql`
- `V11__add_chat_message_delivery_state.sql`
- `V121__add_rls_policy_baseline.sql`
- `V122__add_chat_conversation_control_actions.sql`
- `V123__extend_chat_conversation_control_runtime_proof.sql`
- `V124__add_outreach_action_queue_runtime.sql`
- `V125__add_crm_creative_fk_indexes.sql`
- `V127__add_workflow_command_outbox_relayed_at.sql`
- `V129__add_recurring_billing_subscriptions.sql`
- `V12__add_internal_direct_chats.sql`
- `V131__create_project_management_agent_runs.sql`
- `V132__create_project_workflow_builder.sql`
- `V133__add_crm_notes_and_tasks.sql`
- `V134__add_crm_offer_checkout_routing.sql`
- `V135__add_email_sent_activity_type.sql`
- `V137__create_project_management_rbac.sql`
- `V138__add_project_management_custom_fields.sql`
- `V139__add_project_management_sprints.sql`
- `V13__add_chat_integration_management.sql`
- `V140__add_project_management_attachments_and_hierarchy.sql`
- `V141__enable_rls_for_project_and_outreach_tables.sql`
- `V142__create_telephony_sip_edge_beta.sql`
- `V143__add_telephony_call_activity_types.sql`
- `V144__extend_telephony_production_readiness.sql`
- `V148__create_messaging_asset_bridge_links.sql`
- `V149__harden_inbox_os_message_authority.sql`
- `V14__link_chat_message_attachments_to_objects.sql`
- `V150__enable_rls_for_telephony_destination_blocklist.sql`
- `V151__add_high_value_table_comments.sql`
- `V152__create_game_economy_tables.sql`
- `V153__enable_rls_for_game_economy_tables.sql`
- `V154__create_game_session_persistence_tables.sql`
- `V155__enable_rls_for_game_session_persistence_tables.sql`
- `V156__create_game_asset_catalog_tables.sql`
- `V157__enable_rls_for_game_asset_catalog_tables.sql`
- `V158__add_crm_sending_domains.sql`
- `V159__create_email_sending_tables.sql`
- `V15__allow_square_orders.sql`
- `V160__add_email_event_provider_identity.sql`
- `V162__add_game_system_org_and_manifest_function.sql`
- `V163__create_creative_video_editor_tables.sql`
- `V164__create_creative_ai_generation_jobs.sql`
- `V165__create_creative_ai_workflows.sql`
- `V166__extend_creative_ai_generation_operations.sql`
- `V167__harden_creative_ai_workflows_rls.sql`
- `V168__create_project_collaboration_tables.sql`
- `V16__allow_authorizenet_orders.sql`
- `V170__add_project_management_notifications.sql`
- `V171__add_crm_pipeline_forecasting.sql`
- `V173__add_agency_account_hierarchy.sql`
- `V174__exempt_agency_tables_from_rls.sql`
- `V175__add_project_management_recurring_tasks_and_templates.sql`
- `V176__add_project_management_saved_views.sql`
- `V177__add_agency_invites.sql`
- `V178__add_project_attachment_removed_notification_event.sql`
- `V17__allow_sezzle_orders.sql`
- `V185__add_project_management_attachment_asset_metadata.sql`
- `V186__harden_project_management_recurring_template_rls.sql`
- `V18__allow_paddle_orders.sql`
- `V190__add_legal_operating_backbone.sql`
- `V191__add_crm_sales_leaderboards.sql`
- `V195__add_legal_contract_handoff_state.sql`
- `V196__deepen_legal_compliance_ip_litigation.sql`
- `V197__add_legal_access_policy_fields.sql`
- `V198__add_legal_litigation_child_records.sql`
- `V19__add_chat_integration_credentials.sql`
- `V1__initial_auth_schema.sql`
- `V203__add_legal_operations_records.sql`
- `V204__extend_crm_sales_leaderboard_visibility.sql`
- `V205__add_legal_contract_edit_collections.sql`
- `V20__extend_profile_for_settings.sql`
- `V218__add_meeting_booked_activity_type.sql`
- `V21__add_user_preferences.sql`
- `V222__add_crm_document_signing_deliveries.sql`
- `V223__add_crm_document_signing_completions.sql`
- `V224__create_creative_live_platforms.sql`
- `V225__create_creative_live_accounts.sql`
- `V226__create_creative_live_events.sql`
- `V227__create_creative_live_destinations.sql`
- `V228__create_creative_live_stream_jobs.sql`
- `V229__create_creative_live_chat_messages.sql`
- `V22__add_company_settings.sql`
- `V230__create_creative_live_metrics_snapshots.sql`
- `V231__add_crm_customer_invoices.sql`
- `V23__add_organization_workspace_access.sql`
- `V24__scope_company_settings_to_organizations.sql`
- `V25__add_organization_admin_and_invites.sql`
- `V26__add_projects_state.sql`
- `V27__add_session_security_metadata.sql`
- `V28__add_login_challenges.sql`
- `V29__add_organization_billing_settings.sql`
- `V2__create_orders_table.sql`
- `V30__create_finance_schema.sql`
- `V31__add_organization_billing_invoices.sql`
- `V32__add_billing_provider_enrichment.sql`
- `V33__create_crm_schema.sql`
- `V34__scope_chat_integration_credentials.sql`
- `V35__add_profile_onboarding_status.sql`
- `V36__add_profile_onboarding_workspace.sql`
- `V37__add_profile_onboarding_activity_log.sql`
- `V38__add_finance_workflows.sql`
- `V39__add_workflow_runtime_tables.sql`
- `V3__create_airtable_cache_table.sql`
- `V40__create_airtable_full_schema.sql`
- `V41__harden_auth_login_attempts.sql`
- `V42__create_creative_schema.sql`
- `V43__scope_projects_state_by_workspace.sql`
- `V44__backfill_projects_state_workspace_scope.sql`
- `V45__create_password_reset_tokens.sql`
- `V46__tokenize_organization_invites.sql`
- `V47__harden_sync_run_scope_and_chat_search.sql`
- `V48__add_organization_admin_compliance_programs.sql`
- `V49__add_company_settings_points_of_contact.sql`
- `V4__create_ably_chat_tables.sql`
- `V50__add_company_settings_operating_mode.sql`
- `V51__add_crm_document_runtime_tables.sql`
- `V52__add_mailgun_event_runtime_tables.sql`
- `V53__add_crm_contact_enrichment_runtime_tables.sql`
- `V54__add_crm_property_enrichment_runtime_tables.sql`
- `V55__add_crm_company_enrichment_runtime_tables.sql`
- `V56__expand_creative_content_templates.sql`
- `V57__add_crm_form_submissions_and_company_custom_fields.sql`
- `V58__add_twilio_call_logs.sql`
- `V59__add_crm_webhook_runtime_tables.sql`
- `V5__add_twilio_chat_integration.sql`
- `V60__add_google_calendar_oauth_state_context.sql`
- `V61__add_platform_event_log.sql`
- `V62__add_creative_write_workflow_tables.sql`
- `V63__add_memory_runtime_tables.sql`
- `V64__add_company_settings_release_and_cohort.sql`
- `V65__add_session_device_location_metadata.sql`
- `V66__add_lander_pixel_tracking.sql`
- `V67__harden_lander_pixel_privacy.sql`
- `V68__add_lander_pixel_identity_stitching.sql`
- `V69__create_chat_app_inbox_os_schema.sql`
- `V6__create_google_calendar_connections.sql`
- `V70__refresh_crm_airtable_metadata_from_app_schema_pack.sql`
- `V71__promote_reserved_admin_users.sql`
- `V72__add_platform_event_log_security_dashboard_index.sql`
- `V73__add_company_custom_domains.sql`
- `V74__add_google_calendar_source_context.sql`
- `V75__add_scheduled_job_runs.sql`
- `V76__add_chat_attachment_public_token_lifecycle.sql`
- `V77__hash_chat_attachment_public_tokens.sql`
- `V78__add_service_runs.sql`
- `V79__add_service_artifacts.sql`
- `V7__add_chat_conversation_state.sql`
- `V80__add_service_artifact_external_storage.sql`
- `V81__add_integration_provider_freshness_cursors.sql`
- `V82__add_ops_dead_letter_summary_snapshots.sql`
- `V83__add_user_mfa_settings.sql`
- `V84__share_google_calendar_org_team_connections.sql`
- `V85__scope_chat_rooms_to_workspaces.sql`
- `V86__add_chat_notifications.sql`
- `V87__add_chat_push_subscriptions.sql`
- `V88__add_chat_notification_delivery_attempts.sql`
- `V89__add_chat_message_comments.sql`
- `V8__expand_airtable_cache_for_renamed_tables.sql`
- `V90__backfill_user_access_memberships.sql`
- `V91__apply_approved_rbac_policy_changes.sql`
- `V92__add_crm_automation_versions_and_runs.sql`
- `V93__add_front_end_preview_drafts.sql`
- `V94__add_company_niche_fields.sql`
- `V96__create_project_management_entities.sql`
- `V97__add_chat_rbac_and_manager_overrides.sql`
- `V98__add_creative_landing_page_projects.sql`
- `V9__add_chat_message_attachments.sql`

### `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/` — 53 file(s)

- `V100__add_customer_success_lifecycle_tables.sql`
- `V101__add_finance_snapshot_lineage.sql`
- `V102__add_company_settings_feature_flags_json.sql`
- `V103__add_profile_onboarding_progress.sql`
- `V106__add_auth_public_throttle_buckets.sql`
- `V107__add_lead_caravan_inquiries.sql`
- `V113__create_product_runtime_tables.sql`
- `V114__create_tech_runtime_tables.sql`
- `V115__add_finance_personal_tax_tables.sql`
- `V116__create_finance_card_program_tables.sql`
- `V117__add_finance_tax_payments.sql`
- `V118__add_finance_tax_audit_events.sql`
- `V119__add_finance_card_authorization_events.sql`
- `V120__repair_finance_card_transaction_reconciliation_columns.sql`
- `V126__create_tech_server_registry.sql`
- `V128__add_finance_card_fk_indexes.sql`
- `V130__exempt_identity_tables_from_rls.sql`
- `V136__create_product_seasonal_offers_table.sql`
- `V145__add_lead_caravan_inquiry_qualification.sql`
- `V146__enable_rls_for_tech_and_product_tables.sql`
- `V147__add_lead_caravan_payments.sql`
- `V161__add_phone_verification.sql`
- `V172__seed_lead_caravan_tenant.sql`
- `V180__add_product_erp_supply_chain_tables.sql`
- `V181__add_lead_caravan_booking_niche_fields.sql`
- `V182__seed_lead_caravan_solar_niche.sql`
- `V183__add_front_end_template_examples.sql`
- `V184__allow_lead_caravan_digital_payment_kind.sql`
- `V187__promote_benjilee_crm_permissions_admin.sql`
- `V188__add_finance_accounting_core.sql`
- `V192__add_finance_bank_reconciliation.sql`
- `V193__add_finance_close_core.sql`
- `V194__add_finance_adjustment_workflows.sql`
- `V199__add_finance_multi_entity_intercompany.sql`
- `V200__add_finance_financial_statements.sql`
- `V201__add_finance_budget_versions.sql`
- `V206__add_finance_forecast_assumptions.sql`
- `V207__add_customer_success_escalations.sql`
- `V208__add_customer_success_qbrs.sql`
- `V209__add_customer_success_portal_workspace_fields.sql`
- `V210__add_customer_success_ownership_events.sql`
- `V211__add_customer_success_lifecycle_reason_fields.sql`
- `V212__add_customer_success_renewal_stage_events.sql`
- `V213__add_customer_success_feedback.sql`
- `V214__add_customer_success_portal_publish_events.sql`
- `V215__add_customer_success_qbr_action_items.sql`
- `V216__add_customer_success_onboarding_templates.sql`
- `V217__add_customer_success_audit_events.sql`
- `V219__add_lead_caravan_bookings.sql`
- `V220__add_booking_tenant_dimension.sql`
- `V221__seed_bookwithbenji_tenant.sql`
- `V95__harden_app_shell_user_runtime_indexes.sql`
- `V99__add_client_dns_and_email_domains.sql`

### `apps/chat-app/db/chat-messaging/` — 18 file(s)

- `3001_chat_000_extensions.sql`
- `3001_chat_001_shared.sql`
- `3001_chat_010_tenancy.sql`
- `3001_chat_020_iam.sql`
- `3001_chat_030_channels.sql`
- `3001_chat_040_inbox.sql`
- `3001_chat_050_crm.sql`
- `3001_chat_055_chat_directory.sql`
- `3001_chat_060_conversations.sql`
- `3001_chat_070_messages.sql`
- `3001_chat_080_routing.sql`
- `3001_chat_090_automation.sql`
- `3001_chat_100_templates_tags.sql`
- `3001_chat_110_compliance_integrations.sql`
- `3001_chat_120_outreach_identity_orchestration.sql`
- `3001_chat_121_outreach_identity_orchestration_rls.sql`
- `3001_chat_999_views.sql`
- `3001_chat_inbox-os-schema-pack.sql`

### `libraries/artifacts/schema-packs/chat/postgres/` — 17 file(s)

- `3001_chat_000_extensions.sql`
- `3001_chat_001_shared.sql`
- `3001_chat_030_channels.sql`
- `3001_chat_040_inbox.sql`
- `3001_chat_050_crm.sql`
- `3001_chat_055_chat_directory.sql`
- `3001_chat_060_conversations.sql`
- `3001_chat_070_messages.sql`
- `3001_chat_080_routing.sql`
- `3001_chat_090_automation.sql`
- `3001_chat_100_templates_tags.sql`
- `3001_chat_110_compliance_integrations.sql`
- `3001_chat_120_outreach_identity_orchestration.sql`
- `3001_chat_121_outreach_identity_orchestration_rls.sql`
- `3001_chat_999_chat-app-schema-pack.sql`
- `3001_chat_999_views.sql`
- `3001_chat_inbox-os-schema-pack.sql`

### `apps/chat-app/db/postgres-schema/` — 17 file(s)

- `3001_chat_000_extensions.sql`
- `3001_chat_001_shared.sql`
- `3001_chat_030_channels.sql`
- `3001_chat_040_inbox.sql`
- `3001_chat_050_crm.sql`
- `3001_chat_055_chat_directory.sql`
- `3001_chat_060_conversations.sql`
- `3001_chat_070_messages.sql`
- `3001_chat_080_routing.sql`
- `3001_chat_090_automation.sql`
- `3001_chat_100_templates_tags.sql`
- `3001_chat_110_compliance_integrations.sql`
- `3001_chat_120_outreach_identity_orchestration.sql`
- `3001_chat_121_outreach_identity_orchestration_rls.sql`
- `3001_chat_999_chat-app-schema-pack.sql`
- `3001_chat_999_views.sql`
- `3001_chat_inbox-os-schema-pack.sql`

### `libraries/artifacts/schema-packs/finance/postgres/` — 15 file(s)

- `3004_finance_000_extensions.sql`
- `3004_finance_010_finance_core.sql`
- `3004_finance_020_finance_workflows.sql`
- `3004_finance_030_finance_snapshot_lineage.sql`
- `3004_finance_040_finance_card_program.sql`
- `3004_finance_040_finance_personal_taxes.sql`
- `3004_finance_050_finance_accounting_core.sql`
- `3004_finance_060_finance_close_core.sql`
- `3004_finance_070_finance_adjustment_workflows.sql`
- `3004_finance_080_finance_bank_reconciliation.sql`
- `3004_finance_090_finance_multi_entity_intercompany.sql`
- `3004_finance_100_finance_financial_statements.sql`
- `3004_finance_110_finance_budget_versions.sql`
- `3004_finance_120_finance_forecast_assumptions.sql`
- `3004_finance_999_finance-schema-pack.sql`

### `apps/finance-app/db/postgres-schema/` — 15 file(s)

- `3004_finance_000_extensions.sql`
- `3004_finance_010_finance_core.sql`
- `3004_finance_020_finance_workflows.sql`
- `3004_finance_030_finance_snapshot_lineage.sql`
- `3004_finance_040_finance_card_program.sql`
- `3004_finance_040_finance_personal_taxes.sql`
- `3004_finance_050_finance_accounting_core.sql`
- `3004_finance_060_finance_close_core.sql`
- `3004_finance_070_finance_adjustment_workflows.sql`
- `3004_finance_080_finance_bank_reconciliation.sql`
- `3004_finance_090_finance_multi_entity_intercompany.sql`
- `3004_finance_100_finance_financial_statements.sql`
- `3004_finance_110_finance_budget_versions.sql`
- `3004_finance_120_finance_forecast_assumptions.sql`
- `3004_finance_999_finance-schema-pack.sql`

### `libraries/artifacts/schema-packs/projects/postgres-transition/` — 12 file(s)

- `3003_projects_000_extensions.sql`
- `3003_projects_010_projects_state_core.sql`
- `3003_projects_020_projects_state_workspace_scope.sql`
- `3003_projects_030_projects_state_workspace_backfill.sql`
- `3003_projects_110_personal_airtable_metadata.sql`
- `3003_projects_120_personal_airtable_tasks.sql`
- `3003_projects_130_scrolls_markdown_documents.sql`
- `3003_projects_140_collaboration_foundation.sql`
- `3003_projects_150_recurring_tasks_and_templates.sql`
- `3003_projects_160_saved_views.sql`
- `3003_projects_170_attachment_asset_metadata.sql`
- `3003_projects_999_project-management-schema-pack.sql`

### `apps/project-management-app/db/postgres-schema/` — 12 file(s)

- `3003_projects_000_extensions.sql`
- `3003_projects_010_projects_state_core.sql`
- `3003_projects_020_projects_state_workspace_scope.sql`
- `3003_projects_030_projects_state_workspace_backfill.sql`
- `3003_projects_110_personal_airtable_metadata.sql`
- `3003_projects_120_personal_airtable_tasks.sql`
- `3003_projects_130_scrolls_markdown_documents.sql`
- `3003_projects_140_collaboration_foundation.sql`
- `3003_projects_150_recurring_tasks_and_templates.sql`
- `3003_projects_160_saved_views.sql`
- `3003_projects_170_attachment_asset_metadata.sql`
- `3003_projects_999_project-management-schema-pack.sql`

### `apps/crm-app/db/postgres-schema/` — 10 file(s)

- `3002_crm_000_extensions.sql`
- `3002_crm_010_crm_core.sql`
- `3002_crm_015_crm_document_runtime.sql`
- `3002_crm_017_crm_contact_enrichment_runtime.sql`
- `3002_crm_018_crm_property_enrichment_runtime.sql`
- `3002_crm_019_crm_company_enrichment_runtime.sql`
- `3002_crm_020_crm_airtable_metadata.sql`
- `3002_crm_021_crm_document_delivery_runtime.sql`
- `3002_crm_022_crm_document_completion_runtime.sql`
- `3002_crm_999_crm-schema-pack.sql`

### `libraries/artifacts/schema-packs/crm/postgres/` — 8 file(s)

- `3002_crm_000_extensions.sql`
- `3002_crm_010_crm_core.sql`
- `3002_crm_015_crm_document_runtime.sql`
- `3002_crm_017_crm_contact_enrichment_runtime.sql`
- `3002_crm_018_crm_property_enrichment_runtime.sql`
- `3002_crm_019_crm_company_enrichment_runtime.sql`
- `3002_crm_020_crm_airtable_metadata.sql`
- `3002_crm_999_crm-schema-pack.sql`

### `libraries/artifacts/schema-packs/platform/postgres/` — 7 file(s)

- `3000_shell_000_extensions.sql`
- `3000_shell_010_auth_core.sql`
- `3000_shell_020_tenancy_access.sql`
- `3000_shell_030_org_admin_invites.sql`
- `3000_shell_060_agency_hierarchy.sql`
- `3000_shell_061_agency_invites.sql`
- `3000_shell_999_platform-schema-pack.sql`

### `apps/app-shell-app/schema_shell/postgres/` — 7 file(s)

- `3000_shell_000_extensions.sql`
- `3000_shell_010_auth_core.sql`
- `3000_shell_020_tenancy_access.sql`
- `3000_shell_030_org_admin_invites.sql`
- `3000_shell_040_orders_preferences_company.sql`
- `3000_shell_050_billing_domains_integrations.sql`
- `3000_shell_999_platform-schema-pack.sql`

### `libraries/artifacts/schema-packs/creative/postgres/` — 6 file(s)

- `3005_creative_000_extensions.sql`
- `3005_creative_010_creative_core.sql`
- `3005_creative_015_creative_template_expansion.sql`
- `3005_creative_016_creative_landing_page_projects.sql`
- `3005_creative_020_creative_airtable_metadata.sql`
- `3005_creative_999_creative-schema-pack.sql`

### `apps/creative-app/db/postgres-schema/` — 6 file(s)

- `3005_creative_000_extensions.sql`
- `3005_creative_010_creative_core.sql`
- `3005_creative_015_creative_template_expansion.sql`
- `3005_creative_016_creative_landing_page_projects.sql`
- `3005_creative_020_creative_airtable_metadata.sql`
- `3005_creative_999_creative-schema-pack.sql`

### `services/finance/personal-db/db/postgres-schema/` — 5 file(s)

- `5433_personal-db_000_create_database.sql`
- `5433_personal-db_010_personal_airtable_metadata.sql`
- `5433_personal-db_020_personal_airtable_tables.sql`
- `5433_personal-db_030_personal_airtable_records.sql`
- `5433_personal-db_999_personal-schema-pack.sql`

### `libraries/artifacts/schema-packs/finance/airtable-raw/` — 5 file(s)

- `3004_finance_000_create_database.sql`
- `3004_finance_010_finance_airtable_metadata.sql`
- `3004_finance_020_finance_airtable_tables.sql`
- `3004_finance_030_finance_airtable_records.sql`
- `3004_finance_999_finance-airtable-raw-pack.sql`

### `apps/product-app/schema_product/postgres/` — 5 file(s)

- `3006_product_000_extensions.sql`
- `3006_product_010_product_core.sql`
- `3006_product_020_product_local_seed.sql`
- `3006_product_030_product_erp_supply_chain.sql`
- `3006_product_999_product-schema-pack.sql`

### `apps/legal-app/schema_legal/postgres/` — 5 file(s)

- `3008_legal_000_extensions.sql`
- `3008_legal_010_legal_core.sql`
- `3008_legal_020_legal_indexes.sql`
- `3008_legal_030_legal_bootstrap_seed.sql`
- `3008_legal_999_legal-schema-pack.sql`

### `apps/finance-app/db/airtable-raw-postgres/` — 5 file(s)

- `3004_finance_000_create_database.sql`
- `3004_finance_010_finance_airtable_metadata.sql`
- `3004_finance_020_finance_airtable_tables.sql`
- `3004_finance_030_finance_airtable_records.sql`
- `3004_finance_999_finance-airtable-raw-pack.sql`

### `apps/tech-app/db/schema_tech/postgres/` — 3 file(s)

- `3009_tech_000_extensions.sql`
- `3009_tech_010_tech_core.sql`
- `3009_tech_999_tech-schema-pack.sql`

### `apps/project-management-app/src/app/drizzle/` — 3 file(s)

- `0000_warm_clint_barton.sql`
- `0001_foamy_piledriver.sql`
- `0002_worthless_norman_osborn.sql`

### `apps/customer-success-app/schema_customer-success/postgres/` — 3 file(s)

- `3007_success_000_extensions.sql`
- `3007_success_010_customer_success_core.sql`
- `3007_success_999_customer-success-schema-pack.sql`

### `apps/app-shell-app/src/sandbox/schema_sandbox/postgres/` — 3 file(s)

- `3000_sandbox_000_extensions.sql`
- `3000_sandbox_010_sandbox_core.sql`
- `3000_sandbox_999_sandbox-schema-pack.sql`

### `services/App-Shell/app-shell/src/main/resources/db/app-shell/seed/` — 2 file(s)

- `finance-card-program-seed.sql`
- `tech-runtime-seed.sql`

### `apps/product-app/scripts/` — 1 file(s)

- `golden-scenario-inventory.sql`

### `apps/app-shell-app/db/postgres/init/` — 1 file(s)

- `3000_shell_001_cloudflare_dns.sql`

