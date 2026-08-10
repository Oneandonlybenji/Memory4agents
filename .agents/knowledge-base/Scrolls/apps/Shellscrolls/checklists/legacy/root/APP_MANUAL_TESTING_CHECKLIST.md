# App Manual Testing Checklist

Last updated: 2026-05-25

Use this checklist to manually smoke test the App Shell and every shell-routed app from a running local, staging, or production-like environment. Use [CRM_TESTING_FINISH_CHECKLIST.md](CRM_TESTING_FINISH_CHECKLIST.md) for the deeper CRM-specific release gates.

## Test Run Metadata

- [ ] Tester, date, and environment recorded.
- [ ] App Shell base URL recorded.
- [ ] Backend base URL recorded.
- [ ] Frontend build SHA or deployment version recorded.
- [ ] Backend build SHA or deployment version recorded.
- [ ] Browser, OS, and viewport size recorded.
- [ ] Test user, organization, workspace, and role recorded.
- [ ] Feature flags and rollout profile recorded.

## Preflight

- [ ] App Shell frontend loads without a fatal error.
- [ ] Backend health or root route is reachable from the browser session.
- [ ] `/backend/session/check` returns the expected authenticated or unauthenticated state.
- [ ] `/backend/profile` returns the expected profile and workspace context.
- [ ] The launchpad route `/launchpad` loads after sign-in.
- [ ] The workspace route `/workspace` loads after sign-in.
- [ ] Console has no uncaught errors on first shell load.
- [ ] Network panel has no unexpected `5xx` responses on first shell load.
- [ ] Theme, account menu, profile links, and sign-out are visible and usable.
- [ ] Permissioned apps match the test user's role and app access grants.

## App Shell Integration

- [ ] Launchpad app cards are visible for the expected apps.
- [ ] Each accessible app card has a primary launch action.
- [ ] Inaccessible apps are hidden or show the expected access-denied state.
- [ ] Direct app URLs route through the shell without redirect loops.
- [ ] Browser refresh preserves the active app route.
- [ ] Browser back and forward navigation works between shell and app routes.
- [ ] Shell header, profile menu, and common navigation remain usable after entering each app.
- [ ] Loading states render during app transition and do not leave the UI blank.
- [ ] Error states are actionable when an app or backend dependency is unavailable.
- [ ] Desktop, tablet, and mobile widths keep app chrome readable without overlapping text.

## App Launch Matrix

Record the result for every app that should be available in the current environment. Production launch URLs should include `?dataSource=backend` when opened from the shell.

| App | Shell Route | Expected Port | Maturity | Manual Status | Blocker / Issue | Evidence |
| --- | --- | ---: | --- | --- | --- | --- |
| Chat | `/chat` | `3001` | Live, native backend | Pending |  |  |
| CRM | `/crm` | `3002` | Mock, Airtable-backed | Pending |  |  |
| Projects | `/projects` | `3003` | Seeded, mixed backend | Pending |  |  |
| Finance | `/finance` | `3004` | Seeded, native backend | Pending |  |  |
| Creative | `/creative` | `3005` | Mock, mixed backend | Pending |  |  |
| Product | `/product` | `3006` | Mock, fixture-backed | Pending |  |  |
| Customer Success | `/success` | `3007` | Seeded, mixed backend | Pending |  |  |
| Legal | `/legal` | `3008` | Seeded, mixed backend | Pending |  |  |
| Tech | `/tech` | `3009` | Experimental, internal only | Pending |  |  |
| Tools | `/sandbox` | `3069` | Experimental, internal only | Pending |  |  |

## Per-App Smoke Steps

Run this sequence for each app in the launch matrix.

- [ ] Open the app from `/launchpad`.
- [ ] Open the app from `/workspace`.
- [ ] Open the app directly by URL.
- [ ] Confirm the app title, route, and primary navigation match the selected app.
- [ ] Confirm app-local styling loads and the page is not using an unstyled fallback.
- [ ] Confirm the default dashboard or landing view loads real backend, seeded, or mock data appropriate for the app maturity.
- [ ] Confirm the app shows a clear empty state when the test account has no data.
- [ ] Confirm at least one primary read flow works.
- [ ] Confirm one safe create, update, or queue action works when the app supports writes in this environment.
- [ ] Confirm write actions are blocked, disabled, or clearly labeled when the app is read-only or mock-backed.
- [ ] Confirm app-specific error handling works by using a known missing record, disabled integration, or denied route.
- [ ] Confirm refresh, back, and forward navigation do not lose session context.
- [ ] Confirm no unexpected console errors appear while using the app.
- [ ] Confirm no unexpected `4xx` or `5xx` responses appear while using the app.
- [ ] Capture a screenshot of the loaded app and one representative workflow.

