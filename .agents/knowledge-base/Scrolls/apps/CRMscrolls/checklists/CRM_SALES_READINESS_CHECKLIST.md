# CRM Sales Readiness Checklist

Use this checklist to decide whether CRM has everything needed to sell with, not just whether the CRM route renders.

Review date: 2026-06-06

## Current Verdict

- [x] Backend Docker-backed CRM runtime has authenticated read/write proof in `CRM_RUNTIME_COMPLETION_CHECKLIST.md` and in the 2026-06-06 `quality:crm-e2e` backend/auth section below.
- [x] Core CRM selling records exist: contacts, companies, properties, locations, sources, offers, niches, accounts, lists, segments, tags, suppression, payment links, calendars, forms, automations, and documents.
- [x] Sales execution support exists in source: pipeline, campaigns, activity, sales overlays, cold outreach, sales resources, manager analytics, documents, payment links, lead magnets, and deck surfaces.
- [x] Sales-pipeline operator logic exists for routing, MEDDPICC, PANT, CLOSER, rep queues, review items, write plans, and telemetry.
- [x] Backend service-run script paths now point at the live `services/crm/*` packages instead of the stale `services/crm-tool/*` paths.
- [x] P2 sales-acceleration frontend surfaces now exist for enablement, battlecards, sequence analytics, buyer rooms, call ingestion, lead scoring, and manager coaching.
- [x] Frontend CRM runtime proof is current for the direct CRM route. Evidence: the 2026-07-25 record in `CRM_RUNTIME_COMPLETION_CHECKLIST.md` records `200` from `http://127.0.0.1:3002/crm/` and an authenticated Playwright Chromium render with live CRM counts. The production App Shell `/crm/` route remains a separate open issue and is not claimed here.
- Historical note, superseded by the 2026-07-25 runtime record: initial proof saw port `3000` owned by a shell proxy from another checkout and direct CRM port `3002` not listening. Follow-up focused-profile proof started listeners on `3000`, `4000`, and `3002`, but shell and direct CRM requests still timed out while CRM was compiling `/[[...path]]`; backend `8080` was not yet listening.
- [ ] CRM is not production-sell-ready until production provider, payment, DB, env, onboarding, browser, accessibility, and observability proof in `PRODUCTION_LAUNCH_CHECKLIST.md` is complete.

## Market Baseline

Current sales CRM best practice expects:

- A clean contact/company/deal data model with disciplined ownership and lifecycle stages.
- Pipeline stages tied to buyer movement, not just seller activity.
- Fast lead capture, routing, follow-up tasks, and source attribution.
- Forecasting with weighted pipeline, close probabilities, stale-deal inspection, and manager views.
- Sales automation with visible rules, review boundaries, and failure handling.
- Enablement content: scripts, decks, proposals, templates, contracts, payment links, and meeting assets.
- Reporting that connects campaigns, pipeline, revenue, activities, and rep/team performance.
- Production trust: secure auth, real data, provider/webhook proof, observability, rollback controls, and support runbooks.

External baseline sources checked:

- Salesforce sales pipeline management guide: https://www.salesforce.com/sales/pipeline/management/
- Salesforce forecasting best practices: https://help.salesforce.com/s/articleView?id=sf.forecasts3_best_practices.htm
- HubSpot lead management guide: https://blog.hubspot.com/sales/lead-management
- HubSpot deal pipeline setup docs: https://knowledge.hubspot.com/crm-deals/set-up-and-customize-your-deal-pipelines-and-deal-stages

## What We Have

- [x] Contact and company system of record with live create, update, and delete writes.
- [x] Offers, niches, sources, accounts, properties, locations, tags, lists, and segments for targeting and segmentation.
- [x] Payment links with live create, update, status, and delete writes.
- [x] Forms and calendars for lead capture and booking.
- [x] Documents, templates, public signing, and interaction recording.
- [x] Automations and workflow builder surfaces with live automation writes in extended CRM.
- [x] Pipeline, deal detail, campaigns, and activity as live derived workspaces.
- [x] Manager dashboard, manager analytics, AI review, notifications, integrations, and review queue infrastructure.
- [x] Sales-pipeline service artifacts: routed activities, rep queues, qualification updates, review items, CRM write plan, telemetry, quality report, and handoff.
- [x] CRM production scope explicitly gates risky or extended sales surfaces instead of silently exposing unfinished routes.

