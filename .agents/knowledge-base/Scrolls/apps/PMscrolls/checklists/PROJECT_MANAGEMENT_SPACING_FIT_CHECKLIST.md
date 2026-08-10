# Project Management Spacing Fit Checklist

<!-- pm-status-block -->
> **Status 2026-08-02 — measured, not asserted.** **11/11 (100%), 0 open.** State: **CLOSED**.
> Counted with `grep -cE '^\s*- \[[xX]\]'` / `'^\s*- \[[ xX]\]'` over this file; only line-start
> `- [ ]` rows count (table-cell rows do not). Re-measure rather than trusting this line if it is not today's date.
>
> Lane context and every blocker behind the open rows: **[PM.final.md](./PM.final.md)** — start at its
> `▶ WHAT THE REMAINING ROWS ACTUALLY NEED` table. A 2026-08-02 classification found ~85–90% of this
> lane's open rows are gated on credentials, a deployed target, a database, App Shell, or an owner
> decision — so an open row here is usually **blocked, not merely undone**.
<!-- pm-status-block -->

Last updated: 2026-06-07

## Scope

Project Management app spacing review and fit pass for the local `/projects` experience.

Target URL:

- `http://127.0.0.1:3003/projects`

## Findings And Fixes

- [x] Desktop task table has an explicit horizontal scroll boundary.
  - Finding: the desktop task table used `min-w-[var(--dt-px-1120)]` while the grid column minimums require more room.
  - Fix: moved desktop table into an app-local horizontal scroller and set `--projects-task-table-min-width: 77rem`.
  - Files:
    - `apps/project-management-app/src/app/project_mangement_components/TasksWorkspacePage.tsx`
    - `apps/project-management-app/src/style/app.css`

- [x] Board columns fit the App Shell flex viewport instead of raw viewport math.
  - Finding: board columns used `calc(100vh - 15rem)`, which can drift from actual App Shell header/banner height.
  - Fix: replaced fixed viewport max-height with `projects-board-shell`, `projects-board-column`, and `min-height: 0` column scrolling.
  - Files:
    - `apps/project-management-app/src/app/project_mangement_components/BoardView.tsx`
    - `apps/project-management-app/src/style/app.css`

- [x] Dashboard nested-card density reviewed in browser. **RE-CLOSED 2026-07-27 on a genuinely fresh build — the reopen below was correct and has now been satisfied.** Recaptured against `BUILD_ID mKlpEHb5aWFLhLaILJtGU` (mtime **15:59:29**), and conductor-verified that **`Dashboard.tsx` has mtime 2026-07-26 10:59 — older than the build**, so the bundle genuinely contains current Dashboard source. Checkout parity independently proven (`:3013` fresh matched "Codebase tasks" 1x; the stale `:3003` container matched 0x). **Measured, not eyeballed, which is what the row asked for and the earlier pass did not deliver:** computed styles on outer-vs-inner card pairs — outer widget card (`Dashboard.tsx:731`) `padding:0` with body wrapper (`:786`) at **17.5px** all sides; inner nested row (`:790`) at **10.5px** padding, **7px** radius vs the outer **11px**, both 1px borders; `divide-y` checklist rows (`:396,:401`) at 10.5px/14px padding, 10.5px gap, single 1px bottom border. **Identical across 1440x900 / 1280x720 / 390x844**, which is the finding that matters: the scale is deliberate rem-based sizing, not viewport-dependent drift. Line numbers re-verified live against current source rather than trusted from the stale note. Evidence: `dashboard-density-{1440x900,1280x720,390x844}.png` under `.agents/reports/evidence-and-runs/app-project-management/wave4-browser/`. The two coexisting nested-card patterns (double-bordered vs `divide-y`) remain a design-system promotion candidate, not a defect. **Prior reopen retained below for provenance.** **REOPENED 2026-07-27 by the conductor — the browser proof is real but captured against a STALE BUILD.** The container on `:3003` serves a Next production build with `BUILD_ID` dated **Jul 19 18:23 UTC**, 8 days old (`bun ... --cwd apps/project-management-app/src/app start`, not `dev`). The Dashboard/Tasks/Board surfaces *are* in that bundle (verified: "Projects command center" present in 4 chunks), so the captures rendered genuinely — but this checkout carries **uncommitted** `app.css +214` and `Dashboard.tsx +322`, including 8 added layout properties (padding/margin/gap/grid/flex/min-w/max-w/overflow) on exactly these surfaces. The screenshots therefore prove the Jul-19 build's spacing, not current source. Evidence retained under `.agents/reports/evidence-and-runs/app-project-management/spacing-fit-2026-07-27/` (29 PNGs) and remains valid for what it captured. **To close: rebuild the PM app (or switch the compose service to `dev`), then re-capture.** Original assessment follows.  Reviewed 2026-07-27 against the live app on `:3003`; evidence in `.agents/reports/evidence-and-runs/app-project-management/spacing-fit-2026-07-27/` (`dashboard-{desktop,laptop,mobile}-scroll1/2.png`). Verdict per instance: `DashboardWidgetCard` (`Dashboard.tsx:731` outer `rounded-xl border border-border bg-card`, `:790` inner `rounded-lg border border-border bg-muted/20`) — **pass** at all viewports, legible, no overlap. `ProjectOverviewDashboardSection` group cards (`Dashboard.tsx:385,426,463`) — **pass**, clean `divide-y` rows. Design-consistency note (not a defect): the two patterns differ on the same page — double-bordered nested cards vs flat `divide-y` rows — a legitimate promotion candidate for the design system.
  - Finding: source spacing is consistent, but several bordered sections contain bordered child panels and should be judged visually at desktop and mobile sizes.
  - Status: pending browser screenshot proof.

