---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/notifications/all-apps-notification-strategy.md
source-basename: all-apps-notification-strategy.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11
queued-from: .agents/Scrolls/checklists-queue/ALL_APPS_NOTIFICATION_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# ALL_APPS_NOTIFICATION_STRATEGY — execution checklist

Source report: `all-apps-notification-strategy.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/notifications/all-apps-notification-strategy.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** All Apps Notification Strategy — sections: Objective; Guiding Principles; Shared Notification Model; Severity And Channels; Preference Strategy; Cross-App Notification Surfaces; App-Specific Notification Strategy; Trigger Catalog.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/notifications/all-apps-notification-strategy.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Guiding Principles

- [ ] Assess & close: Notify only when there is a meaningful state change, ownership change, deadline risk, customer response, approval need, sync failure, or security/account event.
- [ ] Assess & close: Every notification must have a clear owner, source app, severity, action, and expiration rule.
- [ ] Assess & close: Prefer in-app notification center delivery first; escalate to push, desktop, email, or SMS only when timeliness or accountability requires it.
- [ ] Assess & close: Batch informational notifications into digests when they do not require immediate action.
- [ ] Assess & close: Respect do-not-disturb windows except for security, billing failure, customer SLA breach, and explicitly configured critical alerts.
- [ ] Assess & close: Suppress duplicate notifications when the user is already active on the source route or has just completed the related action.
- [ ] Assess & close: Keep sandbox notifications clearly labeled as experimental unless they reference a mirrored production workflow.

### Phase 3 — Preference Strategy

- [ ] Assess & close: `emailNotifications`: allows email delivery for digest, critical, billing, and security messages.
- [ ] Assess & close: `pushNotifications`, `desktopNotifications`, `mobileNotifications`, and `vibration`: control device-level delivery.
- [ ] Assess & close: `soundEnabled` and `notificationSound`: control audible alerts for high and critical in-app events.
- [ ] Assess & close: `messageNotifications`: controls chat and channel message volume with `all`, `mentions`, or `none`.
- [ ] Assess & close: `doNotDisturb`, `dndStartTime`, and `dndEndTime`: silence non-critical delivery.
- [ ] Assess & close: `notifyDirectMessages`, `notifyChannelMessages`, `notifyTeamUpdates`, and `notifyIntegrations`: gate category-specific delivery.

### Phase 4 — Routing And Ownership

- [ ] Assess & close: App shell owns global read state, preference enforcement, cross-app notification center UI, and external channel routing.
- [ ] Assess & close: Each app owns event emission, app-local copy, deep-link routes, and action completion signals.
- [ ] Assess & close: Shared packages should provide the notification event type, severity mapping, dedupe helper, and preference guard.
- [ ] Assess & close: Backend services should persist notifications, read/dismissed state, delivery attempts, and audit metadata.
- [ ] Assess & close: Apps should never deliver directly to email, push, or SMS without passing through the shared preference and delivery layer.

### Phase 5 — Deduping And Batching

- [ ] Assess & close: Use `dedupe_key` shaped as `{source_app}:{category}:{entity_type}:{entity_id}:{state}`.
- [ ] Assess & close: Replace unresolved notifications with updated copy when severity, due date, or owner changes.
- [ ] Assess & close: Batch low and info notifications into daily digests by `source_app` and `category`.
- [ ] Assess & close: Collapse repeated integration failures into one notification with attempt count and last failure time.
- [ ] Assess & close: Collapse multiple task or campaign deadline warnings into an owner-focused digest when they share the same owner and due window.

### Phase 6 — Notification Copy Standards

- [ ] Assess & close: Title: name the work item or risk in plain language.
- [ ] Assess & close: Body: state what changed and why the recipient should care.
- [ ] Assess & close: CTA: use a direct verb tied to the next action.
- [ ] Assess & close: Avoid vague copy such as `You have an update` or `Something changed`.
- [ ] Assess & close: Include the source app visually and in metadata so users know where they will land.

### Phase 7 — Analytics Events

- [ ] Assess & close: `notification.created`
- [ ] Assess & close: `notification.delivered`
- [ ] Assess & close: `notification.viewed`
- [ ] Assess & close: `notification.clicked`
- [ ] Assess & close: `notification.dismissed`
- [ ] Assess & close: `notification.marked_read`
- [ ] Assess & close: `notification.preference_changed`
- [ ] Assess & close: `notification.delivery_suppressed`

### Phase 8 — App Rollout Priority

- [ ] Assess & close: `app-shell-app`: preference enforcement, notification center, security/billing/account notices.
- [ ] Assess & close: `chat-app`: direct messages, mentions, missed response windows, meeting follow-ups.
- [ ] Assess & close: `finance-app`: approvals, payment status, stale finance data, reporting freshness.
- [ ] Assess & close: `project-management`: task ownership, deadline risk, blockers, sync failures.
- [ ] Assess & close: `crm-tool`: stale deals, new leads, compliance conflicts, automation failures.
- [ ] Assess & close: `creative-app`: campaign reviews, asset approvals, launch readiness, reporting readiness.
- [ ] Assess & close: `sandbox`: experiment review, graduation reminders, mirrored workflow warnings.

### Phase 9 — Quality Gates

- [ ] Assess & close: A notification has no external delivery unless it passes preference, permission, and dedupe checks.
- [ ] Assess & close: A notification deep link must route to a permission-safe destination with a fallback route.
- [ ] Assess & close: Every high or critical notification must have an action completion event.
- [ ] Assess & close: Every notification category must have a suppression rule for active-route context.
- [ ] Assess & close: Dismiss, mark-read, and action states must sync across app shell and app-local surfaces.
- [ ] Assess & close: Notifications must be keyboard-accessible, screen-reader readable, and visible in both light and dark themes.

### Phase 10 — Open Decisions

- [ ] Assess & close: Decide whether SMS belongs in the core delivery layer or only in app-specific integrations.
- [ ] Assess & close: Decide if notification history should be retained by workspace policy, account plan, or fixed retention window.
- [ ] Assess & close: Decide whether admins can define organization-level critical alert overrides.
- [ ] Assess & close: Decide how notification preferences should inherit across personal, workspace, and organization scopes.
- [ ] Assess & close: Decide which app owns the first production notification center UI if app shell migration work is still active.

### Phase 11 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/notifications/all-apps-notification-strategy.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
