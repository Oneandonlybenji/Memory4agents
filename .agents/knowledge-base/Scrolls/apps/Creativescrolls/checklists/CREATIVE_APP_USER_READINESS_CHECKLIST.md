# Creative App User Readiness Checklist

Status date: 2026-06-02

Scope: make the Creative app safe and usable for real users across routes, components, data flows, mutations, permissions, and operational behavior.

This checklist is broader than the existing production SaaS and landing-page-builder checklists. It focuses on what must be true for users to reliably use the app page by page, not just what must exist for deployment.

## Current Source Snapshot

- GA routes currently locked by test: 15 routes in `src/app/creative-ga-route-smoke.test.ts`.
- Preview-route markers in `src/app/route-registry.ts`: 41.
- Hidden-route markers in `src/app/route-registry.ts`: 29.
- The app still has parallel structures under `creative_pages/`, `creative_components/`, and `src/app/`.
- Several promoted features are still explicitly fixture-backed, mock-backed, local-state-backed, or preview-only.

## 1. Launch Scope And Route Ownership

- [ ] Decide whether the goal is:
  - only the 15 GA routes,
  - all visible preview routes,
  - or every route in the registry.
- [ ] Freeze the user-visible launch scope in `src/app/route-registry.ts`.
- [ ] Hide or remove any route that is still mock-backed, local-only, or internal.
- [ ] Confirm every visible route has a single owning source under `src/app/` rather than split ownership with `creative_pages/` or `creative_components/`.
- [ ] Audit every route in `creative_components/routes.tsx` against `src/app/route-registry.ts` and remove stale bridges.
- [ ] Document which preview routes stay intentionally user-facing and why.

## 2. Legacy Source Cleanup

- [ ] Inventory what in `creative_pages/` is still actively routed, imported, or relied on by users.
- [ ] Inventory what in `creative_components/` is still core UI versus legacy carry-over.
- [ ] Move or retire any user-facing logic still living outside `src/app/`.
- [ ] Remove duplicate page implementations where both a legacy and a native version exist.
- [ ] Add a source-boundary rule so new user-facing pages do not regress into the legacy folders.

## 3. Data Source Integrity

- [ ] For every visible route, label its data mode as:
  - backend,
  - seeded/offline,
  - local browser state,
  - or mock fixture.
- [ ] Eliminate mock or fixture data from all routes intended for end users.
- [ ] Disable offline fallback in production unless there is an explicit degraded-mode policy.
- [ ] Verify `useCreativeData` returns real org-scoped data for all GA pages.
- [ ] Verify every page that uses `useCreativeData` handles loading, error, and empty states without breaking layout.
- [ ] Verify realtime invalidation works after writes where users expect immediate UI refresh.

## 4. Known Source-Backed Gaps To Finish

- [ ] Replace local fixture data on `Swipe File` in `src/app/pages/SwipeFilePage.tsx`.
- [ ] Finish or hide `marketing-content` preview routes; `src/app/features/marketing-content/README.md` states they remain feature-local and mock-backed.
- [ ] Finish or hide `sales` migration routes; multiple sales pages explicitly state they are fixture-backed migration surfaces.
- [ ] Review `roadmap-creative` promoted routes and either connect them to Creative runtime data or remove them from user-facing navigation.
- [ ] Review `assets`, `creatives`, and related list logic for remaining dependence on `mock-*` types and state helpers.
- [ ] Review `data/mock-*.ts` usage and remove user-facing imports for any route meant to be production-ready.

## 5. Mutation And Workflow Completeness

- [ ] Verify every user mutation has a real backend path:
  - create,
  - edit,
  - archive,
  - review,
  - approve,
  - publish,
  - attach,
  - delete.
- [ ] Verify optimistic updates roll back correctly on request failure.
- [ ] Verify toast success messages only fire after confirmed success.
- [ ] Verify mutation errors are surfaced with actionable UI, not silent failure.
- [ ] Verify record deep links still resolve after create, rename, archive, and refresh.
- [ ] Verify audit entries are written for every important mutation class.

## 6. Browser-Only State To Remove Or Intentionally Keep

- [ ] Audit every `localStorage` dependency in `src/app/`.
- [ ] Keep browser persistence only for harmless UI preferences like panel state or recent tabs.
- [ ] Remove browser-only persistence for user content, business records, or workflow-critical state.
- [ ] Remove `alert()`-based user flows; source still contains at least one in landing-page builder quick actions.
- [ ] Verify refresh, new tab, logout/login, and device change do not lose critical work unexpectedly.

