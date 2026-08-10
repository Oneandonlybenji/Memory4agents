# Experience Intelligence Platform — Architecture & Design

**Status:** Design + Phase-1 in progress · **Domain:** `experience` (first-party, in-CRM) · **Date:** 2026-07-12
**ADR:** `.agents/Scrolls/architecture/adrs/adr-2026-07-12-experience-intelligence-platform.md`
**Owner:** Platform / CRM · **Deployable:** folded into the `chat-gateway` monolith (not a new service)

> **Prime directive:** this is **not** a separate analytics product. It is a first-party behavioral-intelligence *layer* that extends the CRM's existing spine (Redpanda event bus, analytics forwarder, Temporal outbox, Redis, OTel, the lander/platform-events telemetry surfaces, the design-system primitives, and the Ably realtime wrapper). Every section below names the **existing** thing it extends.

---

## 1. Why (problem & outcome)

Today the CRM captures marketing pixel events (`tracking/LanderPixel*`) and authenticated in-app platform events (`platform-events/runtime.ts`), but there is **no closed loop** that (a) models an *experience* (form/survey/quiz/booking/funnel) as first-class data, (b) measures where users abandon within it, and (c) *automatically changes the experience* to improve a business outcome (lead quality, booking rate, revenue, contribution margin).

**Outcome:** every website, landing page, funnel, portal, booking flow, survey, quiz and form becomes a measured, versioned **experience graph** that a decision engine continuously optimizes — choosing among **approved** variants only — with rewards that flow all the way from "question answered" to "revenue collected" (and reversals on refund/chargeback).

The CRM will be able to answer, per tenant, in real time: what users see, click, and abandon; which offers / questions / booking flows / placements / campaigns / audiences convert; and which experiences generate the highest contribution margin.

---

## 2. What already exists (extend, don't duplicate)

| Capability | Existing asset (verified path) | How we extend it |
|---|---|---|
| Event bus | `services/App-Shell/app-shell/.../events/RedpandaPlatformEventPublisher.kt`, `PlatformEventService`/`PlatformEventPublisher` | Publish via the existing `PlatformEventPublisher` transport; topics + governance co-located in `experience/collect/ExperienceEventTopics.kt` (see §5 note) |
| Analytics sink | `.../events/analytics/` (PostHog/Datadog/Mixpanel forwarder, privacy-aware) | Map optimization signals through `AnalyticsEventMapper` (P6) — no new sink |
| Workflow engine | `.../workflows/crm/snapshot/` (Temporal outbox: DB→Kafka relay→worker) | Copy template → `workflows/experience/reward/` for delayed rewards |
| Hot state | `.../redis/RedisCommandClient.kt`, `MemoryHotStore.kt` | Live counters, session windows, **bandit posteriors** |
| Tracing | `chat-gateway` OTLP→Alloy→Tempo (auto-instrumentation only) | **Net-new** manual spans on collect→decide→reward |
| Anonymous ingest | `platform/app-shell/src/tracking/LanderPixel*`, `V68__add_lander_pixel_identity_stitching.sql` | Identity hierarchy extends the stitching model |
| Authenticated ingest | `platform-events/runtime.ts` (keepalive-POST + 50-event queue + catalog validation + `sanitizeUrlForTelemetry`) | The SDK transport reuses this exact mechanism |
| Event taxonomy | `apps/app-shell-app/content/tracking` (`@wa-aas/content-tracking`) | Register experience event types in the catalog |
| Consent | `platform/public-ui/src/landerConsent.ts` (`hasLanderAnalyticsConsent`, `wa_aas_cookie_consent`) | Wire it into the SDK gate + server re-check |
| Realtime | `platform/realtime/` (`@wa-aas/realtime`, Ably), consumed by `@wa-aas/department-chat` | Live dashboard feeds, same token pattern |
| DS primitives | `apps/app-shell-app/shell_components/*` (emit `data-slot`), mirrored to `@wa-aas/ui-kit` | Auto-telemetry in authored primitives + mirror regen |
| Contracts | `apps/app-shell-app/contracts/<domain>` (+ `libraries/contracts/<domain>` facade); `contracts/data/analytics` exists | New `contracts/experience` package |
| Browser SDK pattern | `platform/app-shell-sdk/` (`@wa-aas/app-shell-sdk`) | Packaging model for `@wa-aas/experience-sdk` |

