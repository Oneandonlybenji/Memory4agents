# Master Chief Report — Reports × Indexes × Strategy × Checklists

> **What this is.** One control surface over every report in `.agents/reports/**`, answering the three things no single index can: **which index** each report lives in, **what strategy** it carries, and **which checklist(s)** execute it (RYG). It is a cross-index roll-up, *not* a second row-level dump — the row-level view is the [Report-Doc Index](../../Scrolls/indexes/REPORT_DOC_INDEX.md).
>
> **Refresh:** `bun run report:master-chief` — re-runs the Report-Doc Index generator first, then rebuilds this. Add `--no-refresh` to reuse the last Report-Doc Index.
>
> **GYR** is inherited verbatim from the Report-Doc Index: 🟢 done & none open · 🟡 some open · 🔴 none done · ⚪ no checklist (no execution track). Counts reconcile with the Checklist RYG Index by construction.
>
> **Snapshot:** 2026-08-03T15:09:38.598Z. Source: `REPORT_DOC_INDEX.json` (generated 2026-08-03T15:09:38.598Z). The wider `.agents/` index universe holds ~479 index files — see [`.agents/INDEX.md`](../../INDEX.md).

## Executive summary

- **910** reports across **18** categories.
- RYG: 🟢 32 · 🟡 282 · 🔴 592 · ⚪ 4 (untracked).
- **893** reports (98%) carry ≥1 checklist; **113** are strategy/plan-shaped docs.
- **17** orphans (2%) — no checklist *and* not strategy-shaped: reports in no execution track.
- Linked completion across all attached checklists: **15%** (39893/260664 rows).

## Coverage by index — what index each report is in

Structured index membership only (folder / lane / doc-index), not a basename grep.

| Index | Reports | Notes |
| --- | ---: | --- |
| Report-Doc Index (all reports) | 910 | every report, by construction — the row-level dump |
| Reports category index (`.agents/reports/INDEX.md`) | 910 | grouped into 18 category folders (below) |
| App-scroll lanes (`topicalLane`) | 0 | — |
| Strategy Doc Index (strategy-shaped) | 113 | plan/strategy/roadmap/assessment docs |

## By category

| Category | Reports | 🟢 | 🟡 | 🔴 | ⚪ | w/checklist | strategy | completion |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| frontend-and-design | 324 | 7 | 91 | 226 | 0 | 324 | 25 | 23% |
| index-reports | 194 | 7 | 41 | 142 | 4 | 190 | 11 | 3% |
| checklists | 79 | 13 | 8 | 58 | 0 | 66 | 3 | 45% |
| platform-and-devops | 74 | 0 | 33 | 41 | 0 | 74 | 22 | 11% |
| strategy-and-assessments | 74 | 0 | 31 | 43 | 0 | 74 | 10 | 14% |
| app-chat | 53 | 1 | 14 | 38 | 0 | 53 | 16 | 21% |
| app-crm | 21 | 1 | 8 | 12 | 0 | 21 | 4 | 45% |
| data-security-compliance | 19 | 0 | 12 | 7 | 0 | 19 | 6 | 37% |
| agents-and-models | 14 | 0 | 7 | 7 | 0 | 14 | 8 | 33% |
| evidence-and-runs | 13 | 0 | 11 | 2 | 0 | 13 | 0 | 50% |
| app-project-management | 11 | 0 | 7 | 4 | 0 | 11 | 1 | 35% |
| app-finance | 7 | 0 | 5 | 2 | 0 | 7 | 0 | 28% |
| app-game | 7 | 0 | 4 | 3 | 0 | 7 | 1 | 1% |
| (root) | 7 | 2 | 1 | 4 | 0 | 7 | 1 | 35% |
| app-customer-success | 5 | 0 | 4 | 1 | 0 | 5 | 1 | 20% |
| app-product | 5 | 0 | 3 | 2 | 0 | 5 | 4 | 43% |
| sprint-updates | 2 | 0 | 2 | 0 | 0 | 2 | 0 | 64% |
| backend-and-data | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 100% |

