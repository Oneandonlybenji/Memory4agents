# Notifications Improvement Report

Date: 2026-07-16  
Status: source-reviewed improvement assessment  
Scope: all first-party apps, App Shell Mobile and Sandbox, root tool containers,
shared notification contracts, preferences, inboxes, and outbound providers  
Source index: [Notifications Across Apps And Tools Index](../../knowledge-base/Scrolls/indexes/NOTIFICATIONS_ACROSS_APPS_AND_TOOLS_INDEX_2026-07-16.md)  
Companion strategy: [Notifications Improvement Strategy](../../knowledge-base/Scrolls/strategies/notifications-improvement-strategy-2026-07-16.md)  
Execution checklist: [Notifications Improvement Execution Checklist](../../Scrolls/checklists/notifications-improvement-execution-checklist-2026-07-16.md)

## Executive verdict

WA-AAS has several useful notification implementations, but not yet a coherent
notification platform. The strongest foundations are Chat's durable recipient
records and preference-aware decisions, Project Management's durable in-app inbox,
App Shell's persisted user preferences, and the real Mailgun/Twilio/webhook paths
used by security, Legal, and CRM workflows.

The main weakness is not a complete absence of notification code. It is that six
different concepts share the same product language without shared ownership or
proof standards:

1. durable recipient inboxes;
2. live-derived activity/alert feeds;
3. provider delivery;
4. transient action toasts;
5. operational telemetry;
6. static or prototype notification UI.

That ambiguity creates false capability signals. App Shell and Customer Success
show production-looking hard-coded notification content. Chat selects push and
email channels without complete executors. CRM has a visible live-derived feed and
a separate durable `crm_notifications` store that are not connected. Finance has
real alerts but not recipient acknowledgement semantics. Central preferences are
persisted but mostly enforced by Chat.

The recommended posture is **adapter-first convergence, not a big-bang migration**:

- keep Chat and Project Management storage/API behavior intact;
- define one canonical envelope, receipt state, preference decision, and delivery
  status vocabulary;
- aggregate durable app-owned notifications into App Shell through adapters;
- complete real Chat push/email execution;
- reconcile CRM's split systems and clarify Finance alert ownership;
- migrate app-local toasts to a shared accessible adapter in bounded batches;
- remove or label static/prototype capability claims.

## Evidence boundary

This report is derived from the source inventory dated 2026-07-16. It does not
claim that local containers, database migrations, provider credentials, browser
permissions, service workers, or deployed/public hosts are currently healthy.

Evidence classes remain separate:

| Proof class | What this report can claim |
| --- | --- |
| Source | Contracts, controllers, repositories, migrations, UI call sites, configuration, and visible gaps found in the checkout. |
| Test | Existing test files were inventoried, but no product implementation suite was rerun for this report. |
| Runtime/backend/browser | Not exercised by this report. |
| Provider | Mailgun, Twilio, webhook, and planned push wiring exists in source; live acceptance/delivery was not exercised. |
| Public | Not exercised. |

## Source baseline — 2026-07-16

This baseline is a count of the source-reviewed inventory, not runtime, provider,
browser, database, or public-host proof. Multi-class surfaces appear in more than
one class count.

| Inventory slice | Source-reviewed count | Classification detail |
| --- | ---: | --- |
| App workspaces and embedded Shell surfaces | 15 | 13 top-level apps plus App Shell Mobile and Sandbox. |
| Durable inbox surfaces | 2 | Chat and Project Management. |
| Live-derived alert/feed surfaces | 2 | CRM and Finance. |
| Outbound-delivery app surfaces | 3 | App Shell security, CRM automation, and Legal document delivery. |
| Transient-toast app surfaces | 7 | Chat, Creative, CRM, Finance, Legal, Tech, and Sandbox. |
| Operational-event app surfaces | 1 | Product diagnostics. |
| Static/prototype app surfaces | 4 | App Shell, Customer Success, Product, and Sandbox. |
| Preference-only app surfaces | 1 | Desktop / Media Organizer. |
| App surfaces with no notification layer found | 3 | Front End, Game, and App Shell Mobile. |
| Root tool/container rows reviewed | 39 | Includes the 35 generated generic containers plus bespoke/prototype entries represented in the index. |
| App-owned tool candidates without root containers | 3 | Driver License Renewal, Media Organizer, and Responsive QA Lab. |

Counts are anchored to the dated source index and must be refreshed separately
after implementation. They must not be used as evidence that a provider or runtime
is healthy.

