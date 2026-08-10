# Reports Without a Strategy — Gap Index

**Generated:** 2026-06-26 · **Branch:** `cleanup/app-shell-structure` · **Author:** Claude Code

## What this is

An index of **descriptive reports** (audits / inventories / reviews / assessments /
diagnostics / gap-analyses / research / benchmarks / maps) under `.agents/reports/`
that do **not** yet have a strategy or plan derived from them.

### Method (so you can audit the calls)

- **"Has a strategy"** = a same-topic document named `*STRATEGY*` or `*PLAN*` exists
  somewhere under `.agents/reports/` (the rule chosen for this pass — *topic* match,
  not an explicit citation link).
- **Scope** = descriptive reports only. Excluded by *type*: existing strategies/plans,
  checklists, raw evidence (`evidence-and-runs/`, `data-exports/`), guides/quick-starts,
  runbooks, ADRs/decision records, schema/data dumps, work logs, naming conventions,
  and forward-looking **design specs / roadmaps** (these are themselves prescriptive —
  listed at the bottom for reference, not as gaps).
- Each uncovered report records its **closest existing strategy** (or *none*) so the
  borderline judgments are visible and reversible.

**Bottom line:** ~46 descriptive reports have **no** matching strategy/plan. The
biggest clusters are **app-surface reviews** (chat, finance, customer-success,
project-management, desktop, mobile), **CRM gap reports**, **API/dependency/data-footprint
inventories**, **SOC/guardrail** findings, and the **business-logic-review** /
**crud-audit** sets.

---

## Uncovered reports (no strategy/plan derived yet)

### Agents & models
_All covered_ — multi-agent reviews map to `MULTI_AGENT_STRATEGY_REVIEW`; model/inventory
maps to `model-management-whole-repo-strategy`; app-shell findings to `APP_SHELL_CLEANUP_STRATEGY`.

### App — Chat
| Report | Closest existing strategy |
| --- | --- |
| `app-chat/CHAT_APP_SURFACE_REVIEW_2026-06-25.md` | none |
| `app-chat/CHAT_APP_SEVERITY_CONFIRMATION_2026-06-15.md` | none |
| `app-chat/CHAT_APP_PRODUCTION_READINESS_REPORT.md` | `WEB_APPS_PRODUCTION_READINESS_STRATEGY` (generic, not chat-specific) |
| `app-chat/CHAT_APP_CROSS_APP_CONNECTIVITY_MAP_2026-06-26.md` | none |
| `app-chat/CHAT_APP_STYLING_REVIEW_AND_TOKEN_FIXES_2026-06-22.md` | none (fixes already applied in-doc) |
| `…/chat_docs/platform/flat-costs.md` | none |
| `…/chat_docs/platform/mcp-integration-candidates.md` | none |
| `…/chat_docs/platform/team-profile-integrations-inventory.md` | none |
| `…/chat_docs/profile-team-persistence-report.md` | none |
| `…/chat_docs/chat-gateway-model-generator-system-map.md` | none |

> Chat security reports (`security/attack-surface-review`, `backend-route-permission-matrix`,
> `browser-mutation-inventory`, `production-startup-guardrails`, `chat-app-class-attachment-scan`)
> and retention (`aov-ltv-offer-tests`) are **covered** by `hardening-plan.md` /
> `csrf-origin-strategy` / `*-retention-strategy`. Cloudflare and `contracts-next-improvements`
> are covered by `CLOUDFLARE_BUILDOUT_PLAN` / `TS-CONTRACTS-AND-DTOS-IMPROVEMENT-STRATEGY`.

### App — CRM
| Report | Closest existing strategy |
| --- | --- |
| `app-crm/CRM_DOCUMENT_SENDING_GAP_ANALYSIS_2026-06-22.md` | none |
| `app-crm/CRM_SALES_LEADERBOARD_GAP_REPORT_2026-06-22.md` | none |
| `app-crm/CRM_HANDROLLED_CONSOLIDATION.md` | none |
| `app-crm/CRM_VS_SALESFORCE_HUBSPOT_GHL_COMPARISON.md` | `CRM_PRODUCTION_READINESS_PLAN` (weak) |

> `CRM_PRODUCTION_READINESS_ASSESSMENT` and `CRM_IMPROVEMENT_AUDIT` are **covered** by
> `CRM_PRODUCTION_READINESS_PLAN`.

### App — Customer Success
| Report | Closest existing strategy |
| --- | --- |
| `app-customer-success/CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_2026-06-25.md` | none |
| `app-customer-success/CUSTOMER_SUCCESS_PROD_READINESS.md` | `WEB_APPS_PRODUCTION_READINESS_STRATEGY` (generic) |
| `app-customer-success/LEADCARAVAN_MOBILE_ONBOARDING_REPORT_2026-06-15.md` | `leadcarvan-header-footer-strategy` (weak) |

