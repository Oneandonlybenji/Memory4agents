# CRM Sales Leaderboard Gap Report

**Date:** 2026-06-22
**Scope:** Sales leaderboard requirements vs. the current CRM app, focused on `apps/crm-app`, CRM frontend contracts, and the chat-gateway CRM backend routes.
**Method:** External product research plus static repo review. This is not browser or live-DB proof.

**Implementation update, 2026-06-22:** This report's initial gap findings have since been partially closed. The canonical execution tracker is `apps/crm-app/scrolls/checklists/crm-sales-leaderboard-implementation-checklist-2026-06-22.md`. Current proof now exists for a backend-owned leaderboard API, quota/snapshot tables, authenticated read/write paths, local DB readback, frontend drilldown and page-state source tests, backend ranking-mode/quota/tie-breaker/period/no-quota tests, backend audit/filter/payout metadata tests, controller endpoint source-contract tests, and desktop/mobile browser screenshots. Source implementation now also adds server-owned snapshot `reviewAudit` metadata and payout-alignment metadata in `PostgresCrmEntityWriteRepository.kt`. The latest focused backend proof passed with `./gradlew --project-cache-dir /tmp/wa-aas-chat-gateway-project-cache-sales-leaderboard-test --no-daemon --no-build-cache --console=plain --warning-mode=all -Dkotlin.compiler.execution.strategy=in-process :test --tests chat.gateway.integrations.airtable.frontend.CrmFrontendReadServiceTest --tests chat.gateway.integrations.airtable.frontend.PostgresCrmEntityWriteRepositoryTest --tests chat.gateway.integrations.airtable.frontend.AirtableCrmFrontendResourceControllerTest` (`BUILD SUCCESSFUL in 42s`). Latest focused frontend proof passed with `bun test apps/crm-app/src/features/crm-core/pages/SalesLeaderboardPage.test.ts apps/crm-app/src/features/crm-core/api.test.ts` (`8 pass`, `55 expect()` calls). Remaining gaps are workflow runtime breadth, leaderboard-specific RBAC and public/personal visibility semantics, and public-screen presentation controls.

---

## 1. What a production sales leaderboard needs

External CRM/gamification guidance is consistent on the core requirements:

- **CRM-synced, low-latency data:** Salesforce recommends connecting the leaderboard to CRM and adjacent data sources so stats update in real time and reps do not re-enter numbers manually. G2's sales gamification category also treats CRM/data-system integration as a qualifying requirement.
- **Fair rank metrics:** Outreach's pipeline dashboard ranks reps in a user rollup by quota attainment. Current leaderboard guidance recommends quota attainment as the fair default when territories differ, then layering in controllable activities and progress metrics.
- **Outcome plus behavior metrics:** A useful board should mix lagging outcomes such as closed-won revenue, quota attainment, win rate, average deal size, and cycle length with leading inputs such as meetings booked, pipeline created, stage movement, and activity quality.
- **Progress and reset mechanics:** Good leaderboards include weekly/monthly/quarterly windows, most-improved views, team views, and coaching signals so the board does not only reward the same top performers.
- **Trust and payout alignment:** The number a rep competes on should match the number managers and compensation use, or the board becomes a visible source of disputes.
- **Private/public presentation controls:** A leaderboard can be public, private, team-level, manager-only, or rep-personal depending on culture and performance-management risk.

Sources:

- Salesforce, [Learn How to Use a Sales Leaderboard](https://www.salesforce.com/blog/sales/sales-leaderboard/)
- G2, [Best Sales Gamification Software](https://www.g2.com/categories/sales-gamification)
- Outreach, [Pipeline Dashboard Metrics Overview](https://support.outreach.io/support/solutions/articles/159000426081-pipeline-dashboard-metrics-overview)
- Visdum, [Sales Leaderboards in 2026](https://visdum.com/blog/keep-your-sales-team-motivated-with-a-leaderboard)
- SalesScreen, [Sales Performance Metrics](https://www.salesscreen.com/blog/sales-performance-metrics)
- CaptivateIQ, [Sales Performance Metrics](https://www.captivateiq.com/blog/sales-performance-metrics)

---

## 2. Current CRM evidence

| Area | Current evidence | Read |
|---|---|---|
| Leaderboard math | `SalesLeaderboardEntry`, `SalesManagerRankingRollup`, and `SalesRankingSystem` exist in `apps/crm-app/src/features/crm-core/utils/sales-workflow.ts:61-107`. | Partial foundation exists. |
| Ranking algorithm | `buildSalesLeaderboard` ranks owners by a composite of win rate, weighted pipeline coverage, relationship evidence, hygiene pressure, and open-deal count (`sales-workflow.ts:339-408`). | Useful but not production-complete. |
| Manager rollups | `buildSalesManagerRankingRollups` groups leaderboard entries by manager (`sales-workflow.ts:411-429`). | Available as helper logic. |
| Pipeline page | Pipeline computes `buildManagerForecastRollups`, not `buildSalesLeaderboard` (`PipelinePage.tsx:600-603`), and renders a section titled "Manager rollups" that is actually "by rep owner" (`PipelinePage.tsx:1414-1431`). | Pipeline has owner forecast cards, not a leaderboard. |
| Salesperson detail | `LiveSalespersonDetailPage` is a live owner deal rollup until a dedicated team-performance DTO exists (`live-sales-records.tsx:147-182`). | No leaderboard rank, quota, history, or progress view. |
| Manager detail | `LiveManagerDetailPage` uses all high-intent contacts and all open deals, not a manager-scoped leaderboard (`live-sales-records.tsx:206-254`). | Manager route is not a real manager leaderboard drilldown. |
| Workflow builder | Sales leaderboard, close-probability, and manager-rollup workflow nodes exist (`WorkflowBuilder/config.ts:203-205`). | Workflow palette support exists. |
| Workflow lifecycle | Sales leaderboard lifecycle events are present but marked `status: "planned"` (`WorkflowBuilder/config.ts:818-820`). | No implemented runtime event guarantee. |
| Frontend query contract | Query keys include deals, pipeline, forecast, events, and service runs, but no leaderboard key (`query-keys.ts:1-55`). | No dedicated frontend data product. |
| Backend routes | Backend exposes `/backend/crm/deals`, `/pipeline/board`, and `/forecast` (`AirtableCrmFrontendResourceController.kt:414-545`). | No `/backend/crm/sales/leaderboard` endpoint. |
| Forecast schema | `V171__add_crm_pipeline_forecasting.sql` adds pipeline definitions, stage history, forecast periods, and forecast snapshots. | Good forecast base, but no quota/leaderboard snapshot model. |
| Salesperson model | `CrmSalespersonRecord` has optional quota, achieved, quotaAttainment, rank, and performance fields in `apps/crm-app/src/features/sales-records/models/records.ts`. | Shape exists, but not wired to live DTO/API. |

---

## 3. Gap Assessment

### P0 - Required before calling this a real sales leaderboard

| Gap | Why it matters | Evidence |
|---|---|---|
| Dedicated leaderboard API and DTO | The frontend should not recompute the official leaderboard differently from backend/reporting/compensation. | No query key in `query-keys.ts:1-55`; backend routes stop at deals, pipeline board, and forecast. |
| Quota and period model | Fair leaderboards need quota attainment and period windows. Raw pipeline value rewards territory and timing. | Current ranking has no quota fields in `SalesLeaderboardEntry`; schema review found forecast periods but no sales quota/target table. |
| Team/manager membership source | A manager leaderboard needs reliable manager/team assignment, not inferred custom fields on deals. | `managerForDeal` infers from deal custom fields; `LiveManagerDetailPage` does not filter by `managerId`. |
| Official leaderboard route/page | Reps and managers need a first-class page with filters, ranks, and drilldowns. | Route manifest has manager/salesperson detail routes, but no leaderboard route. |
| Backend-owned metric calculation | The official score should be server-side, scoped by org/workspace, auditable, and reusable by UI, workflows, and reports. | `buildSalesLeaderboard` is frontend utility logic only. |
| Window/reset support | Weekly/monthly/quarterly resets keep the board useful and prevent one period from dominating. | Workflow node has `windowDays`, but the actual helper uses the full provided deal list with no period filtering. |
| Quota-attainment rank mode | Industry guidance points to quota attainment as the fairest default for mixed territories. | Current formula ranks by composite performance and weighted pipeline, not quota attainment. |
| Live-data proof | The board must be proven against the actual backend and database. | This report is static review only; no browser or DB proof was run. |

### P1 - Needed for a trustworthy manager/revenue-ops board

| Gap | Why it matters | Evidence |
|---|---|---|
| Historical snapshots | Most-improved, trend, audit, and payout reconciliation need immutable snapshots. | Forecast snapshots exist, but no leaderboard snapshot table was found. |
| Activity quality metrics | Calls/emails/meetings should be useful inputs, but easy to game without quality checks. | Existing rank logic uses deal refs and hygiene, not meeting booking, activity quality, or conversion by activity. |
| Most-improved and middle-of-pack views | Keeps more reps engaged and reduces leaderboard risk. | Current `SalesLeaderboardEntry` has no previous rank, rank delta, improvement score, or period comparison. |
| Compensation/payout alignment | Reps need to trust that ranking matches how attainment and prizes are paid. | No reward, contest, payout, SPIFF, or compensation linkage found. |
| Presentation controls | Public TV mode, manager-only mode, team mode, and personal mode need different exposure. | Current code has no public/private leaderboard setting. |
| Drilldown explainability | Reps need to see which actions move their rank. | `scoreDealCloseProbability` has factor explanations, but leaderboard score does not expose factor breakdowns. |
| RBAC policy by role | Reps should not necessarily see every peer's detail. Managers need scoped team visibility. | Existing CRM read access is route-level; no leaderboard-specific access decision was found. |

### P2 - Useful once the core is trusted

| Gap | Why it matters |
|---|---|
| Badges, points, and rewards | Turns the board into gamification rather than just ranking. |
| Alerts and recognition events | Daily kickoff messages, milestone alerts, and rank-change notifications improve behavior feedback. |
| Contest builder | SPIFFs and short contests need their own rules, periods, eligibility, and audit. |
| TV/mobile-optimized display | Remote and office teams need different presentation surfaces. |
| Export/share/reporting | Managers will need weekly scorecards and board snapshots. |

---

## 4. Recommended implementation path

1. **Define the server contract first.**
   - Add `CrmSalesLeaderboardEntryDTO`, `CrmSalesLeaderboardSnapshotDTO`, and filters for period, team, manager, owner, ranking mode, and visibility.
   - Add a frontend query key like `crmQueryKeys.salesLeaderboard(filters)`.
   - Add `/backend/crm/sales/leaderboard` and `/backend/crm/sales/leaderboard/snapshots`.

2. **Add the minimum data model.**
   - `crm_sales_quota_periods`: period type, start/end, status.
   - `crm_sales_quotas`: rep/team quota targets by period and currency.
   - `crm_sales_leaderboard_snapshots`: immutable calculated results and formula version.
   - Optional later: `crm_sales_contests`, `crm_sales_rewards`, `crm_sales_badges`.

3. **Promote score calculation to backend-owned logic.**
   - Start with quota attainment as default rank mode.
   - Support alternate modes: closed-won revenue, weighted pipeline, pipeline created, meetings booked, win rate, most improved, balanced.
   - Return factor explanations and `rankDelta` so the UI can explain rank movement.

4. **Build the CRM route and page.**
   - Add `/crm/sales/leaderboard` or `/crm/leaderboard`.
   - Include period/team/manager filters, rank table, top movers, most improved, team rollup, and a "how score is calculated" detail drawer.
   - Link salesperson and manager detail routes to scoped leaderboard drilldowns.

5. **Wire workflows after the API is official.**
   - Make `crm.sales.leaderboard.rank` call the backend leaderboard service.
   - Emit `sales.leaderboard.ranked`, `sales.close_probability.scored`, and `sales.manager_rollup.updated` as implemented events only after runtime proof.

6. **Prove it.**
   - Backend unit tests for quota math, period filters, tie-breaks, visibility, and snapshot immutability.
   - Frontend tests for filters, empty states, rank explanation, and drilldowns.
   - Browser proof against live CRM data.
   - DB readback proving quotas, snapshots, and leaderboard rows match the rendered UI.

---

## 5. Status summary

| Requirement | Current status |
|---|---|
| CRM deal data | Present |
| Pipeline forecast data | Present |
| Leaderboard helper math | Backend-owned leaderboard calculation now exists; original frontend-local helper remains as a foundation. |
| Workflow palette node | Present |
| Workflow runtime events | Snapshot creation emits `sales.leaderboard.ranked`; broader workflow execution remains open. |
| Dedicated leaderboard API | Implemented and authenticated read proof captured. |
| Dedicated leaderboard page | Implemented at `/crm/sales/leaderboard` with desktop/mobile screenshot proof. |
| Quota/attainment model | Implemented with `crm_sales_quota_periods` and `crm_sales_quotas`. |
| Period reset/window model | Implemented for leaderboard read filters across week/month/quarter/year/custom/all-time. |
| Most-improved/progress view | Implemented through latest-snapshot rank deltas and top movers; deeper trend history remains open. |
| Snapshot/audit history | Implemented with `crm_sales_leaderboard_snapshots`; immutability/controller tests remain open. |
| Rewards/badges/contest model | Missing |
| Manager-scoped leaderboard drilldown | Missing |
| Browser/DB proof | Present locally; see the checklist evidence log for commands and artifact paths. |

**Bottom line:** The core CRM sales leaderboard has been promoted into a backend-owned, quota-aware, period-scoped API with a dedicated CRM route and local DB/browser proof. It is not fully product-complete until workflow runtime execution, leaderboard-scoped RBAC, drilldowns, payout alignment, and broader automated tests are closed.