## P0: Sellable Production Blockers

- [ ] Pick and document the production payment provider, product IDs, webhook secrets, and callback URLs.
- [ ] Connect arbitrary CRM offer payment-link creation to provider-backed checkout URL generation.
- [ ] Verify paid/failed provider callbacks update CRM payment-link status, order state, billing records, and invoices.
- [ ] Apply CRM migrations to production-like Postgres and run `bun run db:crm:smoke`.
- [x] Prove `/backend/crm` serves live production-like Postgres data with seed/offline fallback disabled. Evidence: the 2026-07-25 record in `CRM_RUNTIME_COMPLETION_CHECKLIST.md` records an authenticated `200` with `contacts=3638`, `companies=12228`, `properties=759`, and `offers=107`, all 19 Docker CRM data families non-zero, and authenticated contact create/read/delete returning `200`.
- [x] Run `bun run quality:crm-e2e` without skips against the local stack. Evidence: the 2026-07-25 record in `CRM_RUNTIME_COMPLETION_CHECKLIST.md` records `PASS crm e2e readiness` with endpoint, service smoke, service command, Docker data, authenticated read, and authenticated create/read/delete checks; no quality skip flags were used.
- [ ] Run browser E2E for pricing -> cart/checkout -> provider handoff -> success -> onboarding.
- [ ] Verify production signup creates default organization/workspace access and lands CRM buyers in the CRM workspace.
- [ ] Verify production transactional email, email verification, password reset, and MFA paths.
- [ ] Set production CRM/app-shell URL env, cookie security, CSRF origins, CORS origins, DNS, TLS, reverse proxy, and health checks.
- [ ] Alert on checkout failures, webhook failures, order anomalies, onboarding failures, CRM mutation failures, provider auth failures, and review-queue application failures.

## P1: Sales Workflow Gaps

- [x] Decide whether first-class backend-owned deals/opportunities are required before launch; current launch path keeps deal records live-derived from offers, agreements, contacts, documents, and payment links. Evidence: `apps/crm-tool/src/features/crm-core/utils/sales-workflow.ts`, `apps/crm-tool/src/features/crm-core/pages/PipelinePage.tsx`, `bun --no-install --cwd apps/crm-tool check-types`.
- [x] If backend-owned deals are required, add live create/update/stage-change/close-lost/close-won writes and audit trails. Launch decision: not required before launch; backend-owned deal writes stay deferred until a dedicated deal/opportunity persistence model is selected. Evidence: `apps/crm-tool/src/features/crm-core/utils/sales-workflow.ts`, `apps/crm-tool/src/features/crm-core/utils/sales-workflow.test.ts`.
- [x] Add stage exit criteria and required fields for buyer movement: discovery, qualified, proposal, negotiation, contract, closed won, closed lost. Evidence: `stageExitCriteria` in `apps/crm-tool/src/features/crm-core/utils/sales-workflow.ts`; covered by `apps/crm-tool/src/features/crm-core/utils/sales-workflow.test.ts`.
- [x] Add stale-deal, missing-contact, missing-document, missing-next-step, missing-economic-buyer, and missing-close-date checks as first-class UI review queues. Evidence: `buildSalesReviewQueue` in `apps/crm-tool/src/features/crm-core/utils/sales-workflow.ts`, Pipeline `Review queues` panel, `bun test apps/crm-tool/src/features/crm-core/utils/sales-workflow.test.ts apps/crm-tool/src/features/crm-core/utils/data-flow-records.test.ts`.
- [x] Connect sales-pipeline service-run output to the CRM UI review queue with visible approval/apply status. Evidence: Pipeline `Sales service-run output` panel reads backend CRM review queue/recent service-run data, filters `sales-pipeline` output, shows review-required/applied/running/failed counts, and exposes approve/request-changes/reject actions through `applyCrmReviewAction`; covered by `apps/crm-tool/src/features/crm-core/utils/sales-service-run-review.test.ts`, `bun test apps/crm-tool/src/features/crm-core/utils/sales-service-run-review.test.ts apps/crm-tool/src/features/crm-core/utils/sales-workflow.test.ts apps/crm-tool/src/features/crm-core/utils/data-flow-records.test.ts`, and `bun --no-install --cwd apps/crm-tool check-types`.
- [x] Add rep task queues for follow-up, meetings, proposal send, contract review, payment-link follow-up, and renewal follow-up. Evidence (2026-08-01): six deal-derived queues in `apps/crm-app/src/features/crm-core/utils/sales-workflow.ts` are wired into `PipelinePage.tsx`; focused sales tests passed 27/27 with 150 assertions and `bun run --cwd apps/crm-app check-types` passed.
- [x] Add forecast views for weighted pipeline, commit/best-case/pipeline categories, close-date changes, and manager rollups. Evidence (2026-08-01): weighted/category/manager projections are wired, backend deal updates atomically preserve JSON and append close-date history, focused frontend regressions/typecheck passed, and `PostgresCrmEntityWriteRepositoryTest` completed `BUILD SUCCESSFUL` in 2m32s.
- [x] Add saved views and bulk actions for high-volume selling lists. Evidence (2026-08-01): backend saved views pair with metadata-preserving bulk updates capped at four concurrent requests, explicit partial results, failed-selection retention, and forced refetch; DTO-to-request regressions passed and independent QA accepted the row.
- [x] Add source-to-revenue attribution views tying forms, campaigns, lists, payment links, and won deals together. Evidence (2026-08-01): typed Kotlin/TS form/list refs use exact backend relation keys, payment/won-deal entities are globally deduplicated, focused regressions/typecheck passed, and `PostgresCrmFrontendRepositoryTest` completed `BUILD SUCCESSFUL` in 2m31s.
- [ ] Add CRM browser smoke coverage for representative desktop and mobile sales flows.
- [ ] Verify keyboard, focus, reduced-motion, forced-colors, and mobile behavior across pipeline, payment links, forms, calendars, and documents.

