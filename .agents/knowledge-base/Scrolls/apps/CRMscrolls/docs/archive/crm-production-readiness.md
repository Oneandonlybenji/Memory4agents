# CRM Production Readiness

Related launch docs:

- [CRM_LAUNCH_CHECKLIST.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/crm-launch-checklist.md)
- [CRM_PRELAUNCH_QA.md](/home/benjamin/workspace/WA-AAS/ops/agents/memory/knowledge-base/app/crm-prelaunch-qa.md)

## Status

The CRM app is deployable as a frontend build, but it is not production-ready as a complete product.

Current state:

- The app shell, routing, auth wrapper, and CRM read path exist.
- The core CRM dataset is loaded from `/backend/crm`.
- Many route surfaces are still backed by local mock data or local-only state.
- The production router is now trimmed to the current MVP slice, but server-side authz is still missing for any future re-exposed admin/system routes.
- The initial bundle is materially smaller now that retained routes are lazy-loaded, but the non-MVP feature areas still need real backend work before they can return.

## Implemented Changes

### 2026-04-09

- Reduced the CRM router itself to the current production slice.
- Removed non-production routes from the router so direct URL access now lands on the unavailable-page route instead of loading those screens.
- Converted the retained production routes to lazy-loaded route modules to reduce the initial bundle.
- Added a dedicated CRM route error boundary.
- Added lightweight frontend error reporting hooks for route errors, window errors, and unhandled promise rejections.
- Added server-side authorization on `/backend/crm` so CRM data now returns `403` for authenticated users without CRM access.
- Added explicit frontend handling for `401`, `403`, and `503` CRM fetch failures.
- Added consistent full-page CRM data-unavailable states across retained list and detail routes when the CRM payload cannot load.
- Replaced the retained MVP's hard-coded `/crm` route strings with shared route constants.
- Moved the retained CRM router to a configurable browser-router basename instead of embedding `/crm/` in route definitions.
- Made the CRM API path configurable through frontend environment config instead of hard-coding `/backend/crm` in the client.
- Made the Vite base path and dev backend proxy target configurable for CRM deployments.
- Removed retained dashboard links that still pointed at hidden non-MVP routes.
- Converted retained list routes to explicit read-only surfaces by removing local-only add, edit, duplicate, import, and delete actions.
- Converted retained contact, company, and property detail notes/actions to explicit read-only states instead of local browser-only mutations.
- Removed synthetic detail analytics from retained contact, company, and property routes where trends/timelines were previously generated from mock helpers.
- Added `bun:test` coverage for the retained CRM route helpers that drive company/contact association matching and property record derivation.
- Added route-manifest smoke coverage for the retained `/crm` slice and verified that every shipped lazy route module resolves under `bun:test`.
- Reduced desktop sidebar navigation to Dashboard, Contacts, Companies, and Properties.
- Reduced mobile navigation to the same production slice.
- Reduced command palette navigation and quick actions to the same production slice.
- Removed the mock notification popup from the shared header.
- Updated the unavailable-page copy to reflect that blocked routes are outside the current production slice.
- Added a first-pass tenant-aware Postgres CRM schema migration in the backend with normalized core CRM tables, generic Airtable-style record refs, and dedicated `jsonb`-backed tables for wider CRM feature families.
- Added a tenant-scoped Postgres CRM read path keyed to the authenticated organization/workspace.
- Backend CRM runtime now reads from Postgres snapshots only; Airtable fallback, cache persistence, and runtime sync paths have been retired.
- Added a server-controlled CRM integrations testing flag on `/backend/crm`, with backend env/config support for org and workspace allowlists, and switched the frontend integrations route/nav gating to use runtime payload flags instead of a build-time Vite toggle.
  Use `CRM_INTEGRATIONS_TESTING_ENABLED`, `CRM_INTEGRATIONS_TESTING_BANNER_ENABLED`, `CRM_INTEGRATIONS_TESTING_ORGANIZATION_IDS`, and `CRM_INTEGRATIONS_TESTING_WORKSPACE_IDS` to control that runtime flag from the backend.
- Added backend env/config support for Postgres-backed CRM reads.
  `CRM_POSTGRES_PREFERRED_*` now effectively documents the Postgres-backed runtime path rather than a staged Airtable fallback rollout.
