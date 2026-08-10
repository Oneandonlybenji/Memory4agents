# Finance — Human Blockers (app)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `apps/finance-app`
Reference doc: [app-shell human blockers](../app-shell/HUMAN_SHELL_BLOCKERS.md) — the hand-curated model for this format

Open rows from this surface's checklists that look like they need a **human**:
a decision, an external credential, provider billing, a deployed host, or manual
evidence. No agent closes these regardless of fleet size.

> **First-pass extraction — needs an owner review.** These rows were matched by
> keyword, then filtered for the known false-positive shapes. The App Shell
> audit found ~40% of *raw* keyword hits were not real blockers — but that was
> measured before filtering, and the dominant shapes it found (verification
> narrative, styling debt) are now stripped upfront. So **treat ~40% as an
> app-shell-derived upper bound, not a per-surface measurement** — the residual
> rate here is likely lower, and over-pruning would discard real blockers.
> **This doc owns no rows** — close each one in the source checklist cited
> beside it.

> **Scope note.** Registered as an **app**, not a tool (owner decision 2026-08-01). Its former `tools/` capsule sources are folded in here so no rows were lost. The capsule's own `Promotion owning-app decision` row *is* this decision — update it in the generated capsule rather than ticking it here.

| | Count |
| --- | ---: |
| Needs a human / credential / provider | 49 |
| Needs a deployed or public host | 27 |
| **Total candidate blockers** | **76** |
| Checklists scanned | 30 |

## Needs a human, credential, or provider (49)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] Run staging with provider sandbox webhooks, seeded test cards, and realistic authorization events before production credentials are configured.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/card-management-service-checklist.md:120`</sub>
- [ ] Record deployment target, provider sandbox event IDs, row counts, authenticated probes, and source metadata before marking card management ready.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/card-management-service-checklist.md:121`</sub>
- [ ] Provider sandbox webhook proof captured with event ID, signature verification, idempotency behavior, and normalized database rows.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/card-management-service-checklist.md:164`</sub>
- [ ] Provider sandbox authorization proof captured with received, decided, and final provider outcome events.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/card-management-service-checklist.md:165`</sub>
- [ ] Staging or production flags recorded with seeded fallback disabled and provider credentials configured through approved secret storage.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/card-management-service-checklist.md:168`</sub>
- [ ] Finance owner signs off on representative values for liquidity, cash flow, account balances, vendor spend, AR/AP aging, forecast, and financial statements.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md:26`</sub>
- [ ] Add AP aging, vendor bill intake, bill approval, payment scheduling, payment run approval, and DPO metrics.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md:67`</sub>
- [ ] Add purchase orders, commitments, renewals, contract obligations, and budget encumbrance.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md:68`</sub>
- [ ] Connect vendor contract savings opportunities to renewal dates, usage, procurement decisions, and realized savings.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md:69`</sub>
- [ ] Add liquidity scenarios with minimum cash, payroll coverage, debt-service coverage, and vendor-payment constraints.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md:76`</sub>
- [ ] Add hedge or manual FX action tracking if a finance owner confirms this is in scope.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md:78`</sub>
- [ ] Add delegated authority matrix by amount, department, entity, vendor, payment type, and spend category.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md:83`</sub>
- [ ] Add segregation-of-duties checks for journal posting, payment approval, card issuance, vendor changes, and report exports.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md:84`</sub>
- [ ] Include P&L, balance sheet, cash-flow statement, runway, budget variance, forecast variance, revenue bridge, margin bridge, working-capital bridge, and vendor risk.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md:92`</sub>
- [ ] Keep personal taxes preview-gated unless compliance/provider sign-off approves promotion.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md:100`</sub>
- [ ] Promotion owning-app decision is resolved. Current value: `pending`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists/tools/finance.final.md:43`</sub>
- [ ] Promotion production-data decision is resolved. Current value: `pending`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists/tools/finance.final.md:44`</sub>
- [ ] Re-read `.agents/reports/strategy-and-assessments/algorithms-by-category/01-finance-pricing.md` and confirm which findings are still true in the current repo
      <sub>`.agents/Scrolls/checklists/01_FINANCE_PRICING_CHECKLIST_2026-07-23.md:36`</sub>
