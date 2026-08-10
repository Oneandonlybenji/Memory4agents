# FINANCE.final — Finance App Checklist Master Index & P0/P1/P2 Priority

Single source of truth linking **every** Finance-app checklist and ranking each one P0/P1/P2
by ship-impact. Priority is assigned per-checklist (the whole checklist as a unit), then the
remaining open work inside each is summarized so you can burn down top-to-bottom.

- **P0 — Ship-blockers.** A paying customer cannot safely sign up, pay, and use the GA Finance surface (reporting / CFO workspace) in production until these close. Production-runtime, real-data trust, and live proof gates live here.
- **P1 — Core capability & experience.** Makes Finance a genuine CFO operating system — the non-GA routes (CFO feature set, card program, workflow builders). Not release-gating for the current GA surface, but where the differentiated product value lives.
- **P2 — Hygiene, polish, mechanical, and closed.** Tokenization and component inventory kept for the record; nothing that blocks ship or capability.

Generated 2026-07-11 from live checklist state. All links are relative to this
`checklists/` directory. Counts are `done/total` over checkbox rows only (line-anchored
`^\s*[-*] \[.\]`); refresh by re-running the grep in each file.

---

## Snapshot (all active checklists)

| Priority | Checklist | Done/Total | State |
| --- | --- | --- | --- |
| **P0** | [finance-production-readiness.md](./finance-production-readiness.md) | 24/37 | 13 open — staging/prod secrets, real ingestion, `/status`, row counts, authenticated smoke |
| **P1** | [cfo-finance-workspace-feature-gap-checklist.md](./cfo-finance-workspace-feature-gap-checklist.md) | 18/80 | 62 open — CFO operating-system feature set (forecast, AR/AP, statements) |
| **P1** | [card-management-service-checklist.md](./card-management-service-checklist.md) | 117/124 | 7 open — provider sandbox + authenticated live-proof gates |
| **P1** | [finance-builders-workflows-checklist-2026-07-10.md](./finance-builders-workflows-checklist-2026-07-10.md) | 0/8 | ~6 real open — wire/decide adjustment + expense-approval workflows |
| **P2** | [finance-components.md](./finance-components.md) | 23/27 | 4 open — component inventory / DS coverage |
| **P2** | [finance-app.md](./finance-app.md) | 16/20 | 4 open — CSS tokenization hygiene |

Totals across active checklists: **198 done / 296 tracked** (~98 open).

---

## P0 — Ship-blockers

Nothing about the GA Finance surface is "shippable to a paying customer" until this closes.
The common thread is **production runtime + real-data trust + live proof**, which no amount of
green unit tests substitutes for.

### [finance-production-readiness.md](./finance-production-readiness.md) — 24/37
The literal GA gate: take `apps/finance-app` from `transitional` to production on the current GA route surface (`/finance/`, accounts, cashflow, log, vendors, approvals, reports). Code posture is already contract-enforced (real-data flags default-safe, `FINANCE_INGESTION_TOKEN` production-required, scheduled-ingestion adapter + retry/alert wired and unit-tested). The 13 open rows are **operational proof**:
- **Runtime posture** — provision a named staging target, set the real-data flags (token ≥ 32 chars from the secrets manager), confirm `SecurityRuntimeStartupValidator` passes, record target+date; repeat on production.
- **Live ingestion** — choose the production upstream source export (none exists yet), assign the scheduler owner.
- **Data proof** — `/backend/finance/status` reports `activeMode=integrated`, `snapshotAvailable=true`, `snapshotStale=false`; record staging/prod table row counts.
- **Browser proof** — empty / loading / error / stale-banner states against a controlled backend; export/download proof; the finance-live Playwright pass.

---

## P1 — Core capability & experience

The reason to build Finance beyond a snapshot workspace: a CFO-grade operating system, a card
program, and configurable finance workflows. Not GA-gating, but where the product value lives.
The GA-route-surface line is the discriminator — everything here rides on **preview / transition /
lab-backed routes**, not the shipped GA gate.

### [cfo-finance-workspace-feature-gap-checklist.md](./cfo-finance-workspace-feature-gap-checklist.md) — 18/80
The biggest strategic bet: turn Finance from a finance-ops snapshot workspace into a CFO-grade finance operating system. Explicitly separate from production-readiness (which proves the current GA surface). The synthetic overview has already been replaced with the backend-backed dashboard path. The 62 open rows span a **Trusted Data Foundation** (production upstream source, ingestion owner, integrated `/status`, row counts, disable seeded fallback outside dev — this overlaps the P0 readiness work) plus the large missing feature set: **scenario planning / budget-vs-actual / rolling cash runway / forecast lock, backend-owned accounts receivable + AR aging + collections + DSO,** and finance-owner sign-off on representative values. Sequence after the P0 data foundation is in reach; its P0-labelled data rows are satisfied largely by closing `finance-production-readiness.md`.

