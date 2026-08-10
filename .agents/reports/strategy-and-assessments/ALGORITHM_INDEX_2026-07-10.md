# Algorithm Index — WA-AAS Monorepo

**Generated:** 2026-07-10 · **Companion report:** [`ALGORITHM_INVENTORY_2026-07-10.md`](./ALGORITHM_INVENTORY_2026-07-10.md) (grouped-by-layer narrative + top-10 + consolidation notes).

> **This index is the source of truth for the deep hardening report.** Run `bun scripts/tools/algorithm-report.mjs` to (re)generate [`ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`](./ALGORITHM_DEEP_REPORT_BY_CATEGORY.md) — a per-row strategy + `- [ ]` production-hardening checklist for every algorithm below. Add/edit a row here, then re-run.

Flat lookup of every algorithm found, grouped by **category** for cross-layer scanning. `Layer` = svc (services/Kotlin), app (apps/frontend), lib (libraries), tool (scripts/launch/tool/server-launcher), site (sites/design_system), sql.

## Maintenance status

Reviewed: 2026-07-24
Status: retained curated inventory; not an exhaustive live scan

This dated index is a navigational catalog, not a claim that every algorithm in the current monorepo is listed or that every recorded line number remains stable. Exact repo-relative locations are directly checkable; entries using `...` are shorthand that must be resolved in the owning module before implementation. Product-hardening work belongs to the generated `ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`, not to the report-queue checklist that triaged this inventory.

Focused generator proof on 2026-07-24: `bun scripts/tools/algorithm-report.mjs --check` reported `up to date: ALGORITHM_DEEP_REPORT_BY_CATEGORY.md`.

## finance / pricing

| Algorithm | Location | Layer |
|---|---|---|
| Merchant fee/margin engine | `services/App-Shell/.../finance/FinanceMerchantFeeService.kt:38` | svc |
| Payout reserve holdback + scheduler | `services/App-Shell/.../finance/FinanceMerchantPayoutService.kt:38` | svc |
| Merchant balance from ledger | `services/App-Shell/.../finance/FinanceMerchantLedgerRepository.kt:81` | svc |
| Trial balance + account roll-forward (double-entry) | `services/App-Shell/.../finance/FinanceAccountingSupport.kt:23` | svc |
| Weighted score / capped percentages | `services/chat/.../airtable/frontend/CrmFrontendReadService.kt:835` | svc |
| Weighted deal (expected) value | `services/chat/.../airtable/frontend/PostgresCrmFrontendRepository.kt:2274` | svc |
| Invoice tax/currency/line normalization | `services/crm/.../crm/invoices/CrmInvoiceService.kt:421` | svc |
| PO status state machine + total recompute | `services/product/.../product/ProductProcurementRepository.kt:717` | svc |
| Checkout amount/charge computation | `apps/app-shell-app/platform/checkout-core/src/checkout-core.ts:77` | app/lib |
| SaaS scenario NPV/LTV DCF model | `apps/product-app/.../offer-creation/utils/scenario-utils.ts:21` | app |
| Forecast assumptions modeling | `apps/finance-app/src/features/finance/api.ts:2013` | app |
| Token-cost calculation | `apps/tech-app/src/lib/tokenTracking.ts:88` | app |
| Estimate evaluator | `libraries/forms-schema/src/scoring.ts:105` | lib |
| Lead-value estimation heuristic | `sites/leadcarvan/public/form-engine.js:136` | site |
| Property/cabinet-price estimators (template) | `sites/_starter-template/.../OfferTool.tsx:78` | site |

## scheduling / time

| Algorithm | Location | Layer |
|---|---|---|
| Recurring task scheduler (RRULE-like) | `services/project-management/.../ProjectRecurringTaskScheduler.kt:198` | svc |
| Cron evaluator + occurrence enumeration | `apps/project-management-app/src/app/lib/recurringSchedule.ts:31` | app |
| Cron scheduler (dup) | `apps/tech-app/src/lib/cronScheduler.ts:36` | app |
| Planning-pressure signal computation | `apps/project-management-app/src/app/logic/planningPressure.ts:71` | app |
| Google all-day date parsing | `apps/creative-app/.../useCreativeGoogleCalendar.ts:22` | app |
| Fixed-timestep render loop | `libraries/game/client-engine/src/core/render-loop.ts:60` | lib |