- [ ] Update `.agents/reports/strategy-and-assessments/algorithms-by-category/01-finance-pricing.md` so it reflects reality (or mark it retired)
      <sub>`.agents/Scrolls/checklists/01_FINANCE_PRICING_CHECKLIST_2026-07-23.md:75`</sub>
- [ ] PENDING: manual round-trip (flip provider in UI → /payments/config returns it, no restart).
      <sub>`.agents/Scrolls/checklists/finance-payment-provider-rotation-ui-2026-07-10.md:56`</sub>
- [ ] [P2][🅘][🔒] Dispute/chargeback **evidence submission via provider API** — *not built; needs live Stripe.*
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:76`</sub>
- [ ] [P1][🔒] Run **staging** with provider sandbox webhooks + seeded test cards + realistic auth events before prod creds.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:80`</sub>
- [ ] [P1][🔒] Record deployment target, provider sandbox event IDs, row counts, authenticated probes, source metadata before "ready."
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:81`</sub>
- [ ] [P1][🅠][🔒] Provider sandbox **webhook** proof (event ID, signature verify, idempotency, normalized DB rows).
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:84`</sub>
- [ ] [P1][🅠][🔒] Provider sandbox **authorization** proof (received → decided → final provider outcome events).
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:85`</sub>
- [ ] [P1][🔒] Staging/prod flags recorded: seeded fallback disabled, creds via approved secret storage.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:86`</sub>
- [ ] [P0][🅠][🔒] Manual round-trip: flip provider in UI → `/payments/config` returns it, no restart (needs live env).
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:90`</sub>
- [ ] [P0][🅠][🔒] Finance snapshot shows the charge tagged with the provider (verify during sandbox charge).
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:101`</sub>
- [ ] [P0][🔒] **Production credential values** stored as deploy secrets (not committed).
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:114`</sub>
- [ ] [P0][🔒] **Apple Pay domain registration** — register live LC domain + serve the association file.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:118`</sub>
- [ ] [P1][🔒] Finance owner signs off on representative values (liquidity, cash flow, balances, vendor spend, AR/AP aging, forecast, statements).
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:154`</sub>
- [ ] [P2][🅑] AP aging, vendor bill intake, bill approval, payment scheduling, payment-run approval, DPO.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:177`</sub>
- [ ] [P2][🅑] Purchase orders, commitments, renewals, contract obligations, budget encumbrance.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:178`</sub>
- [ ] [P2][🅑] Vendor contract savings → renewal dates, usage, procurement decisions, realized savings.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:179`</sub>
- [ ] [P2][🅑] Liquidity scenarios: min cash, payroll coverage, debt-service coverage, vendor-payment constraints.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:184`</sub>
- [ ] [P2][🅑][🔒] Hedge / manual FX action tracking (only if finance owner confirms scope).
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:186`</sub>
- [ ] [P2][🅑] Delegated authority matrix by amount, department, entity, vendor, payment type, spend category.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:189`</sub>
- [ ] [P2][🅑] Segregation-of-duties checks (journal posting, payment approval, card issuance, vendor changes, exports).
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:190`</sub>
- [ ] [P2][🅑] Include P&L, balance sheet, cash-flow, runway, budget/forecast variance, revenue/margin/working-capital bridges, vendor risk.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:196`</sub>
- [ ] [P2][🅑][🔒] Keep personal taxes preview-gated unless compliance/provider sign-off approves promotion.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:202`</sub>
- [ ] **Square** — create/confirm Developer account with **Sandbox + Production** apps; obtain production credential values; store as **deploy secrets** (never commit). → *Square Phase 1*
      <sub>`.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md:11`</sub>
- [ ] **Card program** — confirm provider credentials via approved secret storage (seeded fallback disabled). → *Card Mgmt Runtime Proof Gate*
      <sub>`.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md:14`</sub>
- [ ] **Apple Pay domain registration** — register the live Lead Caravan domain with Square + serve the association file. → *Square Phase 1*
      <sub>`.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md:18`</sub>