**Net-new** (no duplication risk): the experience-graph data model, the Kafka Streams topology (repo has plain Kafka, no Streams), and the optimization engine (Thompson Sampling → contextual bandits).

---

## 3. Bounded domain & boundaries

New domain **`experience`**, compiled into the single deployable Micronaut monolith `services/chat/chat-gateway` via an added Gradle `sourceSets.srcDir` — exactly how `services/crm/crm-service` is folded in (package `chat.gateway.crm.*`). Backend package root: **`chat.gateway.experience.*`**.

Boundary compliance (`launch/boundaries.yml`):
- The frontend SDK + CRM dashboards live under `apps/**` and talk only to `libraries/contracts/experience` / HTTP — **never import `services/**`**.
- The backend slice is product code in `services/**`.
- New TS contracts are the pure interface layer both sides share.

Registration (required for any new module): `launch/module-catalog.yml`, `launch/ownership.yml`, `launch/architecture-map.yml`, `launch/dependency-graph.yml`.

---

## 4. Context diagram

```mermaid
flowchart TB
  subgraph Browser["Browser — sites, apps, portals"]
    DS["Design-System primitives<br/>(auto-emit via data-slot)"]
    SDK["@wa-aas/experience-sdk<br/>anon-id · session · consent gate ·<br/>batch · retry · offline · OTel ids"]
    DS --> SDK
  end

  SDK -->|keepalive POST envelope#91;#93;| COL["/backend/experience/collect<br/>ExperienceCollectorController"]

  subgraph Gateway["chat-gateway monolith · chat.gateway.experience.*"]
    COL --> VAL["validate → consent filter →<br/>schema validate → SERVER tenant stamp →<br/>identity resolve"]
    VAL --> PUB["ExperienceEventPublisher<br/>(PlatformEventPublisher)"]
    RT["/backend/experience/next<br/>ExperienceRuntimeController"] --> OPT
    OPT["Optimizer<br/>Thompson Sampling"] --> DL[("decision_logs")]
    RWD["Reward service<br/>(immediate + Temporal delayed)"] --> RL[("reward_logs")]
    RWD --> OPT
  end

  PUB -->|waaas.*.events| RP[["Redpanda topics"]]
  RP --> KS["Kafka Streams topology<br/>KTables: sessions, funnels,<br/>question drop-off, conversions"]
  KS --> REDIS[("Redis — hot counters,<br/>session windows, posteriors")]
  KS --> PG[("Postgres — raw + rollups")]
  RP --> OUTBOX["Temporal outbox relay"] --> TMP["Temporal worker<br/>RewardWorkflow"]
  TMP --> RWD

  KS -->|live feed| ABLY["Ably (@wa-aas/realtime)"]
  ABLY --> DASH["CRM dashboards<br/>apps/crm-app/features/experience-intel"]
  PG --> DASH
  OPT -.selects among APPROVED only.-> GRAPH[("experience graph:<br/>definitions/versions/nodes/edges")]
```

---

## 5. Event pipeline (deliverable #6, #11)

```
Browser → Experience SDK → /backend/experience/collect
  → validate → consent filter → schema validate → redaction
  → SERVER-SIDE tenant stamp → identity resolve
  → Redpanda → Kafka Streams → Redis / Postgres → Optimization Engine
```

**Topics** (prefix `waaas.`, lane=`experience`, each carrying PII-class + retention-class governance):
`experience.events`, `screen.events`, `placement.events`, `question.events`, `booking.events`, `identity.events`, `decision.events`, `crm.events`, `reward.events`, `error.events`, `telemetry.events`.

> **Implementation note:** `PlatformEventCatalog.kt` is **generated** from `libraries/content/tracking/src/data/platform-event-catalog.json` and its topic model (`<prefix>.<segment>.app-events.v1` per app) structurally cannot express these free-form topic names. To avoid editing a generated file (drift), the 11 topics + their lane/PII/retention governance are **co-located in `experience/collect/ExperienceEventTopics.kt`** (with `governanceForEvent`, mirroring the TS `topicForEvent`), published through the **existing** raw `PlatformEventPublisher` transport — no new producer, no generated-file edit.

