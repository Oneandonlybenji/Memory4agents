# Events Index 3 — Calendar — Report

> Companion report for [`EVENTS_INDEX_3_CALENDAR.md`](../../../frontend-and-design/EVENTS_INDEX_3_CALENDAR.md).

## Purpose / what it catalogs
Part 3 of a 3-part "events" series, distinguishing real-world event/appointment *records* from
telemetry. It lists the standalone Event Management Tool (Airtable-backed Bun SPA on port 4505),
the app-shell dashboard-events telemetry endpoint, and CRM's calendar/booking/appointment model
(with Google Calendar sync and a route-optimized in-person meeting planner). It also states which
apps have zero calendar/event-record features.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated; the file's own "Regenerate / verify" section just points at the two owning
  source paths (`apps/app-shell-app/tool/event-management/`, `apps/crm-app/src/features/growth/`)
  rather than a scripted generator — the batch commands are the repo's generic index-integrity gate,
  not a content regenerator specific to this file.

## Coverage & known gaps
Covers the one standalone tool + two in-app systems concretely (real ports, real Airtable base ID,
real booking-type enums). Explicitly scopes out finance/product/legal/game/creative/tech/project-management/front-end
as having none — a grounded negative claim, not an omission. No obvious staleness found in this
pass; the tool's `data/seed.json` is called out as gitignored, which is accurate context rather than
a gap in the doc itself.

## How to use it
Reach for this when locating where real calendar/appointment/event data lives (as opposed to
analytics events — see Index 2) or before building a new booking/scheduling feature, to check
whether CRM's `calendar.ts` model already covers the need. Small file — read it whole; the sibling
docs (`EVENTS_INDEX_1_PLATFORM.md`, `EVENTS_INDEX_2_ANALYTICS.md`) cover the other two "events" senses.