- [ ] Apply **V249** to the live DB + redeploy the live checkout (provider-rotation). → *Rotation UI Verify*
      <sub>`.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md:21`</sub>
- [ ] End-to-end **sandbox charge** through the deployed sandbox — Square, then Auth.net, then NMI; confirm each **finance snapshot row is tagged with the provider**. → *Square / Auth.Net+NMI*
      <sub>`.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md:33`</sub>
- [ ] Card-Mgmt runtime proofs: authenticated `GET /backend/finance/cards`, spend-control update, provider sandbox **webhook** + **authorization** proofs (event IDs, signature, idempotency, normalized rows). → *Card Mgmt*
      <sub>`.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md:36`</sub>
- [ ] **Finance-owner sign-off** on representative values (liquidity, cash flow, balances, vendor spend, AR/AP aging, forecast, statements). → *CFO Definition of Done*
      <sub>`.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md:41`</sub>
- [ ] Evidence submission via provider API. **Not built** (needs live Stripe).
      <sub>`.agents/Scrolls/checklists/FINANCE_PAYFAC_FEATURE_GAP_CHECKLIST_2026-07-05.md:258`</sub>
- [ ] Reconcile personal DB credentials, provider secrets, snapshot ingestion, and tenant-scope boundaries.
      <sub>`.agents/Scrolls/checklists/SERVICE_FINANCE.final.md:20`</sub>

## Needs a deployed or public host (27)

Cannot be proven from local code — needs a real deployment.