- Added a backend round-trip parity test that validates the retained CRM snapshot can be imported into Postgres and read back through `PostgresCrmFrontendRepository` without changing the retained frontend payload shape.
- Runtime Airtable fallback has been removed. Remaining rollout work is operational data freshness and tenant verification inside Postgres.

## Definition Of Ready

A route is production-ready only when all of the following are true:

- It reads from real backend APIs, not local mock modules.
- User actions persist through real create/update/delete APIs.
- Access control is enforced server-side and guarded in the UI.
- Empty, loading, and failure states are handled.
- It has release-critical test coverage.
- It is included intentionally in navigation and support docs.

## Cross-Cutting Work

These items block production regardless of route.

### Platform

- Add environment-driven frontend config for API/base URL assumptions.
- Confirm production hosting contract for `/crm` and `/backend`.
- Add route-level lazy loading for large sections.
- Add app-level error boundary and route error handling.
- Add production monitoring and error reporting.
- Add analytics only if needed for business reporting and support.

Progress:

- Direct URL access to non-MVP routes is now blocked by the router itself.
- Navigation surfaces now follow the MVP cut line instead of exposing non-production routes.
- Retained production routes are now lazy-loaded instead of being eagerly imported into the initial bundle.
- A route error boundary and frontend error-reporting hooks are now in place.
- Retained production routes now show explicit unavailable states when `/backend/crm` returns auth or backend errors.
- The retained CRM frontend no longer assumes it must be mounted at `/crm/`; the router now respects the configured Vite basename.
- The retained CRM frontend no longer hard-codes `/backend/crm`; the CRM API path is now environment-driven.

### Security

- Add server-side authorization for admin/system routes.
- Add client-side route guards based on current user/session.
- Hide unauthorized routes from sidebar, mobile nav, and command palette.
- Review document, integration, and calendar actions for permission scope.

Progress:

- Non-MVP routes are now hidden from sidebar, mobile nav, and command palette.
- Client-side blocking is now in place because the router no longer includes non-production routes.
- `/backend/crm` now enforces server-side authorization before returning CRM data.
- Route-level permission gating for any future re-exposed admin or system CRM routes is still required and remains a blocker.

### Deployment Config

- `VITE_CRM_BASE_PATH` controls the CRM app mount path at build time. Default: `/crm/`
- `VITE_CRM_API_PATH` controls the frontend path used for the CRM payload. Default: `/backend/crm`
- `CRM_DEV_BACKEND_TARGET` controls the local Vite proxy target for the CRM API during development. Default: `http://localhost:8080`

### Quality

- Add release-critical test coverage for auth/session, CRM load, and core CRUD.
- Add smoke coverage for the deployed `/crm` app shell and primary flows.
- Add acceptance criteria for loading, error, and empty states on every shipped route.

Progress:

- The retained CRM list/detail routes now have explicit loading, empty/not-found, and backend failure states instead of falling through to ambiguous empty renders.
- The retained MVP routes no longer expose fake write paths that only mutated local React state.
- The retained detail routes no longer render mock-generated analytics as if they were real backend metrics.
- Pure helper coverage now exists for the retained CRM company association and property derivation logic.
- Route-manifest smoke coverage now exists for the shipped `/crm` slice, but browser-level end-to-end coverage is still missing.

## Route Checklist

### Ship In MVP Only If Backed By Real APIs

#### `/crm/` and `/crm/dashboard`

Status: partial

- Keep only if KPI cards and charts are sourced from real CRM/backend metrics.
- Remove or replace mock welcome checklist and mock activity/chart data.
- Ensure dashboard does not imply false business numbers.

#### `/crm/contacts`

Status: candidate

- Keep if contact list, search, filters, and detail links are driven by `/backend/crm`.
- Route is now explicitly read-only until real contact write APIs exist.
- Add pagination/large-data strategy if dataset will grow.

#### `/crm/contacts/:contactId`

Status: partial

- Keep only if detail panels and timelines are backed by real contact data.
- Mock trends and projections have been removed from the retained route.
- Route is now explicitly read-only; add edit/save/delete only after real write APIs exist.

#### `/crm/companies`

Status: candidate

- Keep if the list is truly derived from real CRM company data.
- Route is now explicitly read-only until real create/edit/archive flows exist.
- Validate any revenue and plan-tier displays against real fields.

#### `/crm/companies/:companyId`

Status: partial

