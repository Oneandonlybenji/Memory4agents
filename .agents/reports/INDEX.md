# Reports Index

Complete index of every file in the report lane (`.agents/reports/`), grouped by category. Generated 2026-07-20. **318 files total.**

> This is the browse-everything index. `REPORTS_MANIFEST.csv` is the old→new path migration map; `README.md` describes the lane's purpose and conventions. The RYG completion-rated view is regenerated separately via `bun run report:index` into `.agents/Scrolls/indexes/REPORT_DOC_INDEX.md`.

## Categories

| Category | Reports (.md) | Other | Purpose |
| --- | ---: | ---: | --- |
| [agents-and-models](#agents-and-models) | 11 | 0 | Agent coordination, model routing, and model-specific execution plans. |
| [app-chat](#app-chat) | 45 | 0 | Chat app readiness, severity, and integration reports. |
| [app-crm](#app-crm) | 14 | 0 | CRM audits, enrichment strategies, ingestion indexes, and readiness plans. |
| [app-customer-success](#app-customer-success) | 4 | 0 | Customer Success and Lead Caravan reports. |
| [app-finance](#app-finance) | 5 | 0 | Finance app readiness and reporting indexes. |
| [app-game](#app-game) | 6 | 0 | Game and controller integration reports. |
| [app-product](#app-product) | 5 | 0 | Product app integration reports. |
| [app-project-management](#app-project-management) | 8 | 0 | Project Management reports, launch runbooks, and billing designs. |
| [checklists](#checklists) | 23 | 0 | Execution checklists and RYG checklist operations. |
| [data-exports](#data-exports) | 0 | 7 | CSV/JSON machine-readable report outputs. |
| [data-security-compliance](#data-security-compliance) | 20 | 0 | Database, RLS, SQL, SOC, and compliance strategy reports. |
| [evidence-and-runs](#evidence-and-runs) | 6 | 22 | Screenshots, HARs, diagnostics, scraped breakdowns, logs, run evidence. |
| [frontend-and-design](#frontend-and-design) | 81 | 0 | App Shell, frontend, design-system, creative, UI, performance, image reports. |
| [platform-and-devops](#platform-and-devops) | 49 | 0 | Docker, CI/CD, Cloudflare, server launcher, build, script, platform ops. |
| [scripts-and-tools](#scripts-and-tools) | 0 | 3 | Report helper scripts and local run utilities. |
| [strategy-and-assessments](#strategy-and-assessments) | 22 | 0 | Cross-cutting strategy, CTO, quality, guardrail, and testing assessments. |

## All reports

### agents-and-models

Agent coordination, model routing, and model-specific execution plans.

- [AGENTS_CLAUDE_IMPROVEMENT_REVIEW_2026-06-17.md — Agents And Claude Improvement Review - 2026-06-17](./agents-and-models/AGENTS_CLAUDE_IMPROVEMENT_REVIEW_2026-06-17.md) <sub>2026-06-17</sub>
- [AGENT_TASK_TELEMETRY_AND_MODEL_ROUTING_DESIGN.md — Agent task telemetry → model routing — assessment & design](./agents-and-models/AGENT_TASK_TELEMETRY_AND_MODEL_ROUTING_DESIGN.md) <sub>2026-06-09</sub>
- [AGENT_WORK_INDEX.md — Agent Work Index — who works on what](./agents-and-models/AGENT_WORK_INDEX.md) <sub>2026-06-10</sub>
- [APP_SHELL_APP_MULTI_AGENT_REVIEW_2026-06-15.md — app-shell-app — Multi-Agent Review (Severity-Confirmed)](./agents-and-models/APP_SHELL_APP_MULTI_AGENT_REVIEW_2026-06-15.md) <sub>2026-06-15</sub>
- [MODEL_INVENTORY_SCHEMA_AND_PRUNE_ASSESSMENT.md — Model Inventory / Management — Per-App Schema Generation & Data Pruning Assessment](./agents-and-models/MODEL_INVENTORY_SCHEMA_AND_PRUNE_ASSESSMENT.md) <sub>2026-06-15</sub>
- [MULTI_AGENT_STRATEGY_REVIEW.md — Multi-agent strategy review (WA-AAS Claude Code)](./agents-and-models/MULTI_AGENT_STRATEGY_REVIEW.md) <sub>2026-06-10</sub>
- [PLAN_CLAUDE_PRO.md](./agents-and-models/PLAN_CLAUDE_PRO.md) <sub>2026-06-09</sub>
- [PLAN_CODEX_GPT55.md — Work Plan — Codex GPT-5.5](./agents-and-models/PLAN_CODEX_GPT55.md) <sub>2026-06-09</sub>
- [PLAN_CODEX_SPARK.md — Work Plan — Codex Spark](./agents-and-models/PLAN_CODEX_SPARK.md) <sub>2026-06-17</sub>
- [PLAN_FABLE.md — Work Plan — Fable](./agents-and-models/PLAN_FABLE.md) <sub>2026-06-10</sub>
- [model-management-whole-repo-strategy.md — Model-Management Whole-Repo Strategy](./agents-and-models/model-management-whole-repo-strategy.md) <sub>2026-06-14</sub>

### app-chat

Chat app readiness, severity, and integration reports.

- [CHAT_APP_PRODUCTION_READINESS_REPORT.md — Chat App — Production Readiness Report](./app-chat/CHAT_APP_PRODUCTION_READINESS_REPORT.md) <sub>2026-06-15</sub>
- [CHAT_APP_SEVERITY_CONFIRMATION_2026-06-15.md — Chat App — Severity Confirmation Report](./app-chat/CHAT_APP_SEVERITY_CONFIRMATION_2026-06-15.md) <sub>2026-06-15</sub>
- [CHAT_APP_STYLING_REVIEW_AND_TOKEN_FIXES_2026-06-22.md — Chat App Styling Review & Token Fixes — 2026-06-22](./app-chat/CHAT_APP_STYLING_REVIEW_AND_TOKEN_FIXES_2026-06-22.md) <sub>2026-06-22</sub>
- [CHAT_APP_SURFACE_REVIEW_2026-06-25.md — Chat App Surface Review](./app-chat/CHAT_APP_SURFACE_REVIEW_2026-06-25.md) <sub>2026-06-25</sub>
- [PROVIDER_FALLBACK_RUNBOOK.md — Chat Provider Fallback Runbook](./app-chat/PROVIDER_FALLBACK_RUNBOOK.md) <sub>2026-06-18</sub>
- [INTEGRATIONS.md — Chat Gateway Integrations Inventory](./app-chat/from-moved-docs/services/chat/chat-gateway/INTEGRATIONS.md) <sub>2026-06-01</sub>
- [adr-chat-node-tools-behind-gateway.md — ADR: Chat Node Tools Behind Chat Gateway](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-chat-node-tools-behind-gateway.md) <sub>2026-06-04</sub>
- [adr-chat-rbac-manager-overrides.md — ADR: Chat Capability RBAC and Manager Overrides](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-chat-rbac-manager-overrides.md) <sub>2026-06-01</sub>
- [adr-client-dns-and-mailgun-domain-ownership.md — ADR: Client DNS And Mailgun Domain Ownership](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/adr-client-dns-and-mailgun-domain-ownership.md) <sub>2026-05-25</sub>
- [chat-app-class-attachment-scan-2026-04-29.md — Chat App Class-Attachment Scan (2026-04-29)](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/chat-app-class-attachment-scan-2026-04-29.md) <sub>2026-06-17</sub>
- [chat-gateway-model-generator-system-map.md — Chat Gateway and Model Generator System Map](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/chat-gateway-model-generator-system-map.md) <sub>2026-06-04</sub>
- [chat-provider-ably-matrix.md — Chat Provider Ably Matrix](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/chat-provider-ably-matrix.md) <sub>2026-05-15</sub>
- [all-apps-notification-strategy.md — All Apps Notification Strategy](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/notifications/all-apps-notification-strategy.md) <sub>2026-06-15</sub>
- [app-shell-next-30-day-tooltip-onboarding-strategy.md — App Shell 30-Day Tooltip Onboarding Strategy](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/app-shell-next-30-day-tooltip-onboarding-strategy.md) <sub>2026-06-15</sub>
- [chat-app-30-day-tooltip-onboarding-strategy.md — Chat App 30-Day Tooltip Onboarding Strategy](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/chat-app-30-day-tooltip-onboarding-strategy.md) <sub>2026-05-15</sub>
- [creative-app-30-day-tooltip-onboarding-strategy.md — Creative App 30-Day Tooltip Onboarding Strategy](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/creative-app-30-day-tooltip-onboarding-strategy.md) <sub>2026-05-15</sub>
- [crm-tool-30-day-tooltip-onboarding-strategy.md — CRM Tool 30-Day Tooltip Onboarding Strategy](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/crm-tool-30-day-tooltip-onboarding-strategy.md) <sub>2026-06-17</sub>
- [finance-app-30-day-tooltip-onboarding-strategy.md — Finance App 30-Day Tooltip Onboarding Strategy](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/finance-app-30-day-tooltip-onboarding-strategy.md) <sub>2026-05-15</sub>
- [project-management-30-day-tooltip-onboarding-strategy.md — Project Management 30-Day Tooltip Onboarding Strategy](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/project-management-30-day-tooltip-onboarding-strategy.md) <sub>2026-06-17</sub>
- [sandbox-30-day-tooltip-onboarding-strategy.md — Sandbox 30-Day Tooltip Onboarding Strategy](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/onboarding-tooltips/sandbox-30-day-tooltip-onboarding-strategy.md) <sub>2026-05-15</sub>
- [client-dns-onboarding-runbook.md — Client DNS Onboarding Runbook](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/client-dns-onboarding-runbook.md) <sub>2026-05-25</sub>
- [cloudflare-for-saas.md — Cloudflare For SaaS](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/cloudflare-for-saas.md) <sub>2026-06-15</sub>
- [contracts-next-improvements.md — Contracts Next Improvements](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/contracts-next-improvements.md) <sub>2026-05-15</sub>
- [flat-costs.md — WA-AAS Flat Cost Reference](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/flat-costs.md) <sub>2026-05-15</sub>
- [linode-cloudflare-for-saas.md — Linode + Cloudflare For SaaS](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/linode-cloudflare-for-saas.md) <sub>2026-06-15</sub>
- [mailgun-client-email-domain-runbook.md — Mailgun Client Email-Domain Runbook](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/mailgun-client-email-domain-runbook.md) <sub>2026-05-25</sub>
- [mcp-integration-candidates.md — MCP Integration Candidates](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/mcp-integration-candidates.md) <sub>2026-06-15</sub>
- [team-profile-integrations-inventory.md — Team And Profile Integrations Inventory](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/team-profile-integrations-inventory.md) <sub>2026-06-15</sub>
- [profile-team-persistence-report.md — Profile and Team Persistence Report](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/profile-team-persistence-report.md) <sub>2026-06-15</sub>
- [redpanda-temporal-dev-run.md — Redpanda And Temporal Dev Run](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/redpanda-temporal-dev-run.md) <sub>2026-06-01</sub>
- [aov-ltv-offer-tests.md — AOV to LTV Offer Tests](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/aov-ltv-offer-tests.md) <sub>2026-05-15</sub>
- [quarterly-retention-strategy.md — Quarterly Retention Strategy](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/quarterly-retention-strategy.md) <sub>2026-06-15</sub>
- [yearly-retention-strategy.md — Yearly Retention Strategy](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/retention/yearly-retention-strategy.md) <sub>2026-06-15</sub>
- [attack-surface-review.md — WA-AAS Attack Surface Review](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/attack-surface-review.md) <sub>2026-06-15</sub>
- [backend-route-permission-matrix.md — Backend Route Permission Matrix](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/backend-route-permission-matrix.md) <sub>2026-05-25</sub>
- [browser-mutation-inventory.md — Browser Mutation Inventory](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/browser-mutation-inventory.md) <sub>2026-06-15</sub>
- [csrf-origin-strategy.md — CSRF And Origin Strategy](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/csrf-origin-strategy.md) <sub>2026-06-15</sub>
- [hardening-plan.md — WA-AAS Security Hardening Plan](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/hardening-plan.md) <sub>2026-05-15</sub>
- [monitoring-and-incident-runbook.md — Security Monitoring and Incident Runbook](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/monitoring-and-incident-runbook.md) <sub>2026-05-15</sub>
- [production-startup-guardrails.md — Production Startup Guardrails](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/production-startup-guardrails.md) <sub>2026-05-15</sub>
- [red-team-runbook.md — WA-AAS Defensive Red-Team Runbook](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/red-team-runbook.md) <sub>2026-05-15</sub>
- [terminal-customization.md — Terminal Customization Options](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/terminal-customization.md) <sub>2026-06-04</sub>
- [work-summary-2026-04-28.md — WA-AAS Work Summary](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/work-summary-2026-04-28.md) <sub>2026-05-15</sub>
- [all-apps-temporal-workflow-strategy.md — All Apps Temporal Workflow Strategy](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/workflows/all-apps-temporal-workflow-strategy.md) <sub>2026-06-15</sub>
- [cron-job-strategy-5-pass.md — Cron Job Strategy In Five Passes](./app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/workflows/cron-job-strategy-5-pass.md) <sub>2026-05-15</sub>

### app-crm

CRM audits, enrichment strategies, ingestion indexes, and readiness plans.

- [CRM_CONTACT_ENRICHMENT_STRATEGY_2026-06-21.md — CRM Contact Enrichment Strategy](./app-crm/CRM_CONTACT_ENRICHMENT_STRATEGY_2026-06-21.md) <sub>2026-06-21</sub>
- [CRM_DOCUMENT_SENDING_GAP_ANALYSIS_2026-06-22.md — CRM Document Sending — Gap Analysis to Fully Green](./app-crm/CRM_DOCUMENT_SENDING_GAP_ANALYSIS_2026-06-22.md) <sub>2026-06-22</sub>
- [CRM_HANDROLLED_CONSOLIDATION.md — CRM Handrolled → Design-System Consolidation](./app-crm/CRM_HANDROLLED_CONSOLIDATION.md) <sub>2026-06-17</sub>
- [CRM_IMPROVEMENT_AUDIT.md — CRM Improvement Audit](./app-crm/CRM_IMPROVEMENT_AUDIT.md) <sub>2026-06-15</sub>
- [CRM_INGESTION_TOOLS_INDEX.md — CRM Ingestion Tools — Script Index](./app-crm/CRM_INGESTION_TOOLS_INDEX.md) <sub>2026-06-14</sub>
- [CRM_PRODUCTION_READINESS_ASSESSMENT.md — CRM Production Readiness Assessment](./app-crm/CRM_PRODUCTION_READINESS_ASSESSMENT.md) <sub>2026-06-09</sub>
- [CRM_PRODUCTION_READINESS_PLAN.md — CRM (`apps/crm-tool`) — Production Readiness Audit & Plan](./app-crm/CRM_PRODUCTION_READINESS_PLAN.md) <sub>2026-06-08</sub>
- [CRM_PROPERTY_ENRICHMENT_STRATEGY_2026-06-21.md — CRM Property Enrichment Strategy](./app-crm/CRM_PROPERTY_ENRICHMENT_STRATEGY_2026-06-21.md) <sub>2026-06-21</sub>
- [CRM_SALES_LEADERBOARD_GAP_REPORT_2026-06-22.md — CRM Sales Leaderboard Gap Report](./app-crm/CRM_SALES_LEADERBOARD_GAP_REPORT_2026-06-22.md) <sub>2026-06-22</sub>
- [CRM_VS_SALESFORCE_HUBSPOT_GHL_COMPARISON.md — WA-AAS CRM vs. Salesforce, HubSpot & GoHighLevel](./app-crm/CRM_VS_SALESFORCE_HUBSPOT_GHL_COMPARISON.md) <sub>2026-06-18</sub>
- [live-crm-airtable-fields.md — Live CRM Airtable Field Catalog](./app-crm/from-moved-docs/apps/crm-app/db/postgres-schema/live-crm-airtable-fields.md) <sub>2026-05-15</sub>
- [live-crm-postgres-tables.md — Live CRM Postgres Table Catalog](./app-crm/from-moved-docs/apps/crm-app/db/postgres-schema/live-crm-postgres-tables.md) <sub>2026-05-15</sub>
- [adr-2026-05-25-adapter-promotion.md — ADR 2026-05-25: Adapter Promotion](./app-crm/from-moved-docs/services/crm/external-api-handler/docs/adr-2026-05-25-adapter-promotion.md) <sub>2026-06-04</sub>
- [WEEKLY_OUTREACH_CADENCE.md — Weekly niche job-post outreach cadence](./app-crm/from-moved-docs/services/crm/job-post-listener/WEEKLY_OUTREACH_CADENCE.md) <sub>2026-06-11</sub>

### app-customer-success

Customer Success and Lead Caravan reports.

- [CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_2026-06-25.md — Customer Success App Surface Review - 2026-06-25](./app-customer-success/CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_2026-06-25.md) <sub>2026-06-25</sub>
- [CUSTOMER_SUCCESS_PROD_READINESS.md — Customer Success — Production-Readiness Checklist](./app-customer-success/CUSTOMER_SUCCESS_PROD_READINESS.md) <sub>2026-06-25</sub>
- [CUSTOMER_SUCCESS_WRITE_PATH_DESIGN.md — Customer Success Write Path — Design Ticket](./app-customer-success/CUSTOMER_SUCCESS_WRITE_PATH_DESIGN.md) <sub>2026-06-25</sub>
- [LEADCARAVAN_MOBILE_ONBOARDING_REPORT_2026-06-15.md — Lead Caravan Mobile Onboarding Experience Report](./app-customer-success/LEADCARAVAN_MOBILE_ONBOARDING_REPORT_2026-06-15.md) <sub>2026-06-25</sub>

### app-finance

Finance app readiness, routing ownership, and reporting indexes.

- [FINANCE_ROUTING_OWNERSHIP_REVIEW_2026-07-16.md — Finance Routing Ownership Review](./app-finance/FINANCE_ROUTING_OWNERSHIP_REVIEW_2026-07-16.md) <sub>2026-07-16</sub>
- [FINANCE_APP_SURFACES_REVIEW_2026-06-25.md — Finance App Surfaces Review - 2026-06-25](./app-finance/FINANCE_APP_SURFACES_REVIEW_2026-06-25.md) <sub>2026-06-25</sub>
- [FINANCE_PRODUCTION_READINESS_INDEX.md — Finance App — Production Readiness Index](./app-finance/FINANCE_PRODUCTION_READINESS_INDEX.md) <sub>2026-06-08</sub>
- [FINANCE_DATA_READINESS_CHECKLIST.md — Finance App Finish Checklist](./app-finance/from-moved-docs/apps/finance-app/FINANCE_DATA_READINESS_CHECKLIST.md) <sub>2026-06-15</sub>
- [live-finance-airtable-fields.md — Live Finance Airtable Field Catalog](./app-finance/from-moved-docs/apps/finance-app/db/airtable-raw-postgres/live-finance-airtable-fields.md) <sub>2026-05-15</sub>
- [live-finance-postgres-tables.md — Live Finance Postgres Table Catalog](./app-finance/from-moved-docs/apps/finance-app/db/postgres-schema/live-finance-postgres-tables.md) <sub>2026-05-15</sub>

### app-game

Game and controller integration reports.

- [CONTROLLER_GAME_LINK_REPORT.md — Controller UI ↔ Game Service — Findings & Improvement Strategy](./app-game/CONTROLLER_GAME_LINK_REPORT.md) <sub>2026-06-15</sub>
- [GAME_DEVICE_TYPE_USER_LOCATION_REPORT_2026-07-20.md — Game Device Type, User Estimate, And Location Report](./app-game/GAME_DEVICE_TYPE_USER_LOCATION_REPORT_2026-07-20.md) <sub>2026-07-20</sub>
- [GAME_ENGINE_3D_ROADMAP.md — Roadmap: From a 2D server-authoritative engine toward a 3D, editor-first, Unity/UE5-class engine](./app-game/GAME_ENGINE_3D_ROADMAP.md) <sub>2026-06-16</sub>
- [GAME_ENGINE_FEATURE_GAP_VS_UNREAL_UNITY.md — Game Engine — Feature Gap vs. Unreal 5 / Unity](./app-game/GAME_ENGINE_FEATURE_GAP_VS_UNREAL_UNITY.md) <sub>2026-06-20</sub>
- [RESEARCH_INDEX.md — Game — Research Index](./app-game/RESEARCH_INDEX.md) <sub>2026-06-26</sub>
- [adr-2026-06-15-blender-game-asset-pipeline.md — ADR: Blender as the game asset build tool](./app-game/from-moved-docs/libraries/game/asset-pipeline/docs/adr-2026-06-15-blender-game-asset-pipeline.md) <sub>2026-06-17</sub>

### app-product

Product app integration reports.

- [PRODUCT_CROSS_APP_INTEGRATION_STRATEGY.md — Product ↔ Cross-App Integration — Improvement Strategy](./app-product/PRODUCT_CROSS_APP_INTEGRATION_STRATEGY.md) <sub>2026-06-13</sub>
- [ANALYTICS_COMBINATION_PLAN.md — Plan: Combine Experiments and Analytics](./app-product/from-moved-docs/apps/product-app/src/roadmap-docs/offer-creation/ANALYTICS_COMBINATION_PLAN.md) <sub>2026-05-19</sub>
- [UX_IMPROVEMENT_PLAN.md — UX Improvement Plan: Media Planning Dashboard](./app-product/from-moved-docs/apps/product-app/src/roadmap-docs/offer-management/UX_IMPROVEMENT_PLAN.md) <sub>2026-05-19</sub>
- [product-app-erp-benchmark-2026-06-19.md — product-app vs. Leading ERP Systems — Cited Benchmark](./app-product/product-app-erp-benchmark-2026-06-19.md) <sub>2026-06-20</sub>
- [product-app-to-erp-strategy-2026-06-19.md — Strategy: Evolving the product-app into a Full ERP](./app-product/product-app-to-erp-strategy-2026-06-19.md) <sub>2026-06-20</sub>

### app-project-management

Project Management reports, launch runbooks, and billing designs.

- [PROJECTS_CLIENT_WEEKLY_REPORTING_FIELDS_AUDIT_2026-07-29.md — Projects Client Weekly Reporting Fields Audit - 2026-07-29](./app-project-management/PROJECTS_CLIENT_WEEKLY_REPORTING_FIELDS_AUDIT_2026-07-29.md) <sub>2026-07-29</sub>
- [PROJECTS_RECURRING_BILLING_DESIGN.md — Recurring Subscriptions — Design Pass](./app-project-management/PROJECTS_RECURRING_BILLING_DESIGN.md) <sub>2026-06-09</sub>
- [PROJECT_MANAGEMENT_LAUNCH_RUNBOOK.md — Project Management — Consolidated Launch Runbook](./app-project-management/PROJECT_MANAGEMENT_LAUNCH_RUNBOOK.md) <sub>2026-06-20</sub>
- [PROJECT_MANAGEMENT_SEVERITY_REVIEW_2026-06-15.md — Project-Management App — Multi-Agent Severity Review](./app-project-management/PROJECT_MANAGEMENT_SEVERITY_REVIEW_2026-06-15.md) <sub>2026-06-15</sub>
- [PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md — Projects Completion Best Practices Checklist](./app-project-management/from-moved-docs/apps/project-management-app/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md) <sub>2026-06-04</sub>
- [live-projects-airtable-fields.md — Live Projects Airtable Field Catalog](./app-project-management/from-moved-docs/apps/project-management-app/db/postgres-schema/live-projects-airtable-fields.md) <sub>2026-05-15</sub>
- [live-projects-postgres-tables.md — Live Projects Postgres Table Catalog](./app-project-management/from-moved-docs/apps/project-management-app/db/postgres-schema/live-projects-postgres-tables.md) <sub>2026-05-15</sub>
- [sample-report.md — Sample QA Report](./app-project-management/from-moved-docs/services/project-management/report-cycler/examples/input/sample-report.md) <sub>2026-05-15</sub>

### checklists

Execution checklists and RYG checklist operations.

- [APP_SHELL_APP_STRUCTURE_CHECKLIST_P0_DISCOVERY_SAFETY.md — App Shell App Structure Checklist - P0: Discovery And Safety Net](./checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P0_DISCOVERY_SAFETY.md) <sub>2026-06-17</sub>
- [APP_SHELL_APP_STRUCTURE_CHECKLIST_P1_UI_KIT_UNIFICATION.md — App Shell App Structure Checklist - P1: UI Kit Unification And Local Dedup](./checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P1_UI_KIT_UNIFICATION.md) <sub>2026-06-17</sub>
- [APP_SHELL_APP_STRUCTURE_CHECKLIST_P2_STRUCTURE_GUARDRAILS.md — App Shell App Structure Checklist - P2: Sandbox, Structure, And Guardrails](./checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P2_STRUCTURE_GUARDRAILS.md) <sub>2026-06-17</sub>
- [APP_SHELL_APP_STRUCTURE_CHECKLIST_P3_SANDBOX_DEAD_COMPONENTS.md — App Shell App Structure Checklist - P3: Sandbox Dead Components](./checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P3_SANDBOX_DEAD_COMPONENTS.md) <sub>2026-06-17</sub>
- [APP_SHELL_APP_STRUCTURE_CHECKLIST_P4_APP_SHELL_CHECK_TYPES.md — App Shell App Structure Checklist - P4: App Shell Check-Types Recovery](./checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P4_APP_SHELL_CHECK_TYPES.md) <sub>2026-06-17</sub>
- [APP_SHELL_APP_STRUCTURE_CHECKLIST_P5_FOLDER_OWNERSHIP.md](./checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P5_FOLDER_OWNERSHIP.md) <sub>2026-06-17</sub>
- [APP_SHELL_APP_STRUCTURE_CHECKLIST_P6_GUARDRAILS_DOCS.md — App Shell App Structure Checklist - P6: Guardrails Docs](./checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P6_GUARDRAILS_DOCS.md) <sub>2026-06-17</sub>
- [APP_SHELL_APP_STRUCTURE_CHECKLIST_P7_SANDBOX_TAIL_CLEANUP.md — App Shell App Structure Checklist - P7: Sandbox Tail Cleanup](./checklists/APP_SHELL_APP_STRUCTURE_CHECKLIST_P7_SANDBOX_TAIL_CLEANUP.md) <sub>2026-06-17</sub>
- [BUILD_ALL_STACK_CHECKLIST.md — Build Script Review: Root `build` Should Include All Apps + Services](./checklists/BUILD_ALL_STACK_CHECKLIST.md) <sub>2026-06-08</sub>
- [CHECKLIST_RYG_24-7_STRATEGY.md — Checklist RYG — 24/7 Agent Strategy & Schedule](./checklists/CHECKLIST_RYG_24-7_STRATEGY.md) <sub>2026-06-17</sub>
- [CONTROLLER_GAME_LINK_CHECKLIST.md — Controller UI Game Link Checklist](./checklists/CONTROLLER_GAME_LINK_CHECKLIST.md) <sub>2026-06-17</sub>
- [CREATIVE_BUILDER_COMPETITIVE_CHECKLIST.md — Creative Workflow Builder - Competitive Gap Checklist](./checklists/CREATIVE_BUILDER_COMPETITIVE_CHECKLIST.md) <sub>2026-06-16</sub>
- [CRM_PROPERTY_ENRICHMENT_CHECKLIST_2026-06-21.md — CRM Property Enrichment Checklist](./checklists/CRM_PROPERTY_ENRICHMENT_CHECKLIST_2026-06-21.md) <sub>2026-06-21</sub>
- [DATABASE_CHECKLIST_P0_CORRECTNESS_SECURITY.md — Database Checklist — P0: Correctness & Security](./checklists/DATABASE_CHECKLIST_P0_CORRECTNESS_SECURITY.md) <sub>2026-06-17</sub>
- [DATABASE_CHECKLIST_P1_INTEGRITY_PERFORMANCE.md — Database Checklist — P1: Integrity & Performance](./checklists/DATABASE_CHECKLIST_P1_INTEGRITY_PERFORMANCE.md) <sub>2026-06-17</sub>
- [DATABASE_CHECKLIST_P2_CONSISTENCY_SCALE.md — Database Checklist — P2: Consistency & Scale](./checklists/DATABASE_CHECKLIST_P2_CONSISTENCY_SCALE.md) <sub>2026-06-17</sub>
- [DATABASE_HARDENING_CHECKLIST.md — Database Hardening — Execution Checklist](./checklists/DATABASE_HARDENING_CHECKLIST.md) <sub>2026-06-17</sub>
- [SERVERS_CONTROL_PLANE_CHECKLIST.md — Servers Control Plane — Execution Checklist](./checklists/SERVERS_CONTROL_PLANE_CHECKLIST.md) <sub>2026-06-08</sub>
- [SERVER_FIX_CHECKLIST.md — `bun run server` — Fix Checklist (E2E + Cache + Stack Verification)](./checklists/SERVER_FIX_CHECKLIST.md) <sub>2026-06-17</sub>
- [SERVICE_OPTIMIZATION_PHASE_2_CHECKLIST.md — Service Optimization Phase 2 Checklist](./checklists/SERVICE_OPTIMIZATION_PHASE_2_CHECKLIST.md) <sub>2026-06-17</sub>
- [TECH_STACK_IMPROVEMENT_CHECKLIST.md — Tech Stack Improvement Checklist](./checklists/TECH_STACK_IMPROVEMENT_CHECKLIST.md) <sub>2026-06-08</sub>
- [WORKFLOW_BUILDER_RYG_INDEX.md — Workflow Builder — R/Y/G Index (all apps)](./checklists/WORKFLOW_BUILDER_RYG_INDEX.md) <sub>2026-06-10</sub>
- [leadcaravan-state-of-the-art-checklist.md — Lead Caravan — State-of-the-Art Improvement Checklist](./checklists/leadcaravan-state-of-the-art-checklist.md) <sub>2026-06-11</sub>

### data-exports

CSV/JSON machine-readable report outputs.


<details><summary>7 non-markdown file(s)</summary>

- [UNSPLASH_IMAGE_INDEX.csv](./data-exports/UNSPLASH_IMAGE_INDEX.csv)
- [crm-contact-enrichment-backlog-latest.json](./data-exports/crm-contact-enrichment-backlog-latest.json)
- [crm-duplicate-email-suppression-latest.json](./data-exports/crm-duplicate-email-suppression-latest.json)
- [repo-script-index.json](./data-exports/repo-script-index.json)
- [script-test-results.json](./data-exports/script-test-results.json)
- [tools-index.json](./data-exports/tools-index.json)
- [ts-module-metrics.csv](./data-exports/ts-module-metrics.csv)

</details>

### data-security-compliance

Database, RLS, SQL, SOC, and compliance strategy reports.

- [APPEND_ONLY_AUDIT_2026-07-16.md — Append-Only Audit - 2026-07-16](./data-security-compliance/APPEND_ONLY_AUDIT_2026-07-16.md) <sub>2026-07-16</sub>
- [ALL_APPS_TOOLS_DATA_MODEL_BASELINE_2026-07-17.md — All Apps and Tools Data-Model Baseline](./data-security-compliance/ALL_APPS_TOOLS_DATA_MODEL_BASELINE_2026-07-17.md) <sub>2026-07-17</sub>
- [ALL_APPS_TOOLS_DATA_MODEL_IMPROVEMENT_REPORT_2026-07-17.md — All Apps and Tools Data-Model Improvement Report](./data-security-compliance/ALL_APPS_TOOLS_DATA_MODEL_IMPROVEMENT_REPORT_2026-07-17.md) <sub>2026-07-17</sub>
- [DATABASE_STRUCTURE_REPORT.md — Database Structure Report — Gaps & Improvements](./data-security-compliance/DATABASE_STRUCTURE_REPORT.md) <sub>2026-06-08</sub>
- [DATABASE_UPGRADE_STRATEGY.md — Database Upgrade Strategy](./data-security-compliance/DATABASE_UPGRADE_STRATEGY.md) <sub>2026-06-17</sub>
- [FOREIGN_KEY_INDEX_AUDIT_2026-07-16.md — Foreign-Key Index Audit — 2026-07-16](./data-security-compliance/FOREIGN_KEY_INDEX_AUDIT_2026-07-16.md) <sub>2026-07-16</sub>
- [HIGH_GROWTH_RETENTION_AUDIT_2026-07-17.md — High-Growth Data Retention Audit](./data-security-compliance/HIGH_GROWTH_RETENTION_AUDIT_2026-07-17.md) <sub>2026-07-17</sub>
- [RBAC_APPS_TOOLS_READINESS_REPORT_2026-07-17.md — RBAC Apps And Tools Readiness Report](./data-security-compliance/RBAC_APPS_TOOLS_READINESS_REPORT_2026-07-17.md) <sub>2026-07-17</sub>
- [RBAC_AUDIT_2026-07-11.md — RBAC Audit - org / team(workspace) / user - 2026-07-11](./data-security-compliance/RBAC_AUDIT_2026-07-11.md) <sub>2026-07-11</sub>
- [RBAC_RLS_SETUP_TRACE_2026-08-03.md — RBAC And RLS Setup Trace](./data-security-compliance/RBAC_RLS_SETUP_TRACE_2026-08-03.md) <sub>2026-08-03</sub>
- [RBAC_ROLE_APP_TOOL_MATRIX_2026-07-17.md — RBAC Role, App, And Tool Matrix](./data-security-compliance/RBAC_ROLE_APP_TOOL_MATRIX_2026-07-17.md) <sub>2026-07-17</sub>
- [RBAC_WIRING_ASSESSMENT_2026-07-10.md — RBAC Wiring Assessment](./data-security-compliance/RBAC_WIRING_ASSESSMENT_2026-07-10.md) <sub>2026-07-10</sub>
- [REVERSIBLE_SECRET_ENCRYPTION_AUDIT_2026-07-17.md — Reversible Secret Encryption Audit](./data-security-compliance/REVERSIBLE_SECRET_ENCRYPTION_AUDIT_2026-07-17.md) <sub>2026-07-17</sub>
- [RLS_IMPLEMENTATION_PLAN.md — RLS Tenant Isolation — Phased Implementation Plan](./data-security-compliance/RLS_IMPLEMENTATION_PLAN.md) <sub>2026-06-09</sub>
- [RLS_SCHEMA_OWNERSHIP_AUDIT_2026-07-16.md — RLS And Schema Ownership Audit](./data-security-compliance/RLS_SCHEMA_OWNERSHIP_AUDIT_2026-07-16.md) <sub>2026-07-16</sub>
- [RLS_TENANT_ISOLATION_DESIGN.md — RLS Tenant Isolation — Design Ticket (chat-gateway + app-shell)](./data-security-compliance/RLS_TENANT_ISOLATION_DESIGN.md) <sub>2026-06-09</sub>
- [SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md — SOC 1 Out-Of-Scope Memo](./data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md) <sub>2026-06-15</sub>
- [SOC_COMPLIANCE_GAP_ASSESSMENT.md — SOC Compliance Readiness Checklists](./data-security-compliance/SOC_COMPLIANCE_GAP_ASSESSMENT.md) <sub>2026-06-17</sub>
- [SQL_FILE_INDEX.md — SQL File Index](./data-security-compliance/SQL_FILE_INDEX.md) <sub>2026-06-25</sub>
- [SQL_RENAME_STRATEGY.md — Live SQL Files — Index & Renaming Strategy](./data-security-compliance/SQL_RENAME_STRATEGY.md) <sub>2026-06-12</sub>

### evidence-and-runs

Screenshots, HARs, diagnostics, scraped breakdowns, logs, run evidence.

- [BROWSER_RENDER_VERIFICATION_REPORT.md — Your Solar Info Browser Render Verification](./evidence-and-runs/BROWSER_RENDER_VERIFICATION_REPORT.md) <sub>2026-06-23</sub>
- [CHAT_RUNTIME_PROOF_2026-06-25.md — Chat Runtime + Public Route Proof — 2026-06-25](./evidence-and-runs/CHAT_RUNTIME_PROOF_2026-06-25.md) <sub>2026-06-25</sub>
- [P0_PRODUCT_LEGAL_SCOPE.md — Internal SIP Trunking P0 Product And Legal Scope](./evidence-and-runs/internal-sip-trunking/P0_PRODUCT_LEGAL_SCOPE.md) <sub>2026-06-12</sub>
- [launcher-live-proof-incident-20260618.md — Server Launcher Live-Proof Attempt — Incident Note (2026-06-18)](./evidence-and-runs/launcher-live-proof-incident-20260618.md) <sub>2026-06-18</sub>
- [report.md — Site Breakdown Report](./evidence-and-runs/site-breakdown/www-energy-gov/2026-06-12T17-59-06-355Z/report.md) <sub>2026-06-12</sub>
- [report.md — Site Breakdown Report](./evidence-and-runs/site-breakdown/www-goettl-com/2026-06-12T18-00-31-745Z/report.md) <sub>2026-06-12</sub>

<details><summary>22 non-markdown file(s)</summary>

- [crm-doc-send-live-proof.mjs](./evidence-and-runs/crm-doc-send-live-proof.mjs)
- [launcher-backend-proof-20260618.log](./evidence-and-runs/launcher-backend-proof-20260618.log)
- [launcher-crm-proof-20260618.log](./evidence-and-runs/launcher-crm-proof-20260618.log)
- [contact-mobile-fixed-local.png](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/contact-mobile-fixed-local.png)
- [contact-mobile.png](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/contact-mobile.png)
- [create-account-mobile-fixed-local.png](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/create-account-mobile-fixed-local.png)
- [create-account-mobile.png](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/create-account-mobile.png)
- [home-mobile-fixed-local.png](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/home-mobile-fixed-local.png)
- [home-mobile.png](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/home-mobile.png)
- [login-mobile-chromium-default-ua.png](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/login-mobile-chromium-default-ua.png)
- [login-mobile-fixed-local.png](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/login-mobile-fixed-local.png)
- [login-mobile-har-capture.png](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/login-mobile-har-capture.png)
- [login-mobile-long-wait.png](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/login-mobile-long-wait.png)
- [login-mobile.har](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/login-mobile.har)
- [login-mobile.png](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/login-mobile.png)
- [not-found-mobile-fixed-local.png](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/not-found-mobile-fixed-local.png)
- [onboarding-mobile-fixed-local.png](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/onboarding-mobile-fixed-local.png)
- [onboarding-mobile.png](./evidence-and-runs/leadcaravan-mobile-onboarding-evidence/onboarding-mobile.png)
- [report.json](./evidence-and-runs/site-breakdown/www-energy-gov/2026-06-12T17-59-06-355Z/report.json)
- [report.json](./evidence-and-runs/site-breakdown/www-goettl-com/2026-06-12T18-00-31-745Z/report.json)
- [app-shell-3000.log](./evidence-and-runs/wa-aas-serve-logs/app-shell-3000.log)
- [front-end-3013.log](./evidence-and-runs/wa-aas-serve-logs/front-end-3013.log)

</details>

### frontend-and-design

App Shell, frontend, design-system, creative, UI, performance, image reports.

- [APP_SEARCH_IMPLEMENTATION_AUDIT_2026-07-16.md — App Search Implementation Audit — 2026-07-16](./frontend-and-design/APP_SEARCH_IMPLEMENTATION_AUDIT_2026-07-16.md) <sub>2026-07-16</sub>
- [APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md — ADR: App Shell UI Kit Boundary](./frontend-and-design/APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md) <sub>2026-06-13</sub>
- [APP_SHELL_APP_STRUCTURE_PLAN.md — app-shell-app — Folder-Structure + Design-System Consolidation Plan](./frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md) <sub>2026-06-17</sub>
- [APP_HEADER_CLASS_UNIFICATION_REPORT_2026-06-30.md — App Header Class Unification Report - 2026-06-30](./frontend-and-design/APP_HEADER_CLASS_UNIFICATION_REPORT_2026-06-30.md) <sub>2026-06-30</sub>
- [APP_SHELL_CLEANUP_STRATEGY.md — App-Shell & Apps — File-Structure Cleanup Strategy](./frontend-and-design/APP_SHELL_CLEANUP_STRATEGY.md) <sub>2026-06-08</sub>
- [APP_SHELL_DRIFT_REPORT.md — App-Shell Drift Report](./frontend-and-design/APP_SHELL_DRIFT_REPORT.md) <sub>2026-06-08</sub>
- [APP_SURFACES_REVIEW_2026-06-26.md — App Surfaces Review — Architecture + Code-Quality Audit](./frontend-and-design/APP_SURFACES_REVIEW_2026-06-26.md) <sub>2026-06-26</sub>
- [ALL_APPS_TOOLS_SITES_ROUTE_ASSET_INDEX_2026-07-15.md — All Apps, Tools, and Sites Route/Asset Index](./frontend-and-design/ALL_APPS_TOOLS_SITES_ROUTE_ASSET_INDEX_2026-07-15.md) <sub>2026-07-15</sub>
- [ASSET-NAMING-CONVENTION.md — Creative Asset Naming Convention](./frontend-and-design/ASSET-NAMING-CONVENTION.md) <sub>2026-06-21</sub>
- [ASTRO_FILES_INDEX.md — Astro Files Index](./frontend-and-design/ASTRO_FILES_INDEX.md) <sub>2026-06-25</sub>
- [ASTRO_TO_CREATIVE_LANDING_STRATEGY.md — Strategy: Astro inventory → Creative-app landing pages](./frontend-and-design/ASTRO_TO_CREATIVE_LANDING_STRATEGY.md) <sub>2026-06-25</sub>
- [CACHE_OPTIMIZATION_REPORT.md — `bun run server` — Build Cache Optimization Report](./frontend-and-design/CACHE_OPTIMIZATION_REPORT.md) <sub>2026-06-17</sub>
- [CHART_AUDIT_AND_IMPROVEMENT_PLAN_2026-06-18.md — Chart Audit & Improvement Plan](./frontend-and-design/CHART_AUDIT_AND_IMPROVEMENT_PLAN_2026-06-18.md) <sub>2026-06-18</sub>
- [COMPONENT-STATE-INDEX.md — Component & State Index — `@wa-aas/ui`](./frontend-and-design/COMPONENT-STATE-INDEX.md) <sub>2026-06-26</sub>
- [COMPONENT_INVENTORY_2026-06-18.md — Component Inventory — Apps + Design System](./frontend-and-design/COMPONENT_INVENTORY_2026-06-18.md) <sub>2026-06-18</sub>
- [COMPONENT_MIRROR_MATRIX.md — Per-App Component → Design-System Mirror Matrix](./frontend-and-design/COMPONENT_MIRROR_MATRIX.md) <sub>2026-06-20</sub>
- [COMPONENT_PROMOTION_TARGETS_2026-06-19.md — Hand-Rolled Component Clustering → Promotion Targets](./frontend-and-design/COMPONENT_PROMOTION_TARGETS_2026-06-19.md) <sub>2026-06-20</sub>
- [CREATIVE_APP_SEVERITY_REVIEW_2026-06-15.md — Creative App — Multi-Agent Severity Review](./frontend-and-design/CREATIVE_APP_SEVERITY_REVIEW_2026-06-15.md) <sub>2026-06-17</sub>
- [CREATIVE_LANDING_PAGE_BUILDER_GAP_ANALYSIS_2026-06-15.md — Creative Landing Page Builder — Gap Analysis vs Wix / Webflow / Framer](./frontend-and-design/CREATIVE_LANDING_PAGE_BUILDER_GAP_ANALYSIS_2026-06-15.md) <sub>2026-06-15</sub>
- [CSS_HTML_FILE_INDEX.md — CSS & HTML File Index](./frontend-and-design/CSS_HTML_FILE_INDEX.md) <sub>2026-06-25</sub>
- [DESIGN_SYSTEM_ADOPTION_AUDIT_2026-06-26.md — Design-System Adoption Program — WA-AAS App Surfaces](./frontend-and-design/DESIGN_SYSTEM_ADOPTION_AUDIT_2026-06-26.md) <sub>2026-06-26</sub>
- [DESIGN_SYSTEM_COMPONENT_INVENTORY_2026-06-19.md — Design-System Component Inventory — In vs. Outside the Design System](./frontend-and-design/DESIGN_SYSTEM_COMPONENT_INVENTORY_2026-06-19.md) <sub>2026-06-20</sub>
- [DESKTOP_APP_REVIEW_2026-06-26.md — Desktop App Review — 2026-06-26](./frontend-and-design/DESKTOP_APP_REVIEW_2026-06-26.md) <sub>2026-06-26</sub>
- [EMAIL_BUILDER_PARITY_PLAN.md — Email Builder — Klaviyo/Beehiiv Parity Plan](./frontend-and-design/EMAIL_BUILDER_PARITY_PLAN.md) <sub>2026-06-15</sub>
- [FRONTEND_STRICT_MODE_PLAN.md — Frontend Strict Mode Plan](./frontend-and-design/FRONTEND_STRICT_MODE_PLAN.md) <sub>2026-06-11</sub>
- [FRONTEND_UI_INDEX.md — Front-End UI Index — components, landing-page builder, templates, and integration plan](./frontend-and-design/FRONTEND_UI_INDEX.md) <sub>2026-06-17</sub>
- [LANDING_PAGE_BUILDER_INDEX.md — Landing Page Builder — Index](./frontend-and-design/LANDING_PAGE_BUILDER_INDEX.md) <sub>2026-06-11</sub>
- [LEADCARVAN_DESIGN_UPGRADE_INDEX_2026-06-20.md — Lead Caravan — Design Upgrade Index](./frontend-and-design/LEADCARVAN_DESIGN_UPGRADE_INDEX_2026-06-20.md) <sub>2026-06-20</sub>
- [LOADING_EXPERIENCES_BASELINE_STRATEGY.md — Loading Experiences — Baseline Uniformity Strategy](./frontend-and-design/LOADING_EXPERIENCES_BASELINE_STRATEGY.md) <sub>2026-06-26</sub>
- [LOADING_EXPERIENCES_INDEX.md — Loading Experiences Index](./frontend-and-design/LOADING_EXPERIENCES_INDEX.md) <sub>2026-06-26</sub>
- [MOBILE_APP_REVIEW_2026-06-26.md — Mobile App Review — WA-AAS Mobile](./frontend-and-design/MOBILE_APP_REVIEW_2026-06-26.md) <sub>2026-06-26</sub>
- [NICHE_TEMPLATES_ASTRO_CONVENTION.md — Niche Templates → Astro convention](./frontend-and-design/NICHE_TEMPLATES_ASTRO_CONVENTION.md) <sub>2026-06-11</sub>
- [OVERLAY_COMPONENTS_INDEX.md — WA-AAS — Modals, Panels & Pop-ups Index](./frontend-and-design/OVERLAY_COMPONENTS_INDEX.md) <sub>2026-06-11</sub>
- [PERF_BASELINE.md — PERF_BASELINE.md — Phase 1 measurement (the gate)](./frontend-and-design/PERF_BASELINE.md) <sub>2026-06-08</sub>
- [SHELL_PAGES_REDISTRIBUTION_STRATEGY.md — shell_pages Redistribution Strategy](./frontend-and-design/SHELL_PAGES_REDISTRIBUTION_STRATEGY.md) <sub>2026-06-10</sub>
- [SIDEBAR_STYLING_INDEX_2026-06-26.md — Sidebar Styling Index — All App Surfaces](./frontend-and-design/SIDEBAR_STYLING_INDEX_2026-06-26.md) <sub>2026-06-26</sub>
- [SITES_ROUTE_INVENTORY_2026-06-18.md — Sites Route Inventory — `/sites/*`](./frontend-and-design/SITES_ROUTE_INVENTORY_2026-06-18.md) <sub>2026-06-18</sub>
- [SITES_STRUCTURED_DATA_AUDIT_2026-06-18.md — Sites Structured-Data (Product Ontology) Audit — `/sites/*`](./frontend-and-design/SITES_STRUCTURED_DATA_AUDIT_2026-06-18.md) <sub>2026-06-18</sub>
- [TOKEN_SYSTEM_SIMPLIFICATION.md — Token System — Simplification Plan (verified)](./frontend-and-design/TOKEN_SYSTEM_SIMPLIFICATION.md) <sub>2026-06-11</sub>
- [TOOLS_MOUSE_ANIMATION_MULTIPLAYER_FEATURE_REPORT_2026-07-23.md — Tools Mouse Animation And Multiplayer Feature Report](./frontend-and-design/TOOLS_MOUSE_ANIMATION_MULTIPLAYER_FEATURE_REPORT_2026-07-23.md) <sub>2026-07-23</sub>
- [UI_MIRROR_INDEX.md — UI Mirror Index — `@wa-aas/ui-kit` vs live app sources](./frontend-and-design/UI_MIRROR_INDEX.md) <sub>2026-06-12</sub>
- [UNSPLASH_IMAGE_INDEX.md — Unsplash Image Index — Templates & App Surfaces](./frontend-and-design/UNSPLASH_IMAGE_INDEX.md) <sub>2026-06-17</sub>
- [davinci-resolve-scripting-api-report.md — DaVinci Resolve Scripting API — Media Pool, Clip Rename & Timeline Swap](./frontend-and-design/davinci-resolve-scripting-api-report.md) <sub>2026-06-21</sub>
- [design.md — Design — Your Solar Info](./frontend-and-design/design.md) <sub>2026-06-20</sub>
- [STRUCTURE_OWNERSHIP.md — App Shell App Structure Ownership](./frontend-and-design/from-moved-docs/apps/app-shell-app/STRUCTURE_OWNERSHIP.md) <sub>2026-06-17</sub>
- [SCHEMA_CHANGELOG.md — Content Schema Changelog](./frontend-and-design/from-moved-docs/apps/app-shell-app/content/SCHEMA_CHANGELOG.md) <sub>2026-06-10</sub>
- [MODEL_INVENTORY_IMPROVEMENT_REVIEW.md — Model Inventory Improvement Review](./frontend-and-design/from-moved-docs/apps/app-shell-app/model-inventory/MODEL_INVENTORY_IMPROVEMENT_REVIEW.md) <sub>2026-06-17</sub>
- [design-tokenization-audit.md — Design Tokenization Audit](./frontend-and-design/from-moved-docs/apps/app-shell-app/model-inventory/design-tokenization-audit.md) <sub>2026-06-18</sub>
- [design-tokenization-by-experience.md — Design Tokenization by Experience](./frontend-and-design/from-moved-docs/apps/app-shell-app/model-inventory/design-tokenization-by-experience.md) <sub>2026-06-17</sub>
- [SCRIPT_INVENTORY.md — Script Inventory](./frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/SCRIPT_INVENTORY.md) <sub>2026-06-09</sub>
- [SECRET_ROTATION.md — Secret Rotation Runbook](./frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/SECRET_ROTATION.md) <sub>2026-06-09</sub>
- [WA_AAS_CLOUDFLARE_502_FIX_CHECKLIST.md — WA-AAS Cloudflare 502 Fix Checklist](./frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/WA_AAS_CLOUDFLARE_502_FIX_CHECKLIST.md) <sub>2026-06-11</sub>
- [WA_AAS_ENV_PATCH_CHECKLIST.md — WA-AAS Env Vars Patch Checklist](./frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/WA_AAS_ENV_PATCH_CHECKLIST.md) <sub>2026-06-09</sub>
- [user-testing-runbook.md — App Shell + Chat + CRM Test Release Runbook](./frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/deploy/user-testing-runbook.md) <sub>2026-06-09</sub>
- [BUILD.md — Bun Run Build](./frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUILD.md) <sub>2026-06-09</sub>
- [BUN_RUN_BUILD.md — Bun Run Build](./frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUN_RUN_BUILD.md) <sub>2026-06-09</sub>
- [BUN_RUN_DEV.md — Bun Run Dev](./frontend-and-design/from-moved-docs/apps/app-shell-app/platform-ops/scripts/dev/BUN_RUN_DEV.md) <sub>2026-06-12</sub>
- [COMPONENT_COVERAGE.md — UI Component Coverage](./frontend-and-design/from-moved-docs/apps/app-shell-app/platform/ui/COMPONENT_COVERAGE.md) <sub>2026-06-09</sub>
- [WINDOWS_INSTALLATION.md — 🎮 Gaming Accessories Showcase - Windows 11 Installation Guide](./frontend-and-design/from-moved-docs/apps/app-shell-app/src/app/components/controller/docs/source-app/WINDOWS_INSTALLATION.md) <sub>2026-06-09</sub>
- [SANDBOX_COMPONENT_CLASSIFICATION.md — Sandbox Component Classification](./frontend-and-design/from-moved-docs/apps/app-shell-app/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md) <sub>2026-06-13</sub>
- [LANDING_PAGE_BUILDER_FINISH_PLAN_2026-06-11.md — Landing Page Builder Finish Plan](./frontend-and-design/from-moved-docs/apps/creative-app/LANDING_PAGE_BUILDER_FINISH_PLAN_2026-06-11.md) <sub>2026-06-18</sub>
- [LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md — Landing Page Builder Production Checklist](./frontend-and-design/from-moved-docs/apps/creative-app/LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md) <sub>2026-06-16</sub>
- [EDITOR_WORKBENCH_COMPLETION_RYG_INDEX.md — Editor Workbench Completion RYG Index](./frontend-and-design/from-moved-docs/apps/creative-app/roadmap/editor-workbench/EDITOR_WORKBENCH_COMPLETION_RYG_INDEX.md) <sub>2026-06-15</sub>
- [ANIMATION_SYSTEM_EXPERT_REVIEW_2026-06-16.md — Animation System Expert Review](./frontend-and-design/from-moved-docs/design_system/ANIMATION_SYSTEM_EXPERT_REVIEW_2026-06-16.md) <sub>2026-06-16</sub>
- [COMPONENT_OVERLAP_AND_GAP_GOAL_AUDIT.md — Component Overlap And Gap Goal Audit](./frontend-and-design/from-moved-docs/design_system/base/COMPONENT_OVERLAP_AND_GAP_GOAL_AUDIT.md) <sub>2026-06-18</sub>
- [DESIGN_SYSTEM_LIBRARY_UPGRADE_PLAN_2026-06-12.md — Design System Library Upgrade Plan](./frontend-and-design/from-moved-docs/design_system/base/DESIGN_SYSTEM_LIBRARY_UPGRADE_PLAN_2026-06-12.md) <sub>2026-06-16</sub>
- [app-shell-color-token-cleanup-checklist.md — App Shell Color Token Cleanup Checklist](./frontend-and-design/from-moved-docs/design_system/checklists/app-shell-color-token-cleanup-checklist.md) <sub>2026-06-13</sub>
- [asset-intake-and-media-migration-checklist.md — Asset Intake And Media Migration Checklist](./frontend-and-design/from-moved-docs/design_system/checklists/asset-intake-and-media-migration-checklist.md) <sub>2026-06-17</sub>
- [color-token-audit-classifier-checklist.md — Color Token Audit And Classifier Checklist](./frontend-and-design/from-moved-docs/design_system/checklists/color-token-audit-classifier-checklist.md) <sub>2026-06-18</sub>
- [color-token-debt-index.md — Color Token Debt Index](./frontend-and-design/from-moved-docs/design_system/checklists/color-token-debt-index.md) <sub>2026-06-18</sub>
- [component-and-asset-debt-index.md — Component And Asset Debt Index](./frontend-and-design/from-moved-docs/design_system/checklists/component-and-asset-debt-index.md) <sub>2026-06-18</sub>
- [component-shared-surface-closure-checklist.md — Component Shared Surface Closure Checklist](./frontend-and-design/from-moved-docs/design_system/checklists/component-shared-surface-closure-checklist.md) <sub>2026-06-13</sub>
- [font-debt-index.md — Font Debt Index](./frontend-and-design/from-moved-docs/design_system/checklists/font-debt-index.md) <sub>2026-06-18</sub>
- [font-token-gap-audit.md — Font Token Gap Audit](./frontend-and-design/from-moved-docs/design_system/checklists/font-token-gap-audit.md) <sub>2026-06-18</sub>
- [template-and-app-color-token-cleanup-checklist.md — Template And App Color Token Cleanup Checklist](./frontend-and-design/from-moved-docs/design_system/checklists/template-and-app-color-token-cleanup-checklist.md) <sub>2026-06-18</sub>
- [ui-kit-ownership-and-duplicates-checklist.md — UI-Kit Ownership And Duplicate Component Checklist](./frontend-and-design/from-moved-docs/design_system/checklists/ui-kit-ownership-and-duplicates-checklist.md) <sub>2026-06-13</sub>
- [CSS_IMPROVEMENT_CLOSEOUT_2026-06-16.md — CSS Improvement Closeout](./frontend-and-design/from-moved-docs/design_system/tokens/CSS/CSS_IMPROVEMENT_CLOSEOUT_2026-06-16.md) <sub>2026-06-18</sub>
- [FONT_SYSTEM_IMPROVEMENT_PLAN_2026-06-13.md — Font System Improvement Plan](./frontend-and-design/from-moved-docs/design_system/tokens/FONT_SYSTEM_IMPROVEMENT_PLAN_2026-06-13.md) <sub>2026-06-18</sub>
- [leadcarvan-footer-index.md — Lead Caravan — Footer Index](./frontend-and-design/leadcarvan-footer-index.md) <sub>2026-06-26</sub>
- [leadcarvan-header-footer-strategy.md — Lead Caravan — Header & Footer Strategy (by where the user is)](./frontend-and-design/leadcarvan-header-footer-strategy.md) <sub>2026-06-23</sub>
- [leadcarvan-headers-index.md — Lead Caravan — Header Index](./frontend-and-design/leadcarvan-headers-index.md) <sub>2026-06-26</sub>
- [yoursolarinfo-design-audit-index.md — YourSolarInfo — Design Upgrade Index](./frontend-and-design/yoursolarinfo-design-audit-index.md) <sub>2026-06-20</sub>

### platform-and-devops

Docker, CI/CD, Cloudflare, server launcher, build, script, platform ops.

- [BUILD_SYSTEM_POLYGLOT_PLAN.md — App-Shell Build System: Dedup, Turbo, and Polyglot (Gradle / Cargo / Go / Zig) Plan](./platform-and-devops/BUILD_SYSTEM_POLYGLOT_PLAN.md) <sub>2026-06-09</sub>
- [BUN_SCRIPTS_DEV_VS_FEATURE_STRATEGY.md — Bun Scripts — Development vs Feature: Strategy & Checklist](./platform-and-devops/BUN_SCRIPTS_DEV_VS_FEATURE_STRATEGY.md) <sub>2026-06-10</sub>
- [BUN_SCRIPTS_SIMPLIFY_AND_TEST_PLAN.md — Bun Scripts — Organize, Simplify, Test (+ Feature & Gray-zone decisions)](./platform-and-devops/BUN_SCRIPTS_SIMPLIFY_AND_TEST_PLAN.md) <sub>2026-06-17</sub>
- [CICD_BLUEGREEN_TRAIN_STRATEGY.md — WA-AAS CI/CD Strategy — Blue/Green + Weekly Release Train](./platform-and-devops/CICD_BLUEGREEN_TRAIN_STRATEGY.md) <sub>2026-06-11</sub>
- [CICD_PIPELINE_ASSESSMENT.md — CI/CD Pipeline Assessment — WA-AAS](./platform-and-devops/CICD_PIPELINE_ASSESSMENT.md) <sub>2026-06-17</sub>
- [CLOUDFLARE_BUILDOUT_PLAN.md — Cloudflare Buildout Plan — WA-AAS](./platform-and-devops/CLOUDFLARE_BUILDOUT_PLAN.md) <sub>2026-06-10</sub>
- [CLOUDFLARE_DOMAIN_STRATEGY_REVIEW.md — Cloudflare Domain Strategy — Review & Improvement Plan](./platform-and-devops/CLOUDFLARE_DOMAIN_STRATEGY_REVIEW.md) <sub>2026-06-13</sub>
- [COMMIT_OPTIMIZATION_STRATEGY.md — WA-AAS (sales-send) — GitHub Commit Optimization Strategy](./platform-and-devops/COMMIT_OPTIMIZATION_STRATEGY.md) <sub>2026-06-17</sub>
- [DEPENDENCY_GYR_INDEX.md — Dependency GYR Index](./platform-and-devops/DEPENDENCY_GYR_INDEX.md) <sub>2026-06-17</sub>
- [DOCKER_STRATEGY.md — DOCKER_STRATEGY.md — container topology that mirrors app-shell → subapp](./platform-and-devops/DOCKER_STRATEGY.md) <sub>2026-06-17</sub>
- [DOCKER_WIRING_REPORT.md — DOCKER_WIRING_REPORT.md — broken Docker linkage](./platform-and-devops/DOCKER_WIRING_REPORT.md) <sub>2026-06-08</sub>
- [HOW-TO-LAUNCH-A-SITE-AND-ATTACH-A-DOMAIN.md — How to launch a site and attach it to a domain](./platform-and-devops/HOW-TO-LAUNCH-A-SITE-AND-ATTACH-A-DOMAIN.md) <sub>2026-06-22</sub>
- [INTERNAL_SIP_TRUNKING_BUILD_RESEARCH.md — Internal SIP Trunking Build Research](./platform-and-devops/INTERNAL_SIP_TRUNKING_BUILD_RESEARCH.md) <sub>2026-06-12</sub>
- [JVM_IMPROVEMENT_FINDINGS_2026-06-17.md — JVM improvement findings — chat-gateway composite + model-management](./platform-and-devops/JVM_IMPROVEMENT_FINDINGS_2026-06-17.md) <sub>2026-06-17</sub>
- [LINTING_STRATEGY.md — Linting Strategy — WA-AAS Monorepo](./platform-and-devops/LINTING_STRATEGY.md) <sub>2026-06-12</sub>
- [REPO-SIZE-INDEX-AND-PORTING-STRATEGY.md — Repo Size Index & Porting Strategy](./platform-and-devops/REPO-SIZE-INDEX-AND-PORTING-STRATEGY.md) <sub>2026-06-24</sub>
- [REPO_SCRIPT_IMPROVEMENT_STRATEGY.md — Repo Script Improvement Strategy](./platform-and-devops/REPO_SCRIPT_IMPROVEMENT_STRATEGY.md) <sub>2026-06-25</sub>
- [REPO_SCRIPT_INDEX.md — Repo Script Index](./platform-and-devops/REPO_SCRIPT_INDEX.md) <sub>2026-06-25</sub>
- [RUST_BROWSER_BUILDOUT_PLAN.md — Rust Browser Buildout Plan](./platform-and-devops/RUST_BROWSER_BUILDOUT_PLAN.md) <sub>2026-06-17</sub>
- [RUST_BROWSER_PHASE_SPEC.md — Rust Browser Phase Specification](./platform-and-devops/RUST_BROWSER_PHASE_SPEC.md) <sub>2026-06-17</sub>
- [SCRIPT_TEST_INDEX.md — Script Test Index (Red / Yellow / Green)](./platform-and-devops/SCRIPT_TEST_INDEX.md) <sub>2026-06-20</sub>
- [SERVER_END_TO_END_STRATEGY.md — `bun run server` — End-to-End Strategy & Checklist](./platform-and-devops/SERVER_END_TO_END_STRATEGY.md) <sub>2026-06-17</sub>
- [SERVER_LAUNCHER_AGENTIC_BROWSER_VM_LAUNCH_PLAN_2026-06-29.md — Server Launcher Agentic Browser VM Launch Plan](./platform-and-devops/SERVER_LAUNCHER_AGENTIC_BROWSER_VM_LAUNCH_PLAN_2026-06-29.md) <sub>2026-06-29</sub>
- [SERVER_LAUNCHER_LOG_UX_STRATEGY.md — Server Launcher — Log UX Strategy](./platform-and-devops/SERVER_LAUNCHER_LOG_UX_STRATEGY.md) <sub>2026-06-17</sub>
- [SERVER_LAUNCHER_SHELL_UX_PLAN_2026-06-21.md — Server Launcher — Shell UX Plan](./platform-and-devops/SERVER_LAUNCHER_SHELL_UX_PLAN_2026-06-21.md) <sub>2026-06-21</sub>
- [SERVER_LAUNCHER_STATUS_REPORT.md — Server Launcher Status Report](./platform-and-devops/SERVER_LAUNCHER_STATUS_REPORT.md) <sub>2026-06-17</sub>
- [SERVER_LAUNCHER_VM_OS_RECOMMENDATION_REPORT_2026-06-29.md — Server Launcher VM OS Recommendation Report](./platform-and-devops/SERVER_LAUNCHER_VM_OS_RECOMMENDATION_REPORT_2026-06-29.md) <sub>2026-06-29</sub>
- [SERVICE_OPTIMIZATION_STRATEGY.md — Service Optimization Strategy — WA-AAS](./platform-and-devops/SERVICE_OPTIMIZATION_STRATEGY.md) <sub>2026-06-17</sub>
- [STACK_ROLLOUT_WAVES.md — Stack Rollout Waves — W0 → W3 (Checklist)](./platform-and-devops/STACK_ROLLOUT_WAVES.md) <sub>2026-06-09</sub>
- [WA_AAS_TECH_STACK_ASSESSMENT.md — WA-AAS Tech Stack — Assessment](./platform-and-devops/WA_AAS_TECH_STACK_ASSESSMENT.md) <sub>2026-06-17</sub>
- [backend-sitemap.md — Backend Endpoint Inventory](./platform-and-devops/from-moved-docs/apps/backend-sitemap.md) <sub>2026-06-16</sub>
- [MIGRATION_RUNBOOK.md — Brand Sites — Tunnel → Cloudflare Pages Migration Runbook](./platform-and-devops/from-moved-docs/launch/cloudflare/pages/MIGRATION_RUNBOOK.md) <sub>2026-06-18</sub>
- [PWA-FILES.md — 📁 PWA Files Overview](./platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/PWA-FILES.md) <sub>2026-05-28</sub>
- [PWA-INSTALLATION-GUIDE.md — 🌟 Ethereal Browser - PWA Installation Guide](./platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/PWA-INSTALLATION-GUIDE.md) <sub>2026-05-19</sub>
- [PWA-QUICK-START.md — 🚀 PWA Quick Start - 3 Simple Steps](./platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/PWA-QUICK-START.md) <sub>2026-05-28</sub>
- [PWA-SUMMARY.md — ✅ PWA Setup Complete!](./platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/PWA-SUMMARY.md) <sub>2026-05-28</sub>
- [QUICK-REFERENCE.md — ⚡ Quick Reference Card](./platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/QUICK-REFERENCE.md) <sub>2026-05-28</sub>
- [README-PWA.md — 🌟 Ethereal Browser - Progressive Web App](./platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/README-PWA.md) <sub>2026-05-22</sub>
- [START-HERE.md — 🌟 START HERE - Ethereal Browser PWA](./platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/START-HERE.md) <sub>2026-05-28</sub>
- [WHAT-USERS-WILL-SEE.md — 👀 What Users Will See - Visual Guide](./platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/WHAT-USERS-WILL-SEE.md) <sub>2026-05-28</sub>
- [electron-setup-guide.md — Converting to Windows 11 Desktop App](./platform-and-devops/from-moved-docs/server-launcher/03-platform-runtime/69. Browser/src/app/electron-setup-guide.md) <sub>2026-05-19</sub>
- [all-apps-latest.md — App Style Contract Report](./platform-and-devops/from-moved-docs/services/App-Shell/app-style-contracts/app-style-contracts/all-apps-latest.md) <sub>2026-05-15</sub>
- [sandbox-latest.md — App Style Contract Report](./platform-and-devops/from-moved-docs/services/App-Shell/app-style-contracts/app-style-contracts/sandbox-latest.md) <sub>2026-05-15</sub>
- [AGENT_TOOLS_RYG_INDEX.md — Agent Tools RYG Index](./platform-and-devops/from-moved-docs/services/App-Shell/memory/indexes/AGENT_TOOLS_RYG_INDEX.md) <sub>2026-06-15</sub>
- [ADR-2026-05-28-model-management-schema-linkage.md — ADR: Model-Management Schema Linkage and Traffic-Weighted Edges](./platform-and-devops/from-moved-docs/services/App-Shell/model-management/ADR-2026-05-28-model-management-schema-linkage.md) <sub>2026-06-15</sub>
- [ADR-2026-06-15-declared-vs-stored-overlay.md — ADR: Declared-vs-Stored Overlay on the Schema Graph](./platform-and-devops/from-moved-docs/services/App-Shell/model-management/ADR-2026-06-15-declared-vs-stored-overlay.md) <sub>2026-06-15</sub>
- [START.md — Using `bun run start` in the workspace](./platform-and-devops/from-moved-docs/services/App-Shell/scripts/START.md) <sub>2026-06-01</sub>
- [leadcaravan-cloudflare-state-2026-06-17.md — leadcaravan.com — Cloudflare state & restore runbook (2026-06-17)](./platform-and-devops/leadcaravan-cloudflare-state-2026-06-17.md) <sub>2026-06-17</sub>
- [sites-move-internal-refs-followup.md — /sites move — internal relative-reference fixup (2026-06-18)](./platform-and-devops/sites-move-internal-refs-followup.md) <sub>2026-06-18</sub>

### scripts-and-tools

Report helper scripts and local run utilities.


<details><summary>3 non-markdown file(s)</summary>

- [checklist-ryg-cycle.sh](./scripts-and-tools/checklist-ryg-cycle.sh)
- [measure-build-times.enhanced.mjs](./scripts-and-tools/measure-build-times.enhanced.mjs)
- [serve-wa-aas-host.sh](./scripts-and-tools/serve-wa-aas-host.sh)

</details>

### strategy-and-assessments

Cross-cutting strategy, CTO, quality, guardrail, and testing assessments.

- [AGENTS_MARKDOWN_ORGANIZATION_AUDIT_2026-06-25.md — `.agents/` Markdown Organization Audit — 2026-06-25](./strategy-and-assessments/AGENTS_MARKDOWN_ORGANIZATION_AUDIT_2026-06-25.md) <sub>2026-06-25</sub>
- [AI-NATIVE-OS-ARCHITECTURE.md — An AI-Native Operating System — Architecture](./strategy-and-assessments/AI-NATIVE-OS-ARCHITECTURE.md) <sub>2026-06-17</sub>
- [AI-NATIVE-OS-PHASE-SPEC.md — AI-Native OS — Phased Implementation Spec](./strategy-and-assessments/AI-NATIVE-OS-PHASE-SPEC.md) <sub>2026-06-17</sub>
- [API_ARCHITECTURE_AND_INVENTORY_REPORT_2026-06-18.md — WA-AAS API Architecture and Inventory Report](./strategy-and-assessments/API_ARCHITECTURE_AND_INVENTORY_REPORT_2026-06-18.md) <sub>2026-06-18</sub>
- [API_INVENTORY_APP_SHELL_AND_APPS_2026-06-25.md — API Inventory — App Shell & All Apps](./strategy-and-assessments/API_INVENTORY_APP_SHELL_AND_APPS_2026-06-25.md) <sub>2026-06-25</sub>
- [ASSET_AND_BLOB_STORAGE_INDEX.md — Asset & Object-Blob Storage — Repo Index](./strategy-and-assessments/ASSET_AND_BLOB_STORAGE_INDEX.md) <sub>2026-06-08</sub>
- [CTO_REPO_ASSESSMENT.md — WA-AAS — CTO Repo Assessment](./strategy-and-assessments/CTO_REPO_ASSESSMENT.md) <sub>2026-06-17</sub>
- [DEPENDENCY_IMPACT_PER_APP.md — Dependency Impact — Per-App Breakdown](./strategy-and-assessments/DEPENDENCY_IMPACT_PER_APP.md) <sub>2026-06-25</sub>
- [DEPENDENCY_IMPACT_REPORT.md — Dependency Impact Report](./strategy-and-assessments/DEPENDENCY_IMPACT_REPORT.md) <sub>2026-06-25</sub>
- [GENUINE_REDS_FIX_LOG.md — Genuine Reds — Fix Log](./strategy-and-assessments/GENUINE_REDS_FIX_LOG.md) <sub>2026-06-11</sub>
- [GUARDRAILS_SEVERITY_REVIEW_2026-06-15.md — Guardrails Flags — Multi-Agent Severity Review](./strategy-and-assessments/GUARDRAILS_SEVERITY_REVIEW_2026-06-15.md) <sub>2026-06-15</sub>
- [GUARDRAIL_FLAG_REPORT.md — Repo-Wide Guardrail Flag Report](./strategy-and-assessments/GUARDRAIL_FLAG_REPORT.md) <sub>2026-06-18</sub>
- [KOTLIN-GRADLE-CODEBASE-REVIEW-2026-06-17.md — Kotlin & Gradle Codebase Review — 2026-06-17](./strategy-and-assessments/KOTLIN-GRADLE-CODEBASE-REVIEW-2026-06-17.md) <sub>2026-06-17</sub>
- [P1_PLAN.md — P1 Plan — Redis pooling, gateway controllers, mock→live app set](./strategy-and-assessments/P1_PLAN.md) <sub>2026-06-17</sub>
- [REPO_WIDE_IMPROVEMENT_ASSESSMENT_2026-07-16.md — WA-AAS Repo-Wide Improvement Assessment](./strategy-and-assessments/REPO_WIDE_IMPROVEMENT_ASSESSMENT_2026-07-16.md) <sub>2026-07-16</sub>
- [REPO_WIDE_IMPROVEMENT_EXECUTION_STRATEGY_2026-07-16.md — WA-AAS Repo-Wide Improvement Execution Strategy](./strategy-and-assessments/REPO_WIDE_IMPROVEMENT_EXECUTION_STRATEGY_2026-07-16.md) <sub>2026-07-16</sub>
- [REPO_WIDE_IMPROVEMENT_PROGRAM_STATUS_2026-07-16.md — WA-AAS Repo-Wide Improvement Program Status](./strategy-and-assessments/REPO_WIDE_IMPROVEMENT_PROGRAM_STATUS_2026-07-16.md) <sub>2026-07-16</sub>
- [SUB_ACCOUNTS_STRATEGY.md — Sub-Accounts Strategy — Agency → Client Accounts](./strategy-and-assessments/SUB_ACCOUNTS_STRATEGY.md) <sub>2026-06-18</sub>
- [TYPESCRIPT_FILE_INVENTORY_2026-06-25.md — TypeScript File Inventory — 2026-06-25](./strategy-and-assessments/TYPESCRIPT_FILE_INVENTORY_2026-06-25.md) <sub>2026-06-25</sub>
- [UNIT_TESTING_STRATEGY.md — Unit Testing Strategy — WA-AAS](./strategy-and-assessments/UNIT_TESTING_STRATEGY.md) <sub>2026-06-12</sub>
- [VIDEO_EDITING_AND_PUBLISHING_WORKFLOW_REPORT_2026-06-21.md — Video Editing and Publishing Workflow Improvement Report](./strategy-and-assessments/VIDEO_EDITING_AND_PUBLISHING_WORKFLOW_REPORT_2026-06-21.md) <sub>2026-06-21</sub>
- [markdown-audit-2026-06-20.md — Markdown Audit — files outside `.agents/`](./strategy-and-assessments/markdown-audit-2026-06-20.md) <sub>2026-06-20</sub>