- [ ] Choose and document the production upstream finance source export for scheduled ingestion.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md:30`</sub>
- [ ] Verify `/backend/finance/status` reports `activeMode=integrated`, `snapshotAvailable=true`, and `snapshotStale=false` after a scheduled staging run.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md:32`</sub>
- [ ] Record staging and production table row counts for all GA finance tables.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md:33`</sub>
- [ ] Provision a named staging target and set the real-data finance flags (token ≥ 32 chars from the
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-production-readiness.md:21`</sub>
- [ ] Record the exact staging deployment target + date where flags were verified.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-production-readiness.md:24`</sub>
- [ ] Repeat the flag set + verification on the production target; record target + date.
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-production-readiness.md:25`</sub>
- [ ] Choose the **production** upstream source export (no automated upstream exists yet; only a local
      <sub>`.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-production-readiness.md:35`</sub>
- [ ] App readiness tracked in `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-production-readiness.md` — do not duplicate rows here.
      <sub>`.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/finance/market-checklist.md:6`</sub>
- [ ] Cover currency/precision edge cases: sub-cent inputs, negative/refund amounts, max-value overflow
      <sub>`.agents/Scrolls/checklists/01_FINANCE_PRICING_CHECKLIST_2026-07-23.md:44`</sub>
- [ ] [P0][🔒] **Square Developer account** with both Sandbox and Production applications.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:113`</sub>
- [ ] [P0][🔒][🅟] `SQUARE_ENVIRONMENT=production` set for prod (defaults to `sandbox`) — ops sets the value; platform-ops wires config.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:115`</sub>
- [ ] [P0][🅠][🔒] **End-to-end sandbox charge** — full test card + wallet charge through deployed sandbox.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:120`</sub>
- [ ] [P0][🔒] **Production cutover smoke** — one real low-value prod charge end-to-end, then refund it.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:121`</sub>
- [ ] [P0][🔒][🅟] Provision a named staging target + set real-data finance flags (token ≥ 32 chars).
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:131`</sub>
- [ ] [P0][🔒] Record the exact staging deployment target + date where flags were verified.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:133`</sub>
- [ ] [P0][🔒] Repeat the flag set + verification on the **production** target; record target + date.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:134`</sub>
- [ ] [P0][🔒] Choose the **production** upstream source export (no automated upstream exists yet).
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:136`</sub>
- [ ] [P0][🔒] Choose + document the production upstream finance source export. *(= Prod-Readiness dup)*
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:156`</sub>
- [ ] [P0][🅠][🔒] Verify `/backend/finance/status` = integrated/available/not-stale after a scheduled staging run.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:158`</sub>
- [ ] [P0][🅠][🔒] Record staging + production table row counts for all GA finance tables.
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:159`</sub>
- [ ] [P1][🅑] Scenario planning: base / upside / downside / custom + side-by-side variance. *(2026-07-11: backend slice code-complete + **compiled** in the consolidated build: V250 tables + `GET /backend/finance/planning/scenarios` + FinancePlanningService/Repository + contract `planning.ts` (tests green). Remaining before flip: register routes in api-contract.ts, frontend, deploy proof.)*
      <sub>`.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md:166`</sub>
- [ ] Set **`SQUARE_ENVIRONMENT=production`** on the prod deployment (value is human-supplied; wiring is ready). → *Square Phase 1*
      <sub>`.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md:22`</sub>
- [ ] Provision a **named staging target** + set real-data finance flags (ingestion token ≥ 32 chars, seeded fallback OFF, testing banner OFF). → *Prod-Readiness Runtime Posture*
      <sub>`.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md:23`</sub>
- [ ] Repeat the flag set + startup validation on the **production** target; record target + date. → *Prod-Readiness*
      <sub>`.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md:25`</sub>
- [ ] Choose + document the **production upstream finance source export** (no automated upstream exists yet — only a local export). → *Prod-Readiness / CFO P0 (duplicated)*
      <sub>`.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md:28`</sub>
- [ ] **Production cutover smoke** — one real low-value prod charge end-to-end, then refund it. → *Square Phase 1*
      <sub>`.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md:35`</sub>
- [ ] Verify `GET /backend/finance/status` reports `activeMode=integrated`, `snapshotAvailable=true`, `snapshotStale=false` after a scheduled staging run; **record staging + prod row counts** for all GA finance tables. → *Prod-Readiness / CFO P0*
      <sub>`.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md:37`</sub>

## Checklists scanned (30)

- `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/card-management-service-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/cfo-finance-workspace-feature-gap-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-app.md`
- `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-builders-workflows-checklist-2026-07-10.md`
- `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-components.md`
- `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-core-route-load-checklist-2026-07-20.md`
- `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-kotlin-generation-checklist-2026-07-22.md`
- `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-production-readiness.md`
- `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/FINANCE.final.md`
- `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/FINANCE_AIRTABLE_POSTGRES_1_TO_1_SYNC_CHECKLIST_2026-07-27.md`
- `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/FINANCE_DS_GAP_CLOSURE_2026-07-11.md`
- `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/FINANCE_ROUTING_OWNERSHIP_EXECUTION_CHECKLIST_2026-07-16.md`
- `.agents/knowledge-base/Scrolls/apps/Toolsscrolls/checklists/tools/finance.final.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/finance/market-checklist.md`
- `.agents/Scrolls/checklists/01_FINANCE_PRICING_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CHAT_CRM_PROJECTS_FINANCE_CREATIVE_PAGE_INDEX_2026_07_16_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/creative-finance-backend-data-speed-completion-checklist-2026-07-25.md`
- `.agents/Scrolls/checklists/creative-finance-data-model-speed-audit-2026-07-25.md`
- `.agents/Scrolls/checklists/finance-launchpad-csp-load-fix-2026-07-03.md`
- `.agents/Scrolls/checklists/finance-payment-provider-rotation-ui-2026-07-10.md`
- `.agents/Scrolls/checklists/FINANCE_APP_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/FINANCE_APP_SURFACES_REVIEW_2026_06_25_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/FINANCE_FINAL_CHECKLIST.md`
- `.agents/Scrolls/checklists/FINANCE_P0_OPS_PUNCHLIST.md`
- `.agents/Scrolls/checklists/FINANCE_PAYFAC_FEATURE_GAP_CHECKLIST_2026-07-05.md`
- `.agents/Scrolls/checklists/FINANCE_PRODUCTION_READINESS_INDEX_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/FINANCE_ROUTING_OWNERSHIP_REVIEW_2026_07_16_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/LIVE_FINANCE_AIRTABLE_FIELDS_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/LIVE_FINANCE_POSTGRES_TABLES_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SERVICE_FINANCE.final.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