- Mock activity, revenue history, and engagement charts have been removed from the retained route.
- Route is now explicitly read-only; add persistence only after real write APIs exist.

#### `/crm/properties`

Status: candidate

- Keep only if records come from the CRM payload and associations are real.
- Route is now explicitly read-only until real property write APIs exist.
- Replace any mock helper derived analytics with real backend values.

#### `/crm/properties/:propertyId`

Status: partial

- Synthetic monthly activity charts have been removed from the retained route.
- Route is now explicitly read-only; add persistent updates only after real write APIs exist.

### Defer Unless Backend Write Paths Exist

#### `/crm/tags`

Status: not ready

- Current create/edit/delete behavior is local-only.
- Add real tag CRUD APIs and optimistic update/invalidation.
- Add conflict handling if tags are shared across users/teams.

#### `/crm/segments`

Status: not ready

- Replace mock overlaps/trends/sample contacts.
- Define whether segments are computed server-side or saved entities.
- Add persistent create/edit/delete if this remains in MVP.

#### `/crm/offers`

Status: partial

- Keep only the tab backed by CRM data.
- Remove or hide tabs that depend on mock niche or dashboard data.
- Add explicit backend ownership for offer updates.

#### `/crm/offers/:offerId`

Status: partial

- Replace mock notes and detail-only placeholders.
- Add persistent offer detail editing or make it read-only.

#### `/crm/accounts`

Status: not ready

- Replace mock account metrics and MRR trends.
- Define source of truth and required write actions.

#### `/crm/forms`

Status: not ready

- Route is driven by mock forms and local state.
- Needs full backend model, persistence, validation, and submission analytics.

#### `/crm/automations`

Status: not ready

- Route behavior is mock-driven and local-state-heavy.
- Needs real workflow persistence, execution state, and audit history.

#### `/crm/suppression`

Status: unknown, likely not ready

- Confirm backend source and mutation path.
- Add auditability before production if suppression changes affect outbound comms.

#### `/crm/payment-links`

Status: not ready

- Replace mock payment links and revenue trends.
- Define provider integration and secure write flows.

#### `/crm/integrations`

Status: not ready

- Current integrations/API keys experience is seeded from mocks.
- Add real integration catalog, credential storage, status polling, and revoke flows.
- Treat this as admin-only unless there is a clear user-level model.

#### `/crm/calendars`

Status: partial

- Google Calendar read/connect endpoints exist.
- Local booking/calendar creation flow still relies on mock bookings and local state.
- Add persistent calendar CRUD and sync status backed by the server.

#### `/crm/settings`

Status: unknown, likely partial

- Verify which settings are real vs mock-backed.
- Add persistent team/org/user settings APIs before production.

### Internal Or Beta Only Until Rebuilt

#### `/crm/scripts`

Status: not ready

- Uses mock script libraries and practice data.
- Keep internal or remove from production nav.

#### `/crm/enrichment`

Status: not ready

- Uses mock providers, rules, and spend metrics.
- Remove from MVP unless there is a real enrichment backend.

#### `/crm/sales-dashboard`

Status: not ready

- Treat as internal reporting unless real metrics and role gating exist.

#### `/crm/notifications`

Status: not ready

- Notification center and admin notifications are mock-backed.
- Needs a real notification source and read-state persistence.

## High-Risk Feature Groups

These should not ship publicly in their current state.

### Documents

Routes:

- `/crm/documents`
- `/crm/documents/new`
- `/crm/documents/bulk`
- `/crm/documents/templates`
- `/crm/documents/contacts`
- `/crm/documents/renewals`
- `/crm/documents/clause-library`
- `/crm/documents/obligations`
- `/crm/documents/compare`
- `/crm/documents/:id`
- `/crm/sign/:id`

Required work:

- Replace all mock documents, templates, clauses, renewals, and contacts.
- Add backend persistence for drafts, send, status transitions, and recipients.
- Add document authorization, audit logs, and irreversible-action review.
- Add storage/upload handling if files and attachments are real.
- Add e-sign provider and compliance review if signatures are intended for production use.

Recommendation:

- Remove this entire group from the production MVP unless a real backend already exists and can be wired now.

### Decks

Routes:

- `/crm/decks`
- `/crm/decks/analytics`
- `/crm/decks/new`
- `/crm/decks/categories`
- `/crm/decks/vsl-templates`
- `/crm/decks/webinar-kits`
- `/crm/decks/property-decks`
- `/crm/decks/media-kits`
- `/crm/decks/pitch-decks`
- `/crm/decks/:id`