Stop note on 2026-06-06: implementation work was intentionally stopped at user request. Proven this pass: sales-pipeline service-run output is visible from the Pipeline route with approval/apply status and review actions; focused unit tests passed; CRM type check passed. `bun --no-install --cwd apps/crm-tool/src/app test:readiness` was also run, but it failed because existing `crm-token-usage.test.ts` timed out at Bun's 5000ms test limit while the other readiness tests passed. Remaining P1 gaps stay open above.

## P2: Sales Acceleration

- [ ] Promote content/enablement surfaces into production when ready: decks, lead magnets, scripts/training, cold outreach, and sales resources.
- [x] Add competitive battlecards and objection handling into sales resources for the active ICPs.
- [x] Add sequence performance analytics for outbound and nurture automations.
- [x] Add buyer-room or shared proposal tracking if sales motions need multi-stakeholder collaboration.
- [x] Add call/meeting summary ingestion into activity and sales-pipeline qualification updates.
- [x] Add lead scoring based on form engagement, source, fit, activity, enrichment, and buying intent.
- [x] Add manager coaching views for pipeline inspection, next-step quality, and forecast hygiene.

### P2 Evidence

- `apps/crm-tool/crm_pages/SalesResourcesPage.tsx` now exposes a Sales Acceleration Workspace with enablement assets, active-ICP battlecards, objection responses, outbound/nurture sequence metrics, buyer-room tracking, call-ingestion review items, and lead-score signal weights.
- `apps/crm-tool/crm_pages/SalesPipelinePage.tsx` now shows deal-level acceleration signals: lead-score components for form/source/fit/activity/intent, shared proposal-room gaps, and call/meeting summaries that feed qualification updates.
- `apps/crm-tool/crm_pages/SalesManagementOverviewPage.tsx` now includes a Coaching tab for pipeline inspection, next-step quality, forecast hygiene, and manager coaching notes.
- `apps/crm-tool/src/features/crm-core/utils/sales-workflow.ts` now narrows custom-field text with a type predicate so the CRM type gate passes.
- Verification on 2026-06-06: `bun run --cwd apps/crm-tool check-types` passed.
- Verification on 2026-06-06 after stopping promotion work: `bun test apps/crm-tool/src/app/crm-production-scope.test.ts apps/crm-tool/src/app/crm-route-manifest.test.ts` passed with 10 tests and 458 assertions.

