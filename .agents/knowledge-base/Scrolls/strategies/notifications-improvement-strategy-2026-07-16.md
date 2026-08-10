# Notifications Improvement Strategy

Date: 2026-07-16  
Status: proposed phased execution strategy  
Owner lanes: platform-architecture, platform-backend, platform-ui, and app owners  
Source index: [Notifications Across Apps And Tools Index](../indexes/NOTIFICATIONS_ACROSS_APPS_AND_TOOLS_INDEX_2026-07-16.md)  
Source report: [Notifications Improvement Report](../../../reports/strategy-and-assessments/NOTIFICATIONS_IMPROVEMENT_REPORT_2026-07-16.md)  
Execution checklist: [Notifications Improvement Execution Checklist](../../../Scrolls/checklists/notifications-improvement-execution-checklist-2026-07-16.md)

## Goal

Give users one trustworthy notification experience across WA-AAS while preserving
domain ownership and the working app-local inboxes already in production-oriented
source.

The target is not “put every toast and event into one database.” The target is:

- one definition of notification, recipient state, preference decision, and
  delivery outcome;
- one App Shell place to see durable cross-app notifications;
- app-owned production content and deep links;
- complete and observable channel execution;
- no production-looking static notification claims;
- proof that distinguishes source, tests, runtime, browser, provider, and public
  behavior.

## Strategic choice: federated ownership, shared platform

Use an adapter-first federation rather than migrating Chat, Projects, CRM, and
Finance into one table immediately.

```text
App/domain event
      |
      v
App-owned producer  ---> canonical NotificationEnvelope + dedupe identity
      |                                  |
      |                                  v
      |                        shared policy decision
      |                    recipient + prefs + DND + channel
      |                                  |
      +---- app-owned durable store ------+------ delivery queue/executors
      |                                  |          email / SMS / push / webhook
      v                                  v
App adapter ----------------------> App Shell aggregator
                                           |
                                  inbox / badge / read / dismiss
```

This preserves the strongest current behavior:

- Chat keeps V86-V88 storage, decision logic, subscriptions, and attempt records.
- Project Management keeps its activity-derived durable inbox and proven
  acknowledgement behavior.
- CRM and Finance can choose appropriate persistence semantics instead of being
  forced into an unsuitable model.
- App Shell gains a normalized user experience without becoming the owner of every
  app's business event copy.

## Operating decisions

### 1. A real runtime owns delivery and queue state

The repo currently has two competing signals:

- `module-catalog.yml` marks the notification package in
  `libraries/platform/control-plane-services` as MVP;
- `.agents/Scrolls/checklists/WAVE_2_CHECKLIST.md` proposes a real
  `services/notifications` boundary.

Recommended decision: create the real service boundary when queueing, provider
execution, retries, aggregation status, and operator mutation become executable.
Keep `control-plane-services` as the App Shell/admin facade. Do not turn an
in-memory TypeScript package into the durable queue by accident.

Phase 0 must confirm this decision before new persistence or endpoints are added.

### 2. Apps own meaning; platform owns mechanics

App owners define:

- which domain events create notifications;
- safe title/body/metadata;
- recipient intent;
- owning app and target route;
- whether an event is a durable inbox item, live alert, or action toast.

The shared platform defines:

- envelope and receipt contracts;
- preference and DND resolution;
- dedupe/idempotency expectations;
- cross-app aggregation;
- provider delivery, retry, and terminal status;
- observability, retention, and admin retry controls;
- common presentation/accessibility policy.

### 3. Recipient state is not delivery state

`read` and `dismissed` describe a recipient's relationship to a notification.
`queued`, `accepted`, `delivered`, and `failed` describe a channel attempt. Keep
these models separate so provider status cannot accidentally mark an inbox item
read or make “accepted by provider” look like user delivery.

### 4. Security notices have explicit mandatory policy

Security-sensitive App Shell email must not be silently disabled by optional
product preferences. The preference contract needs a mandatory/security class,
auditable policy reason, and tests. Mandatory does not permit leaking sensitive
content into push previews or operator diagnostics.

### 5. Toasts remain transient by default

Routine save/create/delete feedback belongs in a toast, not a durable inbox.
Promotion into the inbox requires a recipient, a durable target, product value
after refresh, and an explicit owner decision.

### 6. Product truth is a release requirement

A notification control or panel is not “implemented” when it only contains static
rows, local React state, a stored preference, a schema, a planned channel, or a
prototype setting. UI copy and readiness metadata must match the executable path.

## Canonical contract shape

Phase 0 should approve a versioned contract with these conceptual records.

### Notification envelope

- `id`, `schemaVersion`, `ownerApp`, `eventType`, `category`, `severity`
- `organizationId`, optional `workspaceId`, `recipientId`
- `title`, `body`, safe preview, target route/entity
- `sourceEventId`, `occurredAt`, `createdAt`, `expiresAt`
- `dedupeKey`, correlation/trace id, safe metadata
- requested channels and mandatory-policy classification

### Recipient receipt

