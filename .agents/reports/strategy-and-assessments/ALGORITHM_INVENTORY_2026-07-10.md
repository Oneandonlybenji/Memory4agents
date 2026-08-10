# Algorithm Inventory — WA-AAS Monorepo

**Generated:** 2026-07-10
**Scope:** Repo-wide sweep of `apps/`, `services/`, `libraries/`, `scripts/` + `launch/` + `tool/` + `server-launcher/`, `sites/`, `design_system/`, `env/`, and all `.sql`.
**Method:** 5 parallel read-only search agents, one per layer; each candidate confirmed by reading source.
**Companion:** [`ALGORITHM_INDEX_2026-07-10.md`](./ALGORITHM_INDEX_2026-07-10.md) — the flat one-row-per-algorithm lookup table.

## What counts as an "algorithm" here

Non-trivial computational logic — pricing/finance math, scheduling/time, matching/ranking/scoring, sorting with custom comparators, dedup, search/filter, retry/backoff/rate-limiting, pagination/cursor encoding, hashing/crypto/signature verification, graph/tree traversal + topological sort, parsing/tokenizing/state machines, physics/simulation, idempotency, diffing/merging. **Excluded:** plain CRUD, DI wiring, React prop-passing, styling, trivial `.map`/`.filter` one-liners, and standard SQL housekeeping triggers.

## Executive summary

- **~150 distinct algorithms** across the repo. Density is heavily concentrated in **`services/` (Kotlin backend)** and **`apps/` (frontend)**; `libraries/game` and `services/game` are the single richest algorithmic surfaces.
- **`libraries/`, `sites/`, `design_system/`, `env/`, and SQL are low-density** — a handful of genuine algorithms each.
- **No topological sort / cycle detection in the build tooling** (the import graph is built but never analyzed for cycles) — the only real topological sort in the repo is Kahn's algorithm in the **creative-builder** frontend.
- **Duplicated logic worth consolidating:** glob→regex is reimplemented ~3× in boundary checkers; a simplified-cron engine exists twice (tech-app + project-management-app); `normalizePhoneDigits` is copy-pasted across 3 chat-app files; two hand-rolled YAML mini-parsers for `boundaries.yml`.

### Top 10 most substantial algorithms

| # | Algorithm | Location | Why it stands out |
|---|-----------|----------|-------------------|
| 1 | 2D rigid-body physics engine | `services/game/game-service/.../GameEngineGenerator.kt:313` | Spatial-hash broadphase, impulse collision solver, semi-implicit Euler |
| 2 | Rollback netcode (late-input replay) | `services/game/game-service/.../GameSessionService.kt:520` | Re-simulates from authoritative frame; lock striping |
| 3 | Multi-armed bandit provider selector | `apps/chat-app/chat_components/AssistantPanel.tsx:304` | UCB-style contextual bandit (Beta prior + exploration term) |
| 4 | Double-entry accounting engine | `services/App-Shell/.../finance/FinanceAccountingSupport.kt:23` | Trial balance + account roll-forward honoring normal balance |
| 5 | Kahn topological sort (creative DAG) | `apps/creative-app/.../graph-model.ts:953` | Indegree queue + position tiebreak + cycle fallback |
| 6 | NPV/LTV DCF unit-economics model | `apps/product-app/.../scenario-utils.ts:21` | 60-month discounted cash-flow, Rule-of-40, Magic Number |
| 7 | Webhook HMAC verifier family | `services/chat/.../integrations/*/*.WebhookVerifier.kt` | HMAC-SHA256, constant-time compare, replay windows (6 providers) |
| 8 | WCAG contrast + OKLCH→sRGB conversion | `design_system/scripts/check-token-contrast.mjs:97` | Full OKLab→LMS→linear-sRGB matrix transform |
| 9 | Recurring-task RRULE scheduler | `services/project-management/.../ProjectRecurringTaskScheduler.kt:198` | Day-of-month clamping, weekend shifting, bounded day-scan |
| 10 | Import-dependency graph builder | `scripts/generate-import-graph.ts:986` | Full TS path-alias + `exports` entrypoint resolution + layout |

---

## services/ — Kotlin backend

> `services/finance/` and `services/sites/` contain **no Kotlin**. `customer-success` has only CRUD glue.

