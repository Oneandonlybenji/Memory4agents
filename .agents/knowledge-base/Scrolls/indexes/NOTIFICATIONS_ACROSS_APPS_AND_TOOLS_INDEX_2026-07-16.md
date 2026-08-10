# Notifications Across Apps And Tools Index

Date: 2026-07-16

Execution checklist: [`notifications-apps-tools-index-2026-07-16.md`](../../../Scrolls/checklists/notifications-apps-tools-index-2026-07-16.md)

Companion ownership index: [Tools Page Ownership Index](TOOLS_PAGE_OWNERSHIP_INDEX_2026-07-16.md)

Improvement artifact chain:

- [Notifications Improvement Report](../../../reports/strategy-and-assessments/NOTIFICATIONS_IMPROVEMENT_REPORT_2026-07-16.md)
- [Notifications Improvement Strategy](../strategies/notifications-improvement-strategy-2026-07-16.md)
- [Notifications Improvement Execution Checklist](../../../Scrolls/checklists/notifications-improvement-execution-checklist-2026-07-16.md)

## Scope and evidence boundary

This is a source-grounded inventory of notification behavior across the 13 top-level app workspaces, the embedded App Shell Mobile and Sandbox surfaces, and every configured root `tool/` container or app-owned tool candidate.

The word “notification” covers several materially different systems in this repository. This index keeps them separate:

| Label | Meaning |
| --- | --- |
| **Durable inbox** | Recipient-targeted records persist in the database and support read/dismiss state through an API. |
| **Live-derived feed** | UI notifications are calculated from live domain data, but notification-specific user state is not durable. |
| **Outbound delivery** | Email, SMS, or webhook delivery reaches an external provider or endpoint. |
| **Transient toast** | Short-lived in-browser action feedback with no inbox or durable notification state. |
| **Static/prototype** | Hard-coded, local-only, archive, or demonstration UI; not production delivery. |
| **None found** | No notification, toast, push, or alert implementation was found in the scoped source. |

This is not live runtime proof. Containers, provider credentials, browser permissions, and public-host behavior were not exercised. “Implemented” below means source wiring exists; it does not mean a provider is currently configured or healthy.

## Executive map

There is not one repository-wide notification service. The current setup is a federation of app-owned implementations:

| System | Current status | Channels | Persistence | Main limitation |
| --- | --- | --- | --- | --- |
| Chat notifications | **Durable inbox** | In-app; desktop/mobile/email are decision outcomes | PostgreSQL records, push subscriptions, delivery-attempt records | Web-push attempts are planned/recorded, but no browser subscription client or push sender was found; no chat email executor was found. |
| Project notifications | **Durable inbox** | In-app | PostgreSQL with read/dismiss state and activity-log backfill | No push, email, SMS, or shared preference integration found. |
| CRM notification center | **Live-derived feed** | In-app feed | Source domain data is live; read/dismiss is React memory only | A separate `crm_notifications` table/API exists but the visible feed does not consume it. |
| Finance alerts | **Live-derived alert feed** | In-app header panel | `finance_alerts` domain records; offline fallback can be mock data | No recipient read/dismiss state or outbound delivery. |
| App Shell security notices | **Outbound delivery** | Email | Mail provider outcome/logging rather than an app inbox | Auth/security only; not the general app notification center. |
| Legal document notices | **Outbound delivery** | Email and SMS | Delivery/verification records | Document signing/delivery only; not a Legal inbox. |
| CRM automation side effects | **Outbound delivery plus record creation** | Email, SMS, HTTPS webhook; team “notify” record | Outreach/provider results and `crm_notifications` records | `notify_team` creates a CRM notification record; it is not a Slack/Teams sender. |
| App-local toast adapters | **Transient toast** | Browser UI | None | Each app owns a different adapter; the shared shell contract is not the universal runtime. |
| App Shell admin notifications | **Static/prototype** | Admin/operator UI and digest labels | Module memory only | Seeded control-plane snapshot; no durable provider delivery. |
| Product diagnostics alerts | **Operational event signal** | Platform event | Event transport | Telemetry/operations signal, not a user notification inbox. |

## Shared notification foundations

### Shell contract

