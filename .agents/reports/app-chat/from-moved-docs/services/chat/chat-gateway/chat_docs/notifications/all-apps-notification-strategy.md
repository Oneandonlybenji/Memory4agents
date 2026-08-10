# All Apps Notification Strategy

Scope: cross-app WA-AAS notification strategy for `app-shell-app`, `chat-app`, `crm-tool`, `finance-app`, `project-management`, `creative-app`, and `sandbox`.

Status date: April 28, 2026.

This strategy defines when notifications should appear, how they should be prioritized, which channels should be used, and what each app should notify users about. It is a product and implementation planning document, not a release approval by itself.

## Objective

Create a consistent notification layer that helps users act on urgent, owned, and time-sensitive work without turning every app into a noisy alert stream. Notifications should move users toward a clear next action, respect account-level preferences, and preserve context across the shell and routed apps.

## Guiding Principles

- Notify only when there is a meaningful state change, ownership change, deadline risk, customer response, approval need, sync failure, or security/account event.
- Every notification must have a clear owner, source app, severity, action, and expiration rule.
- Prefer in-app notification center delivery first; escalate to push, desktop, email, or SMS only when timeliness or accountability requires it.
- Batch informational notifications into digests when they do not require immediate action.
- Respect do-not-disturb windows except for security, billing failure, customer SLA breach, and explicitly configured critical alerts.
- Suppress duplicate notifications when the user is already active on the source route or has just completed the related action.
- Keep sandbox notifications clearly labeled as experimental unless they reference a mirrored production workflow.

## Shared Notification Model

All apps should emit notification events into a common model before channel delivery.

| Field | Required | Purpose |
| --- | --- | --- |
| `notification_id` | Yes | Stable unique ID for dedupe, read state, and audit. |
| `source_app` | Yes | One of `app_shell`, `chat`, `crm`, `finance`, `projects`, `creative`, or `sandbox`. |
| `workspace_id` | Yes | Workspace context for routing and permissions. |
| `organization_id` | Yes | Account context for billing, admin, and team alerts. |
| `recipient_user_id` | Yes | User receiving the notification. |
| `actor_user_id` | No | User or system that caused the event. |
| `entity_type` | Yes | Record class such as `conversation`, `deal`, `task`, `invoice`, `campaign`, or `experiment`. |
| `entity_id` | Yes | Target record ID for routing. |
| `severity` | Yes | `critical`, `high`, `medium`, `low`, or `info`. |
| `category` | Yes | `security`, `billing`, `message`, `approval`, `deadline`, `sync`, `workflow`, `insight`, or `system`. |
| `title` | Yes | Short notification heading. |
| `body` | Yes | One-sentence context with the action reason. |
| `action_label` | Yes | CTA text such as `Review`, `Reply`, `Approve`, `Retry`, or `Open`. |
| `action_route` | Yes | Deep link into the owning app route. |
| `expires_at` | No | Time when the notification should be hidden or converted to history. |
| `dedupe_key` | Yes | Key that prevents repeated alerts for the same unresolved state. |
| `preference_key` | Yes | Preference gate used before delivery. |

## Severity And Channels

| Severity | Default Channels | Use For | Delivery Rule |
| --- | --- | --- | --- |
| `critical` | In-app, desktop/push, email; SMS only if configured | Security risk, payment failure, severe sync failure, SLA breach | Send immediately; bypass DND only for approved critical categories. |
| `high` | In-app, desktop/push | Customer response risk, approval due soon, blocked deadline | Send immediately unless the user is already acting on the route. |
| `medium` | In-app, digest candidate | New ownership, assignment, review request, notable workflow change | Send in-app immediately; batch external channels when possible. |
| `low` | In-app, digest | FYI state changes, completion notices, non-urgent team updates | Batch unless the user follows the related entity. |
| `info` | Notification center or digest | Product updates, tips, sandbox experiment notes | Never interrupt active work. |

## Preference Strategy

Use the shared notification settings already modeled in app shell preferences as the account-level gate:

- `emailNotifications`: allows email delivery for digest, critical, billing, and security messages.
- `pushNotifications`, `desktopNotifications`, `mobileNotifications`, and `vibration`: control device-level delivery.
- `soundEnabled` and `notificationSound`: control audible alerts for high and critical in-app events.
- `messageNotifications`: controls chat and channel message volume with `all`, `mentions`, or `none`.
- `doNotDisturb`, `dndStartTime`, and `dndEndTime`: silence non-critical delivery.
- `notifyDirectMessages`, `notifyChannelMessages`, `notifyTeamUpdates`, and `notifyIntegrations`: gate category-specific delivery.

Default posture: enable in-app and push notifications for direct, owned, and deadline-driven work; keep integration notifications off until the user opts in or connects a production-critical integration.

