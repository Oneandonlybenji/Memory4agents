---
status: active
source-report: .agents/reports/app-finance/FINANCE_ROUTING_OWNERSHIP_REVIEW_2026-07-16.md
source-basename: FINANCE_ROUTING_OWNERSHIP_REVIEW_2026-07-16.md
category: app-finance
lane: Financescrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/FINANCE_ROUTING_OWNERSHIP_REVIEW_2026_07_16_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# FINANCE_ROUTING_OWNERSHIP_REVIEW_2026_07_16 — execution checklist

Source report: `FINANCE_ROUTING_OWNERSHIP_REVIEW_2026-07-16.md` (`.agents/reports/app-finance/FINANCE_ROUTING_OWNERSHIP_REVIEW_2026-07-16.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Finance Routing Ownership Review — sections: Scope; Implementation Update — 2026-07-16; Final Route Ownership Outcome; Before-State Executive Verdict; Before-State Route Inventory; Ownership Findings; Missing Finance-Native Pages; Target Information Architecture.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/FINANCE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md` — 96/96 done (100%), name-overlap score 3
  - `.agents/knowledge-base/Scrolls/apps/Creativescrolls/checklists/CREATIVE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md` — 124/131 done (95%), name-overlap score 2
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-finance/FINANCE_ROUTING_OWNERSHIP_REVIEW_2026-07-16.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Scope

- [ ] Assess & close: Which pages belong in the Finance app?
- [ ] Assess & close: Which current Finance pages belong in App Shell, Sandbox, or focused tool surfaces?
- [ ] Assess & close: Which Finance-native pages are missing despite already having backend contracts and frontend query hooks?
- [ ] Assess & close: Finance route ownership and readiness in `apps/app-shell-app/contracts/finance/src/routes.ts`.
- [ ] Assess & close: Finance router wiring in `apps/finance-app/src/app/routes.ts`.
- [ ] Assess & close: Finance sidebar and group construction in `apps/finance-app/src/app/finance_components/layout.tsx`.
- [ ] Assess & close: Finance route visibility and permission gates in `apps/finance-app/src/app/route-visibility.ts`.
- [ ] Assess & close: Finance API contracts in `apps/app-shell-app/contracts/finance/src/api-contract.ts`.

### Phase 3 — Implementation Update — 2026-07-16

- [ ] Assess & close: Added one shared Finance navigation model consumed by the sidebar and command
- [ ] Assess & close: Removed Finance canonical/navigation ownership for memory, site payment
- [ ] Assess & close: Moved market-radar implementations to Sandbox tool ownership and registered
- [ ] Assess & close: Moved site payment-provider presentation into the App Shell integrations
- [ ] Assess & close: Moved Merchants and Card Management into Finance-owned page files and renamed
- [ ] Assess & close: Added native preview pages for Accounting, Close, Adjustments,
- [ ] Assess & close: Added before-state, redirect/telemetry, ownership-boundary, navigation, and

### Phase 4 — Final Route Ownership Outcome

- [ ] Assess & close: 21 canonical Finance routes replace the 33-route before state.
- [ ] Assess & close: Duplicate `live-*` and health aliases are compatibility redirects.
- [ ] Assess & close: Finance navigation is organized around Overview, Cash & Treasury,
- [ ] Assess & close: Memory diagnostics and site payment-provider presentation are no longer
- [ ] Assess & close: Board, Finance-log prototypes, and market-radar tools are Sandbox-owned.
- [ ] Assess & close: Merchants and Card Management are Finance-owned source pages.
- [ ] Assess & close: Accounting, Close, Adjustments, Reconciliation, Intercompany, Statements,
- [ ] Assess & close: The merchant frontend/API drift was repaired by registering merchant,

### Phase 5 — Before-State Executive Verdict

- [ ] Assess & close: 33 canonical Finance routes.
- [ ] Assess & close: 7 ready routes.
- [ ] Assess & close: 25 preview routes.
- [ ] Assess & close: 1 hidden route.
- [ ] Assess & close: 6 legacy redirects.
- [ ] Assess & close: Real Finance workflows backed by Finance APIs.
- [ ] Assess & close: Migrated Sandbox prototypes and direct Sandbox page bridges.
- [ ] Assess & close: General-purpose market-analysis and diagnostic tools.

### Phase 6 — Ownership Findings

- [ ] Assess & close: Remove it from Finance production navigation.
- [ ] Assess & close: Either delete it, keep it as a hidden development diagnostic, or move the presentation into an App Shell admin/diagnostics surface.
- [ ] Assess & close: If Finance-specific event filtering remains useful, express it as a filter over an App Shell-owned memory/event viewer rather than a Finance product route.
- [ ] Assess & close: Move the presentation into the App Shell company/integration settings flow, such as the existing team integrations surface.
- [ ] Assess & close: Keep the backend endpoint, provider rules, and financial authority in the Finance domain.
- [ ] Assess & close: Preserve a temporary compatibility handoff from the old Finance route.
- [ ] Assess & close: Board meetings.
- [ ] Assess & close: Investor updates.

### Phase 7 — Recommended Route Disposition

- [ ] Assess & close: `/finance/`
- [ ] Assess & close: `/finance/accounts`
- [ ] Assess & close: `/finance/cashflow`
- [ ] Assess & close: `/finance/log`
- [ ] Assess & close: `/finance/approvals`, renamed in navigation to Expense Approvals
- [ ] Assess & close: `/finance/reports`
- [ ] Assess & close: `/finance/vendors`
- [ ] Assess & close: `/finance/taxes`, preview

### Phase 8 — Proof Collected

- [ ] Assess & close: App Shell route and payment-provider ownership tests: 20 pass.
- [ ] Assess & close: Sandbox route-contract tests: 8 pass.
- [ ] Assess & close: Route-index master selection tests: 6 pass.
- [ ] Assess & close: `bun run quality:shell`: pass.
- [ ] Assess & close: Finance Next 16.2.4 production build: pass.
- [ ] Assess & close: Scoped route-index refresh and check: current.
- [ ] Assess & close: `/finance/`.
- [ ] Assess & close: `/finance/accounting`.

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-finance/FINANCE_ROUTING_OWNERSHIP_REVIEW_2026-07-16.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
