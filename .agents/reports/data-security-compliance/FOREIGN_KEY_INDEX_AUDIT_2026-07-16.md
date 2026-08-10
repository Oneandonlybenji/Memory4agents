# Foreign-Key Index Audit — 2026-07-16

Checked: 2026-07-17T06:25:36.558Z

Runtime proof target: `wa-aas-flyway-smoke-1251121/wa_aas_smoke`, migrated from an empty PostgreSQL 16 database through V263 and Flyway-validated before this audit.

A row is unindexed when no valid, ready index begins with the foreign-key columns in constraint order. This is a performance and lock-duration finding, not a referential-integrity failure. Priority reflects likely write/read volume and operational blast radius; it does not mean every P2 index should be added without workload evidence.

## Summary

- Foreign keys: 1417
- Unindexed foreign keys: 708
- Tables with at least one unindexed foreign key: 391
- P0: 0
- P1: 95
- P2: 613

## Owner Counts

| Owner | Unindexed foreign keys |
| --- | ---: |
| asset-platform | 9 |
| chat | 20 |
| creative | 70 |
| crm | 106 |
| customer-success | 25 |
| data-platform | 81 |
| finance | 87 |
| identity-platform | 8 |
| legal | 26 |
| platform-runtime | 3 |
| product | 115 |
| projects | 138 |
| tech | 12 |
| telephony | 8 |

## Accepted Risk Decisions

P1 and P2 remain visible and fail governance if their decision is missing, incomplete, or past its review date. Each finding retains its owning product/data team in the detailed tables; Data Platform is accountable for the cross-owner review.

| Priority | Findings | Finding owners | Accountable owner | Review date | Disposition | Promotion evidence |
| --- | ---: | --- | --- | --- | --- | --- |
| P1 | 95 | asset-platform, chat, creative, crm, customer-success, data-platform, finance, legal, product, projects, tech, telephony | data-platform | 2026-08-15 | defer-pending-workload-evidence | Owner-reviewed production query frequency, representative EXPLAIN plans, lock-wait evidence, or a measured parent-delete path. |
| P2 | 613 | asset-platform, chat, creative, crm, customer-success, data-platform, finance, identity-platform, legal, platform-runtime, product, projects, tech, telephony | data-platform | 2026-10-15 | defer-pending-workload-evidence | Representative query or parent-delete evidence demonstrating that the foreign-key columns need a leading-column index. |

## P0 — First Remediation Batch

High-write or operationally sensitive messages, events, deliveries, workflows, service runs, and financial transaction/ledger paths. Add these indexes in owner-reviewed batches and verify write cost plus representative `EXPLAIN` plans.

| Owner | Table | Constraint | Columns | References | Delete | Recommended index |
| --- | --- | --- | --- | --- | --- | --- |

## P1 — Workload-Validated Follow-Up

Other event, message, run, log, transaction, delivery, comment, attachment, and snapshot tables. Prioritize with production query and lock telemetry.

