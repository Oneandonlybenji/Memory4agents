---
status: active
source-report: .agents/reports/app-crm/CRM_SHELL_UX_REVIEW_2026-07-20.md
source-basename: CRM_SHELL_UX_REVIEW_2026-07-20.md
category: app-crm
lane: CRMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/CRM_SHELL_UX_REVIEW_2026_07_20_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CRM_SHELL_UX_REVIEW_2026_07_20 — execution checklist

Source report: `CRM_SHELL_UX_REVIEW_2026-07-20.md` (`.agents/reports/app-crm/CRM_SHELL_UX_REVIEW_2026-07-20.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM shell review — sidebar, header, page templates — sections: Headline: three root causes explain most of what looks wrong; What's working well; Other findings; Suggested order of work; Coverage / what was NOT verified.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/creative-shell-crm-depth-parity-checklist-2026-07-20.md` — 27/31 done (87%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Current scoped execution — 2026-07-30 CRM sidebar restyle

- [x] Confirm current CRM/shared-sidebar ownership, dirty scope, and relevant checklist rows
- [x] Add CRM-only sidebar visual hierarchy, active-state hooks, and preview/deferred route labels without changing route ownership
- [x] Verify the sidebar restyle with focused source tests and available style/type checks (`git diff --check`, focused CRM sidebar source test, App Shell sidebar/selector tests, CRM `check-types`, and CRM lint passed/returned clean exit; broad design-token, App Shell typecheck, shell, repo-structure, and live route probes have blockers recorded in this run)

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-crm/CRM_SHELL_UX_REVIEW_2026-07-20.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Headline: three root causes explain most of what looks wrong

- [ ] Assess & close: **Contacts filter bar** stacks 16+ native `<select>`s in a narrow centred column that fills the
- [ ] Assess & close: Page action buttons (`Refresh` / `Add contact`, `New deal` / `Import`) stack vertically instead
- [ ] Assess & close: Dashboard `<h1>` renders as **"Das…"** — the title column is squeezed to ~1/6 width and truncated.
- [ ] Assess & close: The search icon in `CrmSearchField` lands *below* its input (measured: input top 443px, icon top
- [ ] Assess & close: The 34 handed-off routes leave **no discoverable path** to their new owner — no link, no badge —
- [ ] Assess & close: The sidebar footer silently loses its **Settings** icon (`settings` → `/profile` is a

### Phase 3 — What's working well

- [ ] Assess & close: **Zero broken nav links.** All 123 unique nav routeIds resolve to a registered route in
- [ ] Assess & close: **Honest deferred-surface governance.** `crm-deferred-surface-governance.ts` explicitly classifies
- [ ] Assess & close: **Mobile is better executed than desktop.** Header collapses cleanly to hamburger + title + New +
- [ ] Assess & close: **Sidebar state handling.** Collapse persists to a CRM-namespaced `localStorage` key
- [ ] Assess & close: **Migration to the shared `WorkspaceSidebar`/`WorkspaceAppFrame` primitive is done** — the
- [ ] Assess & close: **A real error boundary exists** with recovery actions (Reload / Back to CRM home / Back to
- [ ] Assess & close: **Stat strips and page headers read well** where they render correctly — Companies and Pipeline
- [ ] Assess & close: **`CrmDataTable` and `CrmTabBar` are exemplary.** `CrmDataTable.tsx:355-525` has real

### Phase 4 — Other findings

- [ ] Assess & close: **`aria-current` is never set on desktop.** `workspace-sidebar.tsx:508-514` computes `isActive`
- [ ] Assess & close: **Mobile nav is sourced from the wrong set.** `MobileBottomNav.tsx:6-9` reads
- [ ] Assess & close: **No test covers the rendered nav.** `crm-alpha-readiness.test.ts:74-107` asserts only against
- [ ] Assess & close: **Focus-visible styling is orphaned.** `app.css:1744-1751` styles `.sidebar-item-idle` /
- [ ] Assess & close: **~350 lines of dead CSS** from the pre-migration bespoke sidebar:
- [ ] Assess & close: **Long labels truncate hard** at the collapsed rail width — "Niche…", "Sales…", "Territory & …",
- [ ] Assess & close: `workspace-app-frame.tsx:183-199` force-expands the sidebar on every `desktopLarge` media match
- [ ] Assess & close: **There is no way to sign out or reach profile settings from inside CRM.** `UserMenu.tsx` exists —

### Phase 5 — Suggested order of work

- [ ] Assess & close: `--crm-color-icon` → accent. One line, changes the feel of every screen. *(trivial)*
- [ ] Assess & close: Fix `/crm/invoices` crash. *(small, but it's a dead route today)*
- [ ] Assess & close: De-duplicate the Tailwind utility layer — unblocks the filter bar, the truncated dashboard title,
- [ ] Assess & close: `aria-current` + collapse the double `<h1>` to one. *(two small a11y fixes on every page)*
- [ ] Assess & close: Decide the nav-filter question (delete 73 dead literals vs badge-not-drop), then reconcile the
- [ ] Assess & close: Bring Documents onto the shared page template; replace native `<select>`s with the DS control.

### Phase 6 — Coverage / what was NOT verified

- [ ] Assess & close: **Live coverage was 6 routes**: home, contacts, companies, pipeline, documents, invoices (plus
- [ ] Assess & close: **No record/detail page was captured live.** The three-pattern detail-page finding is source-only.
- [ ] Assess & close: The `--crm-color-icon` red is *dark-theme-untested*; only the light theme was captured.
- [ ] Assess & close: No build, lint, or type-check was run. Nothing in the repo was modified by this review.
- [ ] Assess & close: One source audit reported the Tailwind emission gap as "appears closed" based on a local `.next`

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-crm/CRM_SHELL_UX_REVIEW_2026-07-20.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