- notification and recipient identity
- first seen, read, dismissed/archived, snoozed-until timestamps
- acknowledgement version for optimistic concurrency

### Preference decision

- selected/suppressed channels
- global, workspace, app, category, event, DND, and availability inputs
- mandatory override and human-readable suppression reason
- evaluated policy version and time

### Delivery attempt

- channel/provider, attempt number, idempotency key
- planned, suppressed, queued, accepted, delivered, failed, retrying, exhausted,
  or unknown state
- provider message id, redacted error class, next retry, timestamps

## Phased execution

### Phase 0 — Lock ownership, vocabulary, and compatibility

Actions:

1. Assign accountable owners for contracts, runtime delivery, App Shell UI,
   preferences, and observability.
2. Decide the `services/notifications` versus package/facade boundary.
3. Approve envelope, receipt, preference, delivery, retention, and privacy contracts.
4. Record compatibility adapters for Chat and Projects.
5. Define feature flags and rollback conditions for every cross-app slice.

Exit criteria:

- the service/package boundary is reflected in `module-catalog.yml`, boundaries,
  and READMEs;
- contracts are approved and focused contract tests exist;
- no implementation requires an immediate Chat/Projects storage migration.

Rollback posture: Phase 0 is additive specification work. If the service boundary
is deferred, keep the contract and adapter decisions but do not add pseudo-runtime
state to the control-plane facade.

### Phase 1 — Ship the shared contract and App Shell hub pilot

Primary source lanes:

- `libraries/platform/app-shell/src/notifications/shellNotificationContract.ts`
- approved platform contract package
- `apps/app-shell-app/src/app/components/backend/BackendHeader.tsx`
- Chat frontend/backend notification APIs
- Projects frontend/backend notification APIs

Actions:

1. Promote or re-export the existing shell contract as the canonical UI type.
2. Add a normalized app adapter interface.
3. Implement Chat and Projects adapters first.
4. Replace hard-coded App Shell rows with authenticated aggregation.
5. Add partial-source, loading, forbidden, offline, and retry states.
6. Add recipient/tenant isolation and deep-link tests.
7. Roll out behind a feature flag with app-local inbox fallback.

Exit criteria:

- App Shell lists real Chat and Projects notifications;
- read/dismiss survives refresh and affects the owning store correctly;
- app attribution and target navigation work;
- no hard-coded notification content appears in production mode.

Rollback posture: disable the Shell aggregation flag and retain current app-local
inboxes. Never dual-write acknowledgement state without an idempotent reconciliation
plan.

### Phase 2 — Make preferences and toasts consistent

Actions:

1. Classify App Shell preference keys as global, channel, app, or Chat-specific.
2. Extract a shared preference-decision contract from Chat's proven rules.
3. Adopt it in Projects and every provider-backed path before less critical apps.
4. Define mandatory security behavior and safe preview policy.
5. Build one accessible toast adapter over the shared shell contract.
6. Migrate app adapters in small batches: Chat/Finance custom bridges, then
   Sonner wrappers, then Sandbox/tool call sites.

Exit criteria:

- the same identity/preferences/event yields the same selected and suppressed
  channels in every adopter;
- operator diagnostics can explain suppression without exposing private content;
- shared toast accessibility, dedupe, timing, and keyboard tests pass.

Rollback posture: retain per-app wrapper call shapes and swap their internal shared
adapter off if a migration regresses an app. Do not require all apps to migrate in
one release.

### Phase 3 — Complete delivery, starting with Chat

Actions:

1. Add user-initiated browser push permission and subscription management.
2. Add service-worker push and click handling with safe app deep links.
3. Add VAPID/provider execution for planned Chat web-push attempts.
4. Add the Chat email executor through the approved MailService boundary.
5. Normalize App Shell security, Legal, CRM email/SMS, and CRM webhook outcomes.
6. Add stable idempotency, bounded retries, exhausted/dead-letter status, redacted
   errors, and safe operator replay.
7. Rename CRM `notify_team` or implement an approved real team-chat provider.

Exit criteria:

- one Chat event is proven through in-app, push, and email with a shared dedupe id;
- DND/mute/preferences suppress correctly;
- retry does not duplicate sends;
- provider acceptance and final delivery remain distinct metrics.

Rollback posture: independently disable each external channel while continuing to
write the durable in-app notification. Provider failure must not remove the inbox
item.

### Phase 4 — Repair CRM and clarify Finance

CRM decision options:

1. Make `crm_notifications` the durable user inbox and map live events into it.
2. Keep the live activity feed, add a durable recipient receipt/dedupe table, and
   expose automation records separately.
3. Keep two explicit products: “Activity” and “Notifications,” each with honest
   state semantics.

Recommended decision: option 3 if activity breadth is valuable; option 1 if users
expect one concise actionable inbox. Do not keep a feed labeled as durable
notifications while acknowledgement remains React memory.

Finance actions:

- classify alerts as shared operational versus user-targeted;
- add acknowledgement only to user-targeted classes;
- add source provenance, target, resolution/expiry, and dedupe;
- fail closed rather than using mock alerts in production mode.