## App-Specific Focus Areas

- [ ] Chat: room list, message thread, send flow, attachment surface, notification state, and provider/integration status.
- [ ] CRM: contacts, companies, deals or lists, review queue, document links, and backend data source indicator.
- [ ] Projects: project list, task or milestone detail, status update, ownership fields, and project-state backend response.
- [ ] Finance: dashboard metrics, report detail, ingestion status, vendor or transaction views, and fallback behavior.
- [ ] Creative: campaign dashboard, asset list, creative brief or sales material workflow, review state, and mock/live data labeling.
- [ ] Product: catalog or product operations page, pricing or review detail, fixture labeling, and unavailable action handling.
- [ ] Customer Success: account health, onboarding lifecycle, renewal or risk view, and links back to CRM, Projects, Chat, or Finance.
- [ ] Legal: contracts, compliance, intellectual property, litigation views, CRM document links, and signing-disabled handling.
- [ ] Tech: schemas, system maps, API reference, diagnostics, and internal-only access behavior.
- [ ] Tools: imported builds, utilities, lab seed data, and sandbox-only access behavior.

## Backend Spot Checks

- [ ] `/backend/session/check` returns expected user and session state.
- [ ] `/backend/profile` returns expected profile, organization, workspace, permissions, and feature flags.
- [ ] `/backend/preferences` returns and persists basic user preferences when enabled.
- [ ] `/backend/crm` returns the expected CRM payload or a documented access response.
- [ ] `/backend/projects` returns the expected project payload or a documented access response.
- [ ] `/backend/service-runs/status` returns worker status when service runs are part of the test.
- [ ] `/backend/service-runs/recent` returns recent run data when service runs are part of the test.
- [ ] App-specific backend calls are tenant scoped to the recorded organization and workspace.
- [ ] API responses do not include raw secrets, provider credentials, or unexpected PII.

## Offline And Access Checks

- [ ] Supported read-only offline apps show cached data after a prior online visit.
- [ ] Unsupported offline apps show a clear offline-denied state.
- [ ] Denied route segments such as `admin`, `settings`, `billing`, and `security` are blocked inside sub-app routes.
- [ ] A user without app permissions cannot access the app by direct URL.
- [ ] Internal-only apps `tech` and `sandbox` require platform admin access.
- [ ] Expired sessions redirect to login and return to the intended route after re-authentication.

## Responsive And Accessibility Checks

- [ ] Desktop viewport: app chrome, primary content, and action areas fit without overlap.
- [ ] Tablet viewport: navigation collapses or wraps cleanly.
- [ ] Mobile viewport: app cards, tables, and key workflows remain usable.
- [ ] Keyboard focus order reaches launchpad cards, shell navigation, profile menu, and primary app actions.
- [ ] Visible focus styles appear on interactive controls.
- [ ] Forms and destructive actions have accessible labels and confirmation states.
- [ ] Page headings, landmarks, and document titles match the active app.

## Evidence

- [ ] Screenshots attached for each app's landing view.
- [ ] Screenshots attached for at least one representative workflow per app.
- [ ] Browser console screenshot or log attached for failures.
- [ ] Network error details attached for any unexpected `4xx` or `5xx`.
- [ ] Backend request IDs, service-run IDs, artifact IDs, or record IDs captured for investigated failures.
- [ ] Issues filed for every blocker with app, route, environment, build SHA, reproduction steps, and evidence.

## Sign-Off

- [ ] All promoted or release-targeted apps passed the App Shell launch smoke.
- [ ] All transitional app failures are documented with ownership and priority.
- [ ] All permission, offline, and direct-route checks passed or have explicit release acceptance.
- [ ] CRM-specific open items are reconciled with [CRM_TESTING_FINISH_CHECKLIST.md](CRM_TESTING_FINISH_CHECKLIST.md).
- [ ] No secrets or sensitive customer data are included in attached evidence.
- [ ] Final tester sign-off is recorded in the release ticket.