`libraries/platform/app-shell/src/notifications/shellNotificationContract.ts` defines tones, placements (`toast`, `banner`, `inbox`, `status`), actions, TTL, priority, read state, grouping, deduplication, and toast conversion. It is a useful canonical type/helper layer, but the app adapters below generally do not route through it.

### User preferences

The App Shell profile exposes persisted notification settings for email, push, sounds, messages, direct messages, channel/team activity, integration alerts, desktop/mobile delivery, and do-not-disturb:

- UI definitions: `apps/app-shell-app/src/app-shell/settings/features/notifications/`
- Profile UI: `apps/app-shell-app/src/app/components/backend/ProfilePage.tsx`
- API/controller: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/preferences/UserPreferencesController.kt`
- Persistent repository/model: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/preferences/`

Chat's notification decision service consumes the relevant preferences. No evidence was found that the other app notification centers consistently enforce them.

### Schema catalog, not delivery

`libraries/content/notifications/` publishes CRM-sourced schemas for in-app push, email/SMS, team chat, and webhooks. These files describe data shapes; they are not a delivery engine.

### Operator/admin snapshot

`libraries/platform/control-plane-services/src/notifications.ts` exposes a seeded in-memory operator inbox and admin email-digest channel with list/ack behavior. App Shell exposes that snapshot through:

- `apps/app-shell-app/src/app/api/admin/notifications_route.ts`
- `apps/app-shell-app/src/app/api/admin/services/notifications/route.ts`
- `apps/app-shell-app/src/lib/adminDashboard.ts`

It has no database repository or external delivery provider.

### Toast adapters

| Owner | Adapter | Behavior |
| --- | --- | --- |
| Chat | `apps/chat-app/src/app/notifications/chat-toast.tsx` | Custom browser event queue, capped at four, with ARIA live-region behavior. |
| Creative | `apps/creative-app/creative_components/creative-toast.tsx` | Sonner wrapper. |
| CRM | `apps/crm-app/src/app/notifications/crm-toast.tsx` | Sonner wrapper. |
| Finance | `apps/finance-app/src/app/notifications/finance-toast.ts` and `finance-toast-bridge.tsx` | Custom event bridge. |
| Legal | `apps/legal-app/legal_components/legal-toast.tsx` | Shared/Sonner wrapper. |
| Tech | `apps/tech-app/src/notifications/sandbox-toast.tsx` | Sonner wrapper. |
| App Shell Sandbox | `apps/app-shell-app/src/sandbox/src/notifications/sandbox-toast.tsx` | Sonner wrapper used by Sandbox pages/tools. |
| Customer Success | `apps/customer-success-app/src/components/SandboxToasterCompat.tsx` | Compatibility component returns `null`; there is no active toaster. |

### Outbound providers and operational events