## matching / ranking / scoring

| Algorithm | Location | Layer |
|---|---|---|
| CRM review queue ranking | `services/App-Shell/.../crm/review/CrmReviewQueueController.kt:523` | svc |
| Sales leaderboard ranking + most-improved | `services/chat/.../airtable/frontend/CrmFrontendReadService.kt:1144` | svc |
| Pipeline stage defaults / forecast categorization | `services/chat/.../airtable/frontend/CrmPipelineDefaults.kt:79` | svc |
| Message suggestion scoring | `services/chat/.../airtable/frontend/PostgresChatAppFrontendRepository.kt:379` | svc |
| Conversation-control rule decisioning | `services/chat/.../chat/control/ChatConversationControlDecisionService.kt:208` | svc |
| Contact enrichment score normalization | `services/chat/.../integrations/enrichment/CrmContactEnrichmentService.kt:877` | svc |
| Workflow dry-run condition matcher | `services/project-management/.../workflows/ProjectWorkflowDryRunMatcher.kt:20` | svc |
| Game leaderboard submit/top | `services/game/.../game/GameSessionService.kt:334` | svc |
| Review-role rank / merges | `services/creative/.../creative/CreativeWriteService.kt:941` | svc |
| Multi-armed bandit provider selection (UCB) | `apps/chat-app/chat_components/AssistantPanel.tsx:304` | app |
| Fuzzy command ranking | `apps/app-shell-app/platform/app-shell/src/commands/shellCommandContract.ts:132` | app |
| Registry-upgrade issue scoring | `apps/crm-app/src/app/crm-entity-registry-upgrades.ts:223` | app |
| Risk-driver derivation (rules engine) | `apps/customer-success-app/src/app/models/health-drivers.ts:71` | app |
| Owner portfolio-load + overload detection | `apps/customer-success-app/src/app/models/portfolio-capacity.ts:137` | app |
| Intake auto-routing rules engine | `apps/project-management-app/src/app/logic/intakeRouting.ts:66` | app |
| Cross-provider ranked merge | `libraries/search-contract/src/index.ts:129` | lib |
| Title-match scoring | `libraries/pipeline-runtime/src/index.js:143` | lib |

## search / filter

| Algorithm | Location | Layer |
|---|---|---|
| Landing-page analytics windowing | `services/creative/.../creative/CreativeLandingPageProjectRepository.kt:172` | svc |
| Conversation date-range filter | `apps/chat-app/chat_components/ChatApp.tsx:291` | app |
| Integration-provider filtering suite | `apps/chat-app/src/app/chat-config.ts:157` | app |
| Catalog route search filter | `apps/creative-app/src/app/route-registry.ts:955` | app |
| Permission/member + custom-field filters | `apps/crm-app/.../PermissionsPage.tsx:103` | app |
| Product list filter + sort + pagination | `apps/product-app/src/app/product-list-state.ts:133` | app |
| Project-hierarchy filters | `apps/project-management-app/src/app/logic/projectHierarchy.ts:151` | app |
| Automation palette + list filtering | `apps/tech-app/.../workflow-node-catalog.ts:697` | app |
| Local codebase-assistant search ranking (TF/BM25-lite) | `apps/tech-app/local-codebase-assistant/src/cli.ts:419` | app |
| Provider fan-out (allSettled) | `libraries/search-contract/src/index.ts:162` | lib |
| Query match | `libraries/search-contract/src/index.ts:106` | lib |

## sort

