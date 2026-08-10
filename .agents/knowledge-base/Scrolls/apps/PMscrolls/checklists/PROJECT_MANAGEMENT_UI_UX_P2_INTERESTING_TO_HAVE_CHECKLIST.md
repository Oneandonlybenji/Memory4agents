# Project Management UI/UX P2 Interesting-To-Have Checklist

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **4/22 (18%), 18 open.** State: **active**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Last reviewed: 2026-06-03

Scope: active Project Management runtime under `apps/project-management-app/src/app`. P2 means exploratory or differentiating UI/UX ideas that should wait until P0 blockers and P1 workflow polish are handled.

## Review Evidence

- [x] Existing surfaces already include dashboard health, risk radar, schedule planning, workload, operations, CRM links, command palette, assistant chat links, and multiple task views.
- [x] P2 ideas below are intentionally additive. They should not block launch readiness.

## P2 Opportunities

**Every open row below is blocked — do not build one without reading its blocker.**
Each open row has a `#` in the `## P2 Governance Contract` table (owner, persona,
measurable outcome) and in the per-item blocker table under `Gate A — Shipping order`
(its **specific** blocking P0/P1 row). Those `#`s count the **open rows only**, in
order, skipping the one `[x]` row (advanced command palette actions, the 11th bullet
below) — so from that bullet onward the contract `#` runs one behind the bullet
position: bullet 12 (templates) is contract row 11, and the last bullet, UI health
diagnostics, is contract row 14. Gate A is not met (P0: 20 open, P1: 16 open), so no
row below is buildable today — item 14 possibly excepted by an owner decision that has
not been taken.

- [ ] Add a customizable dashboard where users can pin or hide work queues, charts, project health, workload, schedule, and revenue panels.
- [ ] Add role-based dashboard presets for owner, manager, contributor, operations, and sales/customer follow-up users.
- [ ] Add an AI triage assistant that explains why a project is at risk and suggests the next three actions.
- [ ] Add one-click "plan my day" flows that convert overdue, unassigned, and high-priority work into a focused daily queue.
- [ ] Add cross-app context drawers for CRM contacts, companies, deals, chat threads, and calendar events without leaving the project route.
- [ ] Add richer timeline/Gantt planning with critical path, dependency warnings, milestone risk, and what-if scheduling.
- [ ] Add capacity forecasting that simulates due-date changes, assignee changes, and project priority changes before committing them.
- [ ] Add collaborative presence indicators for teammates viewing the same project, task, schedule, or workload board.
- [ ] Add inline comments and activity trails on dashboard risk items and schedule pressure items.
- [ ] Add saved workspace layouts per user, including selected project view, visible columns, density, filters, and dashboard modules.
- [x] Add advanced command palette actions for bulk task creation, "assign my open work", "show blocked by me", and "open customer-linked tasks".
- [ ] Add task templates and project templates for repeated internal workflows, client onboarding, launches, and support escalations.
- [ ] Add drag-and-drop polish such as stable drag previews, keyboard-accessible reorder alternatives, drop target hints, and reduced-motion variants.
- [ ] Add lightweight product analytics for path-to-first-task, filter usage, abandoned creation flows, dashboard action clicks, and degraded-state recovery.
- [ ] Add in-app UI health diagnostics visible only to operators: CSS bundle loaded, backend reachable, live/seed source, realtime connected, and stale snapshot age.

## Acceptance Checks