### App-Shell (finance module + platform)
- **Merchant fee/margin engine** — `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/FinanceMerchantFeeService.kt:38` — *finance/pricing*. Percent-of-amount (BigDecimal, HALF_UP to cents) + fixed cents; margin = sell − buy.
- **Payout reserve holdback + next-payout scheduler + transition guard** — `.../finance/FinanceMerchantPayoutService.kt:38` — *finance/pricing + scheduling*. Percent holdback; daily/weekly/monthly UTC next-due math with month-length clamping; payout-lifecycle state machine mirroring Stripe.
- **Merchant balance from ledger** — `.../finance/FinanceMerchantLedgerRepository.kt:81` — *finance/pricing*. Reduces ledger sums into available/reserved/pending by entry type & direction.
- **Trial balance + account roll-forward** — `.../finance/FinanceAccountingSupport.kt:23` — *finance/pricing*. Double-entry: groups posted/locked journal lines by account; debit/credit/net honoring normal balance; period-partitioned roll-forward.
- **Stripe webhook signature verification** — `.../finance/FinanceStripeWebhookVerifier.kt:66` — *crypto/hashing*. HMAC-SHA256 over `t.body`, constant-time, timestamp replay window.
- **Canonical idempotency hash** — `.../finance/FinanceService.kt:4254` — *crypto/idempotency*. SHA-256 over canonical event string.
- **Fixed-window rate limiter** — `.../http/ratelimit/ApiRateLimiter.kt:46` — *retry/rate-limit*. Pluggable in-memory/Redis store, fail-open/closed, retry-after, SHA-256-hashed client keys.
- **Square webhook verification** — `.../integrations/square/SquareWebhookVerifier.kt:12` — *crypto/hashing*. HMAC over `notificationUrl + body`.
- **CRM review queue ranking** — `.../crm/review/CrmReviewQueueController.kt:523` — *matching/ranking*. Ordinal severity/confidence rank mapping for sort.
- **TS→Kotlin model generator / TS inventory parser** — `.../model-management/generator/.../UsedFieldModelGenerator.kt:330`, `.../tsinventory/loader/TsInventoryLoader.kt`, `.../tsinventory/planning/KotlinModelPlanner.kt:342` — *parsing*. Recursive descent over TS type nodes / markdown headings; flattens inherited index signatures.

### chat (chat-gateway — largest surface)
- **Payment/webhook signature verifier family** — Stripe `.../integrations/stripe/StripeWebhookVerifier.kt:31`, Paddle `.../paddle/PaddleWebhookVerifier.kt:22`, Whop `.../whop/WhopWebhookVerifier.kt:12`, Sezzle `.../sezzle/SezzleWebhookVerifier.kt:12`, Square `.../square/SquareWebhookVerifier.kt:12`, Mailgun `.../mailgun/MailgunWebhookVerifier.kt:54` — *crypto/hashing*. HMAC-SHA256; Stripe/Paddle add timestamp replay window + multi-`v1` constant-time compare.
- **Sales leaderboard ranking + most-improved re-rank** — `.../integrations/airtable/frontend/CrmFrontendReadService.kt:1144` — *matching/ranking*. Multi-key comparator (score → closed-won → weighted pipeline → created → owner), then rank-delta pass for "most improved". O(n log n).
- **Weighted score / capped percentages** — `.../airtable/frontend/CrmFrontendReadService.kt:835` — *finance/ranking*. 3-term weighted BigDecimal score with rounding & clamping.
- **Weighted deal (expected) value** — `.../airtable/frontend/PostgresCrmFrontendRepository.kt:2274` — *finance/pricing*. amount × probability/100 with stage-default fallback.
- **Pipeline stage defaults / forecast categorization** — `.../airtable/frontend/CrmPipelineDefaults.kt:79` — *matching/ranking*. Threshold bucketing of probability → commit/best_case/pipeline.
- **Message suggestion scoring** — `.../airtable/frontend/PostgresChatAppFrontendRepository.kt:379` — *matching/ranking*. Weighted additive over approval, performance-tag keyword bonus, delivery/read/fail counts.
- **Conversation-control rule decisioning** — `.../chat/control/ChatConversationControlDecisionService.kt:208` — *matching/ranking + idempotency + rate-limit*. Rule confidence scoring; SHA-256 stable decision id; per-rule/channel cooldown windows.
- **Contact enrichment score normalization** — `.../integrations/enrichment/CrmContactEnrichmentService.kt:877` — *matching/ranking*. Normalizes ratio-vs-percent to 0–1 confidence.
- **Messages keyset pagination cursor** — `.../chat/ChatService.kt:1213` — *pagination*. `sentAt|messageId` cursor encode/decode.
- **Notification cursor decode + dedupe-key lookup** — `.../notifications/ChatNotificationService.kt:118`, `.../notifications/ChatNotificationRepository.kt:260` — *pagination + dedup*.
- **Attachment public-token hashing / tool-run slug** — `.../chat/ChatAttachmentStorageService.kt:269`, `.../tools/ChatToolRunService.kt:444` — *crypto + id-generation*.

### crm (crm-service)
- **Inbound webhook HMAC verify/sign** — `services/crm/crm-service/crm/inbound/CrmInboundWebhookVerifier.kt:16` — *crypto/hashing*.
- **Outbound webhook retry backoff + HMAC + event matching** — `.../crm/webhooks/CrmWebhookRuntime.kt:1374` — *retry + crypto*. Exponential backoff `retryDelay * (1 << min(attempt-1,8))` capped; HMAC-SHA256 signing; wildcard event-type matching.
- **Webhook endpoint SSRF guard** — `.../crm/webhooks/CrmWebhookEndpointGuard.kt:28` — *parsing + security*. Parses/validates URLs and literal IPs to block internal targets.
- **Telephony policy: CIDR + number matching** — `.../telephony/TelephonyPolicy.kt:248` — *matching/filter*. Bitwise IPv4/mask CIDR containment; E.164 normalization; prefix/suffix-wildcard number matching.
- **Telephony shared-secret compare** — `.../telephony/TelephonyService.kt:217` — *crypto/hashing*. Constant-time via `MessageDigest.isEqual` over SHA-256.
- **Invoice tax/currency/line normalization** — `.../crm/invoices/CrmInvoiceService.kt:421` — *finance/pricing*. Tax-rate basis-point clamping; line-item BigDecimal normalization.
- **Sending-domain DNS verification** — `.../crm/sendingdomains/SendingDomainDnsVerifier.kt:35` — *other (DNS)*. SPF/DKIM/DMARC record checks.
- **Automation side-effect update parser** — `.../crm/automation/CrmAutomationSideEffectExecutor.kt:298` — *parsing*.