### App — Finance
| Report | Closest existing strategy |
| --- | --- |
| `app-finance/FINANCE_APP_SURFACES_REVIEW_2026-06-25.md` | none |

### App — Game
| Report | Closest existing strategy |
| --- | --- |
| `app-game/CONTROLLER_GAME_LINK_REPORT.md` | none |

> `GAME_ENGINE_FEATURE_GAP_VS_UNREAL_UNITY` is **covered** by `GAME_ENGINE_3D_ROADMAP`.

### App — Project Management
| Report | Closest existing strategy |
| --- | --- |
| `app-project-management/PROJECT_MANAGEMENT_SEVERITY_REVIEW_2026-06-15.md` | none |

### Data, Security & Compliance
| Report | Closest existing strategy |
| --- | --- |
| `data-security-compliance/SOC_COMPLIANCE_GAP_ASSESSMENT.md` | none |
| `data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md` | none |

> `DATABASE_STRUCTURE_REPORT` is **covered** by `DATABASE_UPGRADE_STRATEGY` / `SQL_RENAME_STRATEGY`.

### Frontend & Design
| Report | Closest existing strategy |
| --- | --- |
| `frontend-and-design/APP_SURFACES_REVIEW_2026-06-26.md` | `WEB_APPS_PRODUCTION_READINESS_STRATEGY` (weak) |
| `frontend-and-design/DESKTOP_APP_REVIEW_2026-06-26.md` | none |
| `frontend-and-design/MOBILE_APP_REVIEW_2026-06-26.md` | none |
| `frontend-and-design/CREATIVE_APP_SEVERITY_REVIEW_2026-06-15.md` | `ASTRO_TO_CREATIVE_LANDING_STRATEGY` (weak) |
| `frontend-and-design/CACHE_OPTIMIZATION_REPORT.md` | none |
| `frontend-and-design/SIDEBAR_STYLING_INDEX_2026-06-26.md` | none |
| `frontend-and-design/SITES_ROUTE_INVENTORY_2026-06-18.md` | none |
| `frontend-and-design/SITES_STRUCTURED_DATA_AUDIT_2026-06-18.md` | none |
| `frontend-and-design/TOKEN_SYSTEM_SIMPLIFICATION.md` | `DESIGN_SYSTEM_LIBRARY_UPGRADE_PLAN` (weak) |
| `frontend-and-design/LEADCARVAN_DESIGN_UPGRADE_INDEX_2026-06-20.md` | `leadcarvan-header-footer-strategy` (partial) |
| `frontend-and-design/davinci-resolve-scripting-api-report.md` | none |
| `…/model-inventory/design-tokenization-audit.md` | `DESIGN_SYSTEM_LIBRARY_UPGRADE_PLAN` (weak) |
| `…/model-inventory/design-tokenization-by-experience.md` | `DESIGN_SYSTEM_LIBRARY_UPGRADE_PLAN` (weak) |
| `…/design_system/ANIMATION_SYSTEM_EXPERT_REVIEW_2026-06-16.md` | none |
| `…/src/sandbox/SANDBOX_COMPONENT_CLASSIFICATION.md` | none |

> Covered in this area: `APP_SHELL_DRIFT_REPORT` → `APP_SHELL_CLEANUP_STRATEGY`/`APP_SHELL_APP_STRUCTURE_PLAN`;
> `PERF_BASELINE` → `LOADING_EXPERIENCES_BASELINE_STRATEGY`; component inventories/audits
> (`COMPONENT_INVENTORY`, `COMPONENT_MIRROR_MATRIX`, `COMPONENT_PROMOTION_TARGETS`,
> `DESIGN_SYSTEM_ADOPTION_AUDIT`, `DESIGN_SYSTEM_COMPONENT_INVENTORY`, `COMPONENT_COVERAGE`,
> `COMPONENT_OVERLAP_AND_GAP_GOAL_AUDIT`) → `DESIGN_SYSTEM_LIBRARY_UPGRADE_PLAN`;
> `CREATIVE_LANDING_PAGE_BUILDER_GAP_ANALYSIS` → `LANDING_PAGE_BUILDER_FINISH_PLAN`;
> `SCRIPT_INVENTORY` → `REPO_SCRIPT_IMPROVEMENT_STRATEGY`;
> `MODEL_INVENTORY_IMPROVEMENT_REVIEW` → `model-management-whole-repo-strategy`.

### Platform & DevOps
| Report | Closest existing strategy |
| --- | --- |
| `platform-and-devops/INTERNAL_SIP_TRUNKING_BUILD_RESEARCH.md` | none |
| `platform-and-devops/JVM_IMPROVEMENT_FINDINGS_2026-06-17.md` | `SERVICE_OPTIMIZATION_STRATEGY` (weak) |
| `platform-and-devops/WA_AAS_TECH_STACK_ASSESSMENT.md` | `BUILD_SYSTEM_POLYGLOT_PLAN` (partial) |

