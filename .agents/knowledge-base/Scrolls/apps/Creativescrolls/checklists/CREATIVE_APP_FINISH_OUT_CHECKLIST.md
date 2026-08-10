# Creative App Finish-Out Checklist

Status date: 2026-06-02

Purpose: consolidate the repo's existing Creative app checklists, design-system audits, runtime-source audit, and current code scan into one practical finish-out list for the app.

Primary source inputs:

- `apps/creative-app/CREATIVE_APP_USER_READINESS_CHECKLIST.md`
- `apps/creative-app/PRODUCTION_SAAS_CHECKLIST.md`
- `apps/creative-app/LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md`
- `design_system/base/checklists/app-components/creative-components.md`
- `tool/landing-page-design-system-inventory/checklists/app-pages/apps/creative-app.md`
- `design_system/base/checklists/app-tokenization/apps/creative-app.md`
- `design_system/base/checklists/runtime-source/apps/creative-app.md`

## Current Repo Snapshot

- 15 GA routes are locked by `src/app/creative-ga-route-smoke.test.ts`.
- The app still has active parallel source trees in `src/app/`, `creative_components/`, and `creative_pages/`.
- The design-system page audit reports 95 page/surface files and 147 component files.
- The runtime-source checklist reports 78 exact duplicate source groups, 145 same-filename different-content groups, and 80 naming findings.
- `marketing-content` is still documented as mock-backed preview surface.
- `roadmap-creative` remains promoted prototype code.
- Multiple user-facing pages and helpers still rely on `mock*`, fixture data, or browser-only persistence.

## Release Recommendation

- [ ] Freeze launch scope to the 15 GA routes first.
- [ ] Hide or de-list every preview, lab, migration, or mock-backed route that is not required for the first paid launch.
- [ ] Treat everything outside the GA route set as a second wave unless it is fully backend-backed, permissioned, tested, and supportable.

## 1. Launch Scope And Route Governance

- [ ] Make `src/app/route-registry.ts` the single source of truth for launch visibility.
- [ ] Confirm the 15 GA routes are the only user-visible routes at launch unless a route is explicitly promoted.
- [ ] Remove stale route ownership drift between `creative_components/routes.tsx` and `src/app/route-registry.ts`.
- [ ] De-list preview routes that are still seeded, fixture-backed, or locally persisted.
- [ ] Keep sales migration routes hidden until they stop being migration surfaces.
- [ ] Keep direct-link and internal-only routes blocked unless there is a documented access reason.
- [ ] Publish a one-page launch scope note listing what Creative supports on day one.

## 2. Source Consolidation And Architecture Cleanup

- [ ] Finish moving user-facing route logic to `src/app/`.
- [ ] Reduce `creative_components/` to shared app-owned UI only, or migrate stable pieces into shared packages.
- [ ] Retire `creative_pages/` implementations that still represent old route surfaces or mock-first prototypes.
- [ ] Replace re-export shims from `src/app/*` to `creative_components/*` with native `src/app` ownership where practical.
- [ ] Review the 78 exact duplicate groups from the runtime-source checklist and remove the low-risk duplicates first.
- [ ] Review same-filename drift and rename files where ownership or intent is unclear.
- [ ] Add or tighten source-boundary tests so new user-facing features do not regress into legacy folders.

## 3. Data Integrity And Runtime Backing

- [ ] Label every visible route as `backend`, `seeded`, `bridge`, `local-only`, or `mock`.
- [ ] Remove mock and fixture imports from every route that stays visible at launch.
- [ ] Disable degraded offline fallback for production routes unless there is an explicit policy for it.
- [ ] Verify `useCreativeData` and related read paths return real org-scoped data on every GA route.
- [ ] Verify every GA page has loading, empty, error, and unauthorized states against live backend responses.
- [ ] Verify post-mutation refresh or invalidation works for campaigns, creatives, assets, audiences, conversions, templates, and landing pages.

## 4. Known Route Families To Finish Or Hide

- [ ] Replace local fixture data on `src/app/pages/SwipeFilePage.tsx` or hide the route.
- [ ] Finish or hide `src/app/features/marketing-content/*`; its README still calls out feature-local mock data.
- [ ] Finish or hide `src/app/features/roadmap-creative/*`; it is still promoted prototype code.
- [ ] Keep `src/app/features/sales/*` hidden until migration pages stop being fixture-backed/internal.
- [ ] Review `Templates`, `Writers Room`, `Brand Themes`, `Decks`, `Lead Magnets`, `Color Pickers`, and `Color Lab` for production ownership versus lab status.
- [ ] Audit old `creative_pages/*` surfaces with obvious mock datasets and either delete them or keep them clearly internal.

## 5. Mutation Completeness

- [ ] Verify all GA create, edit, archive, delete, review, approve, publish, duplicate, and attach flows hit real backend endpoints.
- [ ] Verify optimistic writes roll back correctly on error.
- [ ] Verify success toasts only fire after confirmed success.
- [ ] Replace any silent mutation failure with explicit inline or toast error handling.
- [ ] Verify record deep links survive rename, archive, duplicate, and refresh flows.
- [ ] Verify audit log records are written for every important mutation class.

## 6. Browser-Only State And Placeholder UX