### legal (legal-service)
- **Public-document signing auth: OTP + access-code state machine** — `services/legal/legal-service/documents/CrmDocumentsService.kt:403` — *crypto + rate-limit + state-machine*. SHA-256-hashed code compare, challenge expiry, failed-attempt lockout after 5 tries.
- **Document compare/diff** — `.../documents/CrmDocumentsService.kt:298` — *diffing/merging*. Field-by-field same/added/removed between versions.
- **Signing session token hashing + lifecycle** — `.../documents/CrmDocumentsWriteRepository.kt:932`, `.../CrmDocumentsReadRepository.kt:176` — *crypto + state-machine*.

### project-management (project-mangement-service)
- **Recurring task scheduler (RRULE-like)** — `services/project-management/project-mangement-service/projects/ProjectRecurringTaskScheduler.kt:198` — *scheduling*. Daily/weekly/monthly cadence, allowed days-of-week, day-of-month clamping, skip-weekend shift, end-date bounds; bounded linear day-scan.
- **GitHub App JWT signing + worktree parsing + state merge** — `.../projects/github/ProjectsGitHubIntegration.kt:242` — *crypto + parsing + merging*. RSA SHA256withRSA JWT; parses `git worktree list`; merges live GitHub state into stored state.
- **Workflow dry-run condition matcher** — `.../projects/workflows/ProjectWorkflowDryRunMatcher.kt:20` — *matching/filter*. Predicate-graph evaluator (project/status/priority/assignee/tag/estimate); fail-open. O(tasks × conditions).
- **Idempotency-keyed workflow run lookup** — `.../projects/workflows/PostgresProjectWorkflowRepository.kt:39` — *idempotency*.
- **Notification dedupe key + cursor** — `.../projects/ProjectsNotificationRepository.kt:457`, `.../ProjectsNotificationService.kt:92` — *dedup + pagination*.
- **Seed project merge** — `.../projects/ProjectsStateService.kt:97` — *diffing/merging*.

### product (product-service)
- **Replenishment / reorder-point planner** — `services/product/product-service/src/main/kotlin/chat/gateway/product/ProductPlanningRepository.kt:512` — *other (MRP)*. projectedOnHand = onHand + inbound − reserved; need = reorderPoint + safetyStock − projected; qty = max(need, reorderQty).
- **Purchase-order status state machine + total recompute** — `.../product/ProductProcurementRepository.kt:717` — *state-machine + finance*. Derives received/partial/sent from receipt-vs-ordered; recomputes totals.
- **Movement sign validation / SKU on-hand aggregation** — `.../product/ProductRepository.kt:910` — *other*.
- **Checkout origin parsing** — `.../orders/CheckoutService.kt:587` — *parsing*.

### game (game-service) — richest algorithmic surface
- **2D rigid-body physics engine** — `services/game/game-service/src/main/kotlin/chat/gateway/game/GameEngineGenerator.kt:313` — *graph/physics*. Fixed-timestep integrator (`integrate:338`), distance-joint/spring constraints (`applyConstraints:379`), **spatial-hash grid broadphase** with per-cell density cap (`collectCandidates:475`, O(n) vs O(n²)), iterative impulse solver (`resolveCollisions:559`), restitution + friction + positional correction + angular response (`resolveContact:585`).
- **Deterministic PCG/LCG RNG + weighted choice** — `.../game/GameGameplayRuntime.kt:95` — *other (RNG)*. 64-bit LCG, mantissa extraction; weighted choice via cumulative-sum sampling.
- **Command runtime: forces, speed clamps, firing, grounded** — `.../game/GameGameplayRuntime.kt:151` — *physics*. Velocity clamp to maxSpeed via `scale(max/sqrt(speed²))`.
- **Rollback netcode: late-input replay + reconciliation** — `.../game/GameSessionService.kt:520` — *netcode + graph*. Re-simulates from authoritative base frame within `RECONCILIATION_WINDOW_TICKS`; lock striping via `id.hashCode() % LOCK_STRIPES`.
- **Leaderboard submit/top + input-sequence validation** — `.../game/GameSessionService.kt:334` — *matching/ranking*. Top-N leaderboard with finiteness guard.
- **Asset ingest constant-time token** — `.../game/GameAssetController.kt:188` — *crypto/hashing*.

### tech (tech-service)
- **Host caps file parser** — `services/tech/tech-service/src/main/kotlin/chat/gateway/tech/servers/HostCapsFileEditor.kt:279` — *parsing*. Size-string (e.g. `.wslconfig` memory) → MB. Otherwise mostly glue.

