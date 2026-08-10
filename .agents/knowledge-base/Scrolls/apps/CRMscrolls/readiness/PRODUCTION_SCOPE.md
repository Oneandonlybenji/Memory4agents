# CRM Production Scope

Completion checklists: [../checklists/CRM_SALES_READINESS_CHECKLIST.md](../checklists/CRM_SALES_READINESS_CHECKLIST.md), [../checklists/PRODUCTION_LAUNCH_CHECKLIST.md](../checklists/PRODUCTION_LAUNCH_CHECKLIST.md), [../checklists/CRM_RUNTIME_COMPLETION_CHECKLIST.md](../checklists/CRM_RUNTIME_COMPLETION_CHECKLIST.md), and [../checklists/CRM_TESTING_FINISH_CHECKLIST.md](../checklists/CRM_TESTING_FINISH_CHECKLIST.md).

This document freezes the initial `crm-tool` production slice. It is the Phase 1 scope boundary for later runtime hardening, parity, testing, and rollout work.

## Launch principles

- Ship the backend-backed CRM core first.
- Keep compatibility, admin, derived, and exploratory workspaces out of the default production surface.
- Preserve extended CRM surfaces for development and lab environments.
- Require an explicit runtime override before deferred surfaces appear in production.

## Initial GA routes

- Home: `dashboard-index`, `dashboard`
- People: `contacts`, `sales-contacts`, `contact-detail`, `companies`, `company-detail`, `accounts`, `properties`, `property-detail`, `location-detail`
- Core CRM records: `offers`, `offer-detail`
- Growth: `lists`, `segments`, `tags`, `suppression`, `payment-links`, `forms`, `calendars`
- Documents: `documents`, `document-new`, `document-templates`, `document-contacts`, `document-renewals`, `document-clause-library`, `document-obligations`, `document-compare`, `document-detail`, `sign`
- Platform: `integrations`, `notifications`
- System: `not-found`

## Deferred from initial production

These routes remain available in development and other extended CRM environments, but they are not part of the initial production slice:

- Derived/compatibility CRM: `pipeline`, `campaigns`, `activity`, `devices`, `vehicles`, `regions`, `account-management/*`
- Sales overlays: `sales-*`, `sales-dashboard`, `salesperson-detail`, manager analytics routes, matrix routes
- Admin and governance: `admin/entity-registry`, `admin/brand-themes`, `admin/ai-review`, `fields`, `metrics`, `schema`, `data-map`
- Legal compatibility routes: `legal/*`
- Content and enablement: `decks`, `lead-magnets`, `scripts`
- Research and enrichment: `research/*`, `enrichment`
- Higher-risk workflow surfaces: `automations`, `document-bulk`, `settings`

## Runtime behavior

- Production defaults to the GA route set above.
- Deferred routes render a production-scope unavailable state in production unless `NEXT_PUBLIC_CRM_ENABLE_EXTENDED_SURFACES=true`.
- Development and non-production runtimes continue to expose the full live CRM surface.

## Rollout behavior

- The GA route set is still staged through the CRM rollout policy.
- `NEXT_PUBLIC_CRM_ROLLOUT_STAGE=internal` limits the launch surface to explicitly allowed internal users, workspaces, organizations, or email domains.
- `NEXT_PUBLIC_CRM_ROLLOUT_STAGE=cohort` expands access to approved low-risk cohorts and workspaces.
- `NEXT_PUBLIC_CRM_ROLLOUT_STAGE=full` opens the GA surface to all production tenants.
- Public signing stays disabled until `full` unless `NEXT_PUBLIC_CRM_ROLLOUT_ALLOW_PREVIEW_PUBLIC_SIGNING=true` is explicitly enabled for a controlled preview.

## Next phases that depend on this scope

- Phase 2: remove production mock and seed fallbacks from every GA route.
- Phase 3: verify backend parity and write semantics for each GA route.
- Phase 6: make GA-route coverage and deferred-route isolation part of blocking CI.