### P2 Abandoned Goal State

- Promotion work was abandoned on 2026-06-06 per user request.
- The production-promotion item remains open because `PRODUCTION_LAUNCH_CHECKLIST.md` still gates provider, payment, DB, env, onboarding, browser, accessibility, and observability proof.
- `sales/resources` remains a deferred sales overlay route and currently redirects to canonical CRM documents in `apps/crm-tool/src/app/crm-route-manifest.ts`; direct lazy-route promotion was not retained because loading `apps/crm-tool/crm_pages/SalesResourcesPage.tsx` from the route manifest failed module resolution for `@wa-aas/workspace-ui/LegacyWorkspaceLayout`.
- Current verified state: sales-acceleration UI source exists and type-checks, production-scope enforcement remains intact, and promotion into GA/runtime navigation is not complete.

## Verification Commands

Run these before marking production sales readiness complete:

```bash
bun run --cwd apps/crm-tool test:readiness
bun run quality:crm-launch
bun run quality:crm-e2e
bun run db:crm:smoke
```

For service-level sales pipeline proof:

```bash
node services/crm/sales-pipeline/scripts/smoke-test.js
node services/crm/data-pipeline/scripts/smoke-test.js
node services/crm/external-api-handler/scripts/smoke-test.js
```

## Evidence 2026-06-06

- [x] `bun run --cwd apps/crm-tool test:readiness` passed: 59 tests, 0 failures.
- [x] `node services/crm/sales-pipeline/scripts/smoke-test.js` passed.
- [x] `node services/crm/data-pipeline/scripts/smoke-test.js` passed.
- [x] `node services/crm/external-api-handler/scripts/smoke-test.js` passed.
- [x] `bun run quality:crm-e2e` passed backend endpoint checks after backend startup: `/backend/profile`, `/backend/session/check`, `/backend/crm/review-queue`, `/backend/service-runs/status`, and `/backend/service-runs/outcomes` returned expected unauthenticated `401`.
- [x] `bun run quality:crm-e2e` passed CRM service smoke checks, CRM service command checks, Docker CRM row-count checks, and authenticated CRM read/write smoke.
- [x] Authenticated CRM smoke returned `login: 200`, `session-check: 200`, `crm-live-read: 200` with contacts, companies, properties, and offers, then created, read, and deleted a contact.
- Historical 2026-06-06 result, superseded by the 2026-07-25 proof record: `bun run quality:crm-e2e` did not pass fully because frontend checks failed; shell root and `/crm` on `127.0.0.1:3000` timed out, and direct CRM `127.0.0.1:3002/crm/` was not listening.
- Historical 2026-06-06 result, superseded by the 2026-07-25 proof record: `bun run quality:crm-e2e-stack` did not pass fully because the frontend readiness window expired before shell and CRM routes became usable; backend became healthy after the wrapper timed out.
- Historical 2026-06-06 stop note, superseded by the 2026-07-25 proof record: follow-up loading investigation was abandoned per user request on 2026-06-06 at 12:28:35-04:00. Latest focused-profile evidence before stopping: `bun run dev:crm -- --skip-build` started the App Shell proxy on `3000`, App Shell Next on `4000`, and direct CRM Next on `3002`; requests to `/`, `/crm`, and direct `/crm/` timed out after 8 seconds; the CRM dev log showed `Compiling /[[...path]] ...`; backend `8080` was not listening yet. Focused-profile processes were stopped, and ports `3000`, `3002`, `4000`, and `8080` were clear afterward.
- [ ] Local env note remains: `apps/crm-tool/.env.local` is missing; the gate recommends setting `CRM_DEV_BACKEND_TARGET` if not inherited elsewhere.

## Linked Artifacts

- Runtime proof: `apps/crm-tool/scrolls/checklists/CRM_RUNTIME_COMPLETION_CHECKLIST.md`
- Production launch blockers: `apps/crm-tool/scrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md`
- Quality gates: `apps/crm-tool/scrolls/checklists/QUALITY_GATES.md`
- Production scope: `apps/crm-tool/scrolls/readiness/PRODUCTION_SCOPE.md`
- Sales merge history: `apps/crm-tool/scrolls/analysis/sales-merge-plan.md`