## Current capability scorecard

| Capability | Current state | Assessment | Priority |
| --- | --- | --- | --- |
| Durable in-app inbox | Chat and Projects have database-backed recipient state and acknowledgement APIs. | Strong app-local substrate; no cross-app aggregation contract. | P0/P1 |
| Cross-app App Shell inbox | Header contains hard-coded rows; control-plane admin snapshot is seeded module memory. | Product shell overstates live capability. | P0 |
| Notification preference storage | App Shell persists detailed channel/category/DND settings. | Real storage, but enforcement is inconsistent outside Chat. | P0/P1 |
| Preference decision engine | Chat applies archive/mute/DND/category rules. | Good model trapped in one app boundary. | P1 |
| Web push | Chat stores subscriptions and delivery attempts and plans push outcomes. | Incomplete: no browser registration, service-worker push handler, or sender found. | P0 |
| Notification email | App Shell security and Legal delivery use real mail paths; Chat can select email. | Provider foundation exists; Chat execution is missing. | P0 |
| SMS | Legal verification and CRM outreach use Twilio paths. | Real, app-specific provider workflows; not governed by one notification policy/status model. | P1 |
| Webhooks | CRM automation posts HTTPS webhooks. | Needs shared status, signing/retry/dead-letter expectations. | P1 |
| CRM notification experience | Visible feed derives live data; automation can write `crm_notifications`. | Split-brain state and non-durable acknowledgement in the visible UI. | P0 |
| Finance alerts | Header renders real overview alerts when live backend data is available. | Alert feed lacks recipient semantics and can use offline mock fallback. | P1 |
| Toast/action feedback | Seven app/Sandbox adapter families plus bespoke tool DOM toasts. | Functional but fragmented; inconsistent accessibility, timing, dedupe, and error persistence risk. | P1 |
| Operator observability | Delivery-attempt records exist for Chat; some provider outcomes are recorded. | No cross-channel lifecycle vocabulary, queue/SLO view, or unified safe retry surface. | P1 |
| Static/prototype hygiene | Several panels/cards/settings look like live notification functionality. | Misleading readiness signal and test ambiguity. | P0/P2 |
| Mobile/Desktop native delivery | App Shell Mobile has no client; Desktop stores a preference without a sender. | Capability settings exceed executable delivery. | P2 |

## What should be preserved

### Chat durable notification substrate

`services/chat/chat-gateway/src/main/kotlin/chat/gateway/notifications/` already
contains recipient models, repository/service/controller behavior, preference
decisions, push-subscription storage, and delivery-attempt planning. Migrations
V86-V88 provide a concrete durable model. The improvement program should extend
this implementation and adapt it into cross-app views rather than rewriting it.

### Project Management inbox

Project Management already has read/dismiss/read-all behavior, recipient scoping,
activity-log derivation, frontend APIs, and focused backend/browser proof recorded
in its owner checklist. It is an adoption candidate for shared contracts and
preferences, not a candidate for reinvention.

### App Shell user preferences

The persisted `/backend/user-preferences` path and Profile notification controls
are the right user-owned configuration seam. The needed improvement is to define
which settings are global and make every producer/delivery executor consult the
same decision contract.

### Existing outbound providers

App Shell security email, Legal document email/SMS, and CRM email/SMS/webhooks are
real provider-facing foundations. They should retain domain-specific templates and
mandatory-policy rules while normalizing delivery states, retries, redaction, and
operator evidence.

### Shared shell contract

`libraries/platform/app-shell/src/notifications/shellNotificationContract.ts`
already names tones, placements, actions, TTL, priority, grouping, dedupe, and read
state. It should become or feed the canonical UI contract instead of being replaced
by another parallel definition.

## Findings by severity

### P0 — Product truth and incomplete critical paths

#### 1. App Shell does not have a real user notification hub

`BackendHeader.tsx` displays hard-coded notification rows, and the admin
notification facade is a seeded in-memory snapshot. Mark-all/view-all/mobile-bell
behavior is not backed by a durable cross-app user notification API.

Impact:

- users can mistake fixture content for current activity;
- product readiness can be inferred from a UI with no live source;
- app-local inboxes remain undiscoverable outside their owning headers.

Recommendation: build an authenticated adapter-based aggregator and replace the
hard-coded rows with live, empty, partial-source, forbidden, or unavailable states.

#### 2. Notification platform ownership is contradictory