**Partitioning:** key by `anonymousId` (falls back to `sessionId`) so all of a visitor's events land on one partition → correct per-visitor ordering and stateful stream joins. Scales horizontally by partition count.

### 5.1 Standard envelope (one shape for every event)
`eventId, eventVersion, timestamp, sessionId, anonymousId, leadId?, customerId?, accountId?, screenId?, placementId?, experienceId?, experienceVersion?, nodeId?, questionId?, decisionId?, policyVersion?, campaign?, utm{}, deviceCategory, browserFamily, osFamily, viewportBucket, locale, timeZone, consentState{}, traceId?, spanId?, properties{}, context{}`.

Defined once in `contracts/experience/src/envelope.ts`; the collector's Kotlin input DTO mirrors it. Validated against the `@wa-aas/content-tracking` catalog before publish.

### 5.2 Tracked events (families)
Application (screen viewed/exited/hidden/visible, route changed) · Screen (time active/idle, scroll milestones, visibility duration) · Placement (eligible/requested/rendered/visible/clicked/dismissed) · Experience (loaded/started/continued/paused/completed/abandoned) · Question (viewed/focused/started/changed/validated/failed/completed/skipped) · Booking (calendar opened/month changed/availability loaded/slot selected/submitted/confirmed/cancelled/attended/no_show) · Offer (shown/accepted/declined/upsell viewed/upsell accepted) · CRM (lead created/qualified, opportunity created, deal advanced, sale won/lost, refund, chargeback).

---

## 6. Experience graph model (deliverable #4)

Every experience is a versioned graph.

```mermaid
flowchart LR
  Start((Start)) -->|Always| Q1[Question]
  Q1 -->|Scored| CALC[Calculation]
  Q1 -->|Conditional| CONTENT[Content]
  CALC -->|Branch| DEC{Decision}
  DEC -->|Bandit| OFFER_A[Offer A]
  DEC -->|Bandit| OFFER_B[Offer B]
  OFFER_A -->|Eligibility| BOOK[Booking]
  OFFER_B -->|Always| CAP[Contact Capture]
  CAP -->|Always| CONSENT[Consent]
  CONSENT -->|Always| RESULT[Result]
  BOOK -->|Always| DONE[Completion]
  RESULT --> DONE
```

- **Nodes:** Question, Content, Calculation, Offer, Recommendation, Booking, Decision, Result, ContactCapture, Consent, Redirect, Completion.
- **Edges:** Always, Conditional, Scored, Branch, Experiment, Bandit, Eligibility.
- **Versioning:** `experience_versions.status ∈ {draft, approved, archived}`. **The optimizer may only select among `approved` versions/edges — it never synthesizes new experiences.** This is the hard guardrail from the brief, enforced in `ExperienceRuntimeController` + `DecisionService` (eligible set is filtered to approved graph elements before sampling).

---

## 7. Placement engine (deliverable #24 P2; interface defined now)

Placements: `homepage.hero`, `homepage.modal`, `homepage.inline`, `service.hero`, `pricing.sidebar`, `checkout`, `thank_you`, `blog.inline`, `email.destination`, `sms.destination`, `portal.dashboard`, `client.portal`, `mobile.screen`, `native.app`, `chat`.

`placements` + `placement_rules` tables hold eligibility rules; a placement can render one or more **approved** experiences. Resolution API `/backend/experience/placements/resolve` returns the eligible+selected experience for a placement in context. **Phase-1 implements one placement (`homepage.inline`);** the rest are schema-ready and land in P2.

---

## 8. Identity resolution (deliverable #15)

Deterministic hierarchy, **append-only**, confidence-scored, **never overwrites** prior identity:

```
Session → Anonymous Visitor → Lead → User → Customer → Account
```

```mermaid
sequenceDiagram
  participant B as Browser (SDK)
  participant C as Collector
  participant IR as ExperienceIdentityResolver
  participant DB as experience_identity_links
  B->>C: envelope{ anonymousId, sessionId }
  C->>IR: resolve(anonymousId, sessionId, tenant)
  IR->>DB: SELECT active links for anonymousId (tenant-scoped)
  alt lead form submitted later (leadId appears)
    B->>C: envelope{ anonymousId, leadId }
    C->>IR: link(anonymousId → lead:entityRecordKey, confidence=1.0)
    IR->>DB: INSERT new link row (never UPDATE/DELETE prior)
  end
  IR-->>C: resolved identity chain
```