### creative (creative-service)
- **Allowlisted slug normalization + path-traversal guard** — `services/creative/creative-service/creative/CreativeProjectsDirectoryService.kt:150` — *id-generation + security*. Regex + blocklist + control-char + allowlist; canonical-path containment (NOFOLLOW) to prevent symlink escape.
- **AI generation rate-limit + backpressure** — `.../creative/CreativeAiGenerationRepository.kt:382` — *retry/rate-limit*. Per org/workspace/operation/model 60s sliding window.
- **Landing-page analytics windowing** — `.../creative/CreativeLandingPageProjectRepository.kt:172` — *search/filter*. Time-window aggregation with day clamp.
- **Copy generation field parser / AI data-URL parser** — `.../creative/CreativeCopyGenerationService.kt:137`, `.../CreativeAiGenerationService.kt:440` — *parsing*.
- **Review-role rank / publish-state + moderation + failure-lineage merge** — `.../creative/CreativeWriteService.kt:941`, `.../CreativeWriteRepository.kt:514`, `.../CreativeAiGenerationRepository.kt:585` — *matching/ranking + merging*.
- **Visitor fingerprint hash / directory content hashing** — `.../creative/CreativeVisitorFingerprintDemoRepository.kt:442`, `.../CreativeProjectsDirectoryEditService.kt:697` — *crypto/hashing*.

---

## apps/ — Next.js/React frontends

### app-shell-app
- **Subscription payment-provider resolution** — `apps/app-shell-app/src/lib/checkoutProvider.ts:25` — *state-machine*. Normalizes requested + configured provider but collapses all to production `whop`, recording `ignoredProvider` for telemetry. ⚠️ Name implies dynamic selection; logic is an override-collapse policy.
- **Checkout provider panel dispatch** — `apps/app-shell-app/src/app/components/checkout/CheckoutProviderPanel.tsx:72` — *route-parsing*. Maps provider discriminant → 1 of 5 lazily-imported panels.
- **Checkout amount/charge computation** — `apps/app-shell-app/platform/checkout-core/src/checkout-core.ts:77` — *finance/pricing*. `resolveAmountPayload`, `walletAmountCents:111`, `selectedTierAmount:66`, `collectUtm:139`, `buildChargeRequest:153`. Money-in-cents + min/max bounds validation.
- **Fuzzy command ranking** — `apps/app-shell-app/platform/app-shell/src/commands/shellCommandContract.ts:132` — *matching/ranking*. Tiered scoring (exact 100 / prefix 80 / substring 55 / keyword 45–35 / desc 20) + availability penalty + priority bias.
- **FNV-1a rollout hashing** — `apps/app-shell-app/platform/app-shell-sdk/src/featureFlagHash.ts:16` — *matching/transform*. FNV-1a of `flagKey::userId` mod 100 for stable percentage rollout.
- **Flag evaluation precedence engine** — `apps/app-shell-app/platform/app-shell-sdk/src/featureFlagRules.ts:86` — *state-machine*. base → first-matching plan/role/region rule → rollout gate; fails closed without stable user ID.
- **Sidebar nav grouping + active-section resolution** — `apps/app-shell-app/platform/app-shell/src/components/workspace-sidebar.tsx:145` — *tree/graph*. Map-based grouping; active state via path-prefix matching.
- **Dynamic route matcher** — `apps/app-shell-app/contracts/platform/src/route-contracts.ts:57` — *route-parsing*. Segment-wise dynamic route matching.
- **Analytics grouping/rate** — `apps/app-shell-app/contracts/data/analytics/src/index.ts:182` — *transform*. `calculateConversionRate`, `groupEventsByChannel`.

### chat-app
- **Multi-armed bandit provider selection** — `apps/chat-app/chat_components/AssistantPanel.tsx:304` — *matching/ranking*. UCB-style contextual bandit: Beta prior `(successes+1)/(trials+2)`, exploration `sqrt(log(totalTrials+1)/(trials+1))`, context-affinity lift. The meatiest algorithm in the app tier.
- **Virtualization row-size estimator** — `apps/chat-app/chat_components/ChatArea.tsx:181` — *pagination/virtualization*. Row height from density + attachments + newlines + content-length blocks.
- **Conversation date-range filter** — `apps/chat-app/chat_components/ChatApp.tsx:291` — *search/filter*.
- **Backend route-policy matcher** — `apps/chat-app/src/app/api/backend/route-policy.ts:88` — *route-parsing*.
- **Phone-number normalization** — `ChatApp.tsx:612`, `ContactInfoPanel.tsx:27`, `PhoneDialerPanel.tsx:108` — *transform*. ⚠️ Copy-pasted across 3 files.
- **Integration-provider filtering suite** — `apps/chat-app/src/app/chat-config.ts:157` — *search/filter*.
- **Voice waveform / speech capture** — `apps/chat-app/chat_components/VoiceMessagePanel.tsx` — *other (DSP-lite)*.