`module-catalog.yml` classifies `notifications` as an MVP package owned by
`libraries/platform/control-plane-services`, while `WAVE_2_CHECKLIST.md` still asks
for an MVP `services/notifications` boundary. The current package implementation is
an in-memory operator/admin snapshot rather than a user notification runtime.

Impact: new work has no unambiguous home for contracts, user aggregation, delivery
execution, provider retries, or operator queue status.

Recommendation: make the runtime/package split explicit before implementation.
Use a real `services/notifications` boundary if notification delivery and queue
state need an executable service; keep `control-plane-services` as the shell-facing
facade rather than the durable runtime itself.

#### 3. Chat advertises channel decisions beyond executable delivery

Chat has subscription and attempt tables plus a delivery planner, but source review
found no browser subscription registration, service-worker push handler, VAPID
sender, or email executor for Chat notification decisions.

Impact: a planned/selected channel can be mistaken for a delivered notification.

Recommendation: implement and separately prove browser permission, subscription,
push send/click, email execution, idempotency, retries, and provider outcomes before
calling those channels complete.

#### 4. CRM has two notification systems with no shared state

The visible CRM notification center derives a feed from live domain data and stores
read/dismiss sets in component memory. Automation `notify_team` writes durable
`crm_notifications` records, but the visible feed does not list them.

Impact:

- acknowledgement disappears on reload;
- automation-created records may never reach the visible surface;
- feed regeneration risks duplicate presentation without a stable receipt/dedupe
  model;
- “notify team” does not mean Slack/Teams delivery.

Recommendation: decide whether CRM needs one durable inbox, a live activity feed
plus durable receipt table, or two explicitly named surfaces. Do not preserve the
current ambiguous middle state.

#### 5. Central preference controls exceed central enforcement

App Shell stores broad global notification controls, but Chat is the only clearly
identified consumer applying the detailed decision rules.

Impact: users can disable a category/channel and still receive app/provider output
that never consults the stored setting.

Recommendation: publish one preference-decision contract with explicit mandatory
security exceptions and suppression reasons, then migrate producers in phases.

### P1 — Reliability, semantics, and consistency

#### 6. Delivery states are not comparable across channels

Chat attempt planning, Mailgun results, Twilio results, webhook calls, and durable
in-app state use different concepts. “Sent,” provider-accepted, delivered, read,
failed, and exhausted are not consistently separated.

Recommendation: adopt a shared lifecycle vocabulary while keeping provider-specific
metadata behind safe adapter boundaries.

#### 7. Finance alerts are domain records, not yet a user inbox

Finance alerts can be real domain data, but the header has no per-recipient read or
dismiss contract. The product must decide whether acknowledgement is shared,
per-user, or not meaningful before adding inbox semantics.

Recommendation: model alert provenance, target, severity, expiry/resolution, and
dedupe first. Add recipient receipts only for alert classes that require them.

#### 8. Toast behavior is fragmented

Chat uses a custom event queue, Finance uses a custom bridge, several apps use
Sonner wrappers, Customer Success has a null compatibility toaster, and one bespoke
tool uses raw DOM toasts.

Recommendation: standardize the adapter contract and accessibility behavior, but
retain app-facing compatibility wrappers during migration. Do not promote routine
success toasts into the durable inbox.

#### 9. Cross-channel observability is incomplete

The repo lacks one operator view of queue depth, suppression, provider degradation,
retry exhaustion, duplicate rate, unread-count drift, and end-to-end latency.

Recommendation: define redacted lifecycle events and SLOs before expanding channel
volume. Provider acceptance must not be reported as delivery-to-user.

### P2 — Capability hygiene and deferred surfaces

#### 10. Static/prototype panels create readiness debt

App Shell, Customer Success, Product, Sandbox, and root prototype archives contain
notification-like UI that is hard-coded, in-memory, or explicitly prototype data.

Recommendation: replace it with owned live data, an honest empty/unavailable state,
or visible development/prototype labeling.

#### 11. Desktop and Mobile settings are ahead of senders

Desktop Media Organizer stores `notificationsEnabled` without a native notification
sender. App Shell Mobile has no push client, even though Chat decisions can name a
mobile channel.

Recommendation: keep these capabilities disabled/unadvertised until the separately
owned native client lifecycle is implemented and runtime-proven.

#### 12. Most tools only need action feedback

