<!-- Hallmark · pre-emit critique: P4 H4 E5 S5 R5 V4 -->

# CRM Pipeline Product Review — 2026-07-17

## Decision

Keep the current board, table, forecast, validation, and review foundations, but
make **pipeline truth and the rep's next action** the next release theme. The
surface is functionally ambitious: it supports optimistic stage movement,
keyboard movement, exit criteria, hygiene queues, forecast rollups, saved
views, and operational review. It currently spreads those capabilities across
one 1,442-line page without a clear primary role.

The first improvement batch should fix two correctness bugs before changing the
visual design:

1. `prospecting` is treated as a separate UI stage even though the canonical
   contract treats it as an alias of `discovery`, so the rendered pipeline shows
   two columns and two filter options named **Discovery**.
2. Forecast distributions remove `closed_lost` deals but retain `closed_won`
   deals, allowing closed revenue to appear in open month, quarter, and stage
   distributions.

After those fixes, make the board a seller workspace, make the forecast a
manager workspace, and move service-run review into an operations/review area.

Implementation record:

- [CRM Pipeline Improvement Implementation Checklist](../../apps/CRMscrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md)

## Evidence and scope

- Canonical route: `/crm/pipeline`; the route is GA in the CRM production scope.
- Owning page: `apps/crm-app/src/features/crm-core/pages/PipelinePage.tsx`.
- Runtime: direct CRM app from this checkout at
  `http://127.0.0.1:3302/crm/pipeline?dataSource=lab-seed`.
- Viewports: desktop 1440 × 1000 and mobile 390 × 844, in light and dark themes.
- States: populated seed-data state inspected in the browser; loading, error,
  blocked movement, write guards, and async feedback reviewed from source.
- The already-running App Shell at port 3000 was excluded from visual proof
  because its `/workspace` bind mount pointed at another checkout.
- The unauthenticated live-data path reached the route but the CRM bootstrap
  failed. The documented development-only offline/lab-data flags were used for
  visual inspection; no live-write claim is made.
- No Core Web Vitals trace was captured because the required Chrome DevTools
  connector was unavailable. Cold development compilation is not used as a
  production-performance score.

Screenshots:

- [Desktop, light](../../../output/playwright/page-2026-07-17T12-11-08-772Z.png)
- [Desktop, dark](../../../output/playwright/crm-pipeline-dark-wide-2026-07-17.png)
- [Mobile, light](../../../output/playwright/crm-pipeline-narrow-2026-07-17.png)
- [Browser console evidence](../../../output/playwright/console-2026-07-17T12-04-27-763Z.log)

## What the pipeline does today

The page combines five jobs:

1. **Seller execution:** drag/drop or select-and-move deal stages with an
   optimistic update, rollback, backend refresh, and stage-entry validation.
2. **Pipeline inspection:** board and table views, search, nine filters, local
   saved views, stage totals, value, weighted value, age, staleness, owner,
   close date, source, and next-step context.
3. **Forecasting:** category, owner, stage, month, and quarter distributions;
   accuracy, conversion, and probability-calibration panels from the backend.
4. **Hygiene and management:** review queues, per-owner rollups, and an
   explainable probability estimate based on relationship and activity data.
5. **Operations:** backend sales service-run review, approval, change-request,
   rejection, and recent-run state.

The data model also distinguishes backend-owned deals from derived records.
Derived records remain read-only until promoted, while backend-owned deals can
use the transition endpoint. That boundary is good and should remain explicit.

## Scorecard