| Algorithm | Location | Layer |
|---|---|---|
| Sprint-lane grouping + sort | `apps/project-management-app/src/app/logic/sprintViewPresentation.ts:35` | app |
| Multi-key list comparator | `apps/product-app/src/app/product-list-state.ts` (`compareListItems`) | app |

## crypto / hashing / signature verification

| Algorithm | Location | Layer |
|---|---|---|
| Stripe webhook signature verify | `services/App-Shell/.../finance/FinanceStripeWebhookVerifier.kt:66` | svc |
| Canonical idempotency hash | `services/App-Shell/.../finance/FinanceService.kt:4254` | svc |
| Square webhook verify | `services/App-Shell/.../integrations/square/SquareWebhookVerifier.kt:12` | svc |
| Webhook verifier family (Stripe/Paddle/Whop/Sezzle/Square/Mailgun) | `services/chat/.../integrations/*/*WebhookVerifier.kt` | svc |
| Inbound webhook HMAC verify/sign | `services/crm/.../crm/inbound/CrmInboundWebhookVerifier.kt:16` | svc |
| Outbound webhook HMAC signing | `services/crm/.../crm/webhooks/CrmWebhookRuntime.kt:1380` | svc |
| Telephony shared-secret constant-time compare | `services/crm/.../telephony/TelephonyService.kt:217` | svc |
| Signing OTP/access-code hash compare | `services/legal/.../documents/CrmDocumentsService.kt:403` | svc |
| GitHub App JWT signing (RSA) | `services/project-management/.../github/ProjectsGitHubIntegration.kt:242` | svc |
| Game asset ingest constant-time token | `services/game/.../game/GameAssetController.kt:188` | svc |
| Visitor fingerprint / directory content hash | `services/creative/.../CreativeVisitorFingerprintDemoRepository.kt:442` | svc |
| FNV-1a rollout hashing | `apps/app-shell-app/platform/app-shell-sdk/src/featureFlagHash.ts:16` | app |
| Stable content-hash IDs (SHA-256) | `libraries/pipeline-runtime/src/index.js:122` | lib |
| Migration body SHA-256 duplicate detection | `scripts/db/migration-doctor.mjs:137` | tool |
| agents-context per-doc SHA-256 sync | `launch/cloudflare/workers/agents-context-api/scripts/sync-agents-context.mjs:281` | tool |

## retry / rate-limit

| Algorithm | Location | Layer |
|---|---|---|
| Fixed-window API rate limiter | `services/App-Shell/.../http/ratelimit/ApiRateLimiter.kt:46` | svc |
| Webhook exponential backoff | `services/crm/.../crm/webhooks/CrmWebhookRuntime.kt:1374` | svc |
| AI generation rate-limit + backpressure | `services/creative/.../CreativeAiGenerationRepository.kt:382` | svc |
| Signing failed-attempt lockout | `services/legal/.../documents/CrmDocumentsService.kt:416` | svc |
| Conversation-control cooldown windows | `services/chat/.../chat/control/ChatConversationControlDecisionService.kt` | svc |

## pagination / cursor

| Algorithm | Location | Layer |
|---|---|---|
| Messages keyset cursor | `services/chat/.../chat/ChatService.kt:1213` | svc |
| Notification cursor decode | `services/chat/.../notifications/ChatNotificationService.kt:118` | svc |
| Projects notification cursor | `services/project-management/.../ProjectsNotificationService.kt:92` | svc |
| Message virtualization row-size estimator | `apps/chat-app/chat_components/ChatArea.tsx:181` | app |
| List pagination (page clamp) | `apps/product-app/src/app/product-list-state.ts:143` | app |

## dedup

| Algorithm | Location | Layer |
|---|---|---|
| Notification dedupe-key lookup | `services/chat/.../notifications/ChatNotificationRepository.kt:260` | svc |
| Projects notification dedupe key | `services/project-management/.../ProjectsNotificationRepository.kt:457` | svc |
| Collaboration presence dedup | `apps/creative-app/.../creative-builder/graph-model.ts:788` | app |
| Dedupe / bounded-score helpers | `libraries/pipeline-runtime/src/index.js:131` | lib |
| Flyway duplicate-version detection | `scripts/db/check-flyway-duplicate-versions.mjs:25` | tool |
| SBOM name@version set-diff | `scripts/deploy/sbom-diff.sh:44` | tool |