The root tool fleet mostly serves documentation/provenance, while several Sandbox
tools use transient toasts. Browser/email notification settings in tool prototypes
do not have executors.

Recommendation: keep tools on the shared toast adapter unless they define a real
recipient event, owner, policy, and delivery path. Remove unsupported channel claims.

## Target capability model

The desired platform separates five layers:

| Layer | Responsibility | Ownership posture |
| --- | --- | --- |
| Producer | Domain event and safe notification content/target | Owning app/service |
| Policy | Recipient, preference, DND, mandatory/security, channel selection, dedupe | Shared contract/service |
| Store/adapter | Durable envelope and per-recipient receipt, or adapter over an existing app store | App-owned initially; platform aggregation contract |
| Delivery | Queue, provider adapter, retries, terminal outcome, redacted diagnostics | Notification runtime boundary |
| Presentation | App/Shell inbox, badge, toast, native push, deep link, accessibility | Shared UI contract plus app-owned presentation |

This structure permits Chat and Projects to keep their current persistence while
still supporting one App Shell view and one policy/delivery vocabulary.

## Recommended implementation order

| Order | Work package | Why this order |
| ---: | --- | --- |
| 1 | Ownership decision, canonical envelope/receipt/status/preference contracts | Prevents another parallel model and unblocks every later slice. |
| 2 | Adapter-based App Shell aggregation for Chat and Projects | Produces visible user value using the strongest existing systems. |
| 3 | Remove hard-coded Shell rows and static production claims | Restores product truth early. |
| 4 | Complete Chat web push and email execution | Closes the largest advertised-versus-executable channel gap. |
| 5 | Reconcile CRM feed and durable records | Fixes lost acknowledgement and unreachable automation records. |
| 6 | Apply shared preferences and delivery status to existing providers | Makes user controls and operator outcomes trustworthy. |
| 7 | Clarify Finance alert semantics and onboard remaining app surfaces | Avoids prematurely forcing all alerts into inbox semantics. |
| 8 | Converge toasts, accessibility, observability, retention, and failure drills | Standardizes quality after core behavior has stable contracts. |

## Risks and mitigations

| Risk | Consequence | Mitigation |
| --- | --- | --- |
| Big-bang storage migration | Regression in Chat/Projects recipient state | Adapter-first aggregation; migrate storage only with an app-specific reason. |
| “One service” becomes a domain monolith | Notification runtime owns app content/business rules | Producers remain app-owned; platform owns policy, delivery, status, and aggregation contracts. |
| Duplicate sends during retries/migration | User harm and provider cost | Stable producer/dedupe keys, idempotent enqueue/send, synthetic duplicate tests. |
| Preferences suppress security notices | Account-security risk | Explicit mandatory-security class and tested override rules. |
| Cross-tenant aggregation leak | High-severity privacy incident | Recipient/workspace/tenant scoping, RLS, negative tests, redacted diagnostics. |
| Provider “accepted” reported as “delivered” | Misleading operations and product metrics | Separate lifecycle states and provider-specific evidence. |
| Toast convergence causes UI regressions | Broken app feedback/accessibility | Compatibility wrappers, app-by-app batches, focused visual/a11y tests. |
| Prototype cleanup removes useful design work | Lost exploration assets | Label/archive prototypes; remove production claims, not source history. |

## Success criteria

The improvement program is successful when:

1. App Shell shows authenticated Chat/Projects notifications through tested adapters
   and no hard-coded production rows.
2. Every advertised channel has a real executor, terminal outcome, preference rule,
   and runtime/provider evidence.
3. CRM acknowledgement survives reload and automation-created notification records
   have an intentional visible destination.
4. Finance alerts expose honest provenance and never silently fall back to mock data
   in production mode.
5. Shared preferences produce consistent decisions across app and provider paths,
   with mandatory security exceptions documented and tested.
6. All durable mutations are recipient- and tenant-isolated.
7. Toasts meet one accessibility/dedupe/timing policy without entering the durable
   inbox by default.
8. Operators can distinguish created, suppressed, queued, accepted, delivered,
   failed, exhausted, read, dismissed, and clicked outcomes.
9. No production surface or tool setting claims notification functionality backed
   only by static, mock, prototype, or preference-only state.

## Proof and closeout posture

Implementation progress belongs in the companion checklist. This report should
remain the dated assessment baseline. At completion, append a closeout section or
link a separate proof artifact; do not rewrite the original source findings into a
false claim that runtime/provider/public proof existed on 2026-07-16.