## Strategy docs & their execution tracks (113)

Reports that ARE strategy/plan docs, with the checklist track that executes them. ⚪ = strategy with no checklist attached (the strategy→execution gap).

| Status | Strategy doc | Category | Checklists | Completion |
| --- | --- | --- | ---: | ---: |
| 🟡 | [CHECKLIST_PHASE_PLAN.md](CHECKLIST_PHASE_PLAN.md) | index-reports | 720 | 2% (663/35574) |
| 🟡 | [PLAN_CODEX_GPT55.md](../agents-and-models/PLAN_CODEX_GPT55.md) | agents-and-models | 37 | 33% (902/2710) |
| 🟡 | [PLAN_CODEX_SPARK.md](../agents-and-models/PLAN_CODEX_SPARK.md) | agents-and-models | 35 | 43% (1028/2390) |
| 🟡 | [PLAN_CLAUDE_PRO.md](../agents-and-models/PLAN_CLAUDE_PRO.md) | agents-and-models | 33 | 29% (637/2205) |
| 🟡 | [WEB_APPS_PRODUCTION_READINESS_STRATEGY_2026-06-26.md](../strategy-and-assessments/WEB_APPS_PRODUCTION_READINESS_STRATEGY_2026-06-26.md) | strategy-and-assessments | 16 | 68% (711/1048) |
| 🟡 | [REPO_WIDE_IMPROVEMENT_EXECUTION_STRATEGY_2026-07-16.md](../strategy-and-assessments/REPO_WIDE_IMPROVEMENT_EXECUTION_STRATEGY_2026-07-16.md) | strategy-and-assessments | 22 | 28% (292/1026) |
| 🟡 | [PLAN_FABLE.md](../agents-and-models/PLAN_FABLE.md) | agents-and-models | 15 | 27% (264/979) |
| 🟡 | [DESIGN_SYSTEM_CONSUMPTION_DRIFT_AUDIT_2026-07-21.md](../frontend-and-design/DESIGN_SYSTEM_CONSUMPTION_DRIFT_AUDIT_2026-07-21.md) | frontend-and-design | 6 | 12% (107/885) |
| 🟡 | [CTO_REPO_ASSESSMENT.md](../strategy-and-assessments/CTO_REPO_ASSESSMENT.md) | strategy-and-assessments | 20 | 19% (107/552) |
| 🟡 | [design.md](../frontend-and-design/design.md) | frontend-and-design | 9 | 34% (167/485) |
| 🟡 | [LANDING_PAGE_BUILDER_FINISH_PLAN_2026-06-11.md](../frontend-and-design/from-moved-docs/apps/creative-app/LANDING_PAGE_BUILDER_FINISH_PLAN_2026-06-11.md) | frontend-and-design | 6 | 32% (152/480) |
| 🟡 | [CHAT_APP_OMNI_ORCHESTRATION_STRATEGY_2026-06-26.md](../app-chat/CHAT_APP_OMNI_ORCHESTRATION_STRATEGY_2026-06-26.md) | app-chat | 5 | 38% (162/428) |
| 🟡 | [LEADCARAVAN_SITE_COMPLETION_ASSESSMENT_2026-07-01.md](../strategy-and-assessments/LEADCARAVAN_SITE_COMPLETION_ASSESSMENT_2026-07-01.md) | strategy-and-assessments | 8 | 55% (146/264) |
| 🟡 | [SUB_ACCOUNTS_STRATEGY.md](../strategy-and-assessments/SUB_ACCOUNTS_STRATEGY.md) | strategy-and-assessments | 2 | 43% (100/231) |
| 🟡 | [FIGMA_SYNC_PM_CLIENTS_AND_CREATIVE_LIBRARY_ASSESSMENT_2026-07-24.md](../../mcp/figma/backlog/figma/from-reports/FIGMA_SYNC_PM_CLIENTS_AND_CREATIVE_LIBRARY_ASSESSMENT_2026-07-24.md) | (root) | 2 | 50% (113/224) |
| 🟡 | [REPO_WIDE_IMPROVEMENT_ASSESSMENT_2026-07-16.md](../strategy-and-assessments/REPO_WIDE_IMPROVEMENT_ASSESSMENT_2026-07-16.md) | strategy-and-assessments | 2 | 35% (79/223) |
| 🟡 | [CLOUDFLARE_DOMAIN_STRATEGY_REVIEW.md](../platform-and-devops/CLOUDFLARE_DOMAIN_STRATEGY_REVIEW.md) | platform-and-devops | 3 | 50% (108/218) |
| 🟡 | [RLS_TENANT_ISOLATION_DESIGN.md](../data-security-compliance/RLS_TENANT_ISOLATION_DESIGN.md) | data-security-compliance | 3 | 52% (106/205) |
| 🟡 | [feature-flag-config-strategy-2026-07-06.md](../platform-and-devops/feature-flag-config-strategy-2026-07-06.md) | platform-and-devops | 2 | 26% (52/198) |
| 🟡 | [P1_PLAN.md](../strategy-and-assessments/P1_PLAN.md) | strategy-and-assessments | 3 | 27% (48/179) |
| 🟡 | [CRM_PRODUCTION_READINESS_ASSESSMENT.md](../app-crm/CRM_PRODUCTION_READINESS_ASSESSMENT.md) | app-crm | 3 | 41% (64/156) |
| 🟡 | [leadcarvan-header-footer-strategy.md](../frontend-and-design/leadcarvan-header-footer-strategy.md) | frontend-and-design | 3 | 56% (85/151) |
| 🟡 | [RBAC_WIRING_ASSESSMENT_2026-07-10.md](../data-security-compliance/RBAC_WIRING_ASSESSMENT_2026-07-10.md) | data-security-compliance | 2 | 38% (56/148) |
| 🟡 | [CHAT_EXPERIENCE_IMPROVEMENT_STRATEGY_2026-06-29.md](../app-chat/CHAT_EXPERIENCE_IMPROVEMENT_STRATEGY_2026-06-29.md) | app-chat | 3 | 8% (11/139) |
| 🟡 | [PRODUCT_CROSS_APP_INTEGRATION_STRATEGY.md](../app-product/PRODUCT_CROSS_APP_INTEGRATION_STRATEGY.md) | app-product | 2 | 99% (138/139) |
| 🟡 | [CICD_PIPELINE_ASSESSMENT.md](../platform-and-devops/CICD_PIPELINE_ASSESSMENT.md) | platform-and-devops | 2 | 3% (3/119) |
| 🟡 | [PROJECTS_RECURRING_BILLING_DESIGN.md](../app-project-management/PROJECTS_RECURRING_BILLING_DESIGN.md) | app-project-management | 2 | 30% (32/108) |
| 🟡 | [DESIGN_SYSTEM_INGESTION_AND_GAPS_2026-07-11.md](../frontend-and-design/DESIGN_SYSTEM_INGESTION_AND_GAPS_2026-07-11.md) | frontend-and-design | 12 | 50% (53/106) |
| 🔴 | [csrf-origin-strategy.md](../app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/csrf-origin-strategy.md) | app-chat | 1 | 0% (0/99) |
| 🟡 | [CUSTOMER_SUCCESS_WRITE_PATH_DESIGN.md](../app-customer-success/CUSTOMER_SUCCESS_WRITE_PATH_DESIGN.md) | app-customer-success | 2 | 31% (29/94) |
| 🟡 | [product-app-to-erp-strategy-2026-06-19.md](../app-product/product-app-to-erp-strategy-2026-06-19.md) | app-product | 2 | 33% (31/94) |
| 🟡 | [BUN_BUILD_ALL_SCOPE_DRIFT_ELIMINATION_STRATEGY_2026-06-30.md](../platform-and-devops/BUN_BUILD_ALL_SCOPE_DRIFT_ELIMINATION_STRATEGY_2026-06-30.md) | platform-and-devops | 1 | 77% (72/93) |
| 🔴 | [UX_IMPROVEMENT_PLAN.md](../app-product/from-moved-docs/apps/product-app/src/roadmap-docs/offer-management/UX_IMPROVEMENT_PLAN.md) | app-product | 1 | 0% (0/89) |
| 🔴 | [MODEL_INVENTORY_SCHEMA_AND_PRUNE_ASSESSMENT.md](../agents-and-models/MODEL_INVENTORY_SCHEMA_AND_PRUNE_ASSESSMENT.md) | agents-and-models | 1 | 0% (0/86) |
| 🟡 | [SERVER_LAUNCHER_SHELL_UX_PLAN_2026-06-21.md](../platform-and-devops/SERVER_LAUNCHER_SHELL_UX_PLAN_2026-06-21.md) | platform-and-devops | 2 | 73% (57/78) |
| 🔴 | [SERVER_END_TO_END_STRATEGY.md](../platform-and-devops/SERVER_END_TO_END_STRATEGY.md) | platform-and-devops | 2 | 0% (0/77) |
| 🟡 | [SITES_DESIGN_SYSTEM_DRIFT_AUDIT_2026-07-21.md](../frontend-and-design/SITES_DESIGN_SYSTEM_DRIFT_AUDIT_2026-07-21.md) | frontend-and-design | 1 | 49% (38/77) |
| 🟡 | [TOOL_LAYER_DESIGN_SYSTEM_CONSUMPTION_AUDIT_2026-07-21.md](../frontend-and-design/TOOL_LAYER_DESIGN_SYSTEM_CONSUMPTION_AUDIT_2026-07-21.md) | frontend-and-design | 1 | 49% (38/77) |
| 🟡 | [app-chrome-component-strategy-2026-07-31.md](../frontend-and-design/app-chrome-component-strategy-2026-07-31.md) | frontend-and-design | 2 | 70% (53/76) |
| 🔴 | [APP_SHELL_CLEANUP_STRATEGY.md](../frontend-and-design/APP_SHELL_CLEANUP_STRATEGY.md) | frontend-and-design | 3 | 0% (0/74) |
| 🔴 | [STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026-06-27.md](../frontend-and-design/STARTER_TEMPLATE_TEMPLATES_STABILIZATION_STRATEGY_2026-06-27.md) | frontend-and-design | 2 | 0% (0/73) |
| 🔴 | [CICD_BLUEGREEN_TRAIN_STRATEGY.md](../platform-and-devops/CICD_BLUEGREEN_TRAIN_STRATEGY.md) | platform-and-devops | 1 | 0% (0/71) |
| 🔴 | [WA_AAS_TECH_STACK_ASSESSMENT.md](../platform-and-devops/WA_AAS_TECH_STACK_ASSESSMENT.md) | platform-and-devops | 2 | 0% (0/69) |
| 🟡 | [CRM_CONTACT_ENRICHMENT_STRATEGY_2026-06-21.md](../app-crm/CRM_CONTACT_ENRICHMENT_STRATEGY_2026-06-21.md) | app-crm | 2 | 25% (17/68) |
| 🔴 | [model-management-whole-repo-strategy.md](../agents-and-models/model-management-whole-repo-strategy.md) | agents-and-models | 1 | 0% (0/67) |
| 🔴 | [hardening-plan.md](../app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/hardening-plan.md) | app-chat | 1 | 0% (0/66) |
| 🟡 | [TS-CONTRACTS-AND-DTOS-IMPROVEMENT-STRATEGY-2026-06-26.md](../strategy-and-assessments/TS-CONTRACTS-AND-DTOS-IMPROVEMENT-STRATEGY-2026-06-26.md) | strategy-and-assessments | 1 | 29% (18/63) |
| 🟡 | [DESIGN_SYSTEM_ADOPTION_AUDIT_2026-06-26.md](../frontend-and-design/DESIGN_SYSTEM_ADOPTION_AUDIT_2026-06-26.md) | frontend-and-design | 1 | 6% (4/63) |
| 🔴 | [SOC_COMPLIANCE_GAP_ASSESSMENT.md](../data-security-compliance/SOC_COMPLIANCE_GAP_ASSESSMENT.md) | data-security-compliance | 1 | 0% (0/62) |
| 🔴 | [all-apps-notification-strategy.md](../app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/notifications/all-apps-notification-strategy.md) | app-chat | 1 | 0% (0/59) |
| 🔴 | [cron-job-strategy-5-pass.md](../app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/workflows/cron-job-strategy-5-pass.md) | app-chat | 1 | 0% (0/59) |
| 🔴 | [ANALYTICS_COMBINATION_PLAN.md](../app-product/from-moved-docs/apps/product-app/src/roadmap-docs/offer-creation/ANALYTICS_COMBINATION_PLAN.md) | app-product | 1 | 0% (0/59) |
| 🟡 | [ASTRO_TO_CREATIVE_LANDING_STRATEGY.md](../frontend-and-design/ASTRO_TO_CREATIVE_LANDING_STRATEGY.md) | frontend-and-design | 3 | 18% (10/56) |
| 🔴 | [CRM_PROPERTY_ENRICHMENT_STRATEGY_2026-06-21.md](../app-crm/CRM_PROPERTY_ENRICHMENT_STRATEGY_2026-06-21.md) | app-crm | 1 | 0% (0/56) |
| 🟡 | [FRONTEND_STRICT_MODE_PLAN.md](../frontend-and-design/FRONTEND_STRICT_MODE_PLAN.md) | frontend-and-design | 1 | 5% (3/56) |
| 🟡 | [BUN_SCRIPTS_DEV_VS_FEATURE_STRATEGY.md](../platform-and-devops/BUN_SCRIPTS_DEV_VS_FEATURE_STRATEGY.md) | platform-and-devops | 1 | 71% (39/55) |
| 🟡 | [BUN_SCRIPTS_SIMPLIFY_AND_TEST_PLAN.md](../platform-and-devops/BUN_SCRIPTS_SIMPLIFY_AND_TEST_PLAN.md) | platform-and-devops | 1 | 71% (39/55) |
| 🟡 | [LOADING_EXPERIENCES_BASELINE_STRATEGY.md](../frontend-and-design/LOADING_EXPERIENCES_BASELINE_STRATEGY.md) | frontend-and-design | 1 | 65% (35/54) |
| 🔴 | [SQL_RENAME_STRATEGY.md](../data-security-compliance/SQL_RENAME_STRATEGY.md) | data-security-compliance | 1 | 0% (0/53) |
| 🔴 | [APP_SHELL_APP_STRUCTURE_PLAN.md](../frontend-and-design/APP_SHELL_APP_STRUCTURE_PLAN.md) | frontend-and-design | 1 | 0% (0/49) |