## Verification

- [x] Local project app route responds on port `3003`.
  - Evidence: `GET http://127.0.0.1:3003/projects` returned `200 OK` on 2026-06-07.

- [x] Hydrated browser spacing proof captured. **REOPENED 2026-07-27 by the conductor — the browser proof is real but captured against a STALE BUILD.** The container on `:3003` serves a Next production build with `BUILD_ID` dated **Jul 19 18:23 UTC**, 8 days old (`bun ... --cwd apps/project-management-app/src/app start`, not `dev`). The Dashboard/Tasks/Board surfaces *are* in that bundle (verified: "Projects command center" present in 4 chunks), so the captures rendered genuinely — but this checkout carries **uncommitted** `app.css +214` and `Dashboard.tsx +322`, including 8 added layout properties (padding/margin/gap/grid/flex/min-w/max-w/overflow) on exactly these surfaces. The screenshots therefore prove the Jul-19 build's spacing, not current source. Evidence retained under `.agents/reports/evidence-and-runs/app-project-management/spacing-fit-2026-07-27/` (29 PNGs) and remains valid for what it captured. **To close: rebuild the PM app (or switch the compose service to `dev`), then re-capture.** Original assessment follows.  All 9 required route x viewport combos (Dashboard / Tasks / Board at 1440x900, 1280x800, 390x844) captured 2026-07-27 into `.agents/reports/evidence-and-runs/app-project-management/spacing-fit-2026-07-27/` (29 PNGs). **Hydration positively established per capture**, not assumed: (a) `[data-loader-slot="stable-fallback"]` — a `"use client"` component — detached before capture (~7.4s); (b) a real client-state DOM mutation succeeded afterwards (Dashboard widget-Hide removed a node 7→6; a Board→List tab click swapped out `.projects-board-shell`); (c) live-data badges rendered ("Live task data · postgres-projects · Jul 27, 2026, …") which only a running client fetch produces. **CLOSED 2026-07-27 (wave 3) — re-proven against a FRESH build, which is what the earlier reopen demanded.** `BUILD_ID` mtime **14:12:24**, newer than every source file on disk including `TasksWorkspacePage.tsx` (13:38) and `app.css` (12:11) — conductor-verified. That is the specific defect that forced the earlier reopen: the previous capture ran against a Jul-19 production bundle from a *different worktree*. All 9 route x viewport combos captured (`/projects`, `/projects/tasks`, and a **dynamically discovered** board route — no hardcoded id — at 1440x900 / 1280x800 / 390x844), plus below-fold `-scrolled.png` and a `1440x2400` tall-viewport capture showing real Kanban columns. 24 PNGs under `.agents/reports/evidence-and-runs/app-project-management/wave3-browser/`. **Hydration established two ways, never by fixed sleep and never `networkidle`:** `[data-loader-slot="stable-fallback"]` detaching, *then* a second poll on this app's own "Opening project workspace / CURRENT CHECK n of 3" panel (a second-level loader beyond the shell's), confirmed by live-data badges — "Live task data - postgres-projects - <timestamp>" and real counts (1952 tasks, 104 overdue, 39 projects). A positive DOM mutation was also captured: clicking the List tab took `.projects-board-shell` from 1 to 0.
  **Method caveat for whoever re-runs this:** this shell scrolls an inner `overflow-y-auto` panel, not `document.body`, so Playwright `fullPage: true` returns exactly-viewport-sized images — verified with `file` (every `-full.png` is 1440x900 / 1280x800 / 390x844). **Do not treat `-full.png` as below-the-fold evidence**; the `-scroll0/1/2.png` and `-tall.png` files are the real thing. A mobile capture also had to be re-run after `getByText("Dashboard")` matched a *hidden* mobile-drawer nav label — re-anchored on the h1 "Projects command center".
  - Required viewports:
    - Desktop: `1440x900`
    - Laptop: `1280x800`
    - Mobile: `390x844`
  - Required routes:
    - `/projects`
    - `/projects/tasks`
    - A project board route

- [x] Focused type proof captured after spacing changes.
  - Evidence: `bun run --cwd apps/project-management-app/src/app check-types` passed on 2026-06-07.

- [x] Focused production build proof captured after spacing changes.
  - Evidence: `bun run --cwd apps/project-management-app/src/app build` passed on 2026-06-07.

## Acceptance Criteria

- [x] Table content does not clip inside the desktop task table card.
- [x] Horizontal overflow is localized to the table/board area instead of forcing awkward page-level width.
- [x] Board columns use App Shell available height and keep column scrolling stable.
- [x] Browser screenshots show no overlapping controls, clipped labels, or incoherent gaps across the required viewports. **REOPENED 2026-07-27 by the conductor — the browser proof is real but captured against a STALE BUILD.** The container on `:3003` serves a Next production build with `BUILD_ID` dated **Jul 19 18:23 UTC**, 8 days old (`bun ... --cwd apps/project-management-app/src/app start`, not `dev`). The Dashboard/Tasks/Board surfaces *are* in that bundle (verified: "Projects command center" present in 4 chunks), so the captures rendered genuinely — but this checkout carries **uncommitted** `app.css +214` and `Dashboard.tsx +322`, including 8 added layout properties (padding/margin/gap/grid/flex/min-w/max-w/overflow) on exactly these surfaces. The screenshots therefore prove the Jul-19 build's spacing, not current source. Evidence retained under `.agents/reports/evidence-and-runs/app-project-management/spacing-fit-2026-07-27/` (29 PNGs) and remains valid for what it captured. **To close: rebuild the PM app (or switch the compose service to `dev`), then re-capture.** Original assessment follows.  All 9 `-viewport.png` captures reviewed by eye 2026-07-27, plus a programmatic overflow probe confirming `documentScrollWidth === viewportWidth` at **every** combo — no page-level horizontal overflow anywhere. **CLOSED 2026-07-27 (wave 3) — re-proven against a FRESH build, which is what the earlier reopen demanded.** `BUILD_ID` mtime **14:12:24**, newer than every source file on disk including `TasksWorkspacePage.tsx` (13:38) and `app.css` (12:11) — conductor-verified. That is the specific defect that forced the earlier reopen: the previous capture ran against a Jul-19 production bundle from a *different worktree*. **No defects at any of the 9 combos.** Dashboard stat cards, workspace-coverage grid, and below-fold widget cards align without overlap or clipped labels at every width; the tasks filter row wraps to 2 rows at 1440/1280 and stacks cleanly at 390; board header/metadata/tabs are clean. The three known-intentional contained scrollers (task table `min-w`, `.projects-board-shell`, saved-views chip row) were explicitly excluded rather than mistaken for defects. The compact bulk-triage bar now present at rest was confirmed **intended**, not a regression. **Out-of-scope observation worth a perf ticket:** the board's "To Do" column renders **1910 unvirtualized cards** — `.projects-board-shell` computed height about **228,000px** — against real Postgres-backed data, not seed. Not a spacing defect, so not counted against this row.
  The three element-level overflow hits all trace to **already-fixed, intentional contained scrollers**, verified individually rather than waved off: the task table (`TasksWorkspacePage` `min-w-[var(--projects-task-table-min-width)]` inside an `overflow-hidden rounded-xl border` wrapper — row 15's fix); the board columns (`BoardView.tsx:262` `.projects-board-shell`, `app.css:583 overflow-x: auto` — row 22's fix, confirmed by direct probe `scrollWidth:1344` vs `clientWidth:390`, i.e. designed horizontal scroll, not clipping); and the saved-view chip row (`TasksWorkspacePage.tsx:2599`, same contained-scroller family).
  Judged **pass, no source edit made** — none of the row's three named failure modes occurred, and churning a page that scores well would be its own kind of theater. Two cosmetic observations logged but deliberately not counted as failures: a 2-col mobile stat grid leaves one tile alone in row 3 (ordinary odd-count trailing gap), and an empty Board "Backlog" column renders with no empty-state message.
  **Routed elsewhere, not against this row:** primary CTAs (`+ Add task`, `Open triage`, `+ Add widget`) render with no visible fill — `getComputedStyle` returns `rgb(255,255,255)` because `--primary` resolves to `#fff`. That is **intentional and documented** at `app.css:159-171` ("in the shell `--primary` is white with blue delivered via `--accent`/`--ring`/`--secondary`/`--sidebar-*` — do NOT simplify this to a blue `--primary` or it stops matching CRM"). It is a contrast/affordance concern, not spacing — belongs with the accessibility or design-system lens. Separately, a truncated mobile breadcrumb is App Shell chrome, not fixable from `apps/project-management-app`.