Builds directly on `V68__add_lander_pixel_identity_stitching` and the repo's generic `entityType`+`entityRecordKey` addressing (there is no first-class `contactId/leadId` type). A link maps `anonymous_id` ⇄ `(entity_type, entity_record_key)`, tenant-scoped, with `confidence` and `linked_at`; supersession is modeled by a nullable `superseded_at`, never a destructive write.

---

## 9. Consent engine (deliverable #16)

Categories: **Necessary / Analytics / Personalization / Advertising.**

1. **In-browser gate (before send):** the SDK checks consent (extends `hasLanderAnalyticsConsent`) and drops/holds events per category. Necessary-only ⇒ only non-PII operational fields ship.
2. **Server re-check (defense in depth):** the collector re-validates `consentState` and applies **redaction rules** before publish.
3. **Versioning:** every decision persists to `consent_records` with `consent_version`; redaction rules are keyed by version.

Consent is part of the envelope and travels with every event; the collector treats the client value as advisory and re-derives the effective policy server-side.

---

## 10. Optimization engine (deliverable #17)

**Phase-1: Thompson Sampling (Beta-Bernoulli).** For each eligible approved action `a`, keep a Beta posterior `(α_a, β_a)` in Redis (durably checkpointed to `optimization_policies`/`model_versions`). On a decision request: sample `θ_a ~ Beta(α_a, β_a)` for each eligible action, pick `argmax θ_a`, log the selection + its sampling probability.

```mermaid
sequenceDiagram
  participant RT as RuntimeController
  participant DS as DecisionService
  participant R as Redis (posteriors)
  participant DL as decision_logs
  RT->>DS: next(context, eligibleApprovedActions)
  DS->>R: GET (α,β) per eligible action
  DS->>DS: sample θ_a ~ Beta(α_a,β_a); pick argmax
  DS->>DL: INSERT {eligible, selected, selectionProb, policyVer, modelVer, contextSnapshot}
  DS-->>RT: selectedAction (+ decisionId)
```

**Optimization targets** (schema + interface support all; P1 wires *question order*): experience selection, question order, offer selection, booking timing, CTA selection, contact-capture timing, number of questions, recommendation ordering.

**Decision model (`decision_logs`):** eligible actions, selected action, selection probability, policy version, model version, context snapshot, decision timestamp, reward history link.

**Later (P4): contextual bandit** — `DecisionService` is written against a `Policy` interface so Thompson Sampling and a contextual model (features from `feature_snapshots`) are swappable without touching the runtime.

---

## 11. Reward system (deliverable #17)

Delayed rewards orchestrated by **Temporal** (copy of the `crm/snapshot` outbox pattern).

- **Immediate:** question answered, step completed, form submitted → write `reward_logs.initial_reward`, nudge posterior.
- **Later (delayed):** lead qualified, appointment booked/attended, deal won, revenue collected, refund, chargeback → Temporal `RewardWorkflow` waits/reacts and writes `adjustments` / `reversals` → recomputes `final_reward` → re-updates the posterior.

```mermaid
sequenceDiagram
  participant EV as reward.events / crm.events
  participant OB as Temporal outbox relay
  participant WF as RewardWorkflow (Temporal)
  participant RL as reward_logs
  participant OPT as Optimizer posterior
  EV->>OB: question.completed (immediate)
  OB->>RL: initial_reward
  OB->>OPT: α += success
  Note over WF: hours/days later
  EV->>OB: crm.deal.won (delayed)
  OB->>WF: signal(decisionId, reward)
  WF->>RL: adjustments/final_reward
  WF->>OPT: posterior update
  EV->>WF: crm.refund → reversals → final_reward down
```

Stored per decision: initial reward, adjustments, reversals, final reward.

---

## 12. Database (deliverable #2, #3)

New Flyway namespace `services/chat/chat-gateway/src/main/resources/db/migration/experience/`, starting at **V253** (global baseline is V252; one global monotonic sequence; guarded by `bun run db:migrations:check-duplicates`). Every table carries `organization_id` + `workspace_id`.