_+53 more strategy docs — see the JSON sidecar._

## Execution-tracked reports (780) — non-strategy reports carrying checklists

| Status | Report | Category | Checklists | Completion |
| --- | --- | --- | ---: | ---: |
| 🟡 | [CHECKLIST_RYG_INDEX.md](../platform-and-devops/from-moved-docs/services/App-Shell/memory/indexes/CHECKLIST_RYG_INDEX.md) | platform-and-devops | 246 | 11% (7074/63066) |
| 🟡 | [SHELL_APP_TOOL_SEPARATION_DRIFT.md](../platform-and-devops/SHELL_APP_TOOL_SEPARATION_DRIFT.md) | platform-and-devops | 18 | 2% (178/10901) |
| 🟡 | [TOOLS_COMPLETION_REPORT_2026-07-01.md](../strategy-and-assessments/TOOLS_COMPLETION_REPORT_2026-07-01.md) | strategy-and-assessments | 45 | 2% (241/9894) |
| 🟡 | [RESEARCH_INDEX.md](../app-game/RESEARCH_INDEX.md) | app-game | 9 | 1% (144/9667) |
| 🟡 | [GAME_ENGINE_UE5_COMPETITIVENESS_SUPPLEMENT_2026-08-02.md](../app-game/GAME_ENGINE_UE5_COMPETITIVENESS_SUPPLEMENT_2026-08-02.md) | app-game | 3 | 0% (8/9396) |
| 🟡 | [GAME_ENGINE_FEATURE_GAP_VS_UNREAL_UNITY.md](../app-game/GAME_ENGINE_FEATURE_GAP_VS_UNREAL_UNITY.md) | app-game | 1 | 0% (1/9305) |
| 🟡 | [YELLOW_1_CLOSEOUT_AUDIT_2026-07-22.md](../checklists/YELLOW_1_CLOSEOUT_AUDIT_2026-07-22.md) | checklists | 117 | 47% (2819/5995) |
| 🟡 | [group-2.md](../frontend-and-design/app-shell-burndown-2026-07-27/group-2.md) | frontend-and-design | 23 | 15% (870/5987) |
| 🟡 | [wave2-agent-3.md](../frontend-and-design/app-shell-burndown-2026-07-27/wave2-agent-3.md) | frontend-and-design | 7 | 1% (43/4579) |
| 🟡 | [wave4-verifier-3.md](../frontend-and-design/app-shell-burndown-2026-07-27/wave4-verifier-3.md) | frontend-and-design | 7 | 1% (43/4579) |
| 🟡 | [group-3.md](../frontend-and-design/app-shell-burndown-2026-07-27/group-3.md) | frontend-and-design | 23 | 16% (665/4031) |
| 🟡 | [group-5.md](../frontend-and-design/app-shell-burndown-2026-07-27/group-5.md) | frontend-and-design | 14 | 19% (712/3762) |
| 🟡 | [APP_COMPONENT_CHECKLISTS.md](../frontend-and-design/from-moved-docs/design_system/APP_COMPONENT_CHECKLISTS.md) | frontend-and-design | 41 | 79% (2509/3188) |
| 🟡 | [report.md](../evidence-and-runs/site-breakdown/www-energy-gov/2026-06-12T17-59-06-355Z/report.md) | evidence-and-runs | 157 | 36% (975/2723) |
| 🟡 | [report.md](../evidence-and-runs/site-breakdown/www-goettl-com/2026-06-12T18-00-31-745Z/report.md) | evidence-and-runs | 157 | 36% (975/2723) |
| 🟡 | [INDEX.report.md](reports/strategy-and-assessments/crud-audit/INDEX.report.md) | index-reports | 77 | 3% (65/2258) |
| 🟡 | [INDEX_REFRESH_COVERAGE.md](../platform-and-devops/INDEX_REFRESH_COVERAGE.md) | platform-and-devops | 163 | 12% (215/1723) |
| 🟡 | [SPRINT_UPDATE_2026-W28.md](../sprint-updates/SPRINT_UPDATE_2026-W28.md) | sprint-updates | 25 | 64% (1007/1577) |
| 🟡 | [SPRINT_UPDATE_LATEST.md](../sprint-updates/SPRINT_UPDATE_LATEST.md) | sprint-updates | 25 | 64% (1007/1577) |
| 🟡 | [CREATIVE_DATA_NOT_LOADING_DIAGNOSIS_2026-08-01.md](../frontend-and-design/CREATIVE_DATA_NOT_LOADING_DIAGNOSIS_2026-08-01.md) | frontend-and-design | 2 | 20% (178/882) |
| 🟡 | [LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md](../frontend-and-design/from-moved-docs/apps/creative-app/LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md) | frontend-and-design | 5 | 53% (450/850) |
| 🟡 | [FINANCE_PRODUCTION_READINESS_INDEX.md](../app-finance/FINANCE_PRODUCTION_READINESS_INDEX.md) | app-finance | 8 | 30% (254/847) |
| 🟡 | [OPERATIONAL_RUNBOOK.md](../app-crm/from-moved-docs/apps/crm-app/OPERATIONAL_RUNBOOK.md) | app-crm | 8 | 48% (397/834) |
| 🟡 | [COMPONENT_COVERAGE.md](../frontend-and-design/from-moved-docs/apps/app-shell-app/platform/ui/COMPONENT_COVERAGE.md) | frontend-and-design | 8 | 72% (584/812) |
| 🟡 | [group-1.md](../frontend-and-design/app-shell-burndown-2026-07-27/group-1.md) | frontend-and-design | 14 | 46% (324/705) |
| 🟡 | [CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_2026-06-25.md](../app-customer-success/CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_2026-06-25.md) | app-customer-success | 8 | 17% (119/682) |
| 🟡 | [INDEX.report.md](libraries/game/INDEX.report.md) | index-reports | 67 | 2% (17/682) |
| 🟡 | [INDEX.report.md](INDEX.report.md) | index-reports | 67 | 3% (17/619) |
| 🟡 | [REPO_ROUTING_COMPLETION_REPORT_2026-07-17.md](../frontend-and-design/REPO_ROUTING_COMPLETION_REPORT_2026-07-17.md) | frontend-and-design | 8 | 38% (233/610) |
| 🟡 | [CHECKLIST_PORTFOLIO_REPORT.md](CHECKLIST_PORTFOLIO_REPORT.md) | index-reports | 84 | 11% (68/594) |
| 🟡 | [group-4.md](../frontend-and-design/app-shell-burndown-2026-07-27/group-4.md) | frontend-and-design | 3 | 18% (103/578) |
| 🟡 | [INDEX.report.md](Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/INDEX.report.md) | index-reports | 66 | 3% (17/556) |
| 🟡 | [INDEX.report.md](Scrolls/strategies/INDEX.report.md) | index-reports | 66 | 3% (17/556) |
| 🟡 | [index.report.md](agents/index.report.md) | index-reports | 66 | 3% (17/556) |
| 🟡 | [INDEX.report.md](design_system/checklists/app-tokenization/INDEX.report.md) | index-reports | 66 | 3% (17/556) |
| 🟡 | [INDEX.report.md](knowledge-base/design-system/INDEX.report.md) | index-reports | 66 | 3% (17/556) |
| 🟡 | [INDEX.report.md](models/claude/skills/INDEX.report.md) | index-reports | 66 | 3% (17/556) |
| 🟡 | [INDEX.report.md](reports/INDEX.report.md) | index-reports | 66 | 3% (17/556) |
| 🟡 | [INDEX.report.md](reports/frontend-and-design/component-index/INDEX.report.md) | index-reports | 66 | 3% (17/556) |
| 🟡 | [INDEX.report.md](sites/leadcarvan/INDEX.report.md) | index-reports | 66 | 3% (17/556) |