## graph / tree / topological sort

| Algorithm | Location | Layer |
|---|---|---|
| 2D physics spatial-hash broadphase | `services/game/.../game/GameEngineGenerator.kt:475` | svc |
| Rollback netcode replay | `services/game/.../game/GameSessionService.kt:520` | svc |
| Sidebar nav grouping + active-section | `apps/app-shell-app/platform/app-shell/src/components/workspace-sidebar.tsx:145` | app |
| Creative-builder Kahn topological sort | `apps/creative-app/.../creative-builder/graph-model.ts:953` | app |
| Creative-builder graph validation/upstream traversal | `apps/creative-app/.../creative-builder/graph-model.ts:913` | app |
| Forward-kinematics skeleton resolve (memoized recursion) | `libraries/game/client-engine/src/animation/skeleton.ts:64` | lib |
| Import-dependency graph builder (no cycle detection) | `scripts/generate-import-graph.ts:986` | tool |
| Site crawler BFS (visited-set) | `scripts/tools/site-breakdown.mjs` | tool |

## parsing / tokenizing / state machine

| Algorithm | Location | Layer |
|---|---|---|
| TS→Kotlin model generator / TS inventory parser | `services/App-Shell/.../model-management/.../KotlinModelPlanner.kt:342` | svc |
| Webhook endpoint SSRF URL/IP parser | `services/crm/.../crm/webhooks/CrmWebhookEndpointGuard.kt:28` | svc |
| Automation side-effect update parser | `services/crm/.../automation/CrmAutomationSideEffectExecutor.kt:298` | svc |
| Signing session lifecycle FSM | `services/legal/.../documents/CrmDocumentsWriteRepository.kt:932` | svc |
| Copy generation / AI data-URL field parsers | `services/creative/.../CreativeCopyGenerationService.kt:137` | svc |
| Host caps file size parser | `services/tech/.../servers/HostCapsFileEditor.kt:279` | svc |
| Checkout origin parsing | `services/product/.../orders/CheckoutService.kt:587` | svc |
| Subscription payment-provider resolution | `apps/app-shell-app/src/lib/checkoutProvider.ts:25` | app |
| Feature-flag evaluation precedence engine | `apps/app-shell-app/platform/app-shell-sdk/src/featureFlagRules.ts:86` | app |
| Recursive-descent arithmetic evaluator | `libraries/forms-schema/src/expr.ts:92` | lib |
| Hotkey combo parser + chord-dispatch FSM | `apps/app-shell-app/platform/hotkeys/src/registry.ts:110` | lib |
| Animation state machine | `libraries/game/client-engine/src/animation/animation-controller.ts:75` | lib |
| server-launcher log/manifest/failure parsers | `server-launcher/src/app/src/main/launcher-core.ts:45` | tool |
| CSS color-function tokenizer | `design_system/scripts/tokenize-app-css.mjs:40` | site |

## route / path matching

| Algorithm | Location | Layer |
|---|---|---|
| Dynamic route matcher | `apps/app-shell-app/contracts/platform/src/route-contracts.ts:57` | app |
| Checkout provider panel dispatch | `apps/app-shell-app/.../checkout/CheckoutProviderPanel.tsx:72` | app |
| Chat backend route-policy matcher | `apps/chat-app/src/app/api/backend/route-policy.ts:88` | app |
| React-Router-style path matcher | `apps/crm-app/src/app/routing/react-router.ts:18` | app |
| edge-router request classification | `launch/cloudflare/workers/edge-router/src/index.ts:38` | tool |

## validation / transform / normalize