Tables: `experience_definitions, experience_versions, experience_nodes, experience_edges, placements, placement_rules, experience_sessions, screen_views, placement_views, question_responses, question_metrics, experience_metrics, decision_logs, reward_logs, experience_identity_links, consent_records, feature_snapshots, optimization_policies, model_versions, booking_telemetry, offer_telemetry, component_telemetry, site_tenant_map`.

- `site_tenant_map` maps origin/host → `(organization_id, workspace_id)`: **the server-side source of truth for tenant stamping.**
- RLS policies are authored on every table (matching the repo baseline helper fns from `V121`) so columns are **RLS-ready**, even though RLS is inert at runtime today (P6 cutover).

Regenerate schema packs after migrating: `bun run db:schema:generate`.

---

## 13. Kafka Streams topology (deliverable #7)

New dependency (`org.apache.kafka:kafka-streams`) added to `chat-gateway`, guarded by `experience.streams.enabled`. Topology (`chat.gateway.experience.streams.ExperienceStreamsTopology`):

```mermaid
flowchart LR
  QE[[question.events]] --> KT1["KTable: question drop-off<br/>(by experience,question)"]
  SE[[screen.events]] --> KT2["KTable/window: live sessions"]
  EE[[experience.events]] --> KT3["KTable: funnel step conversion"]
  BE[[booking.events]] --> KT4["KTable: booking conversion"]
  OE[[offer.events]] --> KT5["KTable: offer conversion"]
  PE[[placement.events]] --> KT6["KTable: placement performance"]
  RE[[reward.events]] --> KT7["KTable: reward distribution"]
  KT1 & KT2 & KT3 & KT4 & KT5 & KT6 & KT7 --> SINK["sink: Postgres rollups +<br/>Redis hot counters + Ably live feed"]
```

Materialized views (real-time): current sessions, current funnels, question abandonment, booking conversion, offer conversion, placement performance, campaign performance, lead quality, revenue attribution, live dashboards. **Phase-1 implements the question-drop-off KTable + live-sessions window;** the rest land in P2/P5. Phase-1 uses **in-memory state stores** (deliberate — dodges RocksDB native-lib loading under WSL2/containers); the P6 hardening switches to RocksDB-backed stores with standby replicas for HA. Scale by partition count.

---

## 14. Redis strategy (deliverable #8)

Via `RedisCommandClient` (no new client):
- **Hot counters** (`wa-aas:xp:counter:*`) — live sessions/funnel counts feeding dashboards.
- **Session windows** (`wa-aas:xp:session:*`, TTL) — active-session state.
- **Bandit posteriors** (`wa-aas:xp:posterior:<policy>:<action>` → α/β) — read on every decision, checkpointed to Postgres.
- Reuses the existing rate-limit / hot-store tiering conventions.

---

## 15. Temporal workflows (deliverable #9)

`chat.gateway.workflows.experience.reward.*` — copy of `workflows/crm/snapshot/`:
- `RewardWorkflow` (`@WorkflowInterface`) + `RewardWorkflowImpl`
- `RewardActivities` (`@ActivityInterface`) + `RewardActivitiesImpl`
- `RewardWorkerModule`, `RewardCommandHandler`
Behind `temporal.enabled`. Orchestrates delayed reward accrual/reversal and posterior updates. Uses the existing outbox → Kafka relay → worker reliability spine and `ActivityRetryProfiles`.

---

## 16. API contracts (deliverable #10)

Package `@wa-aas/experience-contracts` (`apps/app-shell-app/contracts/experience`, facade `libraries/contracts/experience`):

| API | Route | Purpose |
|---|---|---|
| Telemetry collection | `POST /backend/experience/collect` | ingest envelope[] |
| Experience runtime | `POST /backend/experience/next` | next node via optimizer |
| Placement resolution | `POST /backend/experience/placements/resolve` | eligible+selected experience |
| Decision engine | (internal, via runtime) | sampling + decision log |
| Identity resolution | `POST /backend/experience/identity/resolve` | resolve/link identities |
| Consent | `POST /backend/experience/consent` | record consent |
| Reward management | `POST /backend/experience/rewards` | report reward signal |
| Analytics queries | `GET /backend/experience/analytics/*` | dashboard reads |
| Live dashboard feeds | Ably channels (scoped token) | realtime |