- [x] Each P2 item has a named owner, target persona, and measurable outcome before implementation.
  Governance pass 2026-08-01: satisfied by the `## P2 Governance Contract` section
  below. All 14 open P2 opportunities now carry an owner, a target persona drawn
  from this checklist's own persona vocabulary (the owner / manager / contributor /
  operations / sales-and-customer-follow-up set named by the role-preset row), and a
  measurable outcome expressed as a metric plus a direction. The owner is sourced,
  not invented: `launch/module-catalog.yml:107` records `owner: operations-team` for
  module `project-management`.
  VERIFIED 2026-08-01 (independent verifier, flipped here). Re-derived rather than
  accepted: `rg -n -A6 'project-management' launch/module-catalog.yml` shows line 107
  `owner: operations-team` on module `project-management` (`path: apps/project-management-app`),
  so the owner is sourced. The contract table covers all 14 open opportunities and no
  others — an awk pipe-count over the table returns `pipes=7` (6 columns) for exactly
  16 lines = header + separator + 14 data rows, and each data row maps 1:1, in order,
  to an open `- [ ]` opportunity above; the one `[x]` item (advanced command palette
  actions) is correctly absent, since a shipped item cannot acquire pre-implementation
  attributes retroactively. Every row carries a persona and a metric-plus-direction.
  Two corrections to the implementing pass's own evidence, recorded so the next
  auditor does not inherit them:
  (a) the claim that the `## Route Ownership` table in `apps/project-management-app/README.md`
  contains only `operations-team` owner cells is FALSE — measured, that column holds
  12 `Native production`, 7 `operations-team`, 6 `Native transition`, and 1
  `Not launch scope`, i.e. it is a mixed scope/ownership vocabulary. The owner
  sourcing here rests on `module-catalog.yml:107` alone, not on README precedent.
  (b) row 13's outcome (`instrumented steps / total steps — up to 100%`) is a
  coverage/output metric, not a behavioural outcome like the other 13. Accepted as
  measurable — for an instrumentation feature, coverage is the outcome — but if a
  later pass tightens this row to require behavioural outcomes only, row 13 is the
  one that fails.
  DISPUTE (b) RESOLVED 2026-08-01 (second governance pass). Row 13 now states a
  behavioural metric plus a direction, in the same shape as the other 13, and the
  coverage statement was demoted to a build-completion precondition under the new
  "Metric-vs-precondition rule" below the table. All 14 rows now satisfy the tighter
  reading the verifier anticipated, so this row no longer has a weakest member.
  Re-derivation of correction (a) — the verifier's finding stands and the owner
  sourcing is still catalog-only: `sed -n '104,107p' launch/module-catalog.yml` shows
  `- id: project-management` / `type: app` / `path: apps/project-management-app` /
  `owner: operations-team`, i.e. line 107 as cited. Nothing here rests on the README.