### creative-app
- **Creative-builder DAG topological execution order** — `apps/creative-app/src/app/features/creative-builder/graph-model.ts:953` — *tree/graph*. **Kahn's algorithm**: indegree map, ready-queue sorted by canvas position, cycle-detection fallback.
- **Graph validation + connection compatibility** — same file `:878`–`:1054` — *tree/graph + validation*. Port type-compat, upstream traversal, missing-input resolution.
- **Collaboration presence dedup** — `graph-model.ts:788` — *dedup*. Latest snapshot per client via Map.
- **AI generation cache keying** — `graph-model.ts:1257` — *transform/dedup*.
- **Backend payload normalization** — `apps/creative-app/src/app/data/creative-runtime/normalization.ts:69` — *transform*.
- **Compact-metric number parsing** — `selectors.ts:64` ("1.2K"→1200), `surface-models.ts:112` — *transform*.
- **Catalog route search filter** — `apps/creative-app/src/app/route-registry.ts:955` — *search/filter*.

### crm-app
- **React-Router-style path matcher** — `apps/crm-app/src/app/routing/react-router.ts:18` — *route-parsing*. Segment matcher extracting `:param`, honoring `end` semantics. Hand-rolled mini React-Router.
- **Registry-upgrade issue scoring** — `apps/crm-app/src/app/crm-entity-registry-upgrades.ts:223` — *matching/ranking*. `100 − Σ severity-weights` floored at 0 + next-action.
- **Custom-field value normalization/validation** — `apps/crm-app/src/features/crm-core/custom-fields.ts:191` — *validation/transform*. Per-field-type coercion (currency/date/datetime).
- **Permission/member + custom-field filters** — `PermissionsPage.tsx:103`, `CustomFieldsPage.tsx:499`, `entity-registry.tsx:119` — *search/filter*.
- **Rollout stage matching** — `crm-rollout.ts:52` — *state-machine/transform*.

### customer-success-app
- **Risk-driver derivation** — `apps/customer-success-app/src/app/models/health-drivers.ts:71` — *matching/ranking (rules engine)*. Threshold classifier from health flag / open issues / renewal proximity / CSAT, with missing-data guards.
- **Owner portfolio-load + overload detection** — `apps/customer-success-app/src/app/models/portfolio-capacity.ts:137` — *aggregate + ranking*. Groups by owner, reduces weighted load/ARR/at-risk-ARR, flags breaches, sorts.
- **Data-quality issue scan** — `apps/customer-success-app/src/app/customer_succes_components/DataQualityPanel.tsx:49` — *transform/validate*. Single-pass six-bucket accumulation.
- **Portfolio rollup** — `CsmPortfolioRollup.tsx:41` — *transform/aggregate*.

### finance-app
- **Forecast assumptions modeling** — `apps/finance-app/src/features/finance/api.ts:2013` — *finance/pricing*. Builds/normalizes forecast assumption records; heavy math is server-side (thin surface).

### product-app
- **Product list: filter + multi-key sort + pagination** — `apps/product-app/src/app/product-list-state.ts:133` — *search/filter + sort + pagination*. Substring search + composite filter + ETA range + multi-key comparator + page-clamped slicing. Complete client-side list engine on URL query state.
- **SaaS scenario financial model (NPV/LTV)** — `apps/product-app/src/app/standalone-imports/offer-creation/utils/scenario-utils.ts:21` — *finance/pricing*. 60-month DCF with monthly discount `(1+r)^-m`, LTV/CAC, payback, Rule-of-40, Magic Number, runway. Densest finance algorithm in the repo.
- **Diagnostics suite grouping** — `apps/product-app/src/app/diagnostics/runner.ts:74` — *transform*.
- **Contract response parsers** — `apps/product-app/src/app/contract.ts:315` — *validation/transform*. Runtime shape-validating parsers over untrusted backend JSON.

### project-management-app
- **Cron expression evaluator + occurrence enumeration** — `apps/project-management-app/src/app/lib/recurringSchedule.ts:31` — *scheduling*. 5-field cron parse + next-run + range enumeration. ⚠️ Duplicated in tech-app.
- **Intake auto-routing rules engine** — `apps/project-management-app/src/app/logic/intakeRouting.ts:66` — *matching/ranking + state-machine*. Operator-based conditions (`equals`/`one_of`/`exists`/`lte`/`gte`/`contains`), requester-domain email match, tag tokenization, team-capacity lookup.
- **Planning-pressure signal computation** — `apps/project-management-app/src/app/logic/planningPressure.ts:71` — *scheduling + ranking*. Overdue/due-soon/risky-milestone/over-capacity sets with severity thresholds; Set for O(1) membership.
- **Sprint-lane grouping** — `apps/project-management-app/src/app/logic/sprintViewPresentation.ts:35` — *tree/graph + sort*.
- **Project-hierarchy filters** — `apps/project-management-app/src/app/logic/projectHierarchy.ts:151` — *search/filter + tree*.

### tech-app
- **Local codebase-assistant search ranking** — `apps/tech-app/local-codebase-assistant/src/cli.ts:419` — *search/filter (TF-like)*. Term-frequency: path hits ×14, capped text hits, long-substring + contract-file bonuses. Hand-rolled BM25-lite retrieval.
- **Cron scheduler** — `apps/tech-app/src/lib/cronScheduler.ts:36` — *scheduling*. ⚠️ Same simplified-cron engine as project-management-app.
- **Token-cost calculation** — `apps/tech-app/src/lib/tokenTracking.ts:88` — *finance/pricing*. Per-model input/output token cost.
- **Automation palette + list filtering** — `workflow-node-catalog.ts:697`, `automationWorkspace.ts:96` — *search/filter*.

