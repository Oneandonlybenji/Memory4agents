# CRM Lead Routing Availability Resolver Checklist

Date: 2026-06-21
Owner surface: `services/crm/sales-pipeline`

## Goal

Make CRM lead routing automatically account for scheduled time off, calendar busy windows, and configured working hours before assigning a lead.

## Implementation Checklist

- [x] Review the existing lead-routing availability gate and calendar/free-busy wiring.
- [x] Add a deterministic availability context to lead-routing manifests.
- [x] Resolve rep availability from time-off windows, calendar busy windows, and business hours.
- [x] Preserve existing capacity, performance, and review-first CRM write-plan behavior.
- [x] Surface availability evidence in lead routes, rep load plan, telemetry, and handoff output.
- [x] Add sample manifest coverage for PTO, meeting/busy, and outside-hours routing.
- [x] Add smoke-test assertions for PTO, meeting/busy, and outside-hours behavior.
- [x] Document the new manifest fields in the sales-pipeline README.
- [x] Run focused sales-pipeline verification and record evidence.

## Acceptance Criteria

- [x] A rep with active PTO/time-off is not auto-assigned.
- [x] A rep in a calendar busy window is routed as unavailable now and only eligible as available-soon within policy.
- [x] A rep outside configured working hours is not treated as available now.
- [x] When another routable rep exists, eligible leads route to that rep instead of the blocked rep.
- [x] When no routable rep exists, the output stays review-first instead of mutating CRM state directly.

## Evidence

- `node -c services/crm/sales-pipeline/src/lead-routing.js` passed on 2026-06-21.
- `npm test --prefix services/crm/sales-pipeline` passed on 2026-06-21 and exercised `scheduled_time_off`, `calendar_busy`, `outside_business_hours`, assignment fallback, and the all-blocked review-first path.