- [ ] No P2 item ships until P0 layout/rendering and P1 workflow hierarchy are stable.
  Governance pass 2026-08-01: the gate is now DEFINED (see `Gate A — Shipping order`
  below), but this row cannot be satisfied by defining it. It is a per-ship
  assertion: it closes only when a P2 item actually ships and the P0/P1 checklists
  were green at that moment. Blocker: `PROJECT_MANAGEMENT_UI_UX_P0_NEED_TO_HAVE_CHECKLIST.md`
  and `PROJECT_MANAGEMENT_UI_UX_P1_NICE_TO_HAVE_CHECKLIST.md` are both still open.
  Second governance pass 2026-08-01: the blanket blocker is now resolved to
  **per-item** blockers — see the `Per-item blockers` table under Gate A, which names
  for each of the 14 the specific P0/P1/BP row that must close first, citing the
  measured defect (Schedule clipped at x≈1077 and notifications ∩ team-chat 12x27px,
  both on P0's desktop acceptance row; `Search workspace` ∩ team-chat 12x30px on P0's
  separate mobile row; `Escape` unwired on the task detail panel and the composer's
  fields unwalked, both on P0's keyboard row) rather than the row title where a
  measurement exists. Each measurement is attributed to the P0 row that recorded it —
  they come from different capture sets and must not be pooled. Counts re-derived this pass,
  not inherited: P0 has **20** open rows and P1 **16** (line-start `- [ ]` only).
  Item 14 (operator UI health diagnostics) is flagged as the one **Gate A exception
  candidate** under BP §5's "unless they directly remove a P0/P1 blocker" clause;
  that call belongs to `operations-team` and was deliberately not taken here.
- [ ] Each P2 prototype includes desktop, mobile, keyboard, reduced-motion, and empty-state review.
  Governance pass 2026-08-01: the review requirements are now DEFINED (see
  `Gate B — Prototype review` below), which is what was missing. The row itself
  stays open because it is a property of prototypes, and no P2 prototype exists yet
  — there is nothing to have reviewed. Closes per-prototype at review time.
  Second governance pass 2026-08-01: the axes were defined but had **nowhere to be
  recorded**, which left the requirement unreviewable in practice. Gate B now carries
  a per-prototype review record table (currently empty, correctly) plus the evidence
  path convention, and two rules imported from P0's measured experience: a
  programmatic probe is evidence only for the property it measures (P0's desktop row
  was flipped then reopened for reading `scrollWidth === clientWidth` as "no
  overlapping UI"), and the captured surface must be named (`:3000` shell-composed vs
  `:3003` bare subapp — the latter cannot speak to shell chrome collisions). Row
  still open, and the prior pass's reasoning above is the right reason.
- [ ] Additive features do not increase first-viewport clutter on dashboard, tasks, or project detail.
  Governance pass 2026-08-01: measurable form recorded in `Gate C — First-viewport
  budget` below. Stays open — it is a property of shipped features, and none of the
  14 P2 opportunities has been built.
  Second governance pass 2026-08-01: two gaps closed in the definition. (1) "Standard
  workspace width" was undefined; Gate C now pins the measurement to P0's exact three
  viewports — 1280x720, 1440x900, 390x844 — so one capture run serves both lanes.
  (2) A before/after needs a "before", and **there is no valid baseline today**: P0's
  desktop and mobile acceptance rows are open precisely because the current first
  viewport is defective — the Schedule month grid clipped at 1440x900 and a
  notifications ∩ team-chat header overlap on P0's **desktop** row, and a separately
  measured `Search workspace` ∩ team-chat overlap plus an off-screen nav toggle on
  P0's **mobile** row — so counting on it would freeze the defect into the budget.
  Named blocker for the baseline: P0's desktop and mobile screenshot acceptance rows.
- [ ] Additive features respect App Shell ownership for auth, onboarding, billing, entitlements, and cross-app navigation.
  Governance pass 2026-08-01: the boundary is now STATED, per-item rather than as a
  generic paragraph — the contract table below flags which P2 items cross into App
  Shell territory (role-based presets, cross-app context drawers, collaborative
  presence, and the cross-app half of product analytics). Stays open because
  respecting the boundary is a property of implementations that do not exist yet.
  Second governance pass 2026-08-01: Gate D now states, measured, that it is a
  **policy boundary and not a machine guard** — do not expect CI to catch a
  violation. Of the six `launch/boundaries.yml` rules only `apps-cannot-import-services`
  reaches `apps/project-management-app`, and it forbids importing service
  implementation code, not re-implementing auth/entitlements/cross-app nav inside an
  app; a Gate D violation can be fully boundaries-clean. Drift found and recorded:
  `subapps-cannot-import-each-other` is scoped `from: "apps/subapps/*/**"` but
  **`apps/subapps/` does not exist in this tree**, so that rule matches nothing and
  is not the reassurance it looks like (re-scoping it is `app-shell-platform`'s call,
  not this checklist's). The real statement lives in
  `apps/app-shell-app/STRUCTURE_OWNERSHIP.md` and BP §2, whose "no parallel auth,
  checkout, billing, or entitlement implementation" row is `[x]` today — so Gate D's
  operative form is a **preservation** requirement: no P2 item may be the change that
  turns that row red. Blockers for items 2 and 8 specifically: BP §2's open rows
  "Finish App Shell ownership for login, session bootstrap, onboarding, billing,
  checkout, and entitlement claims" and the App Shell access-state tests row.

## P2 Governance Contract

Added 2026-08-01 by the PM burndown governance pass. This section exists to convert
the P2 list from a wish-list into a spec. It defines owners, personas, outcomes, and
the three gates every P2 item must pass. **It does not authorize building anything** —
see Gate A.

### Ownership

Single accountable owner for all P2 Projects UI/UX work: **`operations-team`**.

Sourced, not assigned by this pass: `launch/module-catalog.yml:107` registers module
`project-management` (`apps/project-management-app`) with `owner: operations-team`,
`status: transitional`. If that catalog entry changes, this section is stale — the
catalog is the source of truth, not this checklist.

Personas use this checklist's own vocabulary (from the role-preset opportunity):
`owner`, `manager`, `contributor`, `operations`, `sales/customer-follow-up`.

### Per-item contract

"Shell" column: **App Shell owns** auth, session, onboarding, checkout, billing,
entitlements, and cross-app navigation/shell chrome. `coordinate` means the item
cannot be built by Projects alone and needs an App Shell counterpart first;
`pm-only` means Projects can own it end-to-end.

| # | P2 opportunity | Owner | Target persona | Measurable outcome (metric + direction) | Shell |
| --- | --- | --- | --- | --- | --- |
| 1 | Customizable dashboard (pin/hide panels) | operations-team | manager | Share of returning sessions that scroll past the first viewport on `/projects/` — **down** | pm-only |
| 2 | Role-based dashboard presets | operations-team | owner, manager, contributor, operations, sales/customer-follow-up | Share of new users who never open dashboard customization yet report the default useful — **up** | coordinate (role/entitlement claims come from App Shell session, not a Projects-local role table) |
| 3 | AI triage assistant (why at risk + next 3 actions) | operations-team | manager | Median time from opening an at-risk project to the first state-changing action on it — **down** | pm-only |
| 4 | One-click "plan my day" | operations-team | contributor | Share of overdue/unassigned/high-priority items actioned within the session they were surfaced — **up** | pm-only |
| 5 | Cross-app context drawers (CRM, chat, calendar) | operations-team | sales/customer-follow-up | Full-page navigations away from a Projects route per task-handling session — **down** | coordinate (cross-app navigation is App Shell-owned; drawers must not become a second nav layer) |
| 6 | Timeline/Gantt with critical path + what-if | operations-team | manager | Share of schedule changes made without a subsequent corrective edit within 24h — **up** | pm-only |
| 7 | Capacity forecasting (simulate before committing) | operations-team | manager | Share of assignee/due-date changes that later breach the projected date — **down** | pm-only |
| 8 | Collaborative presence indicators | operations-team | contributor | Conflicting concurrent edits to the same task/schedule row per week — **down** | coordinate (presence identity derives from App Shell session; realtime auth is a shared concern) |
| 9 | Inline comments/activity trails on risk + schedule-pressure items | operations-team | manager | Share of flagged risk items that receive a written response before their due date — **up** | pm-only |
| 10 | Saved workspace layouts per user | operations-team | contributor | Filter/column/density re-application actions per session — **down** | pm-only |
| 11 | Task and project templates | operations-team | operations | Median time to create a fully-populated project for a repeated workflow — **down** | pm-only |
| 12 | Drag-and-drop polish (previews, keyboard reorder, drop hints, reduced-motion) | operations-team | contributor | Reorder operations completed by keyboard alone, as a share of all reorders — **up** (from a current baseline that must be measured before build) | pm-only |
| 13 | Lightweight product analytics | operations-team | operations | Share of new users who reach their first created task within their first session — the terminal step of the `path-to-first-task` funnel this instrumentation exists to move — **up** | coordinate (Projects-local funnels are pm-only; any cross-app or identity-joined analytics is App Shell's) |
| 14 | Operator-only in-app UI health diagnostics | operations-team | operations | Median operator time to distinguish "backend down" from "CSS bundle failed" from "stale snapshot" — **down** | pm-only |

Row 11 of the opportunity list above (advanced command palette actions) is already
`[x]` and is intentionally absent from this table.

**Metric-vs-precondition rule (added 2026-08-01, second governance pass).** The
"Measurable outcome" column holds a *behavioural* metric plus a direction — something
a person does more or less of. Instrumentation coverage, panel counts, and "N of M
built" are **build-completion preconditions**, not outcomes, and belong in the item's
definition-of-done rather than in this column. Row 13 previously stated a coverage
metric (`instrumented steps / total steps — up to 100%`); that is now recorded as its
precondition and the column holds the behaviour the funnel exists to move. Row 13's
build-completion precondition, in full: all five named funnels — path-to-first-task,
filter usage, abandoned creation flows, dashboard action clicks, and degraded-state
recovery — instrumented end-to-end before the outcome metric is read, because a funnel
with an unlogged step reports a drop-off that did not happen. Row 12 is the other row
that carries a precondition (its current keyboard-reorder baseline must be measured
before build); it is stated inline in the cell and is deliberately not the metric.

### Gate A — Shipping order (blocks all 14)

No P2 item may ship while `PROJECT_MANAGEMENT_UI_UX_P0_NEED_TO_HAVE_CHECKLIST.md`
(layout/rendering) or `PROJECT_MANAGEMENT_UI_UX_P1_NICE_TO_HAVE_CHECKLIST.md`
(workflow hierarchy) has open blocking rows. `PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md`
section 5 states the same rule from the launch side ("Keep P2 UI/UX ideas out of
launch scope unless they directly remove a P0/P1 blocker"). Prototyping behind a
flag is permitted; shipping to a production route is not.

Gate A is not met today: P0 has **20** open rows and P1 has **16**.

> Count re-measured 2026-08-01 (wave 9): P0 **20** open (unchanged), P1 **15** open —
> one P1 row has closed since the governance pass. Line-start `- [ ]` only; the nested
> and line-start counts are identical in both files, so there is no counting-convention
> ambiguity here. Gate A is still not met. Re-derive before citing: these counts move.

#### Per-item blockers (added 2026-08-01, second governance pass)

Gate A blocks all 14 items as a blanket rule. The table below adds, per item, the
**specific** further row that must close first — quoted from the P0/P1 checklists, or
from `PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md` (abbreviated `BP`) where the
blocker is an ownership one. Where the P0 row carries a *measured* defect, the
measurement is cited rather than the row title, because the measurement is what has to
change. Items 9 and 10 get one genuinely-applicable row each and no more — a
speculative per-item blocker would be the same defect as unearned green, one level up.

| # | P2 opportunity | Specific blocker beyond Gate A |
| --- | --- | --- |
| 1 | Customizable dashboard | P1 acceptance *"Dashboard first viewport has one obvious primary action and no more than three major content groups"* (open). Pin/hide needs a settled default to be a deviation *from*; today there is none. |
| 2 | Role-based presets | **Gate D.** BP §2 *"Finish App Shell ownership for login, session bootstrap, onboarding, billing, checkout, and entitlement claims"* (open). Presets key off role/entitlement claims that App Shell does not yet finish issuing. |
| 3 | AI triage assistant | P0 acceptance *"Verify route content remains useful when backend is unavailable, lab seed is enabled, and live backend is enabled"* (open). A risk explanation computed over lab seed asserts a falsehood about a real project — worse than no explanation. |
| 4 | Plan my day | P0 acceptance keyboard row, **measured**: the wave-6 60-stop Tab walk verified 6 of 8 surfaces; the **composer's own fields were never walked** and the **undo toast was never verified**. "Plan my day" is a bulk-triage flow built directly on those two unverified affordances. |
| 5 | Cross-app context drawers | **Gate D**, plus two separately-measured header collisions, each on its own P0 row. **P0 desktop acceptance row** (its own words, "18/18 combos" — the wave-6 recapture ran 6 routes × 3 viewports in one pass, so its 18 spans mobile too): `Open notifications` `[1402,8 39x39]` intersects `Open Projects team chat` `[1414,0 12x35]` by 12x27px. **P0 mobile acceptance row**, a distinct measurement from its own capture set: `Search workspace` `[352,8 39x39]` intersects `Open Projects team chat` `[364,0 12x39]` by 12x30px. A drawer adds a chrome layer to chrome that already collides. |
| 6 | Timeline/Gantt + critical path | P0 desktop row, **measured**: `wave6-runtime-capture/routes-v3/schedule-1440x900.png` — month-grid SAT cells (Aug 8/15/22) sliced at x≈1077 by the "Selected day"/"Google Calendar" panel, no right border. A Gantt is wider than the month grid that already clips on that surface. Also P1 *"Make project detail toolbar sticky or predictable across board/list/table/calendar/timeline views"* (open). |
| 7 | Capacity forecasting | P0 acceptance *"Verify route content remains useful when backend is unavailable, lab seed is enabled, and live backend is enabled"* (open). A forecast is a number users act on; computed over seed data it is fabricated, and the live/seed source is not yet distinguishable at runtime. |
| 8 | Collaborative presence | **Gate D.** BP §2 *"Finish App Shell ownership for login, session bootstrap, …"* (open). Presence identity and realtime auth derive from the shell session; Projects deriving its own would be the parallel implementation BP §2 already forbids. |
| 9 | Inline comments / activity trails | P0 finding *"Loading, error, offline, seeded, read-only, conflict, and synced statuses must use one consistent visual language and must not compete with the main workflow"* (open). Comments add another status channel to a language not yet unified. |
| 10 | Saved workspace layouts | P1 finding *"Make saved views feel like a mode switch rather than another filter row"* (open). Saved layouts would add a second persistence-and-mode concept while the first one is still being disentangled from filters. |
| 11 | Task and project templates | P0 finding *"Task creation, task detail open, task edit, filter clear, saved view selection, bulk triage, and undo delete must be visually discoverable and keyboard reachable"* (open), reinforced by the same measured gap as item 4 — the composer's fields are unwalked. Templates are a creation path; the creation path is unverified. |
| 12 | Drag-and-drop polish | **Gate B axis 3**, plus P0 acceptance keyboard row, **measured**: `Escape` does not close the task detail panel (tested three ways — on the `aside[role=dialog]`, on the **Close task details** button, and confirming `Enter` on that button *does* close it, so a stuck `<select>` cannot explain it). A keyboard-reorder alternative cannot be claimed while the existing keyboard model has a known-unwired escape hatch. |
| 13 | Lightweight product analytics | **Gate D** for the identity-joined/cross-app half, plus P0 acceptance *"Verify route content remains useful when backend is unavailable, lab seed is enabled, and live backend is enabled"* (open). A funnel instrumented while a route can still land on "Projects backend unavailable" or lab seed measures the fallback, not the product. |
| 14 | Operator UI health diagnostics | **Gate A exception candidate — requires an owner decision, not taken by this pass.** BP §5 permits P2 in launch scope when it *"directly removes a P0/P1 blocker"*. P0's light/dark row is open on exactly one cell (dark + degraded backend) and its own recorded finding is that **once the backend is unreachable there is no way to change theme** — an operator-reachability gap of the kind item 14 exists to close. Whether that qualifies is `operations-team`'s call. Until it is taken, item 14 is blocked by Gate A like the rest. |

### Gate B — Prototype review (blocks each item individually)

Every P2 prototype must be reviewed on all five axes before it is proposed for
ship. A review is not complete until each axis has an explicit pass/fail recorded —
"not checked" counts as fail.

1. **Desktop** — behaviour at the standard workspace width, including the panel's
   interaction with existing dashboard/table density.
2. **Mobile** — behaviour at narrow width; no horizontal page scroll, and any wide
   content (tables, timelines, Gantt) scrolls inside its own container.
3. **Keyboard** — every action reachable and operable without a pointer, visible
   focus at each stop, and no focus trap. Drag-and-drop and Gantt items need a
   non-pointer equivalent, not just a pointer affordance.
4. **Reduced-motion** — a `prefers-reduced-motion: reduce` variant exists and the
   feature remains fully usable in it.
5. **Empty state** — the zero-data, permission-denied, and degraded/stale-source
   states are all designed, not left to render blank.

The repo's `accessibility` skill is the authority for axes 3–4; note that
`lint:apps:a11y` passing does **not** discharge them.

**Where a review is recorded (added 2026-08-01, second governance pass).** The axes
above were defined but had nowhere to land, which left the requirement unreviewable in
practice. Each prototype's review is recorded as one row appended to the table below,
in this file, plus its evidence in the **existing** evidence lane
`.agents/reports/evidence-and-runs/app-project-management/` — this pass establishes no
new lane; it is where P0's wave-4 and wave-6 captures already live. Note that the
reports tree is gitignored (`**/reports/`), so the durable record is the row **in this
file**, which must carry the evidence path and the `BUILD_ID` it was captured against;
a path alone is not recoverable by a later reader. A review with no evidence path is
"not checked", which Gate B counts as fail.

| Prototype (contract #) | Desktop | Mobile | Keyboard | Reduced-motion | Empty state | Evidence path | Reviewed |
| --- | --- | --- | --- | --- | --- | --- | --- |
| _(none yet — no P2 prototype exists)_ | | | | | | | |

Two rules carried over from P0's measured experience in this lane, so Gate B reviews
do not repeat mistakes already paid for:

- **A programmatic probe is evidence only for the property it measures.** P0's desktop
  row was flipped and immediately reopened because `scrollWidth === clientWidth` was
  read as "no overlapping UI"; it measures horizontal page overflow and is blind to
  z-index collisions and in-container clipping. Axes 1–2 need a pairwise
  bounding-box overlap check and a per-element `scrollWidth > clientWidth` clipping
  check, not a page-level probe.
- **Record which surface was captured.** P0's evidence distinguishes `:3000`
  (shell-composed, production-representative) from `:3003` (bare subapp, no
  shell-injected chrome). A `:3003` capture cannot speak to shell-vs-subapp chrome
  collisions, so a Gate B row captured there must say so.

### Gate C — First-viewport budget (blocks each item individually)

An additive P2 feature must not increase first-viewport density on `/projects/`
(dashboard), the tasks surface, or project detail. Measurable form: count of
distinct interactive controls and of distinct information panels above the fold at
the standard workspace width, before vs. after, on each of those three routes. A
P2 item that raises either count on any of the three must either replace something
or be placed behind an explicit user opt-in (pin/hide, preset, or saved layout) so
the default view is unchanged.

**Viewports pinned (added 2026-08-01, second governance pass).** "Standard workspace
width" was undefined, which made the before/after uncomparable across reviewers. Gate C
is measured at exactly the three viewports P0's acceptance rows already use —
**1280x720**, **1440x900**, and **390x844** — so Gate C and P0's evidence lane measure
the same axes and a single capture run can serve both. Mobile is not optional here:
P0's measured mobile defects (truncated workspace subtitle, `Toggle projects
navigation` at **x = -7** on all six routes) show 390x844 is where added density fails
first.

**No valid baseline exists yet, and this is the reason Gate C cannot be discharged
early.** A before/after needs a trustworthy "before", and today's render is not one:
P0's desktop and mobile acceptance rows are open *precisely because the current
first viewport is defective* — the Schedule month grid is clipped at 1440x900 and the
notifications ∩ team-chat header controls overlap (both recorded on P0's **desktop**
acceptance row, which states "18/18 combos" for the overlap), while P0's **mobile**
acceptance row separately records its own `Search workspace` ∩ team-chat overlap and an
off-screen nav toggle. Counting controls and panels on a broken layout would freeze the
defect into the budget. **The Gate C baseline must
be captured only after P0's desktop and mobile acceptance rows close**, and the counts
recorded here with their capture path and `BUILD_ID`. Until then Gate C is defined but
unmeasurable, which is a blocker on the P0 rows, not on this definition.

### Gate D — App Shell boundary (blocks the four flagged items)

App Shell owns auth, session, onboarding, checkout, billing, entitlements, and
cross-app navigation/shell chrome. Projects must not ship a parallel implementation
of any of them — `PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md` section 2 already
records this as satisfied for the current app and it must stay satisfied.

Concretely, for the four items flagged `coordinate` above: roles and entitlements
for presets must be read from the App Shell session rather than re-derived in
Projects; context drawers must not become a second cross-app navigation surface
competing with shell chrome; presence identity and realtime auth must come from the
shell session; and identity-joined or cross-app analytics belongs to App Shell even
where the Projects-local funnel does not. Any of the four that cannot get its App
Shell counterpart stays unbuilt rather than being approximated inside Projects.

**This gate is policy, not a machine guard — measured 2026-08-01, second governance
pass.** Do not assume CI will catch a violation:

- `launch/boundaries.yml` has six rules. Only **`apps-cannot-import-services`**
  (`from: "apps/**"`, `disallow: services/**`) reaches `apps/project-management-app`.
  It forbids importing service *implementation* code; it says nothing about
  re-implementing auth, entitlements, or cross-app navigation inside an app, which is
  what Gate D is actually about. A Gate D violation can be fully boundaries-clean.
- **`subapps-cannot-import-each-other` does not apply to Projects, and its `from`
  glob currently matches nothing.** It is scoped `from: "apps/subapps/*/**"`, but
  `apps/subapps/` **does not exist in this tree** (`ls apps/subapps/` returns no such
  directory), and Projects lives at `apps/project-management-app`. Recorded here
  because the prose-vs-filesystem drift is easy to inherit as false reassurance; per
  `CLAUDE.md`, trust the filesystem. Fixing or re-scoping that rule belongs to its
  owner, `app-shell-platform`, not to this checklist.
- The enforceable-by-review statement of the boundary lives in
  `apps/app-shell-app/STRUCTURE_OWNERSHIP.md` and in
  `PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md` §2, whose row *"Ensure Projects
  does not ship any parallel auth, checkout, billing, or entitlement implementation"*
  is `[x]` **today**. Gate D's operative requirement is therefore a **preservation**
  requirement: no P2 item may be the change that turns that `[x]` red. The four
  `coordinate` items are the four candidates to do exactly that.
- The counterpart rows are still open: BP §2 *"Finish App Shell ownership for login,
  session bootstrap, onboarding, billing, checkout, and entitlement claims"* and
  *"Add or finish App Shell tests for unpaid, trialing, active, grace, comped,
  suspended, past-due, and canceled access states."* Items 2 and 8 depend on claims
  those rows deliver, so they cannot be built correctly before they close — building
  them earlier is how a parallel implementation gets created in the first place.

## Wave 9 governance audit, 2026-08-01 — no row flipped, and that is the correct outcome

This pass was briefed to "close the governance rows". It did not, and the reason is
structural rather than a shortfall of effort. Recording it so the next pass does not
spend its budget re-attempting the same thing.

**The four open Acceptance Checks rows are unclosable by construction, not for want of
definition.** Two prior governance passes already discharged everything definitional:
Gates A-D exist, the 14-row contract table carries owner / persona / metric-plus-direction
for every open opportunity, the per-item blocker table names a specific P0/P1/BP row for
each of the 14, Gate B has a review-record table and evidence-path convention, Gate C is
pinned to P0's three viewports, and Gate D is measured as policy-not-machine-guard. What
each remaining row now asserts is a property of an **artifact that does not exist**:

| Open acceptance row | Definition state | Why it cannot close |
| --- | --- | --- |
| No P2 item ships until P0/P1 stable | Gate A defined, per-item blockers named | Per-ship assertion. Closes when a P2 item ships with P0/P1 green — P0 20 open, P1 15 open |
| Each prototype gets 5-axis review | Gate B defined, record table exists (empty) | Property of prototypes. **Zero P2 prototypes exist**, so there is nothing to have reviewed |
| No increase in first-viewport clutter | Gate C defined, viewports pinned | Needs a before/after. **No valid baseline** — P0's desktop+mobile rows are open *because* the current first viewport is defective |
| Respect App Shell ownership | Gate D defined, 4 items flagged `coordinate` | Preservation property of implementations that do not exist |

Closing any of these today would be exactly the unearned green this lane exists to
prevent: a definition plus a test that the definition exists is not the behaviour.

**No P2 feature was built, and none should have been.** This checklist's own acceptance
row forbids it, `PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md` §5 states the same rule
from the launch side, and Gate A is not met. Nothing was added for AI triage, Gantt,
capacity forecasting, presence, drawers, templates, or analytics.

**Annotation set verified intact — re-annotating would add nothing.** The per-item
blocker table was spot-checked by re-grepping four of its quoted blocker strings against
the files they are attributed to; all four resolve exactly once in the cited file:
*"one obvious primary action and no more than three major content groups"* (P1, item 1),
*"useful when backend is unavailable, lab seed is enabled, and live backend is enabled"*
(P0, items 3/7/13), *"saved views feel like a mode switch rather than another filter row"*
(P1, item 10), *"sticky or predictable across board/list/table/calendar/timeline"*
(P1, item 6). Every one of the 14 open opportunities already carries a specific gate.

**Ownership sourcing re-derived, not inherited.** `launch/module-catalog.yml` lines
104-107 show `- id: project-management` / `type: app` / `path: apps/project-management-app`
/ `owner: operations-team`, `status: transitional` — so `operations-team` is still
sourced from the catalog and the citation is live. (Note the line numbers drifted: an
earlier note cited line 107 for the owner field, which still holds, but adjacent rows in
`PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md` Phase 9 cite ~109/~115 for
memory-refresh/checklist-refresh entries that are no longer at those lines.)

**One item-14 note for `operations-team`, whose decision this remains.** Item 14
(operator UI health diagnostics) is the standing Gate A exception candidate. Wave 9 adds
one fact bearing on it without taking the decision: the PM app's install tree is
currently missing (`apps/project-management-app/src/app/node_modules` → no such
directory), which is precisely the class of environment fault — "is the app broken or is
my environment broken?" — that item 14's *"CSS bundle loaded, backend reachable,
live/seed source"* readout exists to disambiguate. That strengthens the case that item 14
removes an operator blocker, but it is evidence for the decision, not the decision.

## Source Touchpoints

- `apps/project-management-app/src/app/project_mangement_components/Dashboard.tsx`
- `apps/project-management-app/src/app/project_mangement_components/project-command-palette.tsx`
- `apps/project-management-app/src/app/project_mangement_components/ProjectPage.tsx`
- `apps/project-management-app/src/app/project_mangement_components/ScheduleWorkspacePage.tsx`
- `apps/project-management-app/src/app/project_mangement_components/WorkloadWorkspacePage.tsx`
- `apps/project-management-app/src/app/project_mangement_components/operations/`