Required work:

- Replace all mock content, analytics, recipients, and detail data.
- Define storage, ownership, sharing, and edit semantics.
- Add persistent APIs for create/update/delete and analytics ingestion.

Recommendation:

- Remove from MVP.

### Lead Magnets

Routes:

- `/crm/lead-magnets`
- `/crm/lead-magnets/analytics`
- `/crm/lead-magnets/new`
- `/crm/lead-magnets/categories`
- `/crm/lead-magnets/ebooks`
- `/crm/lead-magnets/checklists`
- `/crm/lead-magnets/whitepapers`
- `/crm/lead-magnets/templates`
- `/crm/lead-magnets/webinars`
- `/crm/lead-magnets/toolkits`
- `/crm/lead-magnets/:id`

Required work:

- Replace subtype-specific mock datasets and editor state.
- Add persistence, publishing model, asset storage, and analytics.

Recommendation:

- Remove from MVP.

### Research

Routes:

- `/crm/research/companies`
- `/crm/research/companies/:id`
- `/crm/research/users`
- `/crm/research/teams`
- `/crm/research/competitors`
- `/crm/research/customers`
- `/crm/research/market`
- `/crm/research/counter-surveillance`
- `/crm/research/property`
- `/crm/research/investors`

Required work:

- Replace all mock research datasets.
- Define data ownership, source attribution, refresh cadence, and edit rules.

Recommendation:

- Remove from MVP unless this is an internal-only environment.

### Admin

Routes:

- `/crm/admin/dashboard`
- `/crm/admin/analytics`
- `/crm/admin/notifications`
- `/crm/admin/brand-themes`
- `/crm/admin/ai-review`

Required work:

- Add server-side admin authorization.
- Add UI route guards and nav filtering.
- Replace mock admin datasets and actions.

Recommendation:

- Keep internal-only until access control and real data are in place.

## Recommended Production MVP

Ship only these routes first:

- `/crm/`
- `/crm/contacts`
- `/crm/contacts/:contactId`
- `/crm/companies`
- `/crm/companies/:companyId`
- `/crm/properties`
- `/crm/properties/:propertyId`

Conditional additions:

- `/crm/offers` only for real-data tabs.
- `/crm/calendars` only for Google connection visibility and event read flows.

Hide from production nav and routing if not rebuilt:

- Tags
- Segments
- Forms
- Automations
- Integrations
- Documents
- Decks
- Lead Magnets
- Research
- Admin
- Scripts
- Enrichment
- Payment Links
- Notifications
- Accounts

Progress:

- Completed in UI shell: Tags, Segments, Forms, Automations, Integrations, Documents, Decks, Lead Magnets, Research, Admin, Scripts, Enrichment, Payment Links, Notifications, and Accounts are now removed from the main CRM navigation surfaces.
- Completed in router: direct access to those routes now lands on the unavailable-page state instead of rendering the route content.

## First Implementation Sequence

### Phase 1

- Add authz checks for admin/system routes.
- Remove non-MVP routes from sidebar, mobile nav, and command palette.
- Add route-level lazy loading for retained routes.
- Add app error boundary and route error handling.
- Add monitoring/error reporting.

Progress:

- Completed: remove non-MVP routes from sidebar, mobile nav, and command palette.
- Completed: block direct access to non-MVP routes in the router.
- Completed: add route-level lazy loading for retained routes.
- Completed: add route error boundary and lightweight frontend error-reporting hooks.
- Remaining: server-side authz and real monitoring backend/provider wiring.

### Phase 2

- Tighten the CRM core routes around the real `/backend/crm` payload.
- Remove all fake KPIs, trends, and activity from retained routes.
- Decide per retained route: read-only now, or real write path now.

### Phase 3

- Add write APIs for the first retained editable surface.
- Add tests for session handling, CRM load, core list/detail pages, and one write flow.
- Add release smoke checks for production deployment.

## Immediate Owner Questions

- Is the production MVP supposed to be read-only CRM visibility, or full CRM editing?
- Which backend endpoints already exist beyond `/backend/crm` and Google Calendar?
- Which route groups are internal-only and can be hidden on day one?
- Is document signing an actual production requirement, or a future area?