## Cross-App Notification Surfaces

| Surface | Role |
| --- | --- |
| App shell notification center | Unified inbox for all unread, read, dismissed, and historical notifications. |
| App-local banners | Immediate route-specific state such as offline mode, sync failure, failed save, or stale data. |
| Toasts | Short success/error confirmations for actions the user just performed. |
| Drawers/panels | Actionable notification review with filters by app, severity, category, and owner. |
| Email digest | Daily or weekly summaries of unresolved work, stale items, and value recaps. |
| Push/desktop | Time-sensitive alerts where the user must return to the app soon. |

## App-Specific Notification Strategy

| App | Primary Notification Job | Notify For | Suppress When | First CTA |
| --- | --- | --- | --- | --- |
| `app-shell-app` | Keep account, billing, security, onboarding, and app routing healthy. | Login alerts, billing failures, checkout completion, invite acceptance, integration reconnects, app route failures, onboarding stalls. | User is already on the affected setup, billing, profile, or team route. | `Review account` |
| `chat-app` | Protect response quality and customer follow-up. | New direct message, mention, unassigned high-intent conversation, missed response window, scheduled meeting follow-up, failed channel sync. | User is active in the same conversation or composing a reply. | `Reply` |
| `crm-tool` | Keep revenue records, pipeline, compliance, and follow-up workflows moving. | New lead, stale deal, owner change, automation failure, duplicate records, consent/suppression conflict, enrichment completion. | Record is open and the unresolved state has been handled. | `Review record` |
| `finance-app` | Surface approvals, cash risk, reconciliation, and reporting freshness. | Approval needed, payment received/failed, vendor renewal risk, stale bank data, report ready, budget threshold crossed. | Data is loading, already stale-notice visible, or user is on the same approval route. | `Review finance` |
| `project-management` | Make ownership, deadlines, blockers, and sync status visible. | Task assignment, due date risk, blocker added, mention, schedule conflict, offline queue failure, project status change. | User is editing the same task/project or sync is actively retrying. | `Open task` |
| `creative-app` | Keep campaigns, assets, reviews, launches, and performance learning on track. | Campaign review request, asset approval, deadline risk, conversion/pixel issue, report ready, campaign launch completion. | User is already in the campaign workflow or preview route. | `Review creative` |
| `sandbox` | Help builders manage experiments without confusing lab work for production. | Experiment review due, route/tool graduation candidate, failed prototype integration, mirrored workflow warning, sandbox system update. | User is in a live production app for the same workflow. | `Review experiment` |

## Trigger Catalog

| Category | Trigger | Severity | Default Action | Expiration |
| --- | --- | --- | --- | --- |
| Security | New login from unknown device or location | `critical` | `Review security` | 30 days |
| Billing | Payment failed or plan renewal blocked | `critical` | `Fix billing` | Until resolved |
| Message | Direct message, mention, or assigned conversation update | `high` | `Reply` | When conversation is resolved |
| Approval | Finance, creative, contract, or workflow approval requested | `high` | `Review approval` | Approval due date or completion |
| Deadline | Task, campaign, or follow-up due soon | `high` or `medium` | `Open work` | Due date plus grace period |
| Sync | Integration or offline sync failure | `high` for blocking, `medium` otherwise | `Retry sync` | When sync succeeds |
| Workflow | Owner assigned, handoff requested, blocked status added | `medium` | `Review handoff` | When owner acts |
| Insight | Report ready, threshold crossed, trend detected | `medium` or `low` | `View report` | 7 days |
| System | Feature, route, or app availability notice | `info` | `Open details` | 14 days |

## Routing And Ownership

- App shell owns global read state, preference enforcement, cross-app notification center UI, and external channel routing.
- Each app owns event emission, app-local copy, deep-link routes, and action completion signals.
- Shared packages should provide the notification event type, severity mapping, dedupe helper, and preference guard.
- Backend services should persist notifications, read/dismissed state, delivery attempts, and audit metadata.
- Apps should never deliver directly to email, push, or SMS without passing through the shared preference and delivery layer.

## Deduping And Batching

- Use `dedupe_key` shaped as `{source_app}:{category}:{entity_type}:{entity_id}:{state}`.
- Replace unresolved notifications with updated copy when severity, due date, or owner changes.
- Batch low and info notifications into daily digests by `source_app` and `category`.
- Collapse repeated integration failures into one notification with attempt count and last failure time.
- Collapse multiple task or campaign deadline warnings into an owner-focused digest when they share the same owner and due window.

## Notification Copy Standards

- Title: name the work item or risk in plain language.
- Body: state what changed and why the recipient should care.
- CTA: use a direct verb tied to the next action.
- Avoid vague copy such as `You have an update` or `Something changed`.
- Include the source app visually and in metadata so users know where they will land.