- [ ] Audit every `localStorage` and `sessionStorage` dependency under `src/app/`, `creative_components/`, and remaining active legacy pages.
- [ ] Keep browser persistence only for harmless UI preferences such as active panel, inspector expansion, or recent tab.
- [ ] Remove browser persistence for user content, business records, workflow state, or anything users expect to survive device/session changes.
- [ ] Replace remaining `alert()` flows with real UI feedback and failure handling.
- [ ] Verify refresh, new tab, logout/login, and device changes do not lose critical work on GA routes.

## 7. Landing Page Builder Completion

- [ ] Finish the open items in `LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md`.
- [ ] Verify tenant isolation for builder records, preview data, publish data, and domain records.
- [ ] Verify asset URLs work in draft, preview, and published contexts.
- [ ] Define final publish target and live page serving model.
- [ ] Add rollback or explicit republish support.
- [ ] Add backend-backed empty/loading/error states for builder project list, project load, templates, assets, and publish workflows.
- [ ] Prove save, reopen, duplicate, publish, unpublish, and live-view end to end in staging.

## 8. SaaS, Auth, Billing, And Tenant Safety

- [ ] Finish the open items in `PRODUCTION_SAAS_CHECKLIST.md`.
- [ ] Choose the single production checkout provider and disable the rest in production UI.
- [ ] Finalize plan pricing, entitlements, usage limits, downgrade behavior, and cancellation behavior.
- [ ] Verify signup, login, logout, reset-password, and verification flows from the production URL.
- [ ] Verify unpaid users are blocked from paid Creative access.
- [ ] Verify tenant A cannot read or mutate tenant B Creative data across all endpoints, not only overview reads.
- [ ] Verify admin, billing, publish, and destructive actions are role-gated.
- [ ] Add support/admin repair paths for broken billing state and broken Creative records.

## 9. Assets, Media, And File Handling

- [ ] Verify upload success, failure, retry, cancellation, and auth failure behavior.
- [ ] Verify asset previews and content routes honor tenant scoping.
- [ ] Verify delete and replace behavior for assets referenced by creatives, campaigns, templates, and landing pages.
- [ ] Verify file validation rules are consistent across builder, assets, creatives, and media flows.
- [ ] Verify orphaned or archived assets do not break downstream pages.

## 10. UX, Accessibility, And Responsive Hardening

- [ ] Run a page-by-page UX pass across all GA routes on desktop.
- [ ] Run a page-by-page UX pass across all GA routes on mobile.
- [ ] Verify dialogs, menus, command palette, tabs, builders, drawers, and sheets are keyboard-usable.
- [ ] Verify screen-reader labels for primary actions, search, filters, close buttons, and destructive actions.
- [ ] Verify forced-colors behavior on interactive and text-heavy pages.
- [ ] Verify reduced-motion behavior on animated surfaces.
- [ ] Verify long tables, cards, previews, and side panels do not overflow on narrow widths.
- [ ] Replace demo copy, placeholder examples, and fake metrics that are still user-facing.

## 11. Design-System And Shared UI Cleanup

- [ ] Confirm each page and component in the design-system checklists still belongs in Creative.
- [ ] Promote repeated stable UI patterns into shared packages only after API ownership is clear.
- [ ] Review whether app-owned components should migrate to `@wa-aas/ui` or other shared libraries.
- [ ] Complete visual parity review for tokenized CSS on desktop and mobile.
- [ ] Run at least one successful build or type-check after tokenization-related changes.

## 12. Observability, Analytics, And Supportability

- [ ] Add page-load and mutation failure logging for all GA workflows.
- [ ] Add analytics for route open, create, edit, submit for review, approve, publish, export, upload, and checkout/onboarding flows.
- [ ] Ensure analytics and telemetry do not leak tenant content.
- [ ] Add support-visible identifiers for campaigns, creatives, assets, landing-page projects, and publish jobs.
- [ ] Add operational metrics for builder publish jobs, upload failures, and backend mutation failures.

## 13. Test Coverage And Verification

- [ ] Expand route smoke coverage beyond the current GA lock where preview routes remain intentionally visible.
- [ ] Add one happy-path integration test per GA workflow.
- [ ] Add failure-path tests for unauthorized, validation-error, and backend-unavailable cases.
- [ ] Add tenant-isolation tests for every write path and every asset-content path.
- [ ] Add regression tests that prevent GA routes from importing mock data.
- [ ] Add focused tests for browser-persisted preference behavior where that persistence remains intentional.
- [ ] Run Creative type-check and focused test suites cleanly before release cut.

## 14. Manual Release Gates

- [ ] Complete an authenticated admin walkthrough of all GA routes.
- [ ] Complete a paid non-admin walkthrough of all GA routes.
- [ ] Complete an unpaid-user walkthrough and verify expected blocks.
- [ ] Complete a tenant-isolation walkthrough with at least two organizations.
- [ ] Verify every visible preview route either works acceptably or is removed before launch.
- [ ] Verify support can identify and repair common failure states without touching production data manually.

## Suggested Execution Order

- [ ] Phase 1: freeze GA scope and hide everything not truly ready.
- [ ] Phase 2: remove mock, seeded, and local-only behavior from remaining visible routes.
- [ ] Phase 3: finish backend-backed write flows, tenant safety, and landing-page builder gaps.
- [ ] Phase 4: finish SaaS billing, auth, permissions, and operational guardrails.
- [ ] Phase 5: harden UX, accessibility, observability, and shared-component cleanup.
- [ ] Phase 6: finish automated tests and manual release walkthroughs.
