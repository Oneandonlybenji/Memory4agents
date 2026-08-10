# Lead Caravan self-serve booking scheduler — 2026-06-23

Real self-serve calendar scheduler on leadcaravan.com. DB-backed availability
(no double-booking against our own bookings); Google Calendar free/busy sync is
a documented v2 follow-up. Slot rules (v1, configurable): **Mon–Fri, 9:00–17:00
America/New_York (Eastern), 30-min slots, 12:00–13:00 lunch blackout, bookable
from the next future slot through 4 days out.** Backend (Kotlin) owns slot
generation via `ZoneId.of("America/New_York")` so DST is authoritative.

## Phase 1 — Data model (App-Shell, db-change skill)
- [ ] `V218__add_lead_caravan_bookings.sql` — `lead_caravan_bookings` table (id, starts_at, ends_at, time_zone, status held/confirmed/cancelled, name, email, phone, notes, contact/utm json, hold_expires_at, created_at)
- [ ] Unique/exclusion constraint on active slot start → races rejected (real reservation, not request)
- [ ] `db:sql:naming-guard` + `db:sql:ownership-guard --strict-triggers` pass
- [ ] `db:schema:generate` → `db:schema:sync` → `db:schema:contracts`
- [ ] `db:migrations:doctor` + `db:migrations:source-check` + `db:local:apply`

## Phase 2 — Backend endpoints (services/App-Shell/.../frontend/)
- [ ] `GET /backend/front-end/public/lead-caravan/availability?from&to` → free slots = business-hours grid minus live holds/confirmed
- [ ] `POST /backend/front-end/public/lead-caravan/bookings` → atomic `held` insert (409 on race), CRM forwarder reuse, returns confirmation token + slot
- [ ] Models + repository + service + Kotlin tests (mirror Inquiry trio)
- [ ] Register owning module in module-catalog.yml if needed

## Phase 3 — Static frontend (sites/leadcarvan/)
- [ ] `src/pages/booking.astro` — calendar grid → fetch slots → pick → intake → submit
- [ ] `src/pages/booking/confirmed.astro` — noindex, shows confirmed slot, mirrors webinar/confirmed
- [ ] `public/booking-engine.js` — calendar render + availability fetch + hold/submit + tracking (booking_start/booking_submit), times labeled "Eastern"
- [ ] Wire nav (SiteHeader), `public/sitemap.xml`, `site-map.astro`; point primary CTA at /booking
- [ ] `src/booking-page.test.ts` wiring assertions

## Phase 4 — Verify & document
- [ ] db:* guards, check-types, astro check, bun test (site), App-Shell Kotlin tests, lint
- [ ] Update nearest READMEs + guardrail flags; no commit unless asked
