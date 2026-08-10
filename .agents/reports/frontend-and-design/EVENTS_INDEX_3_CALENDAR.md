# Events Index 3 — Calendar / event-management records

_Generated 2026-06-26. Part 3 of 3. See also: [Platform](./EVENTS_INDEX_1_PLATFORM.md), [Analytics](./EVENTS_INDEX_2_ANALYTICS.md)._

Real-world event/appointment records (not telemetry).

| System | App | Path | Type / how it runs |
|--------|-----|------|--------------------|
| **Event Management Tool** | app-shell-app | `apps/app-shell-app/tool/event-management/` | Standalone Bun SPA + JSON CRUD over `data/seed.json` (gitignored). Run: `bun apps/app-shell-app/tool/event-management/serve.mjs` on **port 4505**. From Airtable base `appvAkb4gWupe2gwo`. 8 tables: Events, Tasks, Vendors, Venues, Speakers, Budgets, Attendees, Sponsors. Event **types**: Conference, Seminar, Workshop, Webinar, Networking, Fundraiser, Festival, Product Launch, Summit, … **statuses**: Planning, In Progress, Completed, Canceled, Postponed, Upcoming, Ideation |
| **Dashboard Events feed** | app-shell-app | `apps/app-shell-app/src/app/api/dashboards/events/route.ts` | Operational telemetry. `POST /api/dashboards/events`, single event `dashboard.drilldown_opened` (via `navigator.sendBeacon`); emits a shell operational event |
| **Calendar Bookings & Appointments** | crm-app | `apps/crm-app/src/features/growth/models/calendar.ts` (+ `services/in-person-appointment-planner.ts`, `utils/calendar-scheduling.ts`, `calendar-crm-flow.ts`) | Booking/appointment scheduling w/ Google Calendar sync. Booking **types**: `discovery_call`, `demo`, `consultation`, `onboarding`, `follow_up`, `strategy_session`, `support`, `interview`. Records carry status (`scheduled`/`completed`/`cancelled`/`rescheduled`/`no_show`), linked contact/deal, provider event IDs; in-person planner builds route-optimized multi-stop meeting plans |

_No calendar/event-record features in: finance, product, legal, game, creative, tech, project-management, front-end._

## Regenerate / verify
- `apps/app-shell-app/tool/event-management/`
- `apps/crm-app/src/features/growth/`