Exit criteria:

- CRM acknowledgement survives reload and automation records have an intentional
  visible destination;
- Finance alert ownership and acknowledgement semantics are tested;
- neither app silently substitutes prototype/mock notification state in production.

### Phase 5 — Onboard remaining apps, Desktop, and tools deliberately

Actions:

- connect Projects to shared preferences while retaining its durable store;
- choose optional outbound Project events only after opt-in policy exists;
- replace Customer Success and Product hard-coded rows with live data or honest
  empty/unavailable states;
- replace the admin seed snapshot with real queue/status data or development labels;
- implement Desktop native notifications through its separately tracked app lane;
- keep Front End, Game, Mobile, and tools free of durable notifications until a
  recipient event, owner, and delivery path are defined;
- remove unsupported browser/email settings from tool prototypes or implement them;
- label archives and previews as prototypes.

Exit criteria:

- no production-looking static notification content remains;
- no advertised channel is preference-only, schema-only, or prototype-only;
- every adopter has an owner and proof destination.

### Phase 6 — Operationalize security, reliability, and accessibility

Actions:

1. Emit redacted lifecycle metrics from creation through click/acknowledgement.
2. Define SLOs for queue latency, provider outcomes, exhaustion, duplicate rate,
   unread-count drift, and aggregator availability.
3. Add operator queue/status/retry views with permission checks and audit logs.
4. Add RLS/cross-tenant tests for notifications, receipts, subscriptions, attempts,
   and admin mutations.
5. Add retention/purge jobs and stale-subscription cleanup.
6. Add safe-link, payload-size, redaction, and untrusted-content tests.
7. Add shared accessibility coverage for inboxes, badges, popovers, and toasts.
8. Run failure drills for provider outage, queue backlog, malformed/duplicate events,
   partial app adapter failure, and expired subscriptions.

Exit criteria:

- no cross-tenant access is possible through list or acknowledgement routes;
- operators can diagnose and safely retry without private payload exposure;
- accessibility and retention gates are green;
- failure drills prove graceful partial degradation.

### Phase 7 — Prove the exact promoted system

Record each lane independently:

| Lane | Required evidence |
| --- | --- |
| Source | Approved contracts, ownership, adapters, producers, executors, and rollback flags. |
| Test | Focused contract, policy, idempotency, authorization, accessibility, and provider-fake suites. |
| Migration | Forward/rollback migration, generated schema parity, RLS, and two-tenant proof. |
| Runtime | Exact local services, ports, routes, queue workers, and mounted checkout. |
| Backend | Authenticated list/read/dismiss/read-all, cross-app aggregation, and cross-tenant denial. |
| Browser | Shell/app inbox, refresh persistence, navigation, toast accessibility, and push permission/subscription/click. |
| Provider | Opt-in Mailgun, Twilio where applicable, web push, and signed webhook outcomes. |
| Public | Promoted host uses the intended shell/backend and reproduces the proven behavior. |

No direct-port `200`, provider acceptance response, source migration, or mocked
browser flow closes a stronger lane by itself.

## Delivery batches

Keep releases reversible and small:

1. contracts and adapters with no UI change;
2. read-only Shell aggregation for Chat/Projects;
3. Shell acknowledgement mutations;
4. shared preference decisions;
5. Chat push permission/subscription;
6. Chat push sender;
7. Chat email executor;
8. CRM reconciliation;
9. Finance semantics;
10. toast/app cleanup;
11. operator observability and failure drills;
12. authenticated provider/public proof.

Each batch should have a feature flag or independently reversible boundary. Avoid
combining storage migration, provider activation, and presentation replacement in
one release.

## Program metrics

Track outcomes, not implementation counts:

- advertised-channel executable coverage: target 100%;
- production-looking static notification surfaces: target 0;
- production fallback to mock/fixture notification state: target 0;
- durable mutation tenant/recipient negative-test coverage: target 100%;
- duplicate sends in deterministic retry tests: target 0;
- provider queue latency and exhaustion rate: set channel-specific thresholds in
  Phase 6;
- unread-count drift between app and Shell adapters: target 0;
- shared toast contract/accessibility adoption: target 100% of production adapters;
- preference decision parity across adopters: target 100% of canonical cases.

## Work that should remain separate

- CRM marketing/outreach campaign design is not the same as user notification
  preference policy.
- Product/platform diagnostic events are not user notifications unless explicitly
  promoted by a recipient rule.
- Tool action toasts do not justify a durable inbox.
- App Shell security email can share delivery mechanics without becoming optional
  product messaging.
- Native Desktop and Mobile delivery must retain client-specific lifecycle and
  permission proof rather than being closed by backend source alone.

## Completion definition

The strategy is complete only when the linked checklist records implementation and
evidence for the exact proof lanes claimed. The report remains the original dated
assessment; the index is refreshed after material implementation; unresolved
provider/public/browser lanes remain open rather than being rounded up to closure.