## 7. Page-Level UX Hardening

- [ ] Verify every visible page has explicit:
  - loading state,
  - empty state,
  - error state,
  - no-permission state.
- [ ] Verify mobile layout for all GA routes.
- [ ] Verify desktop layout for all GA routes.
- [ ] Verify keyboard navigation for dialogs, sheets, menus, command palettes, tabs, and builders.
- [ ] Verify screen-reader labels on primary actions, filters, and mutation controls.
- [ ] Verify destructive actions use confirmation where needed.
- [ ] Verify long data tables and cards do not overflow or collapse on narrow widths.
- [ ] Verify route-to-route navigation preserves enough context without trapping stale state.

## 8. Permissions And Tenant Safety

- [ ] Verify unauthenticated users cannot access Creative routes.
- [ ] Verify unpaid users cannot access paid Creative routes.
- [ ] Verify tenant A cannot read tenant B records on every Creative endpoint, not just dashboard reads.
- [ ] Verify publish, billing-adjacent, and admin actions are role-gated.
- [ ] Verify hidden and direct-link-only routes are blocked or intentionally allowed.
- [ ] Verify uploads and asset content routes require the right tenant session.

## 9. Assets, Media, And File Handling

- [ ] Verify upload success, failure, retry, and cancellation behavior.
- [ ] Verify asset previews resolve with valid auth and tenant scoping.
- [ ] Verify orphaned or archived assets do not break downstream pages.
- [ ] Verify attachment rules between campaigns, creatives, and landing pages.
- [ ] Verify file-type, size, and validation errors are consistent across flows.
- [ ] Verify deleted or replaced assets do not leave broken published references.

## 10. Landing Page Builder Specific Completion

- [ ] Finish the remaining items in `LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md`.
- [ ] Remove remaining builder reliance on browser-only persistence where it affects user work.
- [ ] Replace any remaining placeholder preview/export behavior with backend-backed flows.
- [ ] Verify builder save, reopen, duplicate, publish, unpublish, and domain flows end to end.
- [ ] Verify published assets and domains behave correctly for authenticated editors and public viewers.

## 11. Observability And Supportability

- [ ] Add page-level error logging for failed route loads and failed mutations.
- [ ] Add analytics for primary user flows:
  - route open,
  - create,
  - edit,
  - submit for review,
  - approve,
  - publish,
  - export,
  - upload.
- [ ] Add support-visible identifiers for campaigns, creatives, assets, and builder projects.
- [ ] Add a support/admin path to inspect and repair broken user state.
- [ ] Verify telemetry does not leak tenant content.

## 12. Test Coverage To Add Before Declaring “All Pages Work”

- [ ] Add route smoke tests for every visible route, not just the GA subset.
- [ ] Add one happy-path integration test per GA workflow:
  - dashboard load,
  - campaign create,
  - audience create,
  - creative review flow,
  - asset create,
  - reporting load,
  - conversion update,
  - template browse,
  - landing page builder save/publish.
- [ ] Add failure-path tests for backend unavailable, unauthorized, and validation-error cases.
- [ ] Add tenant-isolation tests for every write and asset-content endpoint.
- [ ] Add browser-refresh tests for pages with local UI persistence.
- [ ] Add regression tests that prevent GA routes from reintroducing mock data imports.

## 13. Release Verification Pass

- [ ] Run focused `bun test` for the creative app and fix failures.
- [ ] Run `check-types` for `apps/creative-app/src/app`.
- [ ] Run a full authenticated manual walkthrough of all GA routes.
- [ ] Run a second walkthrough as a non-admin paid user.
- [ ] Run a third walkthrough as an unpaid user and confirm expected blocks.
- [ ] Verify all visible preview routes either work acceptably or are removed before release.

## Recommended Execution Order

- [ ] First: decide route scope and hide anything not truly ready.
- [ ] Second: remove mock and browser-only dependencies from user-facing routes.
- [ ] Third: complete write flows and tenant-safe backend verification.
- [ ] Fourth: harden UX states, accessibility, and responsive behavior.
- [ ] Fifth: add route and workflow tests, then do manual release walkthroughs.