- App Shell auth/security email: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SecurityNotificationService.kt` uses `MailService`; production Mailgun wiring is in `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/mailgun/MailgunMailService.kt`.
- Legal signing verification and invitations: `services/legal/legal-service/documents/CrmDocumentSigningVerificationNotifier.kt` and `CrmDocumentDeliveryService.kt` use email and Twilio SMS paths and record outcomes.
- CRM automation: `services/crm/crm-service/crm/automation/CrmAutomationSideEffectExecutor.kt` dispatches email/SMS, writes team-notification records, and posts HTTPS webhooks through the CRM gateway.
- Product diagnostics: `apps/product-app/src/app/diagnostics/notify.ts` emits best-effort platform events. These are operational signals, not recipient notifications.

## App-by-app index

| App/surface | Classification | What users currently get | Source of truth and state | Important gap or caveat |
| --- | --- | --- | --- | --- |
| App Shell | **Outbound + static/prototype + preferences** | Persisted notification preferences; real auth/security email; header/admin notification panels | `ProfilePage.tsx`, backend preferences repository, `SecurityNotificationService.kt`, `BackendHeader.tsx`, control-plane snapshot | Header rows are hard-coded and its mark-all/view-all/mobile-bell controls have no durable notification handler. Admin data is module-memory seed data. |
| Chat | **Durable inbox + transient toast** | Recipient inbox, unread badge, mark read, dismiss, preference-aware message decisions, local action toasts | `apps/chat-app/src/features/chat-runtime/api.ts`, `apps/chat-app/src/app/hooks/useChatAppShellState.ts`, `apps/chat-app/chat_components/ChatHeader.tsx`; backend `chat/gateway/notifications/`; migrations V86-V88 | Database tables exist for push subscriptions and delivery attempts, but no browser registration or web-push sender was found. Email can be selected as a channel without a chat email executor. |
| Creative | **Transient toast** | Sonner feedback for create/update/export and other actions | `creative_components/creative-toast.tsx` plus feature call sites | No durable feed, recipient targeting, read state, or provider delivery found. |
| CRM | **Live-derived feed + transient toast + outbound automation** | Header/full-page feed derived from activity, contacts, automations, workflow insights, enrichment health; Sonner action feedback; email/SMS/webhook automation | `src/app/notifications/live-notifications.ts`, `useLiveNotifications.ts`, `crm_components/NotificationCenter.tsx`, admin notification pages; `CrmAutomationSideEffectExecutor.kt` | Feed read/dismiss sets are browser memory. Separate `crm_notifications` CRUD/table is not the feed's data source. `notify_team` writes a record rather than sending to a team-chat provider. |
| Customer Success | **Static/prototype** | Hard-coded “Important Notifications” cards | `apps/customer-success-app/customer-success_pages/ClientDashboardPage.tsx` | No live API, persistence, or active toast layer; compatibility toaster returns `null`. |
| Desktop / Media Organizer | **Preference only** | `notificationsEnabled` can be stored | `apps/desktop/src/main/repository.ts` and `src/shared/ipc.ts` | No Electron/OS notification sender consumes the preference; current checklist material treats native notifications as future work. |
| Finance | **Live-derived alert feed + transient toast** | Header alerts from the finance overview, critical badge, local action toasts | `apps/finance-app/src/app/finance_components/FinanceHeader.tsx`, `apps/finance-app/src/features/finance/api.ts`, `finance_alerts` in finance migration V30 | Alerts have no recipient read/dismiss state. Offline overview fallback can supply mock alerts. |
| Front End | **None found** | No app notification center or toast implementation found | `apps/front-end/` | Tool/navigation ownership should not be read as notification support. |
| Game | **None found** | No app notification center or toast implementation found | `apps/game-app/` | Root `tool/game` prototype archives are separate and local-only. |
| Legal | **Outbound delivery + transient toast** | Email/SMS signing verification and invitations; action feedback toasts | Legal toast wrapper plus legal document delivery/notifier services | No durable Legal user inbox or global preference integration found. |
| Product | **Static/prototype + operational events** | Local hard-coded offer-workspace notifications; platform diagnostic events | `src/app/standalone-imports/offer-management/App.tsx`, `src/app/models/offer-workspace.ts`, `src/app/diagnostics/notify.ts` | UI notification state is component memory. Diagnostics are not user delivery. |
| Project Management | **Durable inbox** | Unread/read filters, mark read, dismiss, read all; activity-derived notification backfill | `apps/project-management-app/src/features/projects-notifications/`; backend `ProjectsNotification*`; migrations V170 and V178 | In-app only; no external delivery or shared preference enforcement found. |
| Tech | **Transient toast** | Sparse Sonner feedback in Sandbox-style tech UI | `apps/tech-app/src/notifications/sandbox-toast.tsx` | Local backend shim exposes mock preference data; no durable inbox/provider delivery found. |
| App Shell Mobile | **None found** | No mobile push or notification client found | `apps/app-shell-app/mobile-app/` | Chat can decide on a `MOBILE` channel, but no client delivery wiring was found here. |
| App Shell Sandbox | **Transient toast + static/prototype** | Global Sonner toaster used by multiple pages and tools; local settings/demos | `apps/app-shell-app/src/sandbox/src/notifications/sandbox-toast.tsx` | No shared durable Sandbox inbox. Settings shims and notification panels are generally local defaults or demonstrations. |

## Durable and live feed implementation details

### Chat

The Chat backend is the closest thing to a complete notification subsystem:

- API/service/repository: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/notifications/`
- Durable recipient records: `V86__add_chat_notifications.sql`
- Push-subscription storage: `V87__add_chat_push_subscriptions.sql`
- Delivery-attempt storage: `V88__add_chat_notification_delivery_attempts.sql`
- Decision rules: archived/muted conversations, DND, message/direct/channel/team preferences, mentions, and selected delivery channels
- UI: list, unread count, mark-read, and dismiss through Chat's runtime API and header