> Covered: `CICD_PIPELINE_ASSESSMENT` → `CICD_BLUEGREEN_TRAIN_STRATEGY`;
> `DOCKER_WIRING_REPORT` → `DOCKER_STRATEGY`; `SERVER_LAUNCHER_STATUS_REPORT` →
> `SERVER_LAUNCHER_LOG_UX_STRATEGY`/`SERVER_END_TO_END_STRATEGY`;
> `leadcaravan-cloudflare-state` → `CLOUDFLARE_DOMAIN_STRATEGY_REVIEW`/`CLOUDFLARE_BUILDOUT_PLAN`.

### Strategy & Assessments (descriptive reports filed in this lane)
| Report | Closest existing strategy |
| --- | --- |
| `API_ARCHITECTURE_AND_INVENTORY_REPORT_2026-06-18.md` | none |
| `API_INVENTORY_APP_SHELL_AND_APPS_2026-06-25.md` | none |
| `APP_READ_WRITE_DATA_FOOTPRINT_2026-06-26.md` | none |
| `ASSET_AND_BLOB_STORAGE_INDEX.md` | none |
| `DEPENDENCY_IMPACT_REPORT.md` | none |
| `DEPENDENCY_IMPACT_PER_APP.md` | none |
| `CTO_REPO_ASSESSMENT.md` | `P1_PLAN` (possible — verify) |
| `KOTLIN-GRADLE-CODEBASE-REVIEW-2026-06-17.md` | `SERVICE_OPTIMIZATION_STRATEGY` (weak) |
| `GUARDRAILS_SEVERITY_REVIEW_2026-06-15.md` | none |
| `GUARDRAIL_FLAG_REPORT.md` | none |
| `DB-GUARDS-AND-TYPECHECK-VALIDATION-2026-06-26.md` | `DATABASE_UPGRADE_STRATEGY` (partial) |
| `TYPESCRIPT_FILE_INVENTORY_2026-06-25.md` | `TS-CONTRACTS-AND-DTOS-IMPROVEMENT-STRATEGY` (partial) |
| `AGENTS_MARKDOWN_ORGANIZATION_AUDIT_2026-06-25.md` | none |
| `markdown-audit-2026-06-20.md` | none |
| `VIDEO_EDITING_AND_PUBLISHING_WORKFLOW_REPORT_2026-06-21.md` | none |
| `business-logic-review/*` (7 files: app-shell-core, -platform, -sandbox-apps, -shell-ui, customer-success-app, customer-success-sites, thin-apps) | none (app-shell subset partially → `APP_SHELL_CLEANUP_STRATEGY`) |
| `crud-audit/*` (chat, creative, crm, finance, project-management, tech + INDEX) | none (per-app readiness plans cover fragments, e.g. crm → `CRM_PRODUCTION_READINESS_PLAN`) |

> Covered: `TS-CONTRACTS-AND-DTOS-INVENTORY` → `TS-CONTRACTS-AND-DTOS-IMPROVEMENT-STRATEGY` (direct pair).

---

## Excluded as already-prescriptive (designs / specs / roadmaps)

Not gaps — these *are* the forward plan for their topic, so no separate strategy is expected:
`AGENT_TASK_TELEMETRY_AND_MODEL_ROUTING_DESIGN`, `CUSTOMER_SUCCESS_WRITE_PATH_DESIGN`,
`RLS_TENANT_ISOLATION_DESIGN`, `PROJECTS_RECURRING_BILLING_DESIGN`,
`AI-NATIVE-OS-ARCHITECTURE`, `AI-NATIVE-OS-PHASE-SPEC`, `RUST_BROWSER_PHASE_SPEC`,
`GAME_ENGINE_3D_ROADMAP`, `STACK_ROLLOUT_WAVES` (checklist), `GENUINE_REDS_FIX_LOG` (log),
`CSS_IMPROVEMENT_CLOSEOUT_2026-06-16` (closeout), `APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY` (ADR),
naming/convention refs (`ASSET-NAMING-CONVENTION`, `NICHE_TEMPLATES_ASTRO_CONVENTION`, `design.md`).

## Caveats

- Matching is **topical**, from filenames with light content peeks — a "weak"/"partial"
  tag means the closest strategy only glances the report's subject; treat those as
  near-gaps worth a dedicated strategy.
- "Covered" does **not** assert the strategy was literally written *from* that report —
  only that a same-topic strategy/plan exists (the rule chosen for this pass). If you want
  the strict "explicitly cited" definition, that's a separate, heavier read of strategy bodies.