---

## 17. OpenTelemetry (deliverable #12)

Net-new manual spans (auto-instrumentation only exists today): `@NewSpan` on `collect`, `publish`, `decide`, `reward-update`; `traceId`/`spanId` are generated client-side in the SDK and threaded through the envelope so a session's browser→backend path is one trace in Tempo.

---

## 18. Design-system integration (deliverable #13)

**No developer writes analytics manually.** Authored primitives in `apps/app-shell-app/shell_components/` (`button.tsx`, `input.tsx`, new `question.tsx` composite, later select/checkbox/slider/calendar/booking/progress/cta/accordion/tabs/modal/screen) call a `useExperienceTelemetry()` hook that reads the SDK from React context and auto-emits lifecycle events (view/focus/change/validate/complete/abandon) keyed off the component's stable `data-slot`. The hook is a **no-op when no SDK provider is mounted** (zero overhead in non-instrumented apps). Telemetry lands in the **authored** source, then `node design_system/scripts/generate-app-component-mirror-matrix.mjs` regenerates the committed `@wa-aas/ui-kit` mirror so every consumer inherits it.

---

## 19. SDK architecture (deliverable #14)

`@wa-aas/experience-sdk` (`apps/app-shell-app/platform/experience-sdk`) — packaging modeled on `@wa-aas/app-shell-sdk`, **transport reuses** `platform-events/runtime.ts` (keepalive POST + queue). It **unifies** the two existing telemetry halves (`LanderPixel*` anonymous ingest + `platform-events` authenticated spine) and adds the missing pieces:

- persistent first-party **anonymous id**, **session** lifecycle
- **consent gate** (in-browser, category-aware)
- **batching** + **retry queue** (exponential backoff) + **offline** persistence (localStorage→IndexedDB)
- **OTel trace/span id** generation
- screen / placement / experience / question / booking tracking helpers + identity linking

No fingerprinting. Signals are first-party anonymous ids, authenticated/lead identities, session ids, and coarse device info (browser family, device category, viewport bucket, language, timezone). Probabilistic fingerprint signals are reserved for a separate fraud module only.

---

## 20. Security model (deliverable #19)

- **Server-side tenant stamping is the crux.** We are on `security/rbac-hardening`; app-layer `WHERE org/workspace` is the only live isolation. Anonymous visitors have no session/org, so the collector derives tenant **server-side from `site_tenant_map`** by request origin — **the client-supplied tenant is never trusted.** Cross-site anonymous events map to the owning tenant of the origin (leadcaravan→tenant precedent).
- **Consent redaction** before publish; PII-class + retention-class registered per topic in `PlatformEventCatalog`.
- **RLS-ready** columns on every table for the P6 GUC cutover.
- Dashboards are gated by the existing CRM permission/session scoping; live Ably tokens are workspace-scoped (mirrors `fetchAblyTokenRequest`).
- No secrets in code; verified by `bun run security:secrets`.

---

## 21. Scalability strategy (deliverable #20)

- **Ingest:** keepalive-POST batches; collector is stateless and horizontally scalable within the monolith; publish is fire-and-forget to Redpanda.
- **Topics:** partitioned by `anonymousId` → ordered per-visitor, parallel across visitors.
- **Streams:** RocksDB state stores; scale by partitions; standby replicas for HA (P6).
- **Storage tiering:** Redis hot (counters/sessions/posteriors) → Postgres warm (rollups) → raw event retention governed by retention-class (archive/compaction P6).
- **Backpressure:** the SDK's retry queue + offline buffer absorbs collector unavailability; the Temporal outbox absorbs downstream reward-processing lag.

---

## 22. Reporting (deliverable #18)

CRM feature slice `apps/crm-app/src/features/experience-intel/pages/*` (registered in `crm-routes.ts` / `crm-route-manifest.ts`), following the existing `apps/app-shell-app/src/app/dashboards/` model and using `shell_components/chart.tsx`. Live tiles subscribe via `@wa-aas/realtime` to Ably channels fed by the Streams topology.

Dashboards (full set, P5): Screen / Placement / Experience Performance · Question Analytics · Booking / Offer / Campaign Analytics · Lead Quality · Revenue Attribution · Abandonment Heatmaps · Question Dropoff · Decision-Engine Performance · Bandit Performance · Reward Distribution · Live Funnel Analytics. **Phase-1 ships the live "Question Drop-off" tile.**