`ChatNotificationDeliveryPlanner` records planned or skipped web-push attempts. Source search found no VAPID sender, service-worker push handler, or browser subscription registration. The Chat service worker is an offline cache worker. Treat desktop/mobile/email decisions as planning capability until a concrete executor is added and runtime-proven.

### Project Management

Projects persists tenant/session-scoped in-app records and supports read/dismiss operations. `ProjectsNotificationService` also backfills notifications from project activity logs, so a list/read-all operation can materialize domain activity into the notification table. The current surface is a durable in-app inbox only.

### CRM

CRM has two parallel systems that are not connected:

1. The visible notification center derives entries from current activity/contact/automation/workflow/enrichment data and stores read/dismiss state in React sets.
2. `crm_notifications` in `V33__create_crm_schema.sql` has backend CRUD wiring and is used by automation `notify_team`, but the visible center does not list it.

This split explains why the panel can show current activity while user acknowledgement is lost on reload and team-notification records can exist without appearing in the panel.

### Finance

The Finance header renders `overviewQuery.data.alerts`, which maps to `FinanceAlertRecord` data and the `finance_alerts` schema. It is an alert list, not a user inbox: there is no recipient acknowledgement API in the current header, and an offline fallback may replace live overview data with mock alerts.

## Root tool/container index

The root `tool/` fleet and the user-facing tool routes are different layers. Thirty-five generated containers serve README/static provenance through the generic runtime; that runtime has no notification persistence or provider logic. The table therefore records both the root-container behavior and any app-owned route behavior found in source.

| Tool/container | Notification setup | Classification and evidence boundary |
| --- | --- | --- |
| `event-management` | Bespoke page uses a short-lived DOM toast for saves, creates, deletes, and errors. | **Transient toast** in `tool/event-management/public/app.js`; no inbox/persistence. |
| `agent-builder` | No direct notification layer found in its route implementation. | **None found**; generic root container is docs-only. |
| `ai-studio` | No notification/toast implementation found. | **None found**; generic root container is docs-only. |
| `airtable-crm-sync` | No notification/toast implementation found. | **None found**; generic root container is docs-only. |
| `camera` | Sandbox page uses the shared Sandbox Sonner adapter for actions/errors. | **Transient toast**; root container itself is docs-only. |
| `characters` | No notification/toast implementation found in the Sandbox page. | **None found**; root container is docs-only. |
| `creative-builder` | Native route hands off to Creative, which uses Creative's Sonner adapter. | **Transient toast by owning app**; root container is docs-only. |
| `crypto-analyzer` | Sandbox analyzer uses action toasts and renders notification-setting controls. | **Transient + static settings**; no Browser Notification API or push sender found. Native Finance placement otherwise inherits Finance alerts/toasts. |
| `currency-commodities` | Sandbox market page uses action toasts. | **Transient toast**; `currency-commodities-desk` shares this provenance family, while Finance-native placement inherits Finance. |
| `dev` | No notification/toast implementation found. | **None found**; generic root container is docs-only. |
| `direct-mail` | Sandbox page uses action/success/error toasts. | **Transient toast**; native Creative placement inherits Creative's toast layer. |
| `finance` | Root container has no notification runtime. | **None in root tool**; native Finance routes use the Finance alert feed and toast bridge documented above. |
| `front-end` | Root container has no notification runtime; no notification layer found in the app-owned Front End tool surface. | **None found**. |
| `game` | Root archive contains local prototype notification/toast UI. | **Static/prototype**; generated container is docs-only and archive UI is not production delivery. |
| `hiring-signal-monitor` | No notification/toast implementation found. | **None found**; generic root container is docs-only. |
| `hook-test` | Native route is Creative-owned. | **Transient toast by owning app**; generic root container is docs-only. |
| `housing-analyzer` | Sandbox analyzer uses action toasts. | **Transient toast**; native Finance placement otherwise inherits Finance. |
| `lead-scoring` | No notification/toast implementation found in the Sandbox page. | **None found**; generic root container is docs-only. |
| `macro-recorder` | Sandbox page uses action/status toasts. | **Transient toast**; no durable state. |
| `metahuman-studio` | No notification/toast implementation found. | **None found**; generic root container is docs-only. |
| `micro-app-template` | No notification/toast implementation found. | **None found**; generic root container is docs-only. |
| `prototype-library` | No notification/toast implementation found in the current route. | **None found**; root container is docs-only. |
| `roadmap` | Root archive includes local toast/settings/panel prototypes. | **Static/prototype**; generated container is docs-only. |
| `sandbox-apps` | No notification implementation found in the root archive family. | **None found**; generated container is docs-only. |
| `screen-recording` | Sandbox page uses action/status/error toasts. | **Transient toast**. |
| `shell-apps` | Root archive includes notification-center/settings demonstrations. | **Static/prototype**; not the live App Shell notification center. |
| `short-key` | Sandbox page uses action/status toasts. | **Transient toast**. |
| `social-accounts` | Sandbox page uses action toasts; native destination is Creative-owned. | **Transient toast** in either surface; no durable inbox. |
| `tokeneyesyou-com` | No notification/toast implementation found in the current Sandbox page. | **None found**; generic root container is docs-only. |
| `trigger-links` | Sandbox page uses action toasts and includes a “send notification email” option in UI. | **Transient + static/config UI**; no matching email executor was found for the tool option. |
| `ubuntu-server-access` | Sandbox page uses action/status toasts. | **Transient toast**. |
| `utilities-status` | No notification/toast implementation found. | **None found**; generic root container is docs-only. |
| `video-editor` | Archived Sandbox page uses toasts, while the current route hands off to Creative's clip editor. | **Transient toast by owning app**; root container is docs-only. |
| `voice-assistant` | No notification/toast implementation found. | **None found**; generic root container is docs-only. |
| `workflow-builder` | No standalone notification center/toast layer found in the tool page. CRM-executed workflows can invoke the CRM side effects documented above. | **None in tool UI; outbound only through CRM execution**. |
| `world-builder` | No notification/toast implementation found. | **None found**; generic root container is docs-only. |
| `prototype-previews` — Figma | Export/setup UI uses Sonner and exposes local notification settings. | **Transient/static prototype**; bespoke preview container, not production delivery. |
| `prototype-previews` — Video | Sonner dependency is present, but no notification/toast call site was found. | **None found** in preview behavior. |
| `airtable-intake` | No notification/toast implementation found. | **None found**; bespoke review container. |

