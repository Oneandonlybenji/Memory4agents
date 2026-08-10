# Auto-Meet Feature Research 03 - CRM Writeback

Parent checklist: [AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md](../../checklists/AUTO_MEET_TOOL_CHECKLIST_2026-07-29.md)  
Strategy: [auto-meet-feature-completion-strategy-2026-07-30.md](../../strategies/auto-meet-feature-completion-strategy-2026-07-30.md)  
Implementation checklist: [03-crm-writeback-checklist-2026-07-30.md](../../checklists/tools/auto-meet/03-crm-writeback-checklist-2026-07-30.md)

## Current Baseline

Auto-Meet currently keeps appointment holds as local UI state. The page says a person confirms before calendar or CRM writes, and the prior CRM location link intentionally stayed read-only.

The CRM schema has write targets that are relevant to Auto-Meet: `crm_calendar_bookings` for scheduled meetings and `crm_contact_activities` for contact timeline entries. CRM location rows already expose relationship counts and refs, which can anchor writeback to locations, contacts, companies, and deals once a contract exists.

## Research Notes

Writeback must be idempotent and auditable. Calendar-aware suggestions are not the same as CRM writes. The write path needs a stable idempotency key derived from route id, location id, contact id, selected time window, and user/session. It also needs a clear review boundary so one click cannot silently create provider events, CRM bookings, and outreach records.

The CRM app already has patterns for live contacts, outreach blockers, and calendar bookings. Auto-Meet should not import CRM app implementation code directly; it should use shared contracts or backend APIs.

## Recommendation

Add a backend endpoint such as `POST /backend/crm/auto-meet/meeting-holds` or a more general CRM activity/calendar endpoint. The first write should create a CRM booking/activity pair only after explicit user confirmation. Provider calendar event creation can be a separate second phase or a transactional sub-step with rollback/failure state.

The write response should return created/updated CRM refs, provider refs if any, and a durable status: `draft`, `crm_booked`, `provider_booked`, `partial_failure`, or `cancelled`.

## Proof Gates

- Contract proof: request/response types live in CRM contracts or a shared Auto-Meet contract package.
- API proof: idempotency prevents duplicate bookings for repeated confirmations.
- Database proof: created booking/activity rows link to contact/location/deal context.
- Browser proof: the user can review, confirm, see success, and see partial-failure recovery.

## Sources

- Repo CRM schema pack: `libraries/artifacts/schema-packs/crm/postgres/schema-catalog.md`
- Google Calendar API reference: https://developers.google.com/workspace/calendar/api/v3/reference