| Lens | Score | Assessment |
| --- | ---: | --- |
| Data and forecast truth | 4/10 | Duplicate canonical/legacy stages and closed-won inclusion can misstate the board and forecast. Filters also have inconsistent scope across panels. |
| UX and task success | 5/10 | The board, table, forecast, keyboard movement, and guards are useful. Deal drill-down is missing from the main cards/table, blocked moves are a dead end, and seller, manager, and operator jobs compete on one long page. |
| Copy | 6/10 | Most labels are specific, but “exit criteria covered” claims evidence that was not checked, raw forecast values such as `pipeline` leak into controls, and “Model probability” overstates a local heuristic. |
| Visual design | 6/10 | Tokens, light/dark themes, spacing, and responsive shell behavior are coherent. Repeated bordered cards flatten hierarchy, and the narrow tab row clips Forecast. |
| States and accessibility | 5/10 | Loading, fatal error, write guards, non-drag movement, and rollback exist. Tabs lack tab semantics; movement status is not announced; the validation sheet blocks Escape and offers no path to fix evidence. |
| Performance | Not scored | No DevTools trace was available. The route eagerly mounts a large page and the browser observed many unrelated/background requests, so query and rendering scope deserve a measured follow-up. |

**Overall: 5/10.** The capability set is strong; correctness, hierarchy, and
task completion need to catch up.

## Prioritized findings

| # | Severity | Finding | Impact | Effort | Recommended fix |
| ---: | --- | --- | --- | --- | --- |
| 1 | P0 bug | The UI stage map contains both `discovery` and legacy `prospecting`, but the canonical contract normalizes `prospecting` to `discovery`. Both render as “Discovery.” | Reps see duplicate columns and filter options, and totals/moves can target an obsolete stage identity. | M | Build UI stage order from `CRM_PIPELINE_STAGE_KEYS`, normalize incoming legacy values before grouping, and migrate or alias persisted `prospecting` records. Add a regression test that labels and keys are unique. |
| 2 | P0 bug | `buildForecastDistribution` excludes only `closed_lost`, so `closed_won` remains in stage/month/quarter forecast distributions. | Closed revenue can inflate an open forecast and undermine manager trust. | S | Use the same canonical open-stage predicate as `buildForecastSummary`; test both closed-won and closed-lost exclusion. If closed revenue is useful, show it in a separately labelled actuals series. |
| 3 | P0 | Filters do not have one scope. Board/table/local forecast use `filteredDeals`; stage summary, bottom review queue, bottom forecast, and manager rollups use all deals. The backend forecast query receives only owner, team, and category filters. | A user can apply a stage, period, source, stale, search, or amount filter and see contradictory counts and totals on the same page. | M | Define an explicit page scope. Either make every pipeline panel use the active filter set or label/pin global panels outside the filtered workspace. Send supported filters to backend metrics and disclose unsupported ones. |
| 4 | P1 | A blocked stage move opens a sheet that lists missing fields but only offers “Keep in [stage].” Escape and outside-click dismissal are disabled. | The guard explains failure without helping the rep complete the task; keyboard users lose an expected dismissal path. | S–M | Allow Escape, restore focus to the triggering card, and add `Open deal and complete fields`. When practical, make the missing evidence editable in the sheet. |
| 5 | P1 | Deal names on board cards and in the table are not links; only an associated offer may be opened. | The primary record cannot be inspected or corrected from the primary pipeline surfaces. | S | Make the deal name an explicit detail link and optionally open a preview drawer from the card/row while preserving board position. |
| 6 | P1 | Forecast, review-queue, and recent-run query errors have no dedicated UI. Missing data can collapse into “No …” empty states. | Operators may interpret a failed query as a healthy zero-result state. | S–M | Render scoped error/retry states and a “last updated” timestamp for each backend-owned panel. Never use an empty message for an error. |
| 7 | P1 | Seller board, manager forecast, hygiene queues, service-run approvals, and recent runs all remain mounted on the same long page. | The main job is unclear, secondary queries load during seller work, and page length grows regardless of selected view. | M–L | Board shows seller actions and filtered hygiene. Forecast shows manager metrics and rollups. Move service-run review to an Operations/Review tab or owning route and lazy-mount non-active workspaces. |
| 8 | P1 | At 390px the tab scroller exposes Board and Table while Forecast is clipped without an obvious continuation cue. Nine filters plus saved-view controls also become a long form. | Mobile users can miss an entire mode and spend excessive vertical space configuring the board. | M | Use a full-width three-option segmented control or an explicit view selector. Keep search visible; move the long-tail filters and saved-view management into a sheet with an active-filter count and Clear all. |
| 9 | P1 | Move status/error messages are plain visual blocks, and one pending move disables every card. Service-run actions have the same global pending pattern. | Screen-reader users are not notified, and unrelated work is blocked while one mutation is pending. | M | Add `role="status"`/`aria-live` for progress and success, `role="alert"` for failure, and track pending state by deal or service-run ID. |
| 10 | P1 | Empty-stage copy always says “Drop a CRM deal here,” including read-only, permission-disabled, and filtered-zero states. | The instruction can describe an action the user cannot perform. | S | Vary copy by state: `No deals match these filters`, `No deals in this stage`, or `Stage movement requires write access`. |
| 11 | P1 | Stage cards say “N exit criteria covered” when the value is only the number of criteria defined for that stage. | The UI claims verified coverage without checking deal evidence. | S | Rename to `N stage requirements`, or compute covered/missing evidence across the deals and show an honest ratio. |
| 12 | P2 | Saved views live only in `localStorage`, silently overwrite matching IDs/names, and provide no confirmation or failure state. | Views cannot follow a rep across devices or be shared with a team; accidental overwrite is hard to notice. | M | Persist personal/team views in the backend with owner and visibility, validate unique names, and show create/update/delete feedback. |
| 13 | P2 | Two of four top stats are Documents and Payment links, while pipeline-specific signals such as stale value, due-this-period value, and commit coverage are absent. | Secondary CRM inventory consumes the most prominent summary area. | S | Replace them with seller/manager pipeline health metrics. Keep document/payment evidence at the deal or validation level. |
| 14 | P2 | “Model probability” is a deterministic local heuristic without visible version, calibration date, sample size, or confidence. | Users may read the value as a trained and validated predictive model. | M | Rename it `Estimated probability` until model governance exists, or expose model version, inputs, calibration window, sample size, and confidence alongside the explanation. |
| 15 | P2 | The shared tab bar is a row of buttons without `tablist`, `tab`, `aria-selected`, or panel linkage. Stage summary filter buttons also have no selected state. | Current selection is mostly visual and is not conveyed as a tab/filter state to assistive technology. | S | Correct the shared tab semantics and keyboard behavior; add `aria-pressed` or selected filter semantics to stage cards. |
| 16 | P2 | The pipeline header relies on the global generic `New` action; mobile reduces it to an unlabeled visible `+`. There is no pipeline-local new-deal action or empty-state recovery. | The creation path is available but not obvious as “create a deal” in this context. | S | On the pipeline route, make the primary action `New deal`; add `New deal` and `Import` to a true empty state. |