### App-owned tool candidates without root containers

| Tool | Notification setup | Classification |
| --- | --- | --- |
| `driver-license-renewal` | No notification/toast implementation found; `AlertTriangle` is content iconography, not delivery. | **None found**. |
| `media-organizer` | App Shell tool UI has no notification layer. The separate Desktop app stores `notificationsEnabled` but has no sender. | **Preference only in Desktop; none in App Shell tool**. |
| `responsive-qa-lab` | No notification/toast implementation found in the Sandbox page or micro-app files. | **None found**. |

## Gaps and consolidation opportunities

1. **Choose an integration target for the shell contract.** The shared contract exists, but app-specific toast adapters and inbox models remain independent.
2. **Connect or retire parallel CRM stores.** Either drive the visible feed from `crm_notifications`, persist feed acknowledgements separately, or clearly name the two systems as activity feed versus automation notification records.
3. **Complete Chat delivery executors before advertising push/email.** Browser subscription registration, service-worker push handling, VAPID/provider send, and chat email execution are the missing end-to-end pieces.
4. **Decide whether global preferences govern every app.** Today they are persisted centrally and meaningfully consumed by Chat, but other feeds/toasts do not consistently consult them.
5. **Remove or label static notification UI.** App Shell header rows, Customer Success cards, Product offer notifications, Sandbox settings, and prototype archives can otherwise be mistaken for live systems.
6. **Keep tool success feedback separate from notifications.** Most tools only need transient action feedback; they should not claim push, inbox, or provider delivery without a concrete backend path.

## Verification notes

- Source inventories were resolved from app directories, the current tool ownership index, the root `tool/` registry/README, backend migrations/controllers/repositories, and notification/toast call sites.
- Searches explicitly checked for browser `Notification`/push registration, service-worker push handling, toast adapters, inbox APIs, persistence, email/SMS/webhook providers, and static/mock notification data.
- No browser, provider, Docker-container, database, or public-host runtime proof was performed.