### [card-management-service-checklist.md](./card-management-service-checklist.md) — 117/124
Turn Finance card management from a mock-only sandbox surface into a production-ready, provider-neutral card program. 94% done and near the P1/P0 line — but card management is an explicitly preview/sandbox route (`/finance/card-management` redirects without staged access), so a customer can sign up, pay, and use the GA Finance workspace without it. The compliance groundwork (PCI scope statement, KYC/KYB ownership, webhook signing/replay/idempotency design) is already `[x]`; the 7 open rows are all **runtime/live-proof gates**: authenticated `GET /backend/finance/cards` with source metadata, spend-control update proof, provider sandbox webhook + authorization proof (event IDs, signature verification, normalized rows), a staging run with seeded fallback disabled, and the final "ready" record. Note: **those 7 rows become P0-grade the moment the card program actually ships** — do not skip the money/provider proof.

### [finance-builders-workflows-checklist-2026-07-10.md](./finance-builders-workflows-checklist-2026-07-10.md) — 0/8
Live capability wiring for two finance workflows (systems A27–A28). Real open work is ~6 items (2 rows are non-actionable "Reference schema:" pointers): **A27 Accounting Adjustment Workflow** — decide build-a-UI-vs-defer for the prepare→review→approve→post stage machine, wire the orphaned `useFinanceAdjustments` hook (consumed by zero components today) or remove it, add a write/stage-transition endpoint (the contract is read-only), and prove a real-data path beyond the lab seed. **A28 Employee Expense Approval** — verify live-vs-seed runtime flags and document whether the fixed two-step approval is intentional.

---

## P2 — Hygiene, polish, mechanical & closed

Keep Finance healthy; none of these block ship or capability. Fold into whatever component/CSS
surface you're already touching.

### Open
- **[finance-components.md](./finance-components.md) — 23/27.** Component inventory & DS coverage for the 22 files under `finance_components/`: confirm each still belongs app-owned, mark `@wa-aas/ui` migration candidates, add Storybook/API/a11y coverage, verify keyboard / responsive / forced-colors / reduced-motion for interactive UI.
- **[finance-app.md](./finance-app.md) — 16/20.** CSS tokenization hygiene (already 0 raw colors/units/effects/typography). Open: visual parity review, `prefers-reduced-motion`, `forced-colors` legibility, and a post-migration build/type check.

---

## Legacy / superseded (do not burn down here)

Under [`./legacy/`](./legacy/) — kept for history; superseded by the active checklists above.
Excluded from the P0/P1/P2 totals.
- [legacy/PRODUCTION_CHECKLIST.md](./legacy/PRODUCTION_CHECKLIST.md) — 33/63 (superseded by `finance-production-readiness.md`).
- [legacy/finance-pre-prod-qa-checklist.md](./legacy/finance-pre-prod-qa-checklist.md) — 0/119 (superseded pre-prod QA sweep).
- [legacy/QA_CHECKLIST.md](./legacy/QA_CHECKLIST.md) — reference doc, no checkboxes.
- `legacy/memory/finance-pre-prod-qa-checklist.md` — duplicate snapshot of `legacy/finance-pre-prod-qa-checklist.md`.

---

## Suggested burn-down order

1. **P0 GA gate** — close `finance-production-readiness.md`: provision staging → set real-data flags + startup validation → choose production upstream source + scheduler owner → integrated `/backend/finance/status` + table row counts → authenticated browser smoke (empty/loading/error/stale + export). This is the only thing between the current GA surface and a paying customer.
2. **P1 data foundation** — the "P0 Trusted Data Foundation" rows in `cfo-finance-workspace-feature-gap-checklist.md` are largely satisfied by step 1; sweep the remainder (disable seeded fallback outside dev, finance-owner value sign-off) next.
3. **P1 card program (only if shipping cards)** — finish the 7 live-proof rows in `card-management-service-checklist.md`; treat them as P0-grade money/PCI gates before enabling the program.
4. **P1 CFO feature build-out** — the large `cfo-finance-workspace-feature-gap` feature set (scenario planning, forecast lock, AR/AP + collections + DSO, financial statements) per route, each with contract + schema + RBAC + audit + browser proof.
5. **P1 workflow wiring** — `finance-builders-workflows` A27/A28 build-or-defer decisions and the adjustment write endpoint.
6. **P2** — fold `finance-components` and `finance-app` tokenization into whatever component/CSS surface you're already in; don't schedule standalone.