_+740 more — see the JSON sidecar._

## Orphans — reports in no execution track (17)

Neither strategy-shaped nor carrying a checklist. Not necessarily wrong — evidence dumps, indexes, and point-in-time snapshots legitimately need no track — but this is where strategy→execution coverage is missing.

| Category | Orphan reports |
| --- | ---: |
| checklists | 13 |
| index-reports | 4 |

## Untracked reports — full listing (4)

Every ⚪ report (no checklist attached), grouped by category. **strategy-shaped** rows are the strategy→execution gap; the rest are candidates for either a checklist or a deliberate no-track call.

<details>
<summary><strong>index-reports</strong> — 4 untracked</summary>

- [leadcaravan-token-index-generator-plan-2026-08-02.report.md](knowledge-base/Scrolls/apps/Sitesscrolls/references/leadcaravan-token-index-generator-plan-2026-08-02.report.md)
- [STYLING_PAGES_INDEX.report.md](sites/leadcarvan/STYLING_PAGES_INDEX.report.md)
- [UNSPLASH_IMAGE_INDEX_CHECKLIST_2026-07-23.report.md](mcp/figma/backlog/image-editing/checklists/UNSPLASH_IMAGE_INDEX_CHECKLIST_2026-07-23.report.md)
- [UNSPLASH_IMAGE_INDEX.report.md](mcp/figma/backlog/image-editing/from-reports/UNSPLASH_IMAGE_INDEX.report.md)

</details>

---

_Generated by `report:master-chief` (`strategy-report-index.mjs`'s sibling `master-chief-report.mjs`). This file lives in the gitignored report lane; regenerate rather than hand-edit._
