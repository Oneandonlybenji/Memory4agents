# Auto-Meet Feature Research 02 - Calendar-Aware Scheduling

Parent checklist: [AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md](../../checklists/AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md)  
Strategy: [auto-meet-feature-completion-strategy-2026-07-30.md](../../strategies/auto-meet-feature-completion-strategy-2026-07-30.md)  
Implementation checklist: [02-calendar-aware-scheduling-checklist-2026-07-30.md](../../checklists/tools/auto-meet/02-calendar-aware-scheduling-checklist-2026-07-30.md)

## Current Baseline

Auto-Meet stages appointment drafts in local React state and requires a user action before a draft becomes a confirmed hold. It does not call calendar providers or write CRM calendar records.

The CRM app already has reusable field-sales scheduling logic in `apps/crm-app/src/features/growth/services/in-person-appointment-planner.ts`. That service accepts CRM contacts, companies, CRM locations, CRM calendar settings, existing booking records, and `GoogleCalendarBusyWindow[]`, then builds route clusters and meeting slots around calendar availability, meeting duration, travel buffers, and busy-window overlap checks. The CRM schema pack includes `crm_calendar_bookings`.

## Research Notes

Google Calendar's `freebusy.query` endpoint returns busy ranges for calendars over a requested `timeMin`/`timeMax` interval. The request supports calendar and group expansion limits; the response can carry errors per group or calendar. That means Auto-Meet should treat provider availability as a partial-data surface, not a single all-or-nothing call.

The least risky integration is read-first: fetch busy windows, merge them with CRM calendar settings, and suggest slots. Event creation/writeback should remain separate until confirmation and write contracts are ready.

## Recommendation

Create an Auto-Meet scheduling adapter that reuses or mirrors the CRM in-person planner contract shape. The App Shell tool should ask a backend/provider facade for available route windows instead of calling Google Calendar directly.

Scheduling should account for meeting duration, route travel buffer, working hours, current time, existing CRM bookings, provider busy windows, and provider errors. UI copy should distinguish "suggested" from "held" and "written".

## Proof Gates

- Contract proof: App Shell consumes a calendar availability contract from `libraries/**` or an API, not CRM app internals.
- Provider proof: free/busy calls handle per-calendar errors and documented expansion limits.
- Source/test proof: slot generation rejects overlaps and respects duration, buffers, and calendar working hours.
- Browser proof: Auto-Meet displays suggested windows, provider-unavailable state, and manual fallback state.

## Sources

- Google Calendar Freebusy query docs: https://developers.google.com/workspace/calendar/api/v3/reference/freebusy/query