| Algorithm | Location | Layer |
|---|---|---|
| Movement sign validation / SKU aggregation | `services/product/.../product/ProductRepository.kt:910` | svc |
| Sending-domain DNS verification | `services/crm/.../crm/sendingdomains/SendingDomainDnsVerifier.kt:35` | svc |
| Slug normalization + path-traversal guard | `services/creative/.../CreativeProjectsDirectoryService.kt:150` | svc |
| Analytics grouping/conversion-rate | `apps/app-shell-app/contracts/data/analytics/src/index.ts:182` | app |
| Phone-number normalization (×3 files) | `apps/chat-app/chat_components/ChatApp.tsx:612` | app |
| Compact-metric number parsing ("1.2K") | `apps/creative-app/.../selectors.ts:64` | app |
| Backend payload normalization | `apps/creative-app/.../creative-runtime/normalization.ts:69` | app |
| Custom-field value normalization/validation | `apps/crm-app/src/features/crm-core/custom-fields.ts:191` | app |
| Data-quality issue scan | `apps/customer-success-app/.../DataQualityPanel.tsx:49` | app |
| Portfolio rollup | `apps/customer-success-app/.../CsmPortfolioRollup.tsx:41` | app |
| Contract response parsers (runtime shape validation) | `apps/product-app/src/app/contract.ts:315` | app |
| Diagnostics suite grouping | `apps/product-app/src/app/diagnostics/runner.ts:74` | app |
| Submission validation | `libraries/forms-schema/src/validators.ts:50` | lib |
| Quiz scoring | `libraries/forms-schema/src/scoring.ts:40` | lib |
| CRM review-item normalization/validation | `libraries/pipeline-runtime/src/crm-contract.js:358` | lib |
| Weighted quiz scoring + bucketing | `sites/leadcarvan/public/quiz-engine.js:67` | site |

## reconciliation / diff / merge

| Algorithm | Location | Layer |
|---|---|---|
| Document compare/diff | `services/legal/.../documents/CrmDocumentsService.kt:298` | svc |
| GitHub state merge | `services/project-management/.../github/ProjectsGitHubIntegration.kt:692` | svc |
| Seed project merge | `services/project-management/.../ProjectsStateService.kt:97` | svc |
| Moderation / failure-lineage merge | `services/creative/.../CreativeAiGenerationRepository.kt:585` | svc |
| World state reconciliation | `libraries/game/client-engine/src/binding/world-renderer.ts:38` | lib |
| Schema-model contract reconciliation | `scripts/db/check-schema-model-contracts.mjs:671` | tool |
| SQL runtime-drift diff | `scripts/db/sql-runtime-drift-report.mjs:79` | tool |
| SQL ownership-drift guard | `scripts/db/sql-ownership-drift-guard.mjs:113` | tool |
| Index-refresh coverage reconciliation | `scripts/quality/index-refresh-coverage.mjs:147` | tool |
| Role-bundle permission set-diff | `scripts/quality/check-role-bundle-permissions.mjs:184` | tool |
| module-catalog validation | `scripts/repo/cli.mjs:36` | tool |
| Deploy reconcile / release-policy | `scripts/deploy/reconcile.sh` | tool |

## boundary / glob / link-integrity enforcement

| Algorithm | Location | Layer |
|---|---|---|
| check-boundaries (glob→regex) | `scripts/quality/check-boundaries.mjs:150` | tool |
| check-boundaries-yml (dup impl) | `scripts/quality/check-boundaries-yml.mjs:35` | tool |
| check-backend-boundaries | `scripts/quality/check-backend-boundaries.mjs:120` | tool |
| check-app-service-boundaries | `scripts/quality/check-app-service-boundaries.mjs:159` | tool |
| check-index-accuracy (🟢/🟡/🔴 rater) | `scripts/quality/check-index-accuracy.mjs:158` | tool |
| check-memory | `scripts/quality/check-memory.mjs:46` | tool |
| check-rls-policy-coverage | `scripts/quality/check-rls-policy-coverage.mjs:71` | tool |
| check-naming-conventions | `scripts/quality/check-naming-conventions.mjs:343` | tool |