---

## 23. Folder structure (deliverable #23)

```
services/experience/experience-service/experience/     # package chat.gateway.experience.*
  collect/     ExperienceCollectorController · ExperienceEventPublisher · Models
  identity/    ExperienceIdentityResolver · Repository · Models
  graph/       ExperienceGraphController · Service · Repository · Models
  runtime/     ExperienceRuntimeController · Service
  optimizer/   Policy(iface) · ThompsonSamplingPolicy · DecisionService · DecisionLogRepository
  streams/     ExperienceStreamsTopology (kafka-streams)
  reward/      RewardService · RewardLogRepository · Models
services/chat/chat-gateway/
  build.gradle.kts                                     # + srcDir(experience-service) + kafka-streams dep
  src/main/kotlin/chat/gateway/workflows/experience/reward/   # Temporal RewardWorkflow*
  src/main/resources/db/migration/experience/          # V253+
  src/main/resources/application.yml                   # experience.streams.enabled, topics
apps/app-shell-app/contracts/experience/               # @wa-aas/experience-contracts
libraries/contracts/experience/                        # facade
apps/app-shell-app/platform/experience-sdk/            # @wa-aas/experience-sdk
apps/app-shell-app/shell_components/question.tsx       # + telemetry hook in button/input
apps/crm-app/src/features/experience-intel/pages/      # dashboards
.agents/reports/strategy-and-assessments/EXPERIENCE-INTELLIGENCE-PLATFORM.md   # this doc
.agents/Scrolls/architecture/adrs/adr-2026-07-12-experience-intelligence-platform.md
```

---

## 24. Implementation roadmap (deliverable #24)

- **P1 (this pass):** contracts + schema (V253+) + backend slice (collect→publish→Streams→decide→reward) + SDK + DS `<Question/>` telemetry + one live CRM tile + design doc + ADR. Closed loop for **question-order** optimization at `homepage.inline`.
- **P2 — Placement Engine:** all placements, placement rules/eligibility, placement events + performance KTables.
- **P3 — Full Experience Engine:** every node/edge type; booking + offer flows + their event families; recommendation ordering.
- **P4 — Optimization depth:** contextual bandit (features from `feature_snapshots`); more targets; reward reversals/chargebacks hardened.
- **P5 — Reporting completeness:** all 15 dashboards + abandonment heatmaps.
- **P6 — Hardening:** RLS GUC cutover; full component-telemetry coverage; analytics-forwarder mapping for optimization signals; Streams standby replicas + retention/compaction.

### Sequence: end-to-end phase-1 loop
```mermaid
sequenceDiagram
  participant U as User
  participant Q as <Question/> (DS)
  participant SDK as experience-sdk
  participant C as Collector
  participant RP as Redpanda
  participant KS as Kafka Streams
  participant OPT as Optimizer (Thompson)
  participant RT as RuntimeController
  participant TMP as Temporal Reward
  participant DASH as CRM live tile
  U->>Q: views/answers question
  Q->>SDK: auto-emit question.* (consent-gated)
  SDK->>C: keepalive POST envelope[]
  C->>C: consent filter + SERVER tenant stamp + identity resolve
  C->>RP: publish question.events
  RP->>KS: stream → drop-off KTable
  KS->>DASH: live update via Ably
  RT->>OPT: next question? (eligible approved)
  OPT->>RT: sampled selection (logged)
  U->>Q: completes → immediate reward
  Note over TMP: later: lead.qualified
  TMP->>OPT: delayed reward → posterior shift
```

---

## 25. Risks / open items

- **Live-infra assumption:** enabling Redpanda + Temporal in prod is **human-gated ops**; the slice runs against a dev broker + `temporal.enabled=true`. Prod enablement is a separate ops step, not code.
- **Kafka Streams heap:** new heavy dependency in the monolith (KSP builds already need `-Xmx16g`; state stores add memory). Guarded by `experience.streams.enabled`.
- **Tenant stamping** is the security-critical path — server-derived only, never client-trusted.
- **RLS stays inert** in P1 (matches repo reality); RLS-ready for the P6 cutover.
```
