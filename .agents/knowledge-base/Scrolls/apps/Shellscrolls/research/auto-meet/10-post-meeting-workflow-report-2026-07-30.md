# Auto-Meet Feature Research 10 - Post-Meeting Workflow

Parent checklist: [AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md](../../checklists/AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md)  
Strategy: [auto-meet-feature-completion-strategy-2026-07-30.md](../../strategies/auto-meet-feature-completion-strategy-2026-07-30.md)  
Implementation checklist: [10-post-meeting-workflow-checklist-2026-07-30.md](../../checklists/tools/auto-meet/10-post-meeting-workflow-checklist-2026-07-30.md)

## Current Baseline

Auto-Meet stops at local appointment holds. It has no post-visit capture, outcome state, follow-up date, attachments, activity writeback, or CRM task creation.

The CRM schema already has `crm_contact_activities`, `crm_calendar_bookings`, and location/contact/deal relationship tables. That makes post-meeting workflow a natural continuation of CRM writeback, not a standalone App Shell-only feature.

## Research Notes

The post-meeting workflow should capture the field rep's context while it is fresh, but it must avoid forcing long form entry on mobile. The minimum useful capture is outcome, next step, follow-up date, notes, and optional attachment/photo references. Attachments are potentially sensitive and should use existing artifact/storage rules rather than committed files or local-only paths.

Post-meeting capture also closes the loop for scoring: no-show, completed, needs-follow-up, disqualified, and opportunity-created states should feed future priority.

## Recommendation

Add a post-meeting panel tied to confirmed holds. Store a structured outcome and CRM activity first. Later, add follow-up task creation, deal-stage suggestions, and attachments through the repo's artifact/provider boundary.

The UI should support "quick close" outcomes and a fuller notes view. It should work offline or degraded by queuing a local pending write only if the app has a durable sync contract; otherwise it must label unsaved state clearly.

## Proof Gates

- Contract proof: outcome, next step, notes, follow-up date, and attachment refs have typed write contracts.
- API/database proof: completed/no-show/rescheduled outcomes update booking and activity records idempotently.
- UI proof: the flow works on mobile without overlapping controls.
- Runtime proof: failed write states are recoverable and do not silently lose notes.

## Sources

- Repo CRM schema pack: `libraries/artifacts/schema-packs/crm/postgres/schema-catalog.md`
- Repo Auto-Meet local hold UI: `apps/app-shell-app/src/sandbox/src/pages/tools/AutoMeetPage.tsx`