| Owner | Table | Constraint | Columns | References | Delete | Recommended index |
| --- | --- | --- | --- | --- | --- | --- |
| chat | `inbox_os.audit_logs` | `audit_logs_actor_user_id_fkey` | `actor_user_id` | `inbox_os.users` | NO ACTION | `idx_audit_logs_actor_user_id_fk` |
| asset-platform | `public.asset_audit_events` | `asset_audit_events_actor_user_id_users_id_fk` | `actor_user_id` | `public.users` | SET NULL | `idx_asset_audit_events_actor_user_id_fk` |
| asset-platform | `public.asset_audit_events` | `asset_audit_events_upload_intent_id_asset_upload_intents_id_fk` | `upload_intent_id` | `public.asset_upload_intents` | SET NULL | `idx_asset_audit_events_upload_intent_id_fk` |
| asset-platform | `public.asset_audit_events` | `asset_audit_events_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | SET NULL | `idx_asset_audit_events_workspace_id_fk` |
| creative | `public.creative_audit_entries` | `creative_audit_entries_team_member_id_creative_team_members_id_` | `team_member_id` | `public.creative_team_members` | SET NULL | `idx_creative_audit_entries_team_member_id_fk` |
| creative | `public.creative_audit_entries` | `creative_audit_entries_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | SET NULL | `idx_creative_audit_entries_workspace_id_fk` |
| creative | `public.creative_campaign_activity_entries` | `creative_campaign_activity_entries_campaign_id_creative_campaig` | `campaign_id` | `public.creative_campaigns` | CASCADE | `idx_creative_campaign_activity_entries_campaign_id_fk` |
| creative | `public.creative_conversion_events` | `creative_conversion_events_sync_run_id_creative_sync_runs_id_fk` | `sync_run_id` | `public.creative_sync_runs` | SET NULL | `idx_creative_conversion_events_sync_run_id_fk` |
| creative | `public.creative_conversion_events` | `creative_conversion_events_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_conversion_events_workspace_id_fk` |
| creative | `public.creative_live_chat_messages` | `creative_live_chat_messages_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_live_chat_messages_workspace_id_fk` |
| creative | `public.creative_live_events` | `creative_live_events_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_live_events_workspace_id_fk` |
| creative | `public.creative_live_metrics_snapshots` | `creative_live_metrics_snapshots_event_fk` | `organization_id`, `event_record_key` | `public.creative_live_events` | CASCADE | `idx_creative_live_metrics_snapshots_organization_id_ev_2e42635d` |
| creative | `public.creative_live_metrics_snapshots` | `creative_live_metrics_snapshots_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_live_metrics_snapshots_workspace_id_fk` |
| creative | `public.creative_pixel_validation_events` | `creative_pixel_validation_events_organization_id_organizations_` | `organization_id` | `public.organizations` | CASCADE | `idx_creative_pixel_validation_events_organization_id_fk` |
| creative | `public.creative_pixel_validation_events` | `creative_pixel_validation_events_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_pixel_validation_events_workspace_id_fk` |
| creative | `public.creative_reporting_snapshots` | `creative_reporting_snapshots_sync_run_id_creative_sync_runs_id_` | `sync_run_id` | `public.creative_sync_runs` | SET NULL | `idx_creative_reporting_snapshots_sync_run_id_fk` |
| creative | `public.creative_reporting_snapshots` | `creative_reporting_snapshots_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_reporting_snapshots_workspace_id_fk` |
| creative | `public.creative_review_comments` | `creative_review_comments_organization_id_organizations_id_fk` | `organization_id` | `public.organizations` | CASCADE | `idx_creative_review_comments_organization_id_fk` |
| creative | `public.creative_review_comments` | `creative_review_comments_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_review_comments_workspace_id_fk` |
| creative | `public.creative_sync_runs` | `creative_sync_runs_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_sync_runs_workspace_id_fk` |
| crm | `public.crm_admin_analytics_snapshots` | `crm_admin_analytics_snapshots_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_admin_analytics_snapshots_workspace_id_fk` |
| crm | `public.crm_automation_runs` | `crm_automation_runs_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_automation_runs_workspace_id_fk` |
| crm | `public.crm_forecast_snapshots` | `crm_forecast_snapshots_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_forecast_snapshots_workspace_id_fk` |
| crm | `public.crm_platform_events` | `crm_platform_events_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_platform_events_workspace_id_fk` |
| crm | `public.crm_sales_leaderboard_snapshots` | `crm_sales_leaderboard_snapshots_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_sales_leaderboard_snapshots_workspace_id_fk` |
| crm | `public.crm_sync_runs` | `crm_sync_runs_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_sync_runs_workspace_id_fk` |
| data-platform | `public.decision_logs` | `decision_logs_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_decision_logs_workspace_id_fk` |
| data-platform | `public.email_messages` | `email_messages_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_email_messages_workspace_id_fk` |
| data-platform | `public.feature_snapshots` | `feature_snapshots_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_feature_snapshots_workspace_id_fk` |
| finance | `public.finance_accounting_adjustment_events` | `finance_accounting_adjustment_events_actor_user_id_fk` | `actor_user_id` | `public.users` | SET NULL | `idx_finance_accounting_adjustment_events_actor_user_id_fk` |
| finance | `public.finance_close_evidence_attachments` | `finance_close_evidence_attachments_reviewed_by_user_id_fk` | `reviewed_by_user_id` | `public.users` | SET NULL | `idx_finance_close_evidence_attachments_reviewed_by_user_id_fk` |
| finance | `public.finance_close_evidence_attachments` | `finance_close_evidence_attachments_uploaded_by_user_id_fk` | `uploaded_by_user_id` | `public.users` | SET NULL | `idx_finance_close_evidence_attachments_uploaded_by_user_id_fk` |
| finance | `public.finance_expense_approval_events` | `finance_expense_approval_events_expense_id_finance_employee_exp` | `expense_id` | `public.finance_employee_expenses` | CASCADE | `idx_finance_expense_approval_events_expense_id_fk` |
| finance | `public.finance_expense_approval_events` | `finance_expense_approval_events_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_expense_approval_events_workspace_id_fk` |
| finance | `public.finance_reporting_snapshots` | `finance_reporting_snapshots_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_reporting_snapshots_workspace_id_fk` |
| finance | `public.finance_settlement_reconciliation_runs` | `finance_settlement_reconciliation_runs_workspace_id_workspaces_` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_settlement_reconciliation_runs_workspace_id_fk` |
| legal | `public.legal_litigation_docket_entries` | `legal_litigation_docket_entries_document_id_fkey` | `document_id` | `public.legal_litigation_documents` | SET NULL | `idx_legal_litigation_docket_entries_document_id_fk` |
| legal | `public.legal_litigation_docket_entries` | `legal_litigation_docket_entries_litigation_matter_id_fkey` | `litigation_matter_id` | `public.legal_litigation_matters` | CASCADE | `idx_legal_litigation_docket_entries_litigation_matter_id_fk` |
| data-platform | `public.memory_short_snapshots` | `memory_short_snapshots_last_event_id_fkey` | `last_event_id` | `public.memory_events` | SET NULL | `idx_memory_short_snapshots_last_event_id_fk` |
| product | `public.product_gl_journal_entries` | `product_gl_journal_entries_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_gl_journal_entries_workspace_id_fk` |
| product | `public.product_inventory_transactions` | `product_inventory_transactions_inventory_node_id_fkey` | `inventory_node_id` | `public.product_inventory_nodes` | CASCADE | `idx_product_inventory_transactions_inventory_node_id_fk` |
| product | `public.product_inventory_transactions` | `product_inventory_transactions_posted_by_user_id_fkey` | `posted_by_user_id` | `public.users` | SET NULL | `idx_product_inventory_transactions_posted_by_user_id_fk` |
| product | `public.product_inventory_transactions` | `product_inventory_transactions_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_inventory_transactions_sku_id_fk` |
| product | `public.product_inventory_transactions` | `product_inventory_transactions_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_inventory_transactions_workspace_id_fk` |
| product | `public.product_price_entries` | `product_price_entries_price_book_id_fkey` | `price_book_id` | `public.product_price_books` | CASCADE | `idx_product_price_entries_price_book_id_fk` |
| product | `public.product_price_entries` | `product_price_entries_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_price_entries_sku_id_fk` |
| product | `public.product_price_entries` | `product_price_entries_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_price_entries_workspace_id_fk` |
| product | `public.product_replenishment_runs` | `product_replenishment_runs_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_replenishment_runs_workspace_id_fk` |
| projects | `public.project_collaboration_approval_comments` | `project_collaboration_approval_comments_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_approval_comments_created_by_1c29dae1` |
| projects | `public.project_collaboration_approval_comments` | `project_collaboration_approval_comments_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_approval_comments_updated_by_d06e9460` |
| projects | `public.project_collaboration_approval_comments` | `project_collaboration_approval_comments_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_approval_comments_workspace_id_fk` |
| projects | `public.project_collaboration_inbound_email_attachments` | `project_collaboration_inbound_email_attachments_asset_fk` | `asset_record_id` | `public.asset_records` | SET NULL | `idx_project_collaboration_inbound_email_attachments_as_7bc02e48` |
| projects | `public.project_collaboration_inbound_email_attachments` | `project_collaboration_inbound_email_attachments_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_inbound_email_attachments_cr_d64b6efb` |
| projects | `public.project_collaboration_inbound_email_attachments` | `project_collaboration_inbound_email_attachments_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_inbound_email_attachments_up_29772eee` |
| projects | `public.project_collaboration_inbound_email_attachments` | `project_collaboration_inbound_email_attachments_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_inbound_email_attachments_wo_91e5d976` |
| projects | `public.project_collaboration_integration_sync_events` | `project_collaboration_integration_sync_events_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_integration_sync_events_crea_8b3e9fef` |
| projects | `public.project_collaboration_integration_sync_events` | `project_collaboration_integration_sync_events_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_integration_sync_events_upda_010b5c63` |
| projects | `public.project_collaboration_integration_sync_events` | `project_collaboration_integration_sync_events_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_integration_sync_events_work_4589c5ad` |
| projects | `public.project_collaboration_mind_map_comments` | `project_collaboration_mind_map_comments_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_mind_map_comments_created_by_100bf09a` |
| projects | `public.project_collaboration_mind_map_comments` | `project_collaboration_mind_map_comments_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_mind_map_comments_updated_by_f68a14af` |
| projects | `public.project_collaboration_mind_map_comments` | `project_collaboration_mind_map_comments_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_mind_map_comments_workspace_id_fk` |
| projects | `public.project_collaboration_notification_events` | `project_collaboration_notification_events_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_notification_events_created__503ce1b0` |
| projects | `public.project_collaboration_notification_events` | `project_collaboration_notification_events_recipient_fk` | `recipient_user_id` | `public.users` | SET NULL | `idx_project_collaboration_notification_events_recipien_59b4e9c2` |
| projects | `public.project_collaboration_notification_events` | `project_collaboration_notification_events_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_notification_events_updated__f8861116` |
| projects | `public.project_collaboration_notification_events` | `project_collaboration_notification_events_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_notification_events_workspace_id_fk` |
| projects | `public.project_collaboration_sla_clock_events` | `project_collaboration_sla_clock_events_actor_fk` | `actor_user_id` | `public.users` | SET NULL | `idx_project_collaboration_sla_clock_events_actor_user_id_fk` |
| projects | `public.project_collaboration_sla_clock_events` | `project_collaboration_sla_clock_events_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_sla_clock_events_created_by__66516436` |
| projects | `public.project_collaboration_sla_clock_events` | `project_collaboration_sla_clock_events_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_sla_clock_events_updated_by__dc399999` |
| projects | `public.project_collaboration_sla_clock_events` | `project_collaboration_sla_clock_events_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_sla_clock_events_workspace_id_fk` |
| projects | `public.project_collaboration_whiteboard_comments` | `project_collaboration_whiteboard_comments_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_whiteboard_comments_created__0e791c59` |
| projects | `public.project_collaboration_whiteboard_comments` | `project_collaboration_whiteboard_comments_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_whiteboard_comments_updated__6faca819` |
| projects | `public.project_collaboration_whiteboard_comments` | `project_collaboration_whiteboard_comments_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_whiteboard_comments_workspace_id_fk` |
| projects | `public.project_collaboration_whiteboard_snapshots` | `project_collaboration_whiteboard_snapshots_asset_fk` | `asset_record_id` | `public.asset_records` | SET NULL | `idx_project_collaboration_whiteboard_snapshots_asset_r_e96e338e` |
| projects | `public.project_collaboration_whiteboard_snapshots` | `project_collaboration_whiteboard_snapshots_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_whiteboard_snapshots_created_9a297cdd` |
| projects | `public.project_collaboration_whiteboard_snapshots` | `project_collaboration_whiteboard_snapshots_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_whiteboard_snapshots_updated_d5ecd5ed` |
| projects | `public.project_collaboration_whiteboard_snapshots` | `project_collaboration_whiteboard_snapshots_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_whiteboard_snapshots_workspace_id_fk` |
| projects | `public.project_management_agent_runs` | `project_management_agent_runs_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_agent_runs_workspace_id_fk` |
| projects | `public.project_management_attachments` | `project_management_attachments_upload_intent_fk` | `upload_intent_id` | `public.asset_upload_intents` | SET NULL | `idx_project_management_attachments_upload_intent_id_fk` |
| projects | `public.project_management_attachments` | `project_management_attachments_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_attachments_workspace_id_fk` |
| projects | `public.project_management_task_comments` | `project_management_task_comments_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_task_comments_workspace_id_fk` |
| projects | `public.project_management_time_entries` | `project_management_time_entries_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_time_entries_workspace_id_fk` |
| projects | `public.project_workflow_runs` | `project_workflow_runs_user_id_fk` | `user_id` | `public.users` | CASCADE | `idx_project_workflow_runs_user_id_fk` |
| projects | `public.project_workflow_runs` | `project_workflow_runs_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_workflow_runs_workspace_id_fk` |
| data-platform | `public.reward_logs` | `reward_logs_decision_id_decision_logs_id_fk` | `decision_id` | `public.decision_logs` | CASCADE | `idx_reward_logs_decision_id_fk` |
| data-platform | `public.reward_logs` | `reward_logs_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_reward_logs_workspace_id_fk` |
| customer-success | `public.success_activity_events` | `success_activity_events_account_id_fkey` | `account_id` | `public.success_accounts` | CASCADE | `idx_success_activity_events_account_id_fk` |
| customer-success | `public.success_audit_events` | `success_audit_events_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_success_audit_events_workspace_id_fk` |
| customer-success | `public.success_ownership_events` | `success_ownership_events_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_success_ownership_events_workspace_id_fk` |
| customer-success | `public.success_portal_publish_events` | `success_portal_publish_events_account_id_fkey` | `account_id` | `public.success_accounts` | CASCADE | `idx_success_portal_publish_events_account_id_fk` |
| customer-success | `public.success_portal_publish_events` | `success_portal_publish_events_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_success_portal_publish_events_workspace_id_fk` |
| customer-success | `public.success_renewal_stage_events` | `success_renewal_stage_events_account_id_fkey` | `account_id` | `public.success_accounts` | CASCADE | `idx_success_renewal_stage_events_account_id_fk` |
| customer-success | `public.success_renewal_stage_events` | `success_renewal_stage_events_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_success_renewal_stage_events_workspace_id_fk` |
| tech | `public.tech_server_action_events` | `tech_server_action_events_server_id_fkey` | `server_id` | `public.tech_servers` | RESTRICT | `idx_tech_server_action_events_server_id_fk` |
| tech | `public.tech_server_action_events` | `tech_server_action_events_workspace_id_fkey` | `workspace_id` | `public.workspaces` | RESTRICT | `idx_tech_server_action_events_workspace_id_fk` |
| telephony | `public.telephony_events` | `telephony_events_route_id_fkey` | `route_id` | `public.telephony_routes` | SET NULL | `idx_telephony_events_route_id_fk` |

## P2 — Deferred Inventory

Lower-confidence dimension, actor, owner, and workspace references. Keep visible, but require workload or parent-delete evidence before adding indexes broadly.

| Owner | Table | Constraint | Columns | References | Delete | Recommended index |
| --- | --- | --- | --- | --- | --- | --- |
| chat | `inbox_os.channel_accounts` | `channel_accounts_auth_connection_id_fkey` | `auth_connection_id` | `inbox_os.auth_connections` | NO ACTION | `idx_channel_accounts_auth_connection_id_fk` |
| chat | `inbox_os.conversation_participants` | `conversation_participants_channel_account_id_fkey` | `channel_account_id` | `inbox_os.channel_accounts` | NO ACTION | `idx_conversation_participants_channel_account_id_fk` |
| chat | `inbox_os.conversation_tags` | `conversation_tags_applied_by_user_id_fkey` | `applied_by_user_id` | `inbox_os.users` | NO ACTION | `idx_conversation_tags_applied_by_user_id_fk` |
| chat | `inbox_os.conversations` | `conversations_channel_account_id_fkey` | `channel_account_id` | `inbox_os.channel_accounts` | NO ACTION | `idx_conversations_channel_account_id_fk` |
| chat | `inbox_os.message_drafts` | `fk_message_drafts_template` | `template_id` | `inbox_os.templates` | NO ACTION | `idx_message_drafts_template_id_fk` |
| chat | `inbox_os.message_drafts` | `message_drafts_channel_id_fkey` | `channel_id` | `inbox_os.channels` | NO ACTION | `idx_message_drafts_channel_id_fk` |
| identity-platform | `public.agency_invites` | `agency_invites_invited_by_user_id_users_id_fk` | `invited_by_user_id` | `public.users` | SET NULL | `idx_agency_invites_invited_by_user_id_fk` |
| identity-platform | `public.agency_invites` | `agency_invites_invited_user_id_users_id_fk` | `invited_user_id` | `public.users` | SET NULL | `idx_agency_invites_invited_user_id_fk` |
| asset-platform | `public.asset_records` | `asset_records_created_by_user_id_users_id_fk` | `created_by_user_id` | `public.users` | SET NULL | `idx_asset_records_created_by_user_id_fk` |
| asset-platform | `public.asset_records` | `asset_records_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_asset_records_workspace_id_fk` |
| asset-platform | `public.asset_upload_intents` | `asset_upload_intents_asset_id_asset_records_id_fk` | `asset_id` | `public.asset_records` | CASCADE | `idx_asset_upload_intents_asset_id_fk` |
| asset-platform | `public.asset_upload_intents` | `asset_upload_intents_created_by_user_id_users_id_fk` | `created_by_user_id` | `public.users` | SET NULL | `idx_asset_upload_intents_created_by_user_id_fk` |
| asset-platform | `public.asset_upload_intents` | `asset_upload_intents_organization_id_organizations_id_fk` | `organization_id` | `public.organizations` | CASCADE | `idx_asset_upload_intents_organization_id_fk` |
| asset-platform | `public.asset_upload_intents` | `asset_upload_intents_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_asset_upload_intents_workspace_id_fk` |
| data-platform | `public.booking_telemetry` | `booking_telemetry_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_booking_telemetry_workspace_id_fk` |
| chat | `public.chat_attachment_asset_links` | `chat_attachment_asset_links_created_by_user_id_fk` | `created_by_user_id` | `public.users` | SET NULL | `idx_chat_attachment_asset_links_created_by_user_id_fk` |
| chat | `public.chat_attachment_asset_links` | `chat_attachment_asset_links_verified_by_user_id_fk` | `verified_by_user_id` | `public.users` | SET NULL | `idx_chat_attachment_asset_links_verified_by_user_id_fk` |
| chat | `public.chat_attachment_asset_links` | `chat_attachment_asset_links_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_chat_attachment_asset_links_workspace_id_fk` |
| chat | `public.chat_conversation_control_actions` | `chat_conversation_control_actions_conversation_id_fkey` | `conversation_id` | `public.chat_chats` | CASCADE | `idx_chat_conversation_control_actions_conversation_id_fk` |
| chat | `public.chat_conversation_control_analysis_artifacts` | `chat_conversation_control_analysis_artifac_conversation_id_fkey` | `conversation_id` | `public.chat_chats` | CASCADE | `idx_chat_conversation_control_analysis_artifacts_conve_d637e3d0` |
| chat | `public.chat_inbox_conversation_links` | `chat_inbox_conversation_links_created_by_user_id_fk` | `created_by_user_id` | `public.users` | SET NULL | `idx_chat_inbox_conversation_links_created_by_user_id_fk` |
| chat | `public.chat_inbox_conversation_links` | `chat_inbox_conversation_links_verified_by_user_id_fk` | `verified_by_user_id` | `public.users` | SET NULL | `idx_chat_inbox_conversation_links_verified_by_user_id_fk` |
| chat | `public.chat_inbox_conversation_links` | `chat_inbox_conversation_links_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_chat_inbox_conversation_links_workspace_id_fk` |
| chat | `public.chat_inbox_message_links` | `chat_inbox_message_links_created_by_user_id_fk` | `created_by_user_id` | `public.users` | SET NULL | `idx_chat_inbox_message_links_created_by_user_id_fk` |
| chat | `public.chat_inbox_message_links` | `chat_inbox_message_links_verified_by_user_id_fk` | `verified_by_user_id` | `public.users` | SET NULL | `idx_chat_inbox_message_links_verified_by_user_id_fk` |
| chat | `public.chat_inbox_message_links` | `chat_inbox_message_links_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_chat_inbox_message_links_workspace_id_fk` |
| chat | `public.chat_notifications` | `chat_notifications_comment_id_fkey` | `comment_id` | `public.chat_message_comments` | CASCADE | `idx_chat_notifications_comment_id_fk` |
| chat | `public.chat_notifications` | `chat_notifications_sender_user_id_fkey` | `sender_user_id` | `public.users` | CASCADE | `idx_chat_notifications_sender_user_id_fk` |
| data-platform | `public.client_email_domains` | `client_email_domains_created_by_user_id_fkey` | `created_by_user_id` | `public.users` | SET NULL | `idx_client_email_domains_created_by_user_id_fk` |
| data-platform | `public.client_email_domains` | `client_email_domains_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_client_email_domains_workspace_id_fk` |
| data-platform | `public.company_custom_domains` | `company_custom_domains_created_by_user_id_fkey` | `created_by_user_id` | `public.users` | SET NULL | `idx_company_custom_domains_created_by_user_id_fk` |
| data-platform | `public.company_custom_domains` | `company_custom_domains_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_company_custom_domains_workspace_id_fk` |
| data-platform | `public.component_telemetry` | `component_telemetry_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_component_telemetry_workspace_id_fk` |
| data-platform | `public.consent_records` | `consent_records_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_consent_records_workspace_id_fk` |
| creative | `public.creative_ab_test_variants` | `creative_ab_test_variants_ab_test_id_creative_ab_tests_id_fk` | `ab_test_id` | `public.creative_ab_tests` | CASCADE | `idx_creative_ab_test_variants_ab_test_id_fk` |
| creative | `public.creative_ab_test_variants` | `creative_ab_test_variants_asset_id_creative_uploaded_assets_id_` | `asset_id` | `public.creative_uploaded_assets` | SET NULL | `idx_creative_ab_test_variants_asset_id_fk` |
| creative | `public.creative_ab_tests` | `creative_ab_tests_campaign_id_creative_campaigns_id_fk` | `campaign_id` | `public.creative_campaigns` | CASCADE | `idx_creative_ab_tests_campaign_id_fk` |
| creative | `public.creative_ad_groups` | `creative_ad_groups_campaign_id_creative_campaigns_id_fk` | `campaign_id` | `public.creative_campaigns` | CASCADE | `idx_creative_ad_groups_campaign_id_fk` |
| creative | `public.creative_ai_generation_jobs` | `creative_ai_generation_jobs_created_by_user_id_users_id_fk` | `created_by_user_id` | `public.users` | SET NULL | `idx_creative_ai_generation_jobs_created_by_user_id_fk` |
| creative | `public.creative_ai_generation_jobs` | `creative_ai_generation_jobs_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_ai_generation_jobs_workspace_id_fk` |
| creative | `public.creative_ai_workflows` | `creative_ai_workflows_created_by_user_id_users_id_fk` | `created_by_user_id` | `public.users` | SET NULL | `idx_creative_ai_workflows_created_by_user_id_fk` |
| creative | `public.creative_ai_workflows` | `creative_ai_workflows_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_ai_workflows_workspace_id_fk` |
| creative | `public.creative_api_keys` | `creative_api_keys_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_api_keys_workspace_id_fk` |
| creative | `public.creative_api_usage_hourly` | `creative_api_usage_hourly_api_key_id_creative_api_keys_id_fk` | `api_key_id` | `public.creative_api_keys` | CASCADE | `idx_creative_api_usage_hourly_api_key_id_fk` |
| creative | `public.creative_approval_history` | `creative_approval_history_organization_id_organizations_id_fk` | `organization_id` | `public.organizations` | CASCADE | `idx_creative_approval_history_organization_id_fk` |
| creative | `public.creative_approval_history` | `creative_approval_history_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_approval_history_workspace_id_fk` |
| creative | `public.creative_audiences` | `creative_audiences_sync_run_id_creative_sync_runs_id_fk` | `sync_run_id` | `public.creative_sync_runs` | SET NULL | `idx_creative_audiences_sync_run_id_fk` |
| creative | `public.creative_audiences` | `creative_audiences_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_audiences_workspace_id_fk` |
| creative | `public.creative_brand_themes` | `creative_brand_themes_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_brand_themes_workspace_id_fk` |
| creative | `public.creative_campaign_audiences` | `creative_campaign_audiences_audience_id_creative_audiences_id_f` | `audience_id` | `public.creative_audiences` | CASCADE | `idx_creative_campaign_audiences_audience_id_fk` |
| creative | `public.creative_campaigns` | `creative_campaigns_sync_run_id_creative_sync_runs_id_fk` | `sync_run_id` | `public.creative_sync_runs` | SET NULL | `idx_creative_campaigns_sync_run_id_fk` |
| creative | `public.creative_campaigns` | `creative_campaigns_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_campaigns_workspace_id_fk` |
| creative | `public.creative_content_templates` | `creative_content_templates_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_content_templates_workspace_id_fk` |
| creative | `public.creative_creative_campaigns` | `creative_creative_campaigns_campaign_id_creative_campaigns_id_f` | `campaign_id` | `public.creative_campaigns` | CASCADE | `idx_creative_creative_campaigns_campaign_id_fk` |
| creative | `public.creative_creatives` | `creative_creatives_sync_run_id_creative_sync_runs_id_fk` | `sync_run_id` | `public.creative_sync_runs` | SET NULL | `idx_creative_creatives_sync_run_id_fk` |
| creative | `public.creative_creatives` | `creative_creatives_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_creatives_workspace_id_fk` |
| creative | `public.creative_deck_folders` | `creative_deck_folders_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_deck_folders_workspace_id_fk` |
| creative | `public.creative_decks` | `creative_decks_folder_id_creative_deck_folders_id_fk` | `folder_id` | `public.creative_deck_folders` | SET NULL | `idx_creative_decks_folder_id_fk` |
| creative | `public.creative_decks` | `creative_decks_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_decks_workspace_id_fk` |
| creative | `public.creative_landing_page_projects` | `creative_landing_page_projects_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_landing_page_projects_workspace_id_fk` |
| creative | `public.creative_lead_magnet_folders` | `creative_lead_magnet_folders_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_lead_magnet_folders_workspace_id_fk` |
| creative | `public.creative_lead_magnets` | `creative_lead_magnets_folder_id_creative_lead_magnet_folders_id` | `folder_id` | `public.creative_lead_magnet_folders` | SET NULL | `idx_creative_lead_magnets_folder_id_fk` |
| creative | `public.creative_lead_magnets` | `creative_lead_magnets_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_lead_magnets_workspace_id_fk` |
| creative | `public.creative_live_accounts` | `creative_live_accounts_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_live_accounts_workspace_id_fk` |
| creative | `public.creative_live_destinations` | `creative_live_destinations_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_live_destinations_workspace_id_fk` |
| creative | `public.creative_live_platforms` | `creative_live_platforms_organization_id_organizations_id_fk` | `organization_id` | `public.organizations` | CASCADE | `idx_creative_live_platforms_organization_id_fk` |
| creative | `public.creative_live_platforms` | `creative_live_platforms_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_live_platforms_workspace_id_fk` |
| creative | `public.creative_live_stream_jobs` | `creative_live_stream_jobs_event_fk` | `organization_id`, `event_record_key` | `public.creative_live_events` | CASCADE | `idx_creative_live_stream_jobs_organization_id_event_re_2ce7af8f` |
| creative | `public.creative_live_stream_jobs` | `creative_live_stream_jobs_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_live_stream_jobs_workspace_id_fk` |
| creative | `public.creative_marketing_assets` | `creative_marketing_assets_sync_run_id_creative_sync_runs_id_fk` | `sync_run_id` | `public.creative_sync_runs` | SET NULL | `idx_creative_marketing_assets_sync_run_id_fk` |
| creative | `public.creative_marketing_assets` | `creative_marketing_assets_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_marketing_assets_workspace_id_fk` |
| creative | `public.creative_media_channels` | `creative_media_channels_organization_id_organizations_id_fk` | `organization_id` | `public.organizations` | CASCADE | `idx_creative_media_channels_organization_id_fk` |
| creative | `public.creative_media_channels` | `creative_media_channels_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_media_channels_workspace_id_fk` |
| creative | `public.creative_media_initiatives` | `creative_media_initiatives_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_media_initiatives_workspace_id_fk` |
| creative | `public.creative_media_wins` | `creative_media_wins_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_media_wins_workspace_id_fk` |
| creative | `public.creative_object_library_items` | `creative_object_library_items_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_object_library_items_workspace_id_fk` |
| creative | `public.creative_reporting_campaign_summaries` | `creative_reporting_campaign_summaries_campaign_id_creative_camp` | `campaign_id` | `public.creative_campaigns` | SET NULL | `idx_creative_reporting_campaign_summaries_campaign_id_fk` |
| creative | `public.creative_swipe_items` | `creative_swipe_items_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_swipe_items_workspace_id_fk` |
| creative | `public.creative_team_members` | `creative_team_members_organization_id_organizations_id_fk` | `organization_id` | `public.organizations` | CASCADE | `idx_creative_team_members_organization_id_fk` |
| creative | `public.creative_team_members` | `creative_team_members_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_team_members_workspace_id_fk` |
| creative | `public.creative_uploaded_asset_errors` | `creative_uploaded_asset_errors_asset_id_creative_uploaded_asset` | `asset_id` | `public.creative_uploaded_assets` | CASCADE | `idx_creative_uploaded_asset_errors_asset_id_fk` |
| creative | `public.creative_uploaded_assets` | `creative_uploaded_assets_sync_run_id_creative_sync_runs_id_fk` | `sync_run_id` | `public.creative_sync_runs` | SET NULL | `idx_creative_uploaded_assets_sync_run_id_fk` |
| creative | `public.creative_uploaded_assets` | `creative_uploaded_assets_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_uploaded_assets_workspace_id_fk` |
| creative | `public.creative_video_editor_projects` | `creative_video_editor_projects_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_video_editor_projects_workspace_id_fk` |
| creative | `public.creative_video_render_jobs` | `creative_video_render_jobs_output_asset_record_id_asset_records` | `output_asset_record_id` | `public.asset_records` | SET NULL | `idx_creative_video_render_jobs_output_asset_record_id_fk` |
| creative | `public.creative_video_render_jobs` | `creative_video_render_jobs_project_id_projects_id_fk` | `project_id` | `public.creative_video_editor_projects` | CASCADE | `idx_creative_video_render_jobs_project_id_fk` |
| creative | `public.creative_video_render_jobs` | `creative_video_render_jobs_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_video_render_jobs_workspace_id_fk` |
| creative | `public.creative_writer_room_concepts` | `creative_writer_room_concepts_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_creative_writer_room_concepts_workspace_id_fk` |
| crm | `public.crm_accounts` | `crm_accounts_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_accounts_workspace_id_fk` |
| crm | `public.crm_agreements` | `crm_agreements_sync_run_id_crm_sync_runs_id_fk` | `sync_run_id` | `public.crm_sync_runs` | SET NULL | `idx_crm_agreements_sync_run_id_fk` |
| crm | `public.crm_agreements` | `crm_agreements_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_agreements_workspace_id_fk` |
| crm | `public.crm_ai_review_results` | `crm_ai_review_results_reviewed_by_user_id_users_id_fk` | `reviewed_by_user_id` | `public.users` | SET NULL | `idx_crm_ai_review_results_reviewed_by_user_id_fk` |
| crm | `public.crm_ai_review_results` | `crm_ai_review_results_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_ai_review_results_workspace_id_fk` |
| crm | `public.crm_api_keys` | `crm_api_keys_integration_id_crm_integrations_id_fk` | `integration_id` | `public.crm_integrations` | SET NULL | `idx_crm_api_keys_integration_id_fk` |
| crm | `public.crm_api_keys` | `crm_api_keys_organization_id_organizations_id_fk` | `organization_id` | `public.organizations` | CASCADE | `idx_crm_api_keys_organization_id_fk` |
| crm | `public.crm_api_keys` | `crm_api_keys_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_api_keys_workspace_id_fk` |
| crm | `public.crm_automation_templates` | `crm_automation_templates_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_automation_templates_workspace_id_fk` |
| crm | `public.crm_automation_versions` | `crm_automation_versions_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_automation_versions_workspace_id_fk` |
| crm | `public.crm_automations` | `crm_automations_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_automations_workspace_id_fk` |
| crm | `public.crm_brand_themes` | `crm_brand_themes_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_brand_themes_workspace_id_fk` |
| crm | `public.crm_calendar_bookings` | `crm_calendar_bookings_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_calendar_bookings_workspace_id_fk` |
| crm | `public.crm_channels` | `crm_channels_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_channels_workspace_id_fk` |
| crm | `public.crm_clauses` | `crm_clauses_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_clauses_workspace_id_fk` |
| crm | `public.crm_companies` | `crm_companies_sync_run_id_crm_sync_runs_id_fk` | `sync_run_id` | `public.crm_sync_runs` | SET NULL | `idx_crm_companies_sync_run_id_fk` |
| crm | `public.crm_company_enrichment_results` | `crm_company_enrichment_results_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_company_enrichment_results_workspace_id_fk` |
| crm | `public.crm_company_targets` | `crm_company_targets_company_id_crm_companies_id_fk` | `company_id` | `public.crm_companies` | SET NULL | `idx_crm_company_targets_company_id_fk` |
| crm | `public.crm_company_targets` | `crm_company_targets_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_company_targets_workspace_id_fk` |
| crm | `public.crm_contact_enrichment_results` | `crm_contact_enrichment_results_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_contact_enrichment_results_workspace_id_fk` |
| crm | `public.crm_contact_list_memberships` | `crm_contact_list_memberships_contact_id_crm_contacts_id_fk` | `contact_id` | `public.crm_contacts` | CASCADE | `idx_crm_contact_list_memberships_contact_id_fk` |
| crm | `public.crm_contact_lists` | `crm_contact_lists_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_contact_lists_workspace_id_fk` |
| crm | `public.crm_contact_tag_memberships` | `crm_contact_tag_memberships_tag_id_crm_tags_id_fk` | `tag_id` | `public.crm_tags` | CASCADE | `idx_crm_contact_tag_memberships_tag_id_fk` |
| crm | `public.crm_contacts` | `crm_contacts_sync_run_id_crm_sync_runs_id_fk` | `sync_run_id` | `public.crm_sync_runs` | SET NULL | `idx_crm_contacts_sync_run_id_fk` |
| crm | `public.crm_custom_properties` | `crm_custom_properties_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_custom_properties_workspace_id_fk` |
| crm | `public.crm_customer_invoices` | `crm_customer_invoices_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_customer_invoices_workspace_id_fk` |
| crm | `public.crm_deal_stage_history` | `crm_deal_stage_history_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_deal_stage_history_workspace_id_fk` |
| crm | `public.crm_deals` | `crm_deals_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_deals_workspace_id_fk` |
| crm | `public.crm_deck_categories` | `crm_deck_categories_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_deck_categories_workspace_id_fk` |
| crm | `public.crm_deck_folders` | `crm_deck_folders_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_deck_folders_workspace_id_fk` |
| crm | `public.crm_decks` | `crm_decks_category_id_crm_deck_categories_id_fk` | `category_id` | `public.crm_deck_categories` | SET NULL | `idx_crm_decks_category_id_fk` |
| crm | `public.crm_decks` | `crm_decks_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_decks_workspace_id_fk` |
| crm | `public.crm_document_folders` | `crm_document_folders_parent_folder_id_crm_document_folders_id_f` | `parent_folder_id` | `public.crm_document_folders` | SET NULL | `idx_crm_document_folders_parent_folder_id_fk` |
| crm | `public.crm_document_folders` | `crm_document_folders_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_document_folders_workspace_id_fk` |
| crm | `public.crm_document_recipients` | `crm_document_recipients_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_document_recipients_workspace_id_fk` |
| crm | `public.crm_document_signing_completions` | `crm_document_signing_completions_organization_id_organizations_` | `organization_id` | `public.organizations` | CASCADE | `idx_crm_document_signing_completions_organization_id_fk` |
| crm | `public.crm_document_signing_completions` | `crm_document_signing_completions_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_document_signing_completions_workspace_id_fk` |
| crm | `public.crm_document_signing_sessions` | `crm_document_signing_sessions_organization_id_organizations_id_` | `organization_id` | `public.organizations` | CASCADE | `idx_crm_document_signing_sessions_organization_id_fk` |
| crm | `public.crm_document_signing_sessions` | `crm_document_signing_sessions_recipient_id_crm_document_recipie` | `recipient_id` | `public.crm_document_recipients` | CASCADE | `idx_crm_document_signing_sessions_recipient_id_fk` |
| crm | `public.crm_document_signing_sessions` | `crm_document_signing_sessions_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_document_signing_sessions_workspace_id_fk` |
| crm | `public.crm_document_team_members` | `crm_document_team_members_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_document_team_members_workspace_id_fk` |
| crm | `public.crm_documents` | `crm_documents_template_id_crm_templates_id_fk` | `template_id` | `public.crm_templates` | SET NULL | `idx_crm_documents_template_id_fk` |
| crm | `public.crm_documents` | `crm_documents_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_documents_workspace_id_fk` |
| crm | `public.crm_enrichment_providers` | `crm_enrichment_providers_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_enrichment_providers_workspace_id_fk` |
| crm | `public.crm_enrichment_rules` | `crm_enrichment_rules_provider_id_crm_enrichment_providers_id_fk` | `provider_id` | `public.crm_enrichment_providers` | SET NULL | `idx_crm_enrichment_rules_provider_id_fk` |
| crm | `public.crm_enrichment_rules` | `crm_enrichment_rules_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_enrichment_rules_workspace_id_fk` |
| crm | `public.crm_forecast_periods` | `crm_forecast_periods_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_forecast_periods_workspace_id_fk` |
| crm | `public.crm_form_submissions` | `crm_form_submissions_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_form_submissions_workspace_id_fk` |
| crm | `public.crm_forms_and_surveys` | `crm_forms_and_surveys_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_forms_and_surveys_workspace_id_fk` |
| crm | `public.crm_growth_tools` | `crm_growth_tools_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_growth_tools_workspace_id_fk` |
| crm | `public.crm_integrations` | `crm_integrations_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_integrations_workspace_id_fk` |
| crm | `public.crm_jobs` | `crm_jobs_sync_run_id_crm_sync_runs_id_fk` | `sync_run_id` | `public.crm_sync_runs` | SET NULL | `idx_crm_jobs_sync_run_id_fk` |
| crm | `public.crm_jobs` | `crm_jobs_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_jobs_workspace_id_fk` |
| crm | `public.crm_lead_magnet_folders` | `crm_lead_magnet_folders_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_lead_magnet_folders_workspace_id_fk` |
| crm | `public.crm_lead_magnets` | `crm_lead_magnets_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_lead_magnets_workspace_id_fk` |
| crm | `public.crm_lead_scoring_rules` | `crm_lead_scoring_rules_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_lead_scoring_rules_workspace_id_fk` |
| crm | `public.crm_locations` | `crm_locations_sync_run_id_crm_sync_runs_id_fk` | `sync_run_id` | `public.crm_sync_runs` | SET NULL | `idx_crm_locations_sync_run_id_fk` |
| crm | `public.crm_locations` | `crm_locations_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_locations_workspace_id_fk` |
| crm | `public.crm_media_kits` | `crm_media_kits_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_media_kits_workspace_id_fk` |
| crm | `public.crm_niches` | `crm_niches_sync_run_id_crm_sync_runs_id_fk` | `sync_run_id` | `public.crm_sync_runs` | SET NULL | `idx_crm_niches_sync_run_id_fk` |
| crm | `public.crm_niches` | `crm_niches_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_niches_workspace_id_fk` |
| crm | `public.crm_notifications` | `crm_notifications_user_id_users_id_fk` | `user_id` | `public.users` | SET NULL | `idx_crm_notifications_user_id_fk` |
| crm | `public.crm_notifications` | `crm_notifications_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_notifications_workspace_id_fk` |
| crm | `public.crm_offers` | `crm_offers_sync_run_id_crm_sync_runs_id_fk` | `sync_run_id` | `public.crm_sync_runs` | SET NULL | `idx_crm_offers_sync_run_id_fk` |
| crm | `public.crm_offers` | `crm_offers_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_offers_workspace_id_fk` |
| crm | `public.crm_payment_links` | `crm_payment_links_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_payment_links_workspace_id_fk` |
| crm | `public.crm_pipeline_definitions` | `crm_pipeline_definitions_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_pipeline_definitions_workspace_id_fk` |
| crm | `public.crm_pipeline_stages` | `crm_pipeline_stages_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_pipeline_stages_workspace_id_fk` |
| crm | `public.crm_pitch_decks` | `crm_pitch_decks_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_pitch_decks_workspace_id_fk` |
| crm | `public.crm_properties` | `crm_properties_sync_run_id_crm_sync_runs_id_fk` | `sync_run_id` | `public.crm_sync_runs` | SET NULL | `idx_crm_properties_sync_run_id_fk` |
| crm | `public.crm_property_decks` | `crm_property_decks_property_id_crm_properties_id_fk` | `property_id` | `public.crm_properties` | SET NULL | `idx_crm_property_decks_property_id_fk` |
| crm | `public.crm_property_decks` | `crm_property_decks_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_property_decks_workspace_id_fk` |
| crm | `public.crm_property_enrichment_results` | `crm_property_enrichment_results_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_property_enrichment_results_workspace_id_fk` |
| crm | `public.crm_record_refs` | `crm_record_refs_sync_run_id_crm_sync_runs_id_fk` | `sync_run_id` | `public.crm_sync_runs` | SET NULL | `idx_crm_record_refs_sync_run_id_fk` |
| crm | `public.crm_record_refs` | `crm_record_refs_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_record_refs_workspace_id_fk` |
| crm | `public.crm_renewals` | `crm_renewals_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_renewals_workspace_id_fk` |
| crm | `public.crm_research_items` | `crm_research_items_sync_run_id_crm_sync_runs_id_fk` | `sync_run_id` | `public.crm_sync_runs` | SET NULL | `idx_crm_research_items_sync_run_id_fk` |
| crm | `public.crm_research_items` | `crm_research_items_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_research_items_workspace_id_fk` |
| crm | `public.crm_sales_quota_periods` | `crm_sales_quota_periods_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_sales_quota_periods_workspace_id_fk` |
| crm | `public.crm_sales_quotas` | `crm_sales_quotas_period_fk` | `period_id` | `public.crm_sales_quota_periods` | SET NULL | `idx_crm_sales_quotas_period_id_fk` |
| crm | `public.crm_sales_quotas` | `crm_sales_quotas_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_sales_quotas_workspace_id_fk` |
| crm | `public.crm_saved_views` | `crm_saved_views_user_id_users_id_fk` | `user_id` | `public.users` | SET NULL | `idx_crm_saved_views_user_id_fk` |
| crm | `public.crm_saved_views` | `crm_saved_views_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_saved_views_workspace_id_fk` |
| crm | `public.crm_script_templates` | `crm_script_templates_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_script_templates_workspace_id_fk` |
| crm | `public.crm_segments` | `crm_segments_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_segments_workspace_id_fk` |
| crm | `public.crm_sending_domains` | `crm_sending_domains_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_sending_domains_workspace_id_fk` |
| crm | `public.crm_settings_webhooks` | `crm_settings_webhooks_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_settings_webhooks_workspace_id_fk` |
| crm | `public.crm_sources` | `crm_sources_sync_run_id_crm_sync_runs_id_fk` | `sync_run_id` | `public.crm_sync_runs` | SET NULL | `idx_crm_sources_sync_run_id_fk` |
| crm | `public.crm_sources` | `crm_sources_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_sources_workspace_id_fk` |
| crm | `public.crm_suppressed_contacts` | `crm_suppressed_contacts_contact_id_crm_contacts_id_fk` | `contact_id` | `public.crm_contacts` | SET NULL | `idx_crm_suppressed_contacts_contact_id_fk` |
| crm | `public.crm_suppressed_contacts` | `crm_suppressed_contacts_organization_id_organizations_id_fk` | `organization_id` | `public.organizations` | CASCADE | `idx_crm_suppressed_contacts_organization_id_fk` |
| crm | `public.crm_suppressed_contacts` | `crm_suppressed_contacts_suppressed_by_user_id_users_id_fk` | `suppressed_by_user_id` | `public.users` | SET NULL | `idx_crm_suppressed_contacts_suppressed_by_user_id_fk` |
| crm | `public.crm_suppressed_contacts` | `crm_suppressed_contacts_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_suppressed_contacts_workspace_id_fk` |
| crm | `public.crm_tags` | `crm_tags_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_tags_workspace_id_fk` |
| crm | `public.crm_templates` | `crm_templates_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_templates_workspace_id_fk` |
| crm | `public.crm_units` | `crm_units_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_units_workspace_id_fk` |
| crm | `public.crm_vsl_templates` | `crm_vsl_templates_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_vsl_templates_workspace_id_fk` |
| crm | `public.crm_webinar_kits` | `crm_webinar_kits_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_webinar_kits_workspace_id_fk` |
| crm | `public.crm_workflow_insights` | `crm_workflow_insights_automation_id_crm_automations_id_fk` | `automation_id` | `public.crm_automations` | SET NULL | `idx_crm_workflow_insights_automation_id_fk` |
| crm | `public.crm_workflow_insights` | `crm_workflow_insights_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_crm_workflow_insights_workspace_id_fk` |
| data-platform | `public.email_list_members` | `email_list_members_organization_id_organizations_id_fk` | `organization_id` | `public.organizations` | CASCADE | `idx_email_list_members_organization_id_fk` |
| data-platform | `public.email_list_members` | `email_list_members_subscriber_id_email_subscribers_id_fk` | `subscriber_id` | `public.email_subscribers` | CASCADE | `idx_email_list_members_subscriber_id_fk` |
| data-platform | `public.email_lists` | `email_lists_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_email_lists_workspace_id_fk` |
| data-platform | `public.email_send_recipients` | `email_send_recipients_organization_id_organizations_id_fk` | `organization_id` | `public.organizations` | CASCADE | `idx_email_send_recipients_organization_id_fk` |
| data-platform | `public.email_send_recipients` | `email_send_recipients_subscriber_id_email_subscribers_id_fk` | `subscriber_id` | `public.email_subscribers` | SET NULL | `idx_email_send_recipients_subscriber_id_fk` |
| data-platform | `public.email_sends` | `email_sends_list_id_email_lists_id_fk` | `list_id` | `public.email_lists` | SET NULL | `idx_email_sends_list_id_fk` |
| data-platform | `public.email_sends` | `email_sends_message_id_email_messages_id_fk` | `message_id` | `public.email_messages` | CASCADE | `idx_email_sends_message_id_fk` |
| data-platform | `public.email_sends` | `email_sends_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_email_sends_workspace_id_fk` |
| data-platform | `public.email_subscribers` | `email_subscribers_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_email_subscribers_workspace_id_fk` |
| data-platform | `public.email_suppressions` | `email_suppressions_source_send_id_email_sends_id_fk` | `source_send_id` | `public.email_sends` | SET NULL | `idx_email_suppressions_source_send_id_fk` |
| data-platform | `public.email_suppressions` | `email_suppressions_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_email_suppressions_workspace_id_fk` |
| data-platform | `public.experience_definitions` | `experience_definitions_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_experience_definitions_workspace_id_fk` |
| data-platform | `public.experience_edges` | `experience_edges_from_node_id_experience_nodes_id_fk` | `from_node_id` | `public.experience_nodes` | CASCADE | `idx_experience_edges_from_node_id_fk` |
| data-platform | `public.experience_edges` | `experience_edges_to_node_id_experience_nodes_id_fk` | `to_node_id` | `public.experience_nodes` | CASCADE | `idx_experience_edges_to_node_id_fk` |
| data-platform | `public.experience_edges` | `experience_edges_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_experience_edges_workspace_id_fk` |
| data-platform | `public.experience_identity_links` | `experience_identity_links_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_experience_identity_links_workspace_id_fk` |
| data-platform | `public.experience_metrics` | `experience_metrics_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_experience_metrics_workspace_id_fk` |
| data-platform | `public.experience_nodes` | `experience_nodes_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_experience_nodes_workspace_id_fk` |
| data-platform | `public.experience_sessions` | `experience_sessions_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_experience_sessions_workspace_id_fk` |
| data-platform | `public.experience_versions` | `experience_versions_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_experience_versions_workspace_id_fk` |
| finance | `public.finance_accounting_adjustments` | `finance_accounting_adjustments_approved_by_user_id_fk` | `approved_by_user_id` | `public.users` | SET NULL | `idx_finance_accounting_adjustments_approved_by_user_id_fk` |
| finance | `public.finance_accounting_adjustments` | `finance_accounting_adjustments_linked_journal_entry_id_fk` | `linked_journal_entry_id` | `public.finance_journal_entries` | SET NULL | `idx_finance_accounting_adjustments_linked_journal_entry_id_fk` |
| finance | `public.finance_accounting_adjustments` | `finance_accounting_adjustments_owner_user_id_fk` | `owner_user_id` | `public.users` | SET NULL | `idx_finance_accounting_adjustments_owner_user_id_fk` |
| finance | `public.finance_accounting_adjustments` | `finance_accounting_adjustments_posted_by_user_id_fk` | `posted_by_user_id` | `public.users` | SET NULL | `idx_finance_accounting_adjustments_posted_by_user_id_fk` |
| finance | `public.finance_accounting_adjustments` | `finance_accounting_adjustments_prepared_by_user_id_fk` | `prepared_by_user_id` | `public.users` | SET NULL | `idx_finance_accounting_adjustments_prepared_by_user_id_fk` |
| finance | `public.finance_accounting_adjustments` | `finance_accounting_adjustments_reviewed_by_user_id_fk` | `reviewed_by_user_id` | `public.users` | SET NULL | `idx_finance_accounting_adjustments_reviewed_by_user_id_fk` |
| finance | `public.finance_accounting_adjustments` | `finance_accounting_adjustments_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_accounting_adjustments_workspace_id_fk` |
| finance | `public.finance_bank_reconciliation_exceptions` | `finance_bank_reconciliation_exceptions_owner_user_id_fk` | `owner_user_id` | `public.users` | SET NULL | `idx_finance_bank_reconciliation_exceptions_owner_user_id_fk` |
| finance | `public.finance_bank_reconciliation_exceptions` | `finance_bank_reconciliation_exceptions_resolved_by_user_id_fk` | `resolved_by_user_id` | `public.users` | SET NULL | `idx_finance_bank_reconciliation_exceptions_resolved_by_b07ada23` |
| finance | `public.finance_bank_reconciliation_matches` | `finance_bank_reconciliation_matches_ledger_entry_id_fk` | `ledger_entry_id` | `public.finance_journal_entries` | SET NULL | `idx_finance_bank_reconciliation_matches_ledger_entry_id_fk` |
| finance | `public.finance_bank_reconciliation_matches` | `finance_bank_reconciliation_matches_matched_by_user_id_fk` | `matched_by_user_id` | `public.users` | SET NULL | `idx_finance_bank_reconciliation_matches_matched_by_user_id_fk` |
| finance | `public.finance_bank_reconciliations` | `finance_bank_reconciliations_ledger_account_id_fk` | `ledger_account_id` | `public.finance_chart_accounts` | SET NULL | `idx_finance_bank_reconciliations_ledger_account_id_fk` |
| finance | `public.finance_bank_reconciliations` | `finance_bank_reconciliations_owner_user_id_fk` | `owner_user_id` | `public.users` | SET NULL | `idx_finance_bank_reconciliations_owner_user_id_fk` |
| finance | `public.finance_bank_reconciliations` | `finance_bank_reconciliations_prepared_by_user_id_fk` | `prepared_by_user_id` | `public.users` | SET NULL | `idx_finance_bank_reconciliations_prepared_by_user_id_fk` |
| finance | `public.finance_bank_reconciliations` | `finance_bank_reconciliations_reviewed_by_user_id_fk` | `reviewed_by_user_id` | `public.users` | SET NULL | `idx_finance_bank_reconciliations_reviewed_by_user_id_fk` |
| finance | `public.finance_bank_reconciliations` | `finance_bank_reconciliations_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_bank_reconciliations_workspace_id_fk` |
| finance | `public.finance_budget_versions` | `finance_budget_versions_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_budget_versions_workspace_id_fk` |
| finance | `public.finance_card_authorizations` | `finance_card_authorizations_organization_id_organizations_id_fk` | `organization_id` | `public.organizations` | CASCADE | `idx_finance_card_authorizations_organization_id_fk` |
| finance | `public.finance_card_authorizations` | `finance_card_authorizations_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_card_authorizations_workspace_id_fk` |
| finance | `public.finance_cards` | `finance_cards_replacement_card_fk` | `replacement_card_id` | `public.finance_cards` | SET NULL | `idx_finance_cards_replacement_card_id_fk` |
| finance | `public.finance_cards` | `finance_cards_replacement_for_fk` | `replacement_for_card_id` | `public.finance_cards` | SET NULL | `idx_finance_cards_replacement_for_card_id_fk` |
| finance | `public.finance_cards` | `finance_cards_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_cards_workspace_id_fk` |
| finance | `public.finance_chart_accounts` | `finance_chart_accounts_created_by_user_id_fk` | `created_by_user_id` | `public.users` | SET NULL | `idx_finance_chart_accounts_created_by_user_id_fk` |
| finance | `public.finance_chart_accounts` | `finance_chart_accounts_updated_by_user_id_fk` | `updated_by_user_id` | `public.users` | SET NULL | `idx_finance_chart_accounts_updated_by_user_id_fk` |
| finance | `public.finance_chart_accounts` | `finance_chart_accounts_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_chart_accounts_workspace_id_fk` |
| finance | `public.finance_close_periods` | `finance_close_periods_owner_user_id_fk` | `owner_user_id` | `public.users` | SET NULL | `idx_finance_close_periods_owner_user_id_fk` |
| finance | `public.finance_close_periods` | `finance_close_periods_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_close_periods_workspace_id_fk` |
| finance | `public.finance_close_signoffs` | `finance_close_signoffs_signer_user_id_fk` | `signer_user_id` | `public.users` | SET NULL | `idx_finance_close_signoffs_signer_user_id_fk` |
| finance | `public.finance_close_task_dependencies` | `finance_close_task_dependencies_close_period_id_fk` | `close_period_id` | `public.finance_close_periods` | CASCADE | `idx_finance_close_task_dependencies_close_period_id_fk` |
| finance | `public.finance_close_task_dependencies` | `finance_close_task_dependencies_depends_on_task_id_fk` | `depends_on_task_id` | `public.finance_close_tasks` | CASCADE | `idx_finance_close_task_dependencies_depends_on_task_id_fk` |
| finance | `public.finance_close_tasks` | `finance_close_tasks_owner_user_id_fk` | `owner_user_id` | `public.users` | SET NULL | `idx_finance_close_tasks_owner_user_id_fk` |
| finance | `public.finance_close_tasks` | `finance_close_tasks_reviewed_by_user_id_fk` | `reviewed_by_user_id` | `public.users` | SET NULL | `idx_finance_close_tasks_reviewed_by_user_id_fk` |
| finance | `public.finance_consolidation_adjustments` | `finance_consolidation_adjustments_entity_id_fk` | `entity_id` | `public.finance_entities` | SET NULL | `idx_finance_consolidation_adjustments_entity_id_fk` |
| finance | `public.finance_consolidation_adjustments` | `finance_consolidation_adjustments_linked_journal_entry_id_fk` | `linked_journal_entry_id` | `public.finance_journal_entries` | SET NULL | `idx_finance_consolidation_adjustments_linked_journal_e_a65cc135` |
| finance | `public.finance_consolidation_adjustments` | `finance_consolidation_adjustments_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_consolidation_adjustments_workspace_id_fk` |
| finance | `public.finance_employee_expenses` | `finance_employee_expenses_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_employee_expenses_workspace_id_fk` |
| finance | `public.finance_entities` | `finance_entities_parent_entity_id_fk` | `parent_entity_id` | `public.finance_entities` | SET NULL | `idx_finance_entities_parent_entity_id_fk` |
| finance | `public.finance_entities` | `finance_entities_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_entities_workspace_id_fk` |
| finance | `public.finance_financial_statement_drilldowns` | `finance_financial_statement_drilldowns_account_id_fk` | `account_id` | `public.finance_chart_accounts` | SET NULL | `idx_finance_financial_statement_drilldowns_account_id_fk` |
| finance | `public.finance_financial_statement_drilldowns` | `finance_financial_statement_drilldowns_entity_id_fk` | `entity_id` | `public.finance_entities` | SET NULL | `idx_finance_financial_statement_drilldowns_entity_id_fk` |
| finance | `public.finance_financial_statement_drilldowns` | `finance_financial_statement_drilldowns_journal_entry_id_fk` | `journal_entry_id` | `public.finance_journal_entries` | SET NULL | `idx_finance_financial_statement_drilldowns_journal_entry_id_fk` |
| finance | `public.finance_financial_statement_drilldowns` | `finance_financial_statement_drilldowns_journal_line_id_fk` | `journal_line_id` | `public.finance_journal_lines` | SET NULL | `idx_finance_financial_statement_drilldowns_journal_line_id_fk` |
| finance | `public.finance_financial_statement_lines` | `finance_financial_statement_lines_parent_line_id_fk` | `parent_line_id` | `public.finance_financial_statement_lines` | SET NULL | `idx_finance_financial_statement_lines_parent_line_id_fk` |
| finance | `public.finance_financial_statements` | `finance_financial_statements_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_financial_statements_workspace_id_fk` |
| finance | `public.finance_forecast_assumption_sets` | `finance_forecast_assumption_sets_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_forecast_assumption_sets_workspace_id_fk` |
| finance | `public.finance_forecast_scenario_projections` | `finance_forecast_scenario_projections_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_forecast_scenario_projections_workspace_id_fk` |
| finance | `public.finance_intercompany_balances` | `finance_intercompany_balances_ap_account_id_fk` | `ap_account_id` | `public.finance_chart_accounts` | SET NULL | `idx_finance_intercompany_balances_ap_account_id_fk` |
| finance | `public.finance_intercompany_balances` | `finance_intercompany_balances_ar_account_id_fk` | `ar_account_id` | `public.finance_chart_accounts` | SET NULL | `idx_finance_intercompany_balances_ar_account_id_fk` |
| finance | `public.finance_intercompany_balances` | `finance_intercompany_balances_from_entity_id_fk` | `from_entity_id` | `public.finance_entities` | CASCADE | `idx_finance_intercompany_balances_from_entity_id_fk` |
| finance | `public.finance_intercompany_balances` | `finance_intercompany_balances_to_entity_id_fk` | `to_entity_id` | `public.finance_entities` | CASCADE | `idx_finance_intercompany_balances_to_entity_id_fk` |
| finance | `public.finance_intercompany_balances` | `finance_intercompany_balances_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_intercompany_balances_workspace_id_fk` |
| finance | `public.finance_intercompany_eliminations` | `finance_intercompany_eliminations_balance_id_fk` | `balance_id` | `public.finance_intercompany_balances` | SET NULL | `idx_finance_intercompany_eliminations_balance_id_fk` |
| finance | `public.finance_intercompany_eliminations` | `finance_intercompany_eliminations_from_entity_id_fk` | `from_entity_id` | `public.finance_entities` | CASCADE | `idx_finance_intercompany_eliminations_from_entity_id_fk` |
| finance | `public.finance_intercompany_eliminations` | `finance_intercompany_eliminations_to_entity_id_fk` | `to_entity_id` | `public.finance_entities` | CASCADE | `idx_finance_intercompany_eliminations_to_entity_id_fk` |
| finance | `public.finance_intercompany_eliminations` | `finance_intercompany_eliminations_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_intercompany_eliminations_workspace_id_fk` |
| finance | `public.finance_merchant_disputes` | `finance_merchant_disputes_organization_id_organizations_id_fk` | `organization_id` | `public.organizations` | CASCADE | `idx_finance_merchant_disputes_organization_id_fk` |
| finance | `public.finance_merchant_disputes` | `finance_merchant_disputes_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_merchant_disputes_workspace_id_fk` |
| finance | `public.finance_merchant_payouts` | `finance_merchant_payouts_organization_id_organizations_id_fk` | `organization_id` | `public.organizations` | CASCADE | `idx_finance_merchant_payouts_organization_id_fk` |
| finance | `public.finance_merchant_payouts` | `finance_merchant_payouts_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_merchant_payouts_workspace_id_fk` |
| finance | `public.finance_merchant_risk_alerts` | `finance_merchant_risk_alerts_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_merchant_risk_alerts_workspace_id_fk` |
| finance | `public.finance_merchants` | `finance_merchants_created_by_user_id_fk` | `created_by_user_id` | `public.users` | SET NULL | `idx_finance_merchants_created_by_user_id_fk` |
| finance | `public.finance_merchants` | `finance_merchants_updated_by_user_id_fk` | `updated_by_user_id` | `public.users` | SET NULL | `idx_finance_merchants_updated_by_user_id_fk` |
| finance | `public.finance_merchants` | `finance_merchants_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_merchants_workspace_id_fk` |
| finance | `public.finance_planning_variance_observations` | `finance_planning_variance_observations_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_planning_variance_observations_workspace_id_fk` |
| finance | `public.finance_report_exports` | `finance_report_exports_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_report_exports_workspace_id_fk` |
| finance | `public.finance_tax_deductions_credits` | `finance_tax_deductions_credits_organization_id_organizations_id` | `organization_id` | `public.organizations` | CASCADE | `idx_finance_tax_deductions_credits_organization_id_fk` |
| finance | `public.finance_tax_deductions_credits` | `finance_tax_deductions_credits_tax_workspace_id_fk` | `tax_workspace_id` | `public.finance_tax_return_workspaces` | CASCADE | `idx_finance_tax_deductions_credits_tax_workspace_id_fk` |
| finance | `public.finance_tax_deductions_credits` | `finance_tax_deductions_credits_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_tax_deductions_credits_workspace_id_fk` |
| finance | `public.finance_tax_documents` | `finance_tax_documents_tax_workspace_id_fk` | `tax_workspace_id` | `public.finance_tax_return_workspaces` | CASCADE | `idx_finance_tax_documents_tax_workspace_id_fk` |
| finance | `public.finance_tax_documents` | `finance_tax_documents_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_tax_documents_workspace_id_fk` |
| finance | `public.finance_tax_export_packets` | `finance_tax_export_packets_tax_workspace_id_fk` | `tax_workspace_id` | `public.finance_tax_return_workspaces` | CASCADE | `idx_finance_tax_export_packets_tax_workspace_id_fk` |
| finance | `public.finance_tax_export_packets` | `finance_tax_export_packets_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_tax_export_packets_workspace_id_fk` |
| finance | `public.finance_tax_form_outputs` | `finance_tax_form_outputs_tax_workspace_id_fk` | `tax_workspace_id` | `public.finance_tax_return_workspaces` | CASCADE | `idx_finance_tax_form_outputs_tax_workspace_id_fk` |
| finance | `public.finance_tax_form_outputs` | `finance_tax_form_outputs_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_tax_form_outputs_workspace_id_fk` |
| finance | `public.finance_tax_income_items` | `finance_tax_income_items_document_id_fk` | `document_id` | `public.finance_tax_documents` | SET NULL | `idx_finance_tax_income_items_document_id_fk` |
| finance | `public.finance_tax_income_items` | `finance_tax_income_items_tax_workspace_id_fk` | `tax_workspace_id` | `public.finance_tax_return_workspaces` | CASCADE | `idx_finance_tax_income_items_tax_workspace_id_fk` |
| finance | `public.finance_tax_income_items` | `finance_tax_income_items_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_tax_income_items_workspace_id_fk` |
| finance | `public.finance_tax_payments` | `finance_tax_payments_tax_workspace_id_fk` | `tax_workspace_id` | `public.finance_tax_return_workspaces` | CASCADE | `idx_finance_tax_payments_tax_workspace_id_fk` |
| finance | `public.finance_tax_payments` | `finance_tax_payments_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_tax_payments_workspace_id_fk` |
| finance | `public.finance_tax_return_workspaces` | `finance_tax_return_workspaces_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_finance_tax_return_workspaces_workspace_id_fk` |
| data-platform | `public.front_end_preview_drafts` | `front_end_preview_drafts_created_by_user_id_users_id_fk` | `created_by_user_id` | `public.users` | SET NULL | `idx_front_end_preview_drafts_created_by_user_id_fk` |
| data-platform | `public.front_end_preview_drafts` | `front_end_preview_drafts_updated_by_user_id_users_id_fk` | `updated_by_user_id` | `public.users` | SET NULL | `idx_front_end_preview_drafts_updated_by_user_id_fk` |
| data-platform | `public.front_end_preview_drafts` | `front_end_preview_drafts_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_front_end_preview_drafts_workspace_id_fk` |
| data-platform | `public.game_asset_bundle_items` | `game_asset_bundle_items_asset_id_fkey` | `asset_id` | `public.game_asset_definitions` | CASCADE | `idx_game_asset_bundle_items_asset_id_fk` |
| data-platform | `public.game_asset_bundles` | `game_asset_bundles_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_game_asset_bundles_workspace_id_fk` |
| data-platform | `public.game_asset_definitions` | `game_asset_definitions_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_game_asset_definitions_workspace_id_fk` |
| data-platform | `public.game_auction_bids` | `game_auction_bids_auction_id_fkey` | `auction_id` | `public.game_auctions` | CASCADE | `idx_game_auction_bids_auction_id_fk` |
| data-platform | `public.game_auction_bids` | `game_auction_bids_bidder_user_id_fkey` | `bidder_user_id` | `public.users` | NO ACTION | `idx_game_auction_bids_bidder_user_id_fk` |
| data-platform | `public.game_auctions` | `game_auctions_current_bidder_user_id_fkey` | `current_bidder_user_id` | `public.users` | SET NULL | `idx_game_auctions_current_bidder_user_id_fk` |
| data-platform | `public.game_auctions` | `game_auctions_item_id_fkey` | `item_id` | `public.game_items` | CASCADE | `idx_game_auctions_item_id_fk` |
| data-platform | `public.game_auctions` | `game_auctions_seller_user_id_fkey` | `seller_user_id` | `public.users` | NO ACTION | `idx_game_auctions_seller_user_id_fk` |
| data-platform | `public.game_auctions` | `game_auctions_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_game_auctions_workspace_id_fk` |
| data-platform | `public.game_guild_members` | `game_guild_members_member_user_id_fkey` | `member_user_id` | `public.users` | CASCADE | `idx_game_guild_members_member_user_id_fk` |
| data-platform | `public.game_guilds` | `game_guilds_leader_user_id_fkey` | `leader_user_id` | `public.users` | SET NULL | `idx_game_guilds_leader_user_id_fk` |
| data-platform | `public.game_guilds` | `game_guilds_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_game_guilds_workspace_id_fk` |
| data-platform | `public.game_inventory_items` | `game_inventory_items_item_id_fkey` | `item_id` | `public.game_items` | CASCADE | `idx_game_inventory_items_item_id_fk` |
| data-platform | `public.game_inventory_items` | `game_inventory_items_player_user_id_fkey` | `player_user_id` | `public.users` | NO ACTION | `idx_game_inventory_items_player_user_id_fk` |
| data-platform | `public.game_inventory_items` | `game_inventory_items_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_game_inventory_items_workspace_id_fk` |
| data-platform | `public.game_items` | `game_items_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_game_items_workspace_id_fk` |
| data-platform | `public.game_leaderboard_scores` | `game_leaderboard_scores_player_user_id_fkey` | `player_user_id` | `public.users` | CASCADE | `idx_game_leaderboard_scores_player_user_id_fk` |
| data-platform | `public.game_loadout_slots` | `game_loadout_slots_item_id_fkey` | `item_id` | `public.game_items` | SET NULL | `idx_game_loadout_slots_item_id_fk` |
| data-platform | `public.game_loadout_slots` | `game_loadout_slots_organization_id_fkey` | `organization_id` | `public.organizations` | CASCADE | `idx_game_loadout_slots_organization_id_fk` |
| data-platform | `public.game_loadouts` | `game_loadouts_player_user_id_fkey` | `player_user_id` | `public.users` | NO ACTION | `idx_game_loadouts_player_user_id_fk` |
| data-platform | `public.game_loadouts` | `game_loadouts_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_game_loadouts_workspace_id_fk` |
| data-platform | `public.game_session_saves` | `game_session_saves_owner_user_id_fkey` | `owner_user_id` | `public.users` | CASCADE | `idx_game_session_saves_owner_user_id_fk` |
| data-platform | `public.game_wallets` | `game_wallets_player_user_id_fkey` | `player_user_id` | `public.users` | NO ACTION | `idx_game_wallets_player_user_id_fk` |
| data-platform | `public.game_wallets` | `game_wallets_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_game_wallets_workspace_id_fk` |
| data-platform | `public.google_calendar_oauth_states` | `google_calendar_oauth_states_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | SET NULL | `idx_google_calendar_oauth_states_workspace_id_fk` |
| data-platform | `public.inbox_attachment_asset_links` | `inbox_attachment_asset_links_created_by_user_id_fk` | `created_by_user_id` | `public.users` | SET NULL | `idx_inbox_attachment_asset_links_created_by_user_id_fk` |
| data-platform | `public.inbox_attachment_asset_links` | `inbox_attachment_asset_links_verified_by_user_id_fk` | `verified_by_user_id` | `public.users` | SET NULL | `idx_inbox_attachment_asset_links_verified_by_user_id_fk` |
| data-platform | `public.inbox_attachment_asset_links` | `inbox_attachment_asset_links_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_inbox_attachment_asset_links_workspace_id_fk` |
| data-platform | `public.integration_provider_freshness_cursors` | `integration_provider_freshness_cursors_organization_id_organiza` | `organization_id` | `public.organizations` | CASCADE | `idx_integration_provider_freshness_cursors_organization_id_fk` |
| data-platform | `public.integration_provider_freshness_cursors` | `integration_provider_freshness_cursors_workspace_id_workspaces_` | `workspace_id` | `public.workspaces` | CASCADE | `idx_integration_provider_freshness_cursors_workspace_id_fk` |
| legal | `public.legal_contract_approval_steps` | `legal_contract_approval_steps_approver_user_id_fkey` | `approver_user_id` | `public.users` | SET NULL | `idx_legal_contract_approval_steps_approver_user_id_fk` |
| legal | `public.legal_contract_approval_steps` | `legal_contract_approval_steps_contract_id_fkey` | `contract_id` | `public.legal_contract_records` | CASCADE | `idx_legal_contract_approval_steps_contract_id_fk` |
| legal | `public.legal_contract_parties` | `legal_contract_parties_contract_id_fkey` | `contract_id` | `public.legal_contract_records` | CASCADE | `idx_legal_contract_parties_contract_id_fk` |
| legal | `public.legal_contract_recipients` | `legal_contract_recipients_contract_id_fkey` | `contract_id` | `public.legal_contract_records` | CASCADE | `idx_legal_contract_recipients_contract_id_fk` |
| legal | `public.legal_contract_records` | `legal_contract_records_owner_user_id_fkey` | `owner_user_id` | `public.users` | SET NULL | `idx_legal_contract_records_owner_user_id_fk` |
| legal | `public.legal_contract_records` | `legal_contract_records_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_legal_contract_records_workspace_id_fk` |
| legal | `public.legal_contract_reviews` | `legal_contract_reviews_contract_id_fkey` | `contract_id` | `public.legal_contract_records` | CASCADE | `idx_legal_contract_reviews_contract_id_fk` |
| legal | `public.legal_contract_reviews` | `legal_contract_reviews_reviewer_user_id_fkey` | `reviewer_user_id` | `public.users` | SET NULL | `idx_legal_contract_reviews_reviewer_user_id_fk` |
| legal | `public.legal_contract_version_clauses` | `legal_contract_version_clauses_contract_id_fkey` | `contract_id` | `public.legal_contract_records` | CASCADE | `idx_legal_contract_version_clauses_contract_id_fk` |
| legal | `public.legal_contract_version_clauses` | `legal_contract_version_clauses_contract_version_id_fkey` | `contract_version_id` | `public.legal_contract_versions` | CASCADE | `idx_legal_contract_version_clauses_contract_version_id_fk` |
| legal | `public.legal_contract_versions` | `legal_contract_versions_author_user_id_fkey` | `author_user_id` | `public.users` | SET NULL | `idx_legal_contract_versions_author_user_id_fk` |
| legal | `public.legal_contract_versions` | `legal_contract_versions_contract_id_fkey` | `contract_id` | `public.legal_contract_records` | CASCADE | `idx_legal_contract_versions_contract_id_fk` |
| legal | `public.legal_ip_assets` | `legal_ip_assets_owner_user_id_fkey` | `owner_user_id` | `public.users` | SET NULL | `idx_legal_ip_assets_owner_user_id_fk` |
| legal | `public.legal_litigation_documents` | `legal_litigation_documents_litigation_matter_id_fkey` | `litigation_matter_id` | `public.legal_litigation_matters` | CASCADE | `idx_legal_litigation_documents_litigation_matter_id_fk` |
| legal | `public.legal_litigation_hearings` | `legal_litigation_hearings_litigation_matter_id_fkey` | `litigation_matter_id` | `public.legal_litigation_matters` | CASCADE | `idx_legal_litigation_hearings_litigation_matter_id_fk` |
| legal | `public.legal_litigation_settlements` | `legal_litigation_settlements_litigation_matter_id_fkey` | `litigation_matter_id` | `public.legal_litigation_matters` | CASCADE | `idx_legal_litigation_settlements_litigation_matter_id_fk` |
| legal | `public.legal_matters` | `legal_matters_owner_user_id_fkey` | `owner_user_id` | `public.users` | SET NULL | `idx_legal_matters_owner_user_id_fk` |
| legal | `public.legal_matters` | `legal_matters_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_legal_matters_workspace_id_fk` |
| legal | `public.legal_obligations` | `legal_obligations_contract_id_fkey` | `contract_id` | `public.legal_contract_records` | SET NULL | `idx_legal_obligations_contract_id_fk` |
| legal | `public.legal_obligations` | `legal_obligations_owner_user_id_fkey` | `owner_user_id` | `public.users` | SET NULL | `idx_legal_obligations_owner_user_id_fk` |
| legal | `public.legal_operations_records` | `legal_operations_records_related_matter_id_fkey` | `related_matter_id` | `public.legal_matters` | SET NULL | `idx_legal_operations_records_related_matter_id_fk` |
| legal | `public.legal_operations_records` | `legal_operations_records_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_legal_operations_records_workspace_id_fk` |
| legal | `public.legal_requests` | `legal_requests_requester_user_id_fkey` | `requester_user_id` | `public.users` | SET NULL | `idx_legal_requests_requester_user_id_fk` |
| legal | `public.legal_requests` | `legal_requests_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_legal_requests_workspace_id_fk` |
| data-platform | `public.memory_promotion_queue` | `memory_promotion_queue_event_id_fkey` | `event_id` | `public.memory_events` | CASCADE | `idx_memory_promotion_queue_event_id_fk` |
| data-platform | `public.model_versions` | `model_versions_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_model_versions_workspace_id_fk` |
| data-platform | `public.offer_telemetry` | `offer_telemetry_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_offer_telemetry_workspace_id_fk` |
| data-platform | `public.optimization_policies` | `optimization_policies_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_optimization_policies_workspace_id_fk` |
| identity-platform | `public.organization_billing_settings` | `organization_billing_settings_managed_by_user_id_users_id_fk` | `managed_by_user_id` | `public.users` | SET NULL | `idx_organization_billing_settings_managed_by_user_id_fk` |
| identity-platform | `public.organization_billing_subscriptions` | `organization_billing_subscriptions_managed_by_user_id_fk` | `managed_by_user_id` | `public.users` | SET NULL | `idx_organization_billing_subscriptions_managed_by_user_id_fk` |
| identity-platform | `public.organization_invites` | `organization_invites_invited_by_user_id_users_id_fk` | `invited_by_user_id` | `public.users` | SET NULL | `idx_organization_invites_invited_by_user_id_fk` |
| identity-platform | `public.organization_invites` | `organization_invites_invited_user_id_users_id_fk` | `invited_user_id` | `public.users` | SET NULL | `idx_organization_invites_invited_user_id_fk` |
| identity-platform | `public.organizations` | `organizations_created_by_user_id_users_id_fk` | `created_by_user_id` | `public.users` | SET NULL | `idx_organizations_created_by_user_id_fk` |
| data-platform | `public.outreach_action_queue` | `outreach_action_queue_actor_user_id_fkey` | `actor_user_id` | `public.users` | NO ACTION | `idx_outreach_action_queue_actor_user_id_fk` |
| data-platform | `public.outreach_suppression_rules` | `outreach_suppression_rules_created_by_user_id_fkey` | `created_by_user_id` | `public.users` | NO ACTION | `idx_outreach_suppression_rules_created_by_user_id_fk` |
| data-platform | `public.placement_rules` | `placement_rules_experience_id_experience_definitions_id_fk` | `experience_id` | `public.experience_definitions` | CASCADE | `idx_placement_rules_experience_id_fk` |
| data-platform | `public.placement_rules` | `placement_rules_placement_id_placements_id_fk` | `placement_id` | `public.placements` | CASCADE | `idx_placement_rules_placement_id_fk` |
| data-platform | `public.placement_rules` | `placement_rules_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_placement_rules_workspace_id_fk` |
| data-platform | `public.placement_views` | `placement_views_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_placement_views_workspace_id_fk` |
| data-platform | `public.placements` | `placements_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_placements_workspace_id_fk` |
| product | `public.product_backorders` | `product_backorders_fulfillment_order_id_fkey` | `fulfillment_order_id` | `public.product_fulfillment_orders` | CASCADE | `idx_product_backorders_fulfillment_order_id_fk` |
| product | `public.product_backorders` | `product_backorders_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_backorders_sku_id_fk` |
| product | `public.product_backorders` | `product_backorders_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_backorders_workspace_id_fk` |
| product | `public.product_bills_of_material` | `product_bills_of_material_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_bills_of_material_sku_id_fk` |
| product | `public.product_bills_of_material` | `product_bills_of_material_uom_id_fkey` | `uom_id` | `public.product_units_of_measure` | SET NULL | `idx_product_bills_of_material_uom_id_fk` |
| product | `public.product_bills_of_material` | `product_bills_of_material_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_bills_of_material_workspace_id_fk` |
| product | `public.product_bin_levels` | `product_bin_levels_lot_id_fkey` | `lot_id` | `public.product_lots` | SET NULL | `idx_product_bin_levels_lot_id_fk` |
| product | `public.product_bin_levels` | `product_bin_levels_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_bin_levels_sku_id_fk` |
| product | `public.product_bin_levels` | `product_bin_levels_storage_bin_id_fkey` | `storage_bin_id` | `public.product_storage_bins` | CASCADE | `idx_product_bin_levels_storage_bin_id_fk` |
| product | `public.product_bin_levels` | `product_bin_levels_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_bin_levels_workspace_id_fk` |
| product | `public.product_bom_components` | `product_bom_components_bom_id_fkey` | `bom_id` | `public.product_bills_of_material` | CASCADE | `idx_product_bom_components_bom_id_fk` |
| product | `public.product_bom_components` | `product_bom_components_component_sku_id_fkey` | `component_sku_id` | `public.product_skus` | CASCADE | `idx_product_bom_components_component_sku_id_fk` |
| product | `public.product_bom_components` | `product_bom_components_uom_id_fkey` | `uom_id` | `public.product_units_of_measure` | SET NULL | `idx_product_bom_components_uom_id_fk` |
| product | `public.product_bom_components` | `product_bom_components_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_bom_components_workspace_id_fk` |
| product | `public.product_catalogs` | `product_catalogs_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_catalogs_workspace_id_fk` |
| product | `public.product_categories` | `product_categories_parent_category_id_fkey` | `parent_category_id` | `public.product_categories` | SET NULL | `idx_product_categories_parent_category_id_fk` |
| product | `public.product_categories` | `product_categories_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_categories_workspace_id_fk` |
| product | `public.product_cost_layers` | `product_cost_layers_inventory_node_id_fkey` | `inventory_node_id` | `public.product_inventory_nodes` | SET NULL | `idx_product_cost_layers_inventory_node_id_fk` |
| product | `public.product_cost_layers` | `product_cost_layers_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_cost_layers_sku_id_fk` |
| product | `public.product_cost_layers` | `product_cost_layers_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_cost_layers_workspace_id_fk` |
| product | `public.product_demand_forecasts` | `product_demand_forecasts_inventory_node_id_fkey` | `inventory_node_id` | `public.product_inventory_nodes` | SET NULL | `idx_product_demand_forecasts_inventory_node_id_fk` |
| product | `public.product_demand_forecasts` | `product_demand_forecasts_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_demand_forecasts_sku_id_fk` |
| product | `public.product_demand_forecasts` | `product_demand_forecasts_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_demand_forecasts_workspace_id_fk` |
| product | `public.product_field_definitions` | `product_field_definitions_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_field_definitions_workspace_id_fk` |
| product | `public.product_field_mappings` | `product_field_mappings_field_definition_id_fkey` | `field_definition_id` | `public.product_field_definitions` | CASCADE | `idx_product_field_mappings_field_definition_id_fk` |
| product | `public.product_field_mappings` | `product_field_mappings_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_field_mappings_workspace_id_fk` |
| product | `public.product_fulfillment_orders` | `product_fulfillment_orders_platform_order_id_fkey` | `platform_order_id` | `public.orders` | SET NULL | `idx_product_fulfillment_orders_platform_order_id_fk` |
| product | `public.product_fulfillment_orders` | `product_fulfillment_orders_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_fulfillment_orders_workspace_id_fk` |
| product | `public.product_gl_accounts` | `product_gl_accounts_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_gl_accounts_workspace_id_fk` |
| product | `public.product_gl_journal_lines` | `product_gl_journal_lines_gl_account_id_fkey` | `gl_account_id` | `public.product_gl_accounts` | SET NULL | `idx_product_gl_journal_lines_gl_account_id_fk` |
| product | `public.product_gl_journal_lines` | `product_gl_journal_lines_journal_entry_id_fkey` | `journal_entry_id` | `public.product_gl_journal_entries` | CASCADE | `idx_product_gl_journal_lines_journal_entry_id_fk` |
| product | `public.product_gl_journal_lines` | `product_gl_journal_lines_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_gl_journal_lines_workspace_id_fk` |
| product | `public.product_goods_receipt_lines` | `product_goods_receipt_lines_goods_receipt_id_fkey` | `goods_receipt_id` | `public.product_goods_receipts` | CASCADE | `idx_product_goods_receipt_lines_goods_receipt_id_fk` |
| product | `public.product_goods_receipt_lines` | `product_goods_receipt_lines_purchase_order_line_id_fkey` | `purchase_order_line_id` | `public.product_purchase_order_lines` | SET NULL | `idx_product_goods_receipt_lines_purchase_order_line_id_fk` |
| product | `public.product_goods_receipt_lines` | `product_goods_receipt_lines_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_goods_receipt_lines_sku_id_fk` |
| product | `public.product_goods_receipt_lines` | `product_goods_receipt_lines_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_goods_receipt_lines_workspace_id_fk` |
| product | `public.product_goods_receipts` | `product_goods_receipts_inventory_node_id_fkey` | `inventory_node_id` | `public.product_inventory_nodes` | CASCADE | `idx_product_goods_receipts_inventory_node_id_fk` |
| product | `public.product_goods_receipts` | `product_goods_receipts_purchase_order_id_fkey` | `purchase_order_id` | `public.product_purchase_orders` | SET NULL | `idx_product_goods_receipts_purchase_order_id_fk` |
| product | `public.product_goods_receipts` | `product_goods_receipts_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_goods_receipts_workspace_id_fk` |
| product | `public.product_inventory_levels` | `product_inventory_levels_inventory_node_id_fkey` | `inventory_node_id` | `public.product_inventory_nodes` | CASCADE | `idx_product_inventory_levels_inventory_node_id_fk` |
| product | `public.product_inventory_levels` | `product_inventory_levels_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_inventory_levels_sku_id_fk` |
| product | `public.product_inventory_levels` | `product_inventory_levels_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_inventory_levels_workspace_id_fk` |
| product | `public.product_inventory_nodes` | `product_inventory_nodes_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_inventory_nodes_workspace_id_fk` |
| product | `public.product_lending_programs` | `product_lending_programs_catalog_id_fkey` | `catalog_id` | `public.product_catalogs` | SET NULL | `idx_product_lending_programs_catalog_id_fk` |
| product | `public.product_lending_programs` | `product_lending_programs_organization_id_fkey` | `organization_id` | `public.organizations` | CASCADE | `idx_product_lending_programs_organization_id_fk` |
| product | `public.product_lending_programs` | `product_lending_programs_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_lending_programs_workspace_id_fk` |
| product | `public.product_lots` | `product_lots_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_lots_sku_id_fk` |
| product | `public.product_lots` | `product_lots_supplier_id_fkey` | `supplier_id` | `public.product_suppliers` | SET NULL | `idx_product_lots_supplier_id_fk` |
| product | `public.product_lots` | `product_lots_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_lots_workspace_id_fk` |
| product | `public.product_order_allocations` | `product_order_allocations_fulfillment_order_id_fkey` | `fulfillment_order_id` | `public.product_fulfillment_orders` | CASCADE | `idx_product_order_allocations_fulfillment_order_id_fk` |
| product | `public.product_order_allocations` | `product_order_allocations_inventory_node_id_fkey` | `inventory_node_id` | `public.product_inventory_nodes` | SET NULL | `idx_product_order_allocations_inventory_node_id_fk` |
| product | `public.product_order_allocations` | `product_order_allocations_lot_id_fkey` | `lot_id` | `public.product_lots` | SET NULL | `idx_product_order_allocations_lot_id_fk` |
| product | `public.product_order_allocations` | `product_order_allocations_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_order_allocations_sku_id_fk` |
| product | `public.product_order_allocations` | `product_order_allocations_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_order_allocations_workspace_id_fk` |
| product | `public.product_price_books` | `product_price_books_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_price_books_workspace_id_fk` |
| product | `public.product_purchase_order_lines` | `product_purchase_order_lines_purchase_order_id_fkey` | `purchase_order_id` | `public.product_purchase_orders` | CASCADE | `idx_product_purchase_order_lines_purchase_order_id_fk` |
| product | `public.product_purchase_order_lines` | `product_purchase_order_lines_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_purchase_order_lines_sku_id_fk` |
| product | `public.product_purchase_order_lines` | `product_purchase_order_lines_uom_id_fkey` | `uom_id` | `public.product_units_of_measure` | SET NULL | `idx_product_purchase_order_lines_uom_id_fk` |
| product | `public.product_purchase_order_lines` | `product_purchase_order_lines_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_purchase_order_lines_workspace_id_fk` |
| product | `public.product_purchase_orders` | `product_purchase_orders_approved_by_user_id_fkey` | `approved_by_user_id` | `public.users` | SET NULL | `idx_product_purchase_orders_approved_by_user_id_fk` |
| product | `public.product_purchase_orders` | `product_purchase_orders_supplier_id_fkey` | `supplier_id` | `public.product_suppliers` | SET NULL | `idx_product_purchase_orders_supplier_id_fk` |
| product | `public.product_purchase_orders` | `product_purchase_orders_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_purchase_orders_workspace_id_fk` |
| product | `public.product_replenishment_policies` | `product_replenishment_policies_inventory_node_id_fkey` | `inventory_node_id` | `public.product_inventory_nodes` | SET NULL | `idx_product_replenishment_policies_inventory_node_id_fk` |
| product | `public.product_replenishment_policies` | `product_replenishment_policies_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_replenishment_policies_sku_id_fk` |
| product | `public.product_replenishment_policies` | `product_replenishment_policies_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_replenishment_policies_workspace_id_fk` |
| product | `public.product_replenishment_suggestions` | `product_replenishment_suggestions_inventory_node_id_fkey` | `inventory_node_id` | `public.product_inventory_nodes` | SET NULL | `idx_product_replenishment_suggestions_inventory_node_id_fk` |
| product | `public.product_replenishment_suggestions` | `product_replenishment_suggestions_replenishment_run_id_fkey` | `replenishment_run_id` | `public.product_replenishment_runs` | CASCADE | `idx_product_replenishment_suggestions_replenishment_run_id_fk` |
| product | `public.product_replenishment_suggestions` | `product_replenishment_suggestions_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_replenishment_suggestions_sku_id_fk` |
| product | `public.product_replenishment_suggestions` | `product_replenishment_suggestions_suggested_supplier_id_fkey` | `suggested_supplier_id` | `public.product_suppliers` | SET NULL | `idx_product_replenishment_suggestions_suggested_supplier_id_fk` |
| product | `public.product_replenishment_suggestions` | `product_replenishment_suggestions_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_replenishment_suggestions_workspace_id_fk` |
| product | `public.product_return_order_lines` | `product_return_order_lines_restock_node_id_fkey` | `restock_node_id` | `public.product_inventory_nodes` | SET NULL | `idx_product_return_order_lines_restock_node_id_fk` |
| product | `public.product_return_order_lines` | `product_return_order_lines_return_order_id_fkey` | `return_order_id` | `public.product_return_orders` | CASCADE | `idx_product_return_order_lines_return_order_id_fk` |
| product | `public.product_return_order_lines` | `product_return_order_lines_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_return_order_lines_sku_id_fk` |
| product | `public.product_return_order_lines` | `product_return_order_lines_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_return_order_lines_workspace_id_fk` |
| product | `public.product_return_orders` | `product_return_orders_fulfillment_order_id_fkey` | `fulfillment_order_id` | `public.product_fulfillment_orders` | SET NULL | `idx_product_return_orders_fulfillment_order_id_fk` |
| product | `public.product_return_orders` | `product_return_orders_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_return_orders_workspace_id_fk` |
| product | `public.product_reviews` | `product_reviews_catalog_id_fkey` | `catalog_id` | `public.product_catalogs` | CASCADE | `idx_product_reviews_catalog_id_fk` |
| product | `public.product_reviews` | `product_reviews_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_reviews_workspace_id_fk` |
| product | `public.product_routing_operations` | `product_routing_operations_routing_id_fkey` | `routing_id` | `public.product_routings` | CASCADE | `idx_product_routing_operations_routing_id_fk` |
| product | `public.product_routing_operations` | `product_routing_operations_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_routing_operations_workspace_id_fk` |
| product | `public.product_routings` | `product_routings_bom_id_fkey` | `bom_id` | `public.product_bills_of_material` | CASCADE | `idx_product_routings_bom_id_fk` |
| product | `public.product_routings` | `product_routings_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_routings_workspace_id_fk` |
| product | `public.product_seasonal_offers` | `product_seasonal_offers_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_seasonal_offers_workspace_id_fk` |
| product | `public.product_serials` | `product_serials_inventory_node_id_fkey` | `inventory_node_id` | `public.product_inventory_nodes` | SET NULL | `idx_product_serials_inventory_node_id_fk` |
| product | `public.product_serials` | `product_serials_lot_id_fkey` | `lot_id` | `public.product_lots` | SET NULL | `idx_product_serials_lot_id_fk` |
| product | `public.product_serials` | `product_serials_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_serials_sku_id_fk` |
| product | `public.product_serials` | `product_serials_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_serials_workspace_id_fk` |
| product | `public.product_shipments` | `product_shipments_fulfillment_order_id_fkey` | `fulfillment_order_id` | `public.product_fulfillment_orders` | SET NULL | `idx_product_shipments_fulfillment_order_id_fk` |
| product | `public.product_shipments` | `product_shipments_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_shipments_sku_id_fk` |
| product | `public.product_shipments` | `product_shipments_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_shipments_workspace_id_fk` |
| product | `public.product_sku_cost_policies` | `product_sku_cost_policies_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_sku_cost_policies_sku_id_fk` |
| product | `public.product_sku_cost_policies` | `product_sku_cost_policies_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_sku_cost_policies_workspace_id_fk` |
| product | `public.product_skus` | `product_skus_catalog_id_fkey` | `catalog_id` | `public.product_catalogs` | CASCADE | `idx_product_skus_catalog_id_fk` |
| product | `public.product_skus` | `product_skus_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_skus_workspace_id_fk` |
| product | `public.product_storage_bins` | `product_storage_bins_inventory_node_id_fkey` | `inventory_node_id` | `public.product_inventory_nodes` | CASCADE | `idx_product_storage_bins_inventory_node_id_fk` |
| product | `public.product_storage_bins` | `product_storage_bins_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_storage_bins_workspace_id_fk` |
| product | `public.product_suppliers` | `product_suppliers_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_suppliers_workspace_id_fk` |
| product | `public.product_units_of_measure` | `product_units_of_measure_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_units_of_measure_workspace_id_fk` |
| product | `public.product_uom_conversions` | `product_uom_conversions_from_uom_id_fkey` | `from_uom_id` | `public.product_units_of_measure` | CASCADE | `idx_product_uom_conversions_from_uom_id_fk` |
| product | `public.product_uom_conversions` | `product_uom_conversions_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_uom_conversions_sku_id_fk` |
| product | `public.product_uom_conversions` | `product_uom_conversions_to_uom_id_fkey` | `to_uom_id` | `public.product_units_of_measure` | CASCADE | `idx_product_uom_conversions_to_uom_id_fk` |
| product | `public.product_uom_conversions` | `product_uom_conversions_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_uom_conversions_workspace_id_fk` |
| product | `public.product_work_orders` | `product_work_orders_bom_id_fkey` | `bom_id` | `public.product_bills_of_material` | SET NULL | `idx_product_work_orders_bom_id_fk` |
| product | `public.product_work_orders` | `product_work_orders_inventory_node_id_fkey` | `inventory_node_id` | `public.product_inventory_nodes` | SET NULL | `idx_product_work_orders_inventory_node_id_fk` |
| product | `public.product_work_orders` | `product_work_orders_sku_id_fkey` | `sku_id` | `public.product_skus` | CASCADE | `idx_product_work_orders_sku_id_fk` |
| product | `public.product_work_orders` | `product_work_orders_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_product_work_orders_workspace_id_fk` |
| projects | `public.project_collaboration_approval_decisions` | `project_collaboration_approval_decisions_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_approval_decisions_created_b_dcecc0de` |
| projects | `public.project_collaboration_approval_decisions` | `project_collaboration_approval_decisions_reviewer_fk` | `reviewer_user_id` | `public.users` | SET NULL | `idx_project_collaboration_approval_decisions_reviewer__53a3b4d9` |
| projects | `public.project_collaboration_approval_decisions` | `project_collaboration_approval_decisions_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_approval_decisions_updated_b_84ac5bd4` |
| projects | `public.project_collaboration_approval_decisions` | `project_collaboration_approval_decisions_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_approval_decisions_workspace_id_fk` |
| projects | `public.project_collaboration_approval_requests` | `project_collaboration_approval_requests_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_approval_requests_created_by_02f5329d` |
| projects | `public.project_collaboration_approval_requests` | `project_collaboration_approval_requests_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_approval_requests_updated_by_6dd2f437` |
| projects | `public.project_collaboration_approval_requests` | `project_collaboration_approval_requests_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_approval_requests_workspace_id_fk` |
| projects | `public.project_collaboration_approval_reviewers` | `project_collaboration_approval_reviewers_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_approval_reviewers_created_b_3a726b65` |
| projects | `public.project_collaboration_approval_reviewers` | `project_collaboration_approval_reviewers_reviewer_fk` | `reviewer_user_id` | `public.users` | SET NULL | `idx_project_collaboration_approval_reviewers_reviewer__14ef343f` |
| projects | `public.project_collaboration_approval_reviewers` | `project_collaboration_approval_reviewers_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_approval_reviewers_updated_b_ed3a135d` |
| projects | `public.project_collaboration_approval_reviewers` | `project_collaboration_approval_reviewers_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_approval_reviewers_workspace_id_fk` |
| projects | `public.project_collaboration_approval_versions` | `project_collaboration_approval_versions_asset_fk` | `asset_record_id` | `public.asset_records` | SET NULL | `idx_project_collaboration_approval_versions_asset_record_id_fk` |
| projects | `public.project_collaboration_approval_versions` | `project_collaboration_approval_versions_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_approval_versions_created_by_e33fa614` |
| projects | `public.project_collaboration_approval_versions` | `project_collaboration_approval_versions_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_approval_versions_updated_by_cd6910f1` |
| projects | `public.project_collaboration_approval_versions` | `project_collaboration_approval_versions_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_approval_versions_workspace_id_fk` |
| projects | `public.project_collaboration_doc_links` | `project_collaboration_doc_links_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_doc_links_created_by_user_id_fk` |
| projects | `public.project_collaboration_doc_links` | `project_collaboration_doc_links_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_doc_links_updated_by_user_id_fk` |
| projects | `public.project_collaboration_doc_links` | `project_collaboration_doc_links_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_doc_links_workspace_id_fk` |
| projects | `public.project_collaboration_doc_templates` | `project_collaboration_doc_templates_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_doc_templates_created_by_user_id_fk` |
| projects | `public.project_collaboration_doc_templates` | `project_collaboration_doc_templates_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_doc_templates_updated_by_user_id_fk` |
| projects | `public.project_collaboration_doc_templates` | `project_collaboration_doc_templates_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_doc_templates_workspace_id_fk` |
| projects | `public.project_collaboration_docs` | `project_collaboration_docs_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_docs_created_by_user_id_fk` |
| projects | `public.project_collaboration_docs` | `project_collaboration_docs_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_docs_updated_by_user_id_fk` |
| projects | `public.project_collaboration_docs` | `project_collaboration_docs_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_docs_workspace_id_fk` |
| projects | `public.project_collaboration_external_object_links` | `project_collaboration_external_object_links_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_external_object_links_create_6c91ac46` |
| projects | `public.project_collaboration_external_object_links` | `project_collaboration_external_object_links_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_external_object_links_update_0c4e1b05` |
| projects | `public.project_collaboration_external_object_links` | `project_collaboration_external_object_links_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_external_object_links_workspace_id_fk` |
| projects | `public.project_collaboration_inbound_emails` | `project_collaboration_inbound_emails_assigned_fk` | `assigned_user_id` | `public.users` | SET NULL | `idx_project_collaboration_inbound_emails_assigned_user_id_fk` |
| projects | `public.project_collaboration_inbound_emails` | `project_collaboration_inbound_emails_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_inbound_emails_created_by_user_id_fk` |
| projects | `public.project_collaboration_inbound_emails` | `project_collaboration_inbound_emails_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_inbound_emails_updated_by_user_id_fk` |
| projects | `public.project_collaboration_inbound_emails` | `project_collaboration_inbound_emails_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_inbound_emails_workspace_id_fk` |
| projects | `public.project_collaboration_integration_accounts` | `project_collaboration_integration_accounts_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_integration_accounts_created_83c1ec19` |
| projects | `public.project_collaboration_integration_accounts` | `project_collaboration_integration_accounts_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_integration_accounts_updated_f43d1a33` |
| projects | `public.project_collaboration_integration_accounts` | `project_collaboration_integration_accounts_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_integration_accounts_workspace_id_fk` |
| projects | `public.project_collaboration_integration_sync_jobs` | `project_collaboration_integration_sync_jobs_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_integration_sync_jobs_create_a07c067c` |
| projects | `public.project_collaboration_integration_sync_jobs` | `project_collaboration_integration_sync_jobs_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_integration_sync_jobs_update_72331553` |
| projects | `public.project_collaboration_integration_sync_jobs` | `project_collaboration_integration_sync_jobs_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_integration_sync_jobs_workspace_id_fk` |
| projects | `public.project_collaboration_integration_webhooks` | `project_collaboration_integration_webhooks_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_integration_webhooks_created_92eb681f` |
| projects | `public.project_collaboration_integration_webhooks` | `project_collaboration_integration_webhooks_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_integration_webhooks_updated_925945fc` |
| projects | `public.project_collaboration_integration_webhooks` | `project_collaboration_integration_webhooks_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_integration_webhooks_workspace_id_fk` |
| projects | `public.project_collaboration_mind_map_conversions` | `project_collaboration_mind_map_conversions_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_mind_map_conversions_created_c7bbe7a7` |
| projects | `public.project_collaboration_mind_map_conversions` | `project_collaboration_mind_map_conversions_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_mind_map_conversions_updated_3bc9fd28` |
| projects | `public.project_collaboration_mind_map_conversions` | `project_collaboration_mind_map_conversions_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_mind_map_conversions_workspace_id_fk` |
| projects | `public.project_collaboration_mind_map_edges` | `project_collaboration_mind_map_edges_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_mind_map_edges_created_by_user_id_fk` |
| projects | `public.project_collaboration_mind_map_edges` | `project_collaboration_mind_map_edges_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_mind_map_edges_updated_by_user_id_fk` |
| projects | `public.project_collaboration_mind_map_edges` | `project_collaboration_mind_map_edges_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_mind_map_edges_workspace_id_fk` |
| projects | `public.project_collaboration_mind_map_nodes` | `project_collaboration_mind_map_nodes_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_mind_map_nodes_created_by_user_id_fk` |
| projects | `public.project_collaboration_mind_map_nodes` | `project_collaboration_mind_map_nodes_owner_fk` | `owner_user_id` | `public.users` | SET NULL | `idx_project_collaboration_mind_map_nodes_owner_user_id_fk` |
| projects | `public.project_collaboration_mind_map_nodes` | `project_collaboration_mind_map_nodes_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_mind_map_nodes_updated_by_user_id_fk` |
| projects | `public.project_collaboration_mind_map_nodes` | `project_collaboration_mind_map_nodes_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_mind_map_nodes_workspace_id_fk` |
| projects | `public.project_collaboration_mind_map_versions` | `project_collaboration_mind_map_versions_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_mind_map_versions_created_by_cf4fc94f` |
| projects | `public.project_collaboration_mind_map_versions` | `project_collaboration_mind_map_versions_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_mind_map_versions_updated_by_a368787c` |
| projects | `public.project_collaboration_mind_map_versions` | `project_collaboration_mind_map_versions_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_mind_map_versions_workspace_id_fk` |
| projects | `public.project_collaboration_mind_maps` | `project_collaboration_mind_maps_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_mind_maps_created_by_user_id_fk` |
| projects | `public.project_collaboration_mind_maps` | `project_collaboration_mind_maps_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_mind_maps_updated_by_user_id_fk` |
| projects | `public.project_collaboration_mind_maps` | `project_collaboration_mind_maps_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_mind_maps_workspace_id_fk` |
| projects | `public.project_collaboration_sla_clocks` | `project_collaboration_sla_clocks_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_sla_clocks_created_by_user_id_fk` |
| projects | `public.project_collaboration_sla_clocks` | `project_collaboration_sla_clocks_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_sla_clocks_updated_by_user_id_fk` |
| projects | `public.project_collaboration_sla_clocks` | `project_collaboration_sla_clocks_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_sla_clocks_workspace_id_fk` |
| projects | `public.project_collaboration_sla_policies` | `project_collaboration_sla_policies_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_sla_policies_created_by_user_id_fk` |
| projects | `public.project_collaboration_sla_policies` | `project_collaboration_sla_policies_owner_fk` | `owner_user_id` | `public.users` | SET NULL | `idx_project_collaboration_sla_policies_owner_user_id_fk` |
| projects | `public.project_collaboration_sla_policies` | `project_collaboration_sla_policies_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_sla_policies_updated_by_user_id_fk` |
| projects | `public.project_collaboration_sla_policies` | `project_collaboration_sla_policies_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_sla_policies_workspace_id_fk` |
| projects | `public.project_collaboration_whiteboard_connectors` | `project_collaboration_whiteboard_connectors_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_whiteboard_connectors_create_6e561f4f` |
| projects | `public.project_collaboration_whiteboard_connectors` | `project_collaboration_whiteboard_connectors_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_whiteboard_connectors_update_511e65ad` |
| projects | `public.project_collaboration_whiteboard_connectors` | `project_collaboration_whiteboard_connectors_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_whiteboard_connectors_workspace_id_fk` |
| projects | `public.project_collaboration_whiteboard_elements` | `project_collaboration_whiteboard_elements_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_whiteboard_elements_created__b8687b07` |
| projects | `public.project_collaboration_whiteboard_elements` | `project_collaboration_whiteboard_elements_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_whiteboard_elements_updated__ddd5dac4` |
| projects | `public.project_collaboration_whiteboard_elements` | `project_collaboration_whiteboard_elements_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_whiteboard_elements_workspace_id_fk` |
| projects | `public.project_collaboration_whiteboard_share_links` | `project_collaboration_whiteboard_share_links_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_whiteboard_share_links_creat_164fd5ed` |
| projects | `public.project_collaboration_whiteboard_share_links` | `project_collaboration_whiteboard_share_links_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_whiteboard_share_links_updat_0a1ae241` |
| projects | `public.project_collaboration_whiteboard_share_links` | `project_collaboration_whiteboard_share_links_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_whiteboard_share_links_works_0c574312` |
| projects | `public.project_collaboration_whiteboard_versions` | `project_collaboration_whiteboard_versions_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_whiteboard_versions_created__88e8c94b` |
| projects | `public.project_collaboration_whiteboard_versions` | `project_collaboration_whiteboard_versions_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_whiteboard_versions_updated__5519c8d1` |
| projects | `public.project_collaboration_whiteboard_versions` | `project_collaboration_whiteboard_versions_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_whiteboard_versions_workspace_id_fk` |
| projects | `public.project_collaboration_whiteboards` | `project_collaboration_whiteboards_created_by_fk` | `created_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_whiteboards_created_by_user_id_fk` |
| projects | `public.project_collaboration_whiteboards` | `project_collaboration_whiteboards_presenter_fk` | `presenter_user_id` | `public.users` | SET NULL | `idx_project_collaboration_whiteboards_presenter_user_id_fk` |
| projects | `public.project_collaboration_whiteboards` | `project_collaboration_whiteboards_updated_by_fk` | `updated_by_user_id` | `public.users` | RESTRICT | `idx_project_collaboration_whiteboards_updated_by_user_id_fk` |
| projects | `public.project_collaboration_whiteboards` | `project_collaboration_whiteboards_workspace_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_collaboration_whiteboards_workspace_id_fk` |
| projects | `public.project_management_custom_field_definitions` | `project_management_custom_field_definitions_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_custom_field_definitions_workspace_id_fk` |
| projects | `public.project_management_notifications` | `project_management_notifications_recipient_user_id_fk` | `recipient_user_id` | `public.users` | CASCADE | `idx_project_management_notifications_recipient_user_id_fk` |
| projects | `public.project_management_notifications` | `project_management_notifications_user_id_fk` | `user_id` | `public.users` | CASCADE | `idx_project_management_notifications_user_id_fk` |
| projects | `public.project_management_notifications` | `project_management_notifications_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_notifications_workspace_id_fk` |
| projects | `public.project_management_projects` | `project_management_projects_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_projects_workspace_id_fk` |
| projects | `public.project_management_rbac_assignments` | `project_management_rbac_assignments_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_rbac_assignments_workspace_id_fk` |
| projects | `public.project_management_rbac_roles` | `project_management_rbac_roles_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_rbac_roles_workspace_id_fk` |
| projects | `public.project_management_recurrence_instances` | `project_management_recurrence_instances_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_recurrence_instances_workspace_id_fk` |
| projects | `public.project_management_recurring_task_rules` | `project_management_recurring_task_rules_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_recurring_task_rules_workspace_id_fk` |
| projects | `public.project_management_saved_views` | `project_management_saved_views_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_saved_views_workspace_id_fk` |
| projects | `public.project_management_scrolls_approvals` | `project_management_scrolls_approvals_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_scrolls_approvals_workspace_id_fk` |
| projects | `public.project_management_sprints` | `project_management_sprints_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_sprints_workspace_id_fk` |
| projects | `public.project_management_task_dependencies` | `project_management_task_dependencies_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_task_dependencies_workspace_id_fk` |
| projects | `public.project_management_task_subtasks` | `project_management_task_subtasks_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_task_subtasks_workspace_id_fk` |
| projects | `public.project_management_task_template_fields` | `project_management_task_template_fields_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_task_template_fields_workspace_id_fk` |
| projects | `public.project_management_task_templates` | `project_management_task_templates_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_task_templates_workspace_id_fk` |
| projects | `public.project_management_tasks` | `project_management_tasks_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_tasks_workspace_id_fk` |
| projects | `public.project_management_template_task_lineage` | `project_management_template_task_lineage_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_management_template_task_lineage_workspace_id_fk` |
| projects | `public.project_workflow_definitions` | `project_workflow_definitions_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_workflow_definitions_workspace_id_fk` |
| projects | `public.project_workflow_run_steps` | `project_workflow_run_steps_organization_id_fk` | `organization_id` | `public.organizations` | CASCADE | `idx_project_workflow_run_steps_organization_id_fk` |
| projects | `public.project_workflow_run_steps` | `project_workflow_run_steps_user_id_fk` | `user_id` | `public.users` | CASCADE | `idx_project_workflow_run_steps_user_id_fk` |
| projects | `public.project_workflow_run_steps` | `project_workflow_run_steps_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_workflow_run_steps_workspace_id_fk` |
| projects | `public.project_workflow_versions` | `project_workflow_versions_user_id_fk` | `user_id` | `public.users` | CASCADE | `idx_project_workflow_versions_user_id_fk` |
| projects | `public.project_workflow_versions` | `project_workflow_versions_workspace_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_project_workflow_versions_workspace_id_fk` |
| data-platform | `public.question_metrics` | `question_metrics_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_question_metrics_workspace_id_fk` |
| data-platform | `public.question_responses` | `question_responses_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_question_responses_workspace_id_fk` |
| data-platform | `public.screen_views` | `screen_views_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_screen_views_workspace_id_fk` |
| platform-runtime | `public.service_artifacts` | `service_artifacts_actor_user_id_users_id_fk` | `actor_user_id` | `public.users` | SET NULL | `idx_service_artifacts_actor_user_id_fk` |
| platform-runtime | `public.service_artifacts` | `service_artifacts_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_service_artifacts_workspace_id_fk` |
| data-platform | `public.site_tenant_map` | `site_tenant_map_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_site_tenant_map_workspace_id_fk` |
| customer-success | `public.success_accounts` | `success_accounts_owner_user_id_fkey` | `owner_user_id` | `public.users` | SET NULL | `idx_success_accounts_owner_user_id_fk` |
| customer-success | `public.success_accounts` | `success_accounts_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_success_accounts_workspace_id_fk` |
| customer-success | `public.success_escalations` | `success_escalations_owner_user_id_fkey` | `owner_user_id` | `public.users` | SET NULL | `idx_success_escalations_owner_user_id_fk` |
| customer-success | `public.success_escalations` | `success_escalations_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_success_escalations_workspace_id_fk` |
| customer-success | `public.success_feedback` | `success_feedback_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_success_feedback_workspace_id_fk` |
| customer-success | `public.success_onboarding_milestones` | `success_onboarding_milestones_account_id_fkey` | `account_id` | `public.success_accounts` | CASCADE | `idx_success_onboarding_milestones_account_id_fk` |
| customer-success | `public.success_onboarding_milestones` | `success_onboarding_milestones_onboarding_plan_id_fkey` | `onboarding_plan_id` | `public.success_onboarding_plans` | SET NULL | `idx_success_onboarding_milestones_onboarding_plan_id_fk` |
| customer-success | `public.success_onboarding_milestones` | `success_onboarding_milestones_owner_user_id_fkey` | `owner_user_id` | `public.users` | SET NULL | `idx_success_onboarding_milestones_owner_user_id_fk` |
| customer-success | `public.success_onboarding_plans` | `success_onboarding_plans_account_id_fkey` | `account_id` | `public.success_accounts` | CASCADE | `idx_success_onboarding_plans_account_id_fk` |
| customer-success | `public.success_onboarding_plans` | `success_onboarding_plans_organization_id_fkey` | `organization_id` | `public.organizations` | CASCADE | `idx_success_onboarding_plans_organization_id_fk` |
| customer-success | `public.success_onboarding_plans` | `success_onboarding_plans_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_success_onboarding_plans_workspace_id_fk` |
| customer-success | `public.success_onboarding_templates` | `success_onboarding_templates_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_success_onboarding_templates_workspace_id_fk` |
| customer-success | `public.success_portal_workspaces` | `success_portal_workspaces_account_id_fkey` | `account_id` | `public.success_accounts` | CASCADE | `idx_success_portal_workspaces_account_id_fk` |
| customer-success | `public.success_qbr_action_items` | `success_qbr_action_items_account_id_fkey` | `account_id` | `public.success_accounts` | CASCADE | `idx_success_qbr_action_items_account_id_fk` |
| customer-success | `public.success_qbr_action_items` | `success_qbr_action_items_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_success_qbr_action_items_workspace_id_fk` |
| customer-success | `public.success_qbrs` | `success_qbrs_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_success_qbrs_workspace_id_fk` |
| customer-success | `public.success_renewals` | `success_renewals_account_id_fkey` | `account_id` | `public.success_accounts` | CASCADE | `idx_success_renewals_account_id_fk` |
| customer-success | `public.success_stakeholders` | `success_stakeholders_account_id_fkey` | `account_id` | `public.success_accounts` | CASCADE | `idx_success_stakeholders_account_id_fk` |
| tech | `public.tech_agent_availability` | `tech_agent_availability_agent_id_fkey` | `agent_id` | `public.tech_agents` | CASCADE | `idx_tech_agent_availability_agent_id_fk` |
| tech | `public.tech_agent_quality_reviews` | `tech_agent_quality_reviews_agent_id_fkey` | `agent_id` | `public.tech_agents` | CASCADE | `idx_tech_agent_quality_reviews_agent_id_fk` |
| tech | `public.tech_agent_schedules` | `tech_agent_schedules_agent_id_fkey` | `agent_id` | `public.tech_agents` | CASCADE | `idx_tech_agent_schedules_agent_id_fk` |
| tech | `public.tech_agent_training_assets` | `tech_agent_training_assets_agent_id_fkey` | `agent_id` | `public.tech_agents` | SET NULL | `idx_tech_agent_training_assets_agent_id_fk` |
| tech | `public.tech_agents` | `tech_agents_owner_team_id_fkey` | `owner_team_id` | `public.tech_agent_teams` | SET NULL | `idx_tech_agents_owner_team_id_fk` |
| tech | `public.tech_api_specs` | `tech_api_specs_service_id_fkey` | `service_id` | `public.tech_services` | SET NULL | `idx_tech_api_specs_service_id_fk` |
| tech | `public.tech_datastores` | `tech_datastores_primary_service_id_fkey` | `primary_service_id` | `public.tech_services` | SET NULL | `idx_tech_datastores_primary_service_id_fk` |
| tech | `public.tech_event_definitions` | `tech_event_definitions_producer_service_id_fkey` | `producer_service_id` | `public.tech_services` | SET NULL | `idx_tech_event_definitions_producer_service_id_fk` |
| tech | `public.tech_server_resource_caps` | `tech_server_resource_caps_organization_id_fkey` | `organization_id` | `public.organizations` | CASCADE | `idx_tech_server_resource_caps_organization_id_fk` |
| tech | `public.tech_servers` | `tech_servers_workspace_id_fkey` | `workspace_id` | `public.workspaces` | SET NULL | `idx_tech_servers_workspace_id_fk` |
| telephony | `public.telephony_call_traces` | `telephony_call_traces_route_id_fkey` | `route_id` | `public.telephony_routes` | SET NULL | `idx_telephony_call_traces_route_id_fk` |
| telephony | `public.telephony_call_traces` | `telephony_call_traces_trunk_id_fkey` | `trunk_id` | `public.telephony_trunks` | SET NULL | `idx_telephony_call_traces_trunk_id_fk` |
| telephony | `public.telephony_calls` | `telephony_calls_route_id_fkey` | `route_id` | `public.telephony_routes` | SET NULL | `idx_telephony_calls_route_id_fk` |
| telephony | `public.telephony_calls` | `telephony_calls_trunk_id_fkey` | `trunk_id` | `public.telephony_trunks` | SET NULL | `idx_telephony_calls_trunk_id_fk` |
| telephony | `public.telephony_numbers` | `telephony_numbers_provider_account_id_fkey` | `provider_account_id` | `public.telephony_provider_accounts` | SET NULL | `idx_telephony_numbers_provider_account_id_fk` |
| telephony | `public.telephony_usage_records` | `telephony_usage_records_number_id_fkey` | `number_id` | `public.telephony_numbers` | SET NULL | `idx_telephony_usage_records_number_id_fk` |
| telephony | `public.telephony_usage_records` | `telephony_usage_records_trunk_id_fkey` | `trunk_id` | `public.telephony_trunks` | SET NULL | `idx_telephony_usage_records_trunk_id_fk` |
| platform-runtime | `public.workflow_run_refs` | `workflow_run_refs_workspace_id_workspaces_id_fk` | `workspace_id` | `public.workspaces` | CASCADE | `idx_workflow_run_refs_workspace_id_fk` |
| identity-platform | `public.workspaces` | `workspaces_created_by_user_id_users_id_fk` | `created_by_user_id` | `public.users` | SET NULL | `idx_workspaces_created_by_user_id_fk` |

