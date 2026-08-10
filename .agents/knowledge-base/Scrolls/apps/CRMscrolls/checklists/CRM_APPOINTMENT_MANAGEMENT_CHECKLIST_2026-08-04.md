# CRM Appointment Management - 2026-08-04

Scope: make appointments genuinely manageable in the CRM. Eight blockers, all verified against the
live `wa_aas` database on 2026-08-04 rather than inferred from source.

**Root cause:** `crm_calendar_bookings` holds appointments but was only ever modelled as a generic CRM
content record. The write API (`POST /crm/calendars`) treats it as *calendar configuration*, while the
data in it is *appointments*. Everything below follows from that mismatch.

Measured starting state (live DB):
- `crm_calendar_bookings` — 1 row, `status = 'scheduled'`
- `booking_schedules`, `booking_schedule_overrides`, `lead_caravan_bookings`,
  `google_calendar_connections` — **all 0 rows**

## 1. Appointment status vocabulary

The live row has `status = 'scheduled'`, but `CrmWorkspaceWriteService.kt:576` validates against
`CALENDAR_STATUSES = {active, draft, paused, archived}` on **both** create and update. **The data uses
a vocabulary the API rejects** — that row cannot be updated without changing its status to something
meaningless for an appointment. There is no `cancelled`, `completed`, or `no_show`, so "did they show
up?" — most of what appointment management is — cannot be recorded.

- [x] Add the appointment lifecycle to the database: `scheduled`, `confirmed`, `cancelled`, `completed`, `no_show`, `rescheduled`.
  - `V323__add_crm_appointment_management.sql`, `crm_calendar_bookings_status_check`.
  - **Union, not replacement.** The generic `POST /crm/calendars` path still writes active/draft/paused/archived for rows that are calendar configuration rather than appointments; dropping those would break it. Widening is safe, narrowing is not.
- [x] Require terminal states to record when they happened (`cancelled_at`, `completed_at`).
  - `crm_calendar_bookings_terminal_time_check`. **Verified:** `completed` without `completed_at` is rejected.
- [ ] Widen `CALENDAR_STATUSES` in `CrmWorkspaceWriteService` so the API accepts what the DB now allows.
- [ ] Surface cancel / complete / no-show actions in the CRM UI.

## 2. Attendees are not contacts

The live row stores `data_json = {"attendees": ["avery.chen@solaris.example"]}` — free text, no FK.
So there is no "appointments for this contact" view, no contact timeline entry, and no way to drive
follow-up from an attendee.

- [x] Add `contact_id` with a tenant-composite FK to `crm_contacts`.
  - `V323`, nullable (external attendees have no CRM record) with `ON DELETE SET NULL` so deleting a contact does not delete appointment history.
- [ ] Populate `contact_id` on the booking write path and on inbound booking forwarding.
- [ ] Show a contact's appointments on the contact detail timeline.

## 3. No conflict detection

Nothing prevented two overlapping appointments for the same owner.

- [x] Prevent double-booking in the database.
  - `crm_calendar_bookings_no_overlap`, an `EXCLUDE USING gist` over `(organization_id, owner_reference, tstzrange(starts_at, ends_at, '[)'))`, restricted to `scheduled`/`confirmed`. Required `CREATE EXTENSION btree_gist`.
  - **Verified against the live schema — all four behaviours:** overlapping same-rep rejected; back-to-back allowed; different rep overlapping allowed; a `cancelled` appointment frees its slot.
  - Two design points: the range is **half-open `[)`** so 10–11 and 11–12 are adjacent rather than conflicting (a closed range rejects the normal back-to-back case), and the constraint is scoped to states that actually occupy time so a cancellation genuinely releases the slot.
- [ ] Return a usable API error on conflict instead of a raw constraint violation.

## 4. No reminders

`ScheduledJobRegistry` has project/report reminders but nothing appointment-related. No-shows are
largely a reminder problem.

- [ ] Add an appointment reminder scheduled job (registry entry + worker).
- [ ] Record reminder sends so a reminder is not sent twice.
- [ ] Respect the existing live-send safety policy (`safetyPolicy`, `suppressionCheck`).

## 5. Google Calendar is a parallel universe

The integration is real — OAuth, `GET/POST /events`, `freeBusy` (`GoogleCalendarService`) — but
**nothing writes `crm_calendar_bookings`**. A CRM booking never reaches the rep's calendar and a
Google event never reaches the CRM. `google_calendar_connections` is 0 rows.

- [ ] Push a CRM appointment to the connected Google calendar on create/reschedule/cancel.
- [ ] Store the external event id on the booking so updates are idempotent.
- [ ] Use `freeBusy` as an availability input rather than only CRM rows.

## 6. No appointment automation triggers

The 31-entry trigger catalog (`CrmAutomationRuntime.kt:7-39`) has **zero** calendar/booking/meeting
entries. `meeting_booked` exists only as an activity row (`LeadCaravanCrmForwarder.kt:184`). So "text a
reminder when a meeting is booked" is currently impossible.

- [ ] Add `appointment_booked`, `appointment_cancelled`, `appointment_completed`, `appointment_no_show` to the trigger catalog.
- [ ] Dispatch them from the booking write path via `CrmAutomationTriggerService`.
- [ ] Cross-reference: this shares the dispatch plumbing tracked in `crm-workflow-runtime-capability-gaps-2026-08-03.md` §1.

## 7. Availability is single-tenant

`booking_schedules` / `booking_schedule_overrides` are both 0 rows, and
`LeadCaravanBookingService.availability(tenantSlug)` follows the same hardcoded-tenant pattern as the
inbound-number work in the workflow checklist.

- [ ] Make availability tenant-resolved rather than slug-hardcoded.
- [ ] Seed a real `booking_schedules` row so availability returns something.

## 8. No reschedule path

Only status-update and delete exist. Rescheduling loses history.

- [x] Model reschedule as a new row linked to the one it replaces (`rescheduled_from_id`), not an in-place time mutation, so "moved twice" stays answerable.
  - `V323`, tenant-composite self-FK. Required adding `crm_calendar_bookings_organization_id_id_unique` — the table had no `(organization_id, id)` key because nothing referenced it before. **Caught by validation, not by review.**
- [ ] Add a reschedule endpoint that creates the successor row and marks the predecessor `rescheduled`.

## Verification

- [x] V323 applies cleanly to the live schema and all five guarantees hold (tested in `BEGIN … ROLLBACK`; nothing committed).
- [ ] V323 applied by Flyway.
- [ ] Backend compiles + tests pass for the write-path changes.
- [ ] Frontend type-check + tests pass.

## Proof limits

- V323 is **validated but not applied** — tested inside a rolled-back transaction. Applying it needs a
  backend restart, and note that this environment's backend boots a **prebuilt fat jar**: it must be
  rebuilt (`optimizedJitJarAll`) or Flyway will not see the new migration.
- Nothing in §4–§7 is built yet; those rows are analysis only.
- Timezone handling and recurring appointments have **not** been investigated and may add rows.