### legal-app / front-end
- No genuine algorithms — CRUD + path-normalization adapters only.

---

## libraries/

### libraries/game/client-engine — 2D game engine (richest library)
- **1D parametric pose blend** — `src/animation/blend-tree.ts:59` — *interpolation*. Sort blend nodes, bracket, lerp; clamp outside range.
- **N-pose weighted blend** — `src/animation/blend-tree.ts:122` — *aggregation*. Weighted average; rotation uses **circular mean** (weighted cos/sin → atan2).
- **Keyframe skeletal sampler** — `src/animation/skeletal-animation.ts:77` — *interpolation*. **Binary search** for bracketing keyframe; shortest-arc angle lerp.
- **Animation state machine** — `src/animation/animation-controller.ts:75` — *FSM*. Param-driven states with declaration-ordered transitions.
- **Forward-kinematics skeleton resolve** — `src/animation/skeleton.ts:64` — *hierarchy*. Memoized recursive parent-chain composition.
- **Fixed-timestep render loop** — `src/core/render-loop.ts:60` — *scheduling*. Accumulator integrator with backlog clamp + render alpha.
- **World state reconciliation + interpolation** — `src/binding/world-renderer.ts:38` — *reconciliation*. Set-membership diff of server bodies + per-body lerp.
- **Networked body interpolation** — `src/binding/body-view.ts:56` — *interpolation*. Shortest-arc angle interpolation.
- **Particle system step** — `src/particles/particle-system.ts:81` — *physics*. Pooled particles, semi-implicit Euler, injectable RNG, fractional-accumulator emission.
- **Tile frustum culling** — `src/tilemap/tilemap.ts:39` — *culling*. World AABB → clamped tile window; O(visible) draw.
- **Camera world↔screen transform** — `src/camera/camera.ts:43` — *matrix math*. DOMMatrix build + inverse + corner-transform visible AABB.
- **Spatial audio pan/attenuation** — `src/audio/audio-engine.ts:35` — *other*. Stereo pan + linear distance attenuation.

> Paths above are relative to `libraries/game/client-engine/`.

### libraries/forms-schema
- **Recursive-descent arithmetic evaluator** — `src/expr.ts:92` — *parsing*. Hand-written tokenizer + precedence-correct recursive-descent parser (deliberately not `eval`); mirrored in Kotlin/JS, golden-vector-pinned.
- **Estimate evaluator** — `src/scoring.ts:105` — *finance/pricing*. Resolves inputs into a scope; later outputs can reference earlier ones.
- **Quiz scoring** — `src/scoring.ts:40` — *aggregation/scoring*. Sums option weights, normalizes to percent, resolves result bucket.
- **Submission validation** — `src/validators.ts:50` — *validation*. Honeypot short-circuit + per-field required/maxLength/email/select-membership over variant-merged fields.

### libraries/search-contract
- **Cross-provider ranked merge** — `src/index.ts:129` — *search/ranking*. Per-provider min/max score normalization, global stable sort, title tiebreak.
- **Provider fan-out** — `src/index.ts:162` — *search*. `Promise.allSettled` fan-out, drops failed providers.
- **Query match** — `src/index.ts:106` — *matching*. Substring against composed haystack.

### libraries/pipeline-runtime
- **A1 spreadsheet address algebra** — `src/index.js:302` — *encoding*. Bijective base-26 column-letter↔index conversion.
- **Title-match scoring** — `src/index.js:143` — *matching*. Slug-normalize + tiered score (exact 100 / substring 75 / token-overlap ×10).
- **Stable content-hash IDs** — `src/index.js:122` — *hashing*. SHA-256-derived deterministic ids.
- **Dedupe & bounded-score helpers** — `src/index.js:131` — *dedup/normalize*.
- **CRM review-item normalization/validation** — `src/crm-contract.js:358` — *validation*.

### apps/app-shell-app/platform packages (library-like)
- **Hotkey combo parser + stroke matcher + chord dispatch** — `platform/hotkeys/src/combo.ts:24`, `:79`, `platform/hotkeys/src/registry.ts:110` — *parsing + matching*. 1–3 stroke chord parser; cross-platform mod equivalence; pending-chord FSM with scope-rank winner selection.

> Empty/non-algorithmic: `libraries/{artifacts,content,contracts,output,reports,platform}` (SQL packs, images, JSON), `forms-react` (React glue), `game/asset-pipeline` (build orchestration).

---

## scripts/ + launch/ + tool/ + server-launcher/ — build/tooling

### Dependency / import-graph
- **Import-graph builder + resolver** — `scripts/generate-import-graph.ts:986` — *graph-construction*. Walks monorepo, parses tsconfig `paths`, ts-morph resolves every import (relative → alias → workspace-package → external), weighted per-direction edges, community layout. ⚠️ No cycle detection.