## codegen / aggregation (index generation)

| Algorithm | Location | Layer |
|---|---|---|
| MEMORY.md generator | `services/project-management/.../memory-refresh/src/index.js:226` | tool |
| repo-script-index / tools-index classification | `scripts/tools/repo-script-index.mjs:159` | tool |
| agent-skill-refresh parity index | `scripts/tools/agent-skill-refresh.mjs:124` | tool |
| refresh-indexes dependency-ordered runner | `scripts/quality/refresh-indexes.mjs:8` | tool |
| sync-claude-skills frontmatter reflow | `.agents/models/codex/sync-claude-skills.mjs:75` | tool |
| DTCG token-tree flatten + validation | `design_system/scripts/generate-design-tokens.mjs:104` | site |

## deploy / SRE compute

| Algorithm | Location | Layer |
|---|---|---|
| Error-budget burn math | `scripts/deploy/error-budget.sh:72` | tool |
| Canary weighted rollout | `scripts/deploy/canary-rollout.sh` | tool |
| SLO check (PromQL/CF thresholds) | `scripts/deploy/slo-check.sh` | tool |

## color / physics / simulation / other

| Algorithm | Location | Layer |
|---|---|---|
| Replenishment / reorder-point planner (MRP) | `services/product/.../product/ProductPlanningRepository.kt:512` | svc |
| Telephony CIDR + number matching | `services/crm/.../telephony/TelephonyPolicy.kt:248` | svc |
| Deterministic LCG RNG + weighted choice | `services/game/.../game/GameGameplayRuntime.kt:95` | svc |
| Game command runtime (forces/clamps) | `services/game/.../game/GameGameplayRuntime.kt:151` | svc |
| Voice waveform / speech capture | `apps/chat-app/chat_components/VoiceMessagePanel.tsx` | app |
| 1D/N-pose animation blend (circular mean) | `libraries/game/client-engine/src/animation/blend-tree.ts:59` | lib |
| Keyframe skeletal sampler (binary search) | `libraries/game/client-engine/src/animation/skeletal-animation.ts:77` | lib |
| Particle system (semi-implicit Euler) | `libraries/game/client-engine/src/particles/particle-system.ts:81` | lib |
| Tile frustum culling | `libraries/game/client-engine/src/tilemap/tilemap.ts:39` | lib |
| Camera world↔screen transform + inverse | `libraries/game/client-engine/src/camera/camera.ts:43` | lib |
| Networked body interpolation (shortest-arc) | `libraries/game/client-engine/src/binding/body-view.ts:56` | lib |
| Spatial audio pan/attenuation | `libraries/game/client-engine/src/audio/audio-engine.ts:35` | lib |
| A1 spreadsheet address algebra (bijective base-26) | `libraries/pipeline-runtime/src/index.js:302` | lib |
| WCAG contrast + OKLCH→sRGB conversion | `design_system/scripts/check-token-contrast.mjs:97` | site |
| JSON-LD @graph structured-data builder | `sites/yourhvacinfo/src/lib/site.mjs:331` | site |
| Booking slot-grid grouping | `sites/bookwithbenji/public/booking-engine.js:123` | site |

## SQL

| Algorithm | Location | Layer |
|---|---|---|
| User access-membership backfill (chained CTEs) | `services/chat/chat-gateway/.../db/migration/platform/V90__backfill_user_access_memberships.sql:70` | sql |
| RBAC permission set-diff (JSONB WITH ORDINALITY) | `services/chat/.../db/migration/platform/V91__apply_approved_rbac_policy_changes.sql:29` | sql |
| Generated FTS tsvector column | `libraries/artifacts/schema-packs/projects/postgres-transition/3003_...schema-pack.sql:2449` | sql |
| RLS multi-tenant scoping predicates | `services/chat/.../db/migration/shared/V121__add_rls_policy_baseline.sql` | sql |