Example format:

| App | Title | Body | CTA |
| --- | --- | --- | --- |
| Chat | `High-intent thread needs an owner` | `A pricing conversation has waited 18 minutes without assignment.` | `Assign owner` |
| CRM | `Deal follow-up is stale` | `The Acme renewal has no activity after its scheduled follow-up date.` | `Review deal` |
| Finance | `Approval due today` | `The vendor renewal request is due today and exceeds the review threshold.` | `Review approval` |
| Projects | `Blocked task assigned to you` | `The launch checklist cannot advance until the blocker is cleared or reassigned.` | `Open task` |
| Creative | `Campaign review requested` | `The Q2 offer campaign is ready for final asset review before launch.` | `Review campaign` |

## Lifecycle Cadence

| Cadence | Notification Motion | Apps |
| --- | --- | --- |
| Immediate | Critical security, billing, direct customer response, urgent approval, blocking sync failure. | App shell, Chat, Finance, CRM, Projects |
| Hourly | Active owner queues, due-soon tasks, stalled conversations, campaign review windows. | Chat, CRM, Projects, Creative |
| Daily Digest | Unread medium/low notifications, stale records, unreviewed reports, experiment notes. | All apps |
| Weekly Review | App-specific operating rhythm: inbox health, pipeline cleanup, finance close, project schedule, campaign performance, sandbox graduation. | All apps |
| Quarterly Review | Health score, value recap, stale data cleanup, integration risk, account expansion prompts. | App shell plus active primary apps |

## Analytics Events

Recommended event names:

- `notification.created`
- `notification.delivered`
- `notification.viewed`
- `notification.clicked`
- `notification.dismissed`
- `notification.marked_read`
- `notification.preference_changed`
- `notification.delivery_suppressed`
- `notification.deduped`
- `notification.digest_sent`
- `notification.action_completed`

Required metadata:

- `notification_id`
- `source_app`
- `category`
- `severity`
- `channel`
- `delivery_reason`
- `suppression_reason`
- `entity_type`
- `entity_id`
- `workspace_id`
- `organization_id`
- `recipient_role`
- `preference_key`
- `dnd_active`
- `time_to_open_seconds`
- `time_to_action_seconds`

## Rollout Plan

| Phase | Goal | Work |
| --- | --- | --- |
| Phase 1 - Inventory | Document existing notification-like surfaces and preference fields. | Map current toasts, drawers, banners, offline notices, tooltip docs, and alert copy by app. |
| Phase 2 - Shared Contract | Define the event shape and delivery gates. | Add shared notification types, severity constants, preference keys, and dedupe rules. |
| Phase 3 - Shell Center | Make app shell the unified notification home. | Persist read/dismissed state, add filters, deep links, and app/source badges. |
| Phase 4 - App Emitters | Add high-value emitters app by app. | Start with Chat missed response, Finance approvals, Projects deadline risk, CRM stale deals, Creative review requests. |
| Phase 5 - External Channels | Add email, push, desktop, and optional SMS routing. | Respect preferences, DND, critical bypass rules, and digest batching. |
| Phase 6 - Optimization | Tune signal quality. | Review click/action rates, suppression reasons, duplicate rates, and unsubscribe/preference changes. |

## App Rollout Priority

1. `app-shell-app`: preference enforcement, notification center, security/billing/account notices.
2. `chat-app`: direct messages, mentions, missed response windows, meeting follow-ups.
3. `finance-app`: approvals, payment status, stale finance data, reporting freshness.
4. `project-management`: task ownership, deadline risk, blockers, sync failures.
5. `crm-tool`: stale deals, new leads, compliance conflicts, automation failures.
6. `creative-app`: campaign reviews, asset approvals, launch readiness, reporting readiness.
7. `sandbox`: experiment review, graduation reminders, mirrored workflow warnings.

## Quality Gates

- A notification has no external delivery unless it passes preference, permission, and dedupe checks.
- A notification deep link must route to a permission-safe destination with a fallback route.
- Every high or critical notification must have an action completion event.
- Every notification category must have a suppression rule for active-route context.
- Dismiss, mark-read, and action states must sync across app shell and app-local surfaces.
- Notifications must be keyboard-accessible, screen-reader readable, and visible in both light and dark themes.

## Open Decisions

- Decide whether SMS belongs in the core delivery layer or only in app-specific integrations.
- Decide if notification history should be retained by workspace policy, account plan, or fixed retention window.
- Decide whether admins can define organization-level critical alert overrides.
- Decide how notification preferences should inherit across personal, workspace, and organization scopes.
- Decide which app owns the first production notification center UI if app shell migration work is still active.