### Boundary / layer enforcement
- **check-boundaries.mjs** — `scripts/quality/check-boundaries.mjs:150` — *glob/boundary-match*. Compiles boundary globs → anchored regex; resolves relative specifiers; JSON allowlist; git-diff scoping.
- **check-boundaries-yml.mjs** — `scripts/quality/check-boundaries-yml.mjs:35` — *glob/boundary-match*. ⚠️ Second independent impl of the same check.
- **check-backend-boundaries.mjs** — `scripts/quality/check-backend-boundaries.mjs:120` — *glob-match + parse*. Kotlin Spring route extraction + ownership boundary.
- **check-app-service-boundaries.mjs** — `scripts/quality/check-app-service-boundaries.mjs:159` — *glob/boundary-match*.

### Link-integrity / index checking (the 🟢/🟡/🔴 flags)
- **check-index-accuracy.mjs** — `scripts/quality/check-index-accuracy.mjs:158` — *link-check*. Extracts internal markdown links, resolves vs disk, rates 🟢≥0.95 / 🟡≥0.70 / 🔴<0.70, rewrites `.agents/INDEX.md`. The canonical badge source.
- **check-memory.mjs** — `scripts/quality/check-memory.mjs:46` — *link-check*. Validates the memory tree + link targets.

### Memory / index / catalog generation
- **memory-refresh (MEMORY.md generator)** — `services/project-management/project-mangement-service/memory-refresh/src/index.js:226` — *aggregation + codegen*. Parses `module-catalog.yml`, file-counts layers, regenerates `.agents/MEMORY.md` preserving a manual-notes block.
- **index-refresh-coverage.mjs** — `scripts/quality/index-refresh-coverage.mjs:147` — *aggregation/reconciliation*.
- **refresh-indexes.mjs** — `scripts/quality/refresh-indexes.mjs:8` — *orchestration*. Dependency-ordered runner.
- **repo-script-index / tools-index** — `scripts/tools/repo-script-index.mjs:159`, `scripts/tools/tools-index.mjs:42` — *aggregation + classification*. Classify every package.json script, resolve refs, count-drift.
- **agent-skill-refresh.mjs** — `scripts/tools/agent-skill-refresh.mjs:124` — *aggregation*. Agent+skill index with parity/count reconciliation.
- **repo/cli.mjs module-catalog validation** — `scripts/repo/cli.mjs:36` — *reconciliation + parse*.

### Database schema / migration
- **check-schema-model-contracts.mjs** — `scripts/db/check-schema-model-contracts.mjs:671` — *reconciliation*. ts-morph collects contract props (through `extends`), reconciles vs schema-catalog columns.
- **migration-doctor.mjs** — `scripts/db/migration-doctor.mjs:121` — *hashing + reconciliation*. **SHA-256 each migration body** to detect duplicates; version-gap + backward-incompat detection.
- **check-flyway-duplicate-versions.mjs** — `scripts/db/check-flyway-duplicate-versions.mjs:25` — *dedup*.
- **sql-runtime-drift-report.mjs** — `scripts/db/sql-runtime-drift-report.mjs:79` — *reconciliation/diff*. Normalizes identifiers, diffs source vs runtime introspection.
- **sql-ownership-drift-guard.mjs** — `scripts/db/sql-ownership-drift-guard.mjs:113` — *reconciliation*.

### Permission / policy / naming
- **check-role-bundle-permissions.mjs** — `scripts/quality/check-role-bundle-permissions.mjs:184` — *aggregation/set-diff*. Expands role `include` refs, set-compares expected vs actual permission maps.
- **check-rls-policy-coverage.mjs** — `scripts/quality/check-rls-policy-coverage.mjs:71` — *glob/parse + reconciliation*.
- **check-naming-conventions.mjs** — `scripts/quality/check-naming-conventions.mjs:343` — *glob/dedup*.

### Deploy / SRE compute (release gates)
- **error-budget.sh** — `scripts/deploy/error-budget.sh:72` — *other (SLO burn math)*. Allowed-vs-observed error rate + % budget consumed; FROZEN on exhaustion.
- **canary-rollout.sh** — `scripts/deploy/canary-rollout.sh` — *other (weighted rollout)*. `10 50 100` ramp with per-step bake + SLO gate + auto-reset.
- **slo-check.sh** — `scripts/deploy/slo-check.sh` — *other*. PromQL/CF error-rate + p95 vs thresholds.
- **sbom-diff.sh** — `scripts/deploy/sbom-diff.sh:44` — *reconciliation/dedup*. `name@version` set-diff via `comm`.
- **reconcile.sh / release-policy.sh** — `scripts/deploy/*.sh` — *reconciliation + policy*.

### server-launcher
- **launcher-core.ts** — `server-launcher/src/app/src/main/launcher-core.ts:45` — *parse/classification*. Log-line unit/level classifier + manifest normalizers.
- **runner-core.ts** — `server-launcher/src/app/src/main/runner-core.ts:140` — *parse/validation*. Runner-command manifest parse, flag validation, shell-safety, argv assembly.
- **launch-failure.ts** — `server-launcher/src/app/src/main/launch-failure.ts:76` — *parse/classification*. Regex failure-message → structured `LaunchIssue`.