## Visual-pattern audit

This audit names Hallmark visual tells; it is a hierarchy critique, not a claim
about implementation quality.

```text
[major] Icon-tile feature card — PipelinePage.tsx:814
  four equal KPI cards use the generic metric-plus-coloured-icon-tile treatment
  → keep two pipeline health metrics prominent and move evidence inventory down

[major] Card-in-card — PipelinePage.tsx:931
  a bordered Pipeline movement container nests six equal bordered stage cards
  → remove one containment layer and make active/problem stages carry the hierarchy

[minor] Every section padded the same — PipelinePage.tsx:1131
  board, review, forecast, service-run, and manager regions repeat rounded-xl/p-5 rhythm
  → vary density by job and use whitespace/headings instead of a border around every region

Summary — 0 critical · 2 major · 1 minor
Verdict — reads as AI-generated
```

## Recommended information architecture

```text
Pipeline                                  [Import] [+ New deal]
[Board] [Table] [Forecast]
[Search deals…] [Owner] [Stage] [Close period] [More filters 2] [Saved views]

Board
Discovery     Qualified      Proposal       Negotiation      Contract
---------------------------------------------------------------------
deal cards with: value · owner · age · next step · hygiene · open deal

Filtered hygiene  [3 issues]                              [Clear filters]

Forecast
Period · team · owner · category
Commit · Best case · Pipeline · Actuals
Accuracy · conversion · calibration · owner rollups

Operations/Review
Service-run approvals · recent runs · failure/retry state
```

