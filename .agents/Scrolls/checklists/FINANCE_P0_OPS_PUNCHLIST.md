<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# Finance P0 — Ops Punch-List (human-gated)

**Snapshot: 2026-07-10.** These are the **P0 finance items no agent can close** — they need credentials, live deploys, data-source decisions, or sign-offs from you/ops. Batch them into one session and the near-done finance checklists (Square 68%, Rotation 88%, Auth.Net+NMI 82%, Card-Mgmt 94%, Prod-Readiness 65%) collapse fast.

Companion to [`FINANCE_FINAL_CHECKLIST.md`](FINANCE_FINAL_CHECKLIST.md) (the full rollup) — this is just its `🔒 BLOCKED` P0 bucket, made actionable. The **agent-doable** P0/P1 work is running separately.

---

## 1. Credentials & provider accounts
- [ ] **Square** — create/confirm Developer account with **Sandbox + Production** apps; obtain production credential values; store as **deploy secrets** (never commit). → *Square Phase 1*
- [ ] **Authorize.Net** — provide sandbox API login ID + transaction key. → *Auth.Net+NMI Verify*
- [ ] **NMI** — provide sandbox security key / gateway creds. → *Auth.Net+NMI Verify*
- [ ] **Card program** — confirm provider credentials via approved secret storage (seeded fallback disabled). → *Card Mgmt Runtime Proof Gate*

## 2. Provider-dashboard config (can't be scripted from here)
- [ ] **Square webhook subscription** registered → public endpoint; subscribe to ≥ `payment.updated`. → *Square Phase 1*
- [ ] **Apple Pay domain registration** — register the live Lead Caravan domain with Square + serve the association file. → *Square Phase 1*

## 3. Deploys & runtime flags (platform-ops can *wire*, only you can *run live*)
- [ ] Apply **V249** to the live DB + redeploy the live checkout (provider-rotation). → *Rotation UI Verify*
- [ ] Set **`SQUARE_ENVIRONMENT=production`** on the prod deployment (value is human-supplied; wiring is ready). → *Square Phase 1*
- [ ] Provision a **named staging target** + set real-data finance flags (ingestion token ≥ 32 chars, seeded fallback OFF, testing banner OFF). → *Prod-Readiness Runtime Posture*
- [ ] Confirm **`SecurityRuntimeStartupValidator`** passes startup on that target with the flags; **record target + date**. → *Prod-Readiness*
- [ ] Repeat the flag set + startup validation on the **production** target; record target + date. → *Prod-Readiness*

## 4. Data-source & ownership decisions (product/ops call)
- [ ] Choose + document the **production upstream finance source export** (no automated upstream exists yet — only a local export). → *Prod-Readiness / CFO P0 (duplicated)*
- [ ] Assign + record the **operational owner** for the scheduled finance ingestion. → *Prod-Readiness / CFO P0*

## 5. Proofs that need a deployed target + creds (run after 1–4)
These are QA proofs an agent will *author* but that can only be *captured* against a live/staging target with real creds:
- [ ] End-to-end **sandbox charge** through the deployed sandbox — Square, then Auth.net, then NMI; confirm each **finance snapshot row is tagged with the provider**. → *Square / Auth.Net+NMI*
- [ ] **Real-device wallet smoke** (Apple Pay / Google Pay sheet on a physical device). → *Square Phase 1*
- [ ] **Production cutover smoke** — one real low-value prod charge end-to-end, then refund it. → *Square Phase 1*
- [ ] Card-Mgmt runtime proofs: authenticated `GET /backend/finance/cards`, spend-control update, provider sandbox **webhook** + **authorization** proofs (event IDs, signature, idempotency, normalized rows). → *Card Mgmt*
- [ ] Verify `GET /backend/finance/status` reports `activeMode=integrated`, `snapshotAvailable=true`, `snapshotStale=false` after a scheduled staging run; **record staging + prod row counts** for all GA finance tables. → *Prod-Readiness / CFO P0*

## 6. Sign-offs (launch gates)
- [ ] **Legal/counsel review** of the PayFac compliance surface (outline is non-binding until reviewed). → *PayFac Phase 9*
- [ ] **Finance-owner sign-off** on representative values (liquidity, cash flow, balances, vendor spend, AR/AP aging, forecast, statements). → *CFO Definition of Done*

---

### Suggested order
**1 → 2 → 3 → 4** unblock everything; then **5** (proofs) becomes runnable and **6** (sign-offs) can proceed against real numbers. Items in §1–§4 are independent and can be done in any order within the group.