### .agents / launch worker generators
- **sync-claude-skills.mjs** — `.agents/models/codex/sync-claude-skills.mjs:75` — *codegen/parse*. YAML frontmatter parse, strip disallowed keys, reflow/word-wrap description, drift detect.
- **sync-agents-context.mjs** — `launch/cloudflare/workers/agents-context-api/scripts/sync-agents-context.mjs:241` — *hashing + aggregation*. NUL-byte binary sniff, tokenize, **SHA-256 each doc** to sync only changed to R2.
- **edge-router worker** — `launch/cloudflare/workers/edge-router/src/index.ts:38` — *glob/route-match*. Prefix request classification + KV hostname→origin lookup.

### Content-scraping tooling (crawl + hash)
- **site-crawler family** — `scripts/tools/site-breakdown.mjs`, `site-jobs.mjs`, `site-locations.mjs`, `site-people.mjs` — *file-walk + hashing*. Bounded BFS with visited-set cycle avoidance, sitemap-XML expansion, page-key dedup, content hashing.

---

## sites/, design_system/, env/, SQL — low density

### design_system/
- **WCAG contrast + OKLCH→sRGB conversion** — `design_system/scripts/check-token-contrast.mjs:97` — *token/color*. Full OKLab→LMS→linear-sRGB matrix transform + WCAG luminance/contrast; fails build below 4.5:1. Most substantial algorithm in these layers.
- **Recursive DTCG token-tree flatten + validation** — `design_system/scripts/generate-design-tokens.mjs:104` — *token/color*. Recursive descent with inherited `$type`, metadata validation, per-file bucketing.
- **CSS color-function tokenizer** — `design_system/scripts/tokenize-app-css.mjs:40` — *token/color*. Nested-paren-aware regex.

### sites/
- **Weighted quiz scoring + bucketing** — `sites/leadcarvan/public/quiz-engine.js:67` — *scoring*. (Backend re-scores authoritatively.)
- **Lead-value estimation heuristic** — `sites/leadcarvan/public/form-engine.js:136` — *pricing*. Budget × timeline close-likelihood — an ad-platform bidding signal, not a billing figure.
- **JSON-LD @graph structured-data builder** — `sites/yourhvacinfo/src/lib/site.mjs:331` (+ yoursolarinfo) — *structured-data*. Conditional schema.org `@graph` with `@id` cross-linking.
- **Booking slot-grid grouping** — `sites/bookwithbenji/public/booking-engine.js:123` — *client-side*. Locale-aware per-day bucketing; slot availability is server-side.
- **Property-valuation & cabinet-price estimators** — `sites/_starter-template/.../OfferTool.tsx:78`, `.../Estimator.tsx:85` — *pricing*. Meatiest calculators, but they live in the **generator template**, not deployed sites.

### env/
- **No algorithms** — pure config/data registry.

### SQL (repo-wide)
- **User access-membership backfill** — `services/chat/chat-gateway/.../db/migration/platform/V90__backfill_user_access_memberships.sql:70` — *set-based derivation*. Anti-join finds membership-less users, synthesizes org/workspace/memberships via chained `INSERT…RETURNING` CTEs with derived-name computation. Most non-trivial SQL in the repo.
- **RBAC permission set-diff** — `.../platform/V91__apply_approved_rbac_policy_changes.sql:29` — *set-diff*. JSONB array `WITH ORDINALITY` membership/order comparison.
- **Generated full-text tsvector column** — `libraries/artifacts/schema-packs/projects/postgres-transition/3003_...schema-pack.sql:2449` (+ many `V2xx__*_search_fts_indexes.sql`) — *STORED generated column*. `to_tsvector('english', left(...,500000))` + GIN.
- **RLS multi-tenant scoping predicates** — `.../shared/V121__add_rls_policy_baseline.sql` (1364 `CREATE POLICY` repo-wide) — *RLS predicate*. OR-chain of `wa_aas_security.*` tenant helpers.

> Confirmed absent: no `WITH RECURSIVE`, no ranking window functions (`ROW_NUMBER/RANK/OVER…PARTITION BY`) in any DDL. The CRM "leaderboard" is a snapshot table; ranking is computed in service code.

---

## Cross-cutting observations & consolidation candidates

1. **glob→regex reimplemented ~3×** — `check-boundaries.mjs`, `check-boundaries-yml.mjs`, and the import-graph walker, with subtly different `**`/`*` handling.
2. **Simplified-cron engine duplicated** — `apps/tech-app/src/lib/cronScheduler.ts` and `apps/project-management-app/src/app/lib/recurringSchedule.ts`.
3. **`normalizePhoneDigits` copy-pasted** across 3 chat-app files.
4. **Two hand-rolled YAML mini-parsers** for `boundaries.yml`; three for `module-catalog.yml`.
5. **Checkout "provider selection"** (`checkoutProvider.ts`) is a hard-pin to `whop` with legacy-provider suppression, despite a name implying dynamic selection — a naming/intent mismatch worth flagging.
6. **No topological sort / cycle detection in build tooling** — the import graph is built but never analyzed; the only Kahn's-algorithm topsort in the repo is the creative-builder frontend DAG.
7. **Content-hashing (SHA-256) appears in exactly 3 tooling spots** — migration duplicate detection, agents-context R2 sync, site crawlers. No general build-artifact hash cache.
</content>
</invoke>