The board and table should share one filtered dataset and one saved-view model.
The forecast should use a clearly disclosed forecast scope. Operational review
should not load or occupy space until an operator opens it.

## Implementation sequence

### Phase 1 — restore pipeline truth and direct task completion

1. Canonicalize stages and eliminate the duplicate Discovery representation.
2. Exclude all closed deals from open forecast distributions and add regression tests.
3. Make filter scope consistent across counts, tabs, board/table, and forecast.
4. Link cards/table rows to the deal and add remediation to the validation sheet.
5. Correct error/empty states, async announcements, and per-record pending state.

### Phase 2 — separate seller, manager, and operator work

1. Keep board/table focused on seller execution and filtered hygiene.
2. Move forecast accuracy, calibration, and manager rollups into Forecast.
3. Move service-run output and approvals into Operations/Review.
4. Lazy-mount inactive modes and stop unrelated background queries on the pipeline route.
5. Replace generic stats and misleading criteria copy with pipeline health signals.

### Phase 3 — durable workspace and measured refinement

1. Persist personal/team saved views with filter, sort, column, and view settings.
2. Add active-filter chips/count, Clear all, and a narrow-screen filter sheet.
3. Add detail preview while preserving board/table position.
4. Establish probability model governance or rename the heuristic estimate.
5. Measure route network scope, Core Web Vitals, keyboard flow, and screen-reader behavior on a large authenticated dataset.

## Source map

- Route ownership: `apps/crm-app/src/app/crm-route-manifest.ts:281` and
  `apps/crm-app/src/app/crm-routes.ts:25`.
- Canonical stage contract and legacy alias normalization:
  `apps/app-shell-app/contracts/crm/src/pipeline-defaults.ts:20`.
- Duplicate stage presentation source:
  `apps/crm-app/src/features/crm-core/utils/sales-workflow.ts:110` and
  `apps/crm-app/src/features/crm-core/utils/pipeline-board-utils.ts:84`.
- Stage validation and transition construction:
  `apps/crm-app/src/features/crm-core/utils/pipeline-board-utils.ts:154`.
- Closed-won forecast inclusion:
  `apps/crm-app/src/features/crm-core/utils/pipeline-board-utils.ts:261`.
- Page query/filter scope and optimistic mutation:
  `apps/crm-app/src/features/crm-core/pages/PipelinePage.tsx:576`.
- Table, header, stage summary, filters, and board:
  `apps/crm-app/src/features/crm-core/pages/PipelinePage.tsx:843`.
- Review, forecast, service-run, and manager sections:
  `apps/crm-app/src/features/crm-core/pages/PipelinePage.tsx:1270`.
- Shared status suppression and tab semantics:
  `apps/crm-app/crm_components/CrmPageKit.tsx:197` and
  `apps/crm-app/crm_components/CrmPageKit.tsx:696`.

## Verification

- Focused pipeline tests: **17 passed, 0 failed, 63 assertions**.
  - `PipelinePage.kanban.test.ts`
  - `pipeline-board-utils.test.ts`
  - `sales-workflow.test.ts`
- CRM app TypeScript check: **passed** (`bun run --cwd apps/crm-app check-types`).
- Browser route: rendered with lab seed data in this checkout at desktop/mobile
  widths and light/dark themes.
- Existing test limitation: the page-level Kanban test is source-wiring
  inspection, not a rendered interaction/accessibility test. It does not catch
  duplicate labels, closed-won forecast inclusion, filter-scope contradictions,
  validation-sheet behavior, or narrow tab clipping.

## Proof limits

- This is a review and recommendation artifact; no CRM product behavior changed.
- The working tree already contained an uncommitted migration of the validation
  drawer to the shared `Sheet` primitive. It was reviewed in place and not
  modified.
- Authenticated live stage movement, service-run review, and backend forecast
  responses were not proven. The exact checkout rendered with development seed
  data because the live session was unauthenticated.
- Browser console failures from unauthenticated and unavailable backend routes
  are retained as runtime evidence, but are not all classified as pipeline bugs.
- Performance remains unscored until a production-like authenticated trace is
  captured with the DevTools performance connector.
