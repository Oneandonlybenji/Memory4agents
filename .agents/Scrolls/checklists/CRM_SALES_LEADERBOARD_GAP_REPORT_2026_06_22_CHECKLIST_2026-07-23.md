---
status: active
source-report: .agents/reports/app-crm/CRM_SALES_LEADERBOARD_GAP_REPORT_2026-06-22.md
source-basename: CRM_SALES_LEADERBOARD_GAP_REPORT_2026-06-22.md
category: app-crm
lane: CRMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/CRM_SALES_LEADERBOARD_GAP_REPORT_2026_06_22_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CRM_SALES_LEADERBOARD_GAP_REPORT_2026_06_22 — execution checklist

Source report: `CRM_SALES_LEADERBOARD_GAP_REPORT_2026-06-22.md` (`.agents/reports/app-crm/CRM_SALES_LEADERBOARD_GAP_REPORT_2026-06-22.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM Sales Leaderboard Gap Report — sections: 1. What a production sales leaderboard needs; 2. Current CRM evidence; 3. Gap Assessment; 4. Recommended implementation path; 5. Status summary.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md` — 34/58 done (59%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DS_GAP_CLOSURE_2026-07-11.md` — 0/7 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-crm/CRM_SALES_LEADERBOARD_GAP_REPORT_2026-06-22.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1. What a production sales leaderboard needs

- [ ] Assess & close: **CRM-synced, low-latency data:** Salesforce recommends connecting the leaderboard to CRM and adjacent data sources so stats update in real time and reps do not re-enter numbers manually. G2's sales gamification category also treats CRM/data-system integration as a qualifying requirement.
- [ ] Assess & close: **Fair rank metrics:** Outreach's pipeline dashboard ranks reps in a user rollup by quota attainment. Current leaderboard guidance recommends quota attainment as the fair default when territories differ, then layering in controllable activities and progress metrics.
- [ ] Assess & close: **Outcome plus behavior metrics:** A useful board should mix lagging outcomes such as closed-won revenue, quota attainment, win rate, average deal size, and cycle length with leading inputs such as meetings booked, pipeline created, stage movement, and activity quality.
- [ ] Assess & close: **Progress and reset mechanics:** Good leaderboards include weekly/monthly/quarterly windows, most-improved views, team views, and coaching signals so the board does not only reward the same top performers.
- [ ] Assess & close: **Trust and payout alignment:** The number a rep competes on should match the number managers and compensation use, or the board becomes a visible source of disputes.
- [ ] Assess & close: **Private/public presentation controls:** A leaderboard can be public, private, team-level, manager-only, or rep-personal depending on culture and performance-management risk.
- [ ] Assess & close: Salesforce, [Learn How to Use a Sales Leaderboard](https://www.salesforce.com/blog/sales/sales-leaderboard/)
- [ ] Assess & close: G2, [Best Sales Gamification Software](https://www.g2.com/categories/sales-gamification)

### Phase 3 — 4. Recommended implementation path

- [ ] Assess & close: **Define the server contract first.**
- [ ] Assess & close: Add `CrmSalesLeaderboardEntryDTO`, `CrmSalesLeaderboardSnapshotDTO`, and filters for period, team, manager, owner, ranking mode, and visibility.
- [ ] Assess & close: Add a frontend query key like `crmQueryKeys.salesLeaderboard(filters)`.
- [ ] Assess & close: Add `/backend/crm/sales/leaderboard` and `/backend/crm/sales/leaderboard/snapshots`.
- [ ] Assess & close: **Add the minimum data model.**
- [ ] Assess & close: `crm_sales_quota_periods`: period type, start/end, status.
- [ ] Assess & close: `crm_sales_quotas`: rep/team quota targets by period and currency.
- [ ] Assess & close: `crm_sales_leaderboard_snapshots`: immutable calculated results and formula version.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-crm/CRM_SALES_LEADERBOARD_GAP_REPORT_2026-06-22.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
