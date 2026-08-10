---
status: active
source-report: .agents/reports/app-product/product-app-erp-benchmark-2026-06-19.md
source-basename: product-app-erp-benchmark-2026-06-19.md
category: app-product
lane: Productscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/PRODUCT_APP_ERP_BENCHMARK_2026_06_19_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# PRODUCT_APP_ERP_BENCHMARK_2026_06_19 — execution checklist

Source report: `product-app-erp-benchmark-2026-06-19.md` (`.agents/reports/app-product/product-app-erp-benchmark-2026-06-19.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** product-app vs. Leading ERP Systems — Cited Benchmark — sections: (a) Capability coverage matrix; (b) KNOWN-GAPS verification — are they real competitive gaps?; (c) Per-competitor verdict — distance to parity; (d) Where the product-app notably leads (or differs); Open questions / under-evidenced rows (flagged, not answered); Net verdict.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/PRODUCT_APP_TO_ERP_CHECKLIST_2026-06-19.md` — 31/68 done (46%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-product/product-app-erp-benchmark-2026-06-19.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — (c) Per-competitor verdict — distance to parity

- [ ] Assess & close: **Odoo** — *Furthest-reaching gap, but the most attainable target.* Closest in shape to the product-app (modular, SaaS, strong pricing/PIM). It nonetheless beats the product-app on every operational row: full valuation incl. landed cost, perpetual GL posting, lot/serial + FEFO, forecast-driven reordering that auto-creates RFQs/MOs. **To approach parity:** costing engine + inventory ledger + reordering automation + the Buy/Manufacture routes. Largest scope, but Odoo's open docs make it the clearest blueprint.
- [ ] Assess & close: **Oracle NetSuite** — *Far from parity on the planning/costing core.* NetSuite's depth is in Advanced Inventory Management (auto reorder points, per-location lead time/safety stock/seasonal demand) and 7 costing methods with PPV tracking. **To approach parity:** a demand-planning/replenishment engine + multi-method costing + returns management — NetSuite documents a dedicated returns/RMA product the product-app entirely lacks.
- [ ] Assess & close: **Microsoft Dynamics 365 SCM** — *Farthest from parity; highest operational bar.* Best-documented transaction ledger (InventTrans), end-to-end P2P with three-way matching and AP liability, native ATP, and COGS-to-GL at inventory close. **To approach parity:** essentially the entire operational core — ledger, costing close, P2P, ATP. This is an aspirational target, not a near-term one.
- [ ] Assess & close: **SAP S/4HANA** — *Not verified this pass (evidence gap).* No surviving claim addressed SAP. By general knowledge it is the deepest of the four (material documents ledger, Material Ledger / actual costing, MM procure-to-pay, PP/PP-DS planning, native GL integration) — so the product-app is almost certainly **furthest** from SAP — but this run cannot cite it. **Treat the SAP column as inferred.**

### Phase 3 — (d) Where the product-app notably leads (or differs)

- [ ] Assess & close: **Commerce/growth adjacencies (row 10)** — the product-app models **offers/promotions, product reviews + moderation, and `product_lending_programs` (APR, term_months)**. The lending/embedded-finance feature is unusual for an ERP product module; none of the four ERPs ships a direct out-of-box equivalent. **⚠️ Confidence: low** — no surviving claim *formally documents the competitors' absence*, so this is "plausible differentiator, unverified." It's the single most likely area of genuine product-app uniqueness.
- [ ] Assess & close: **Multi-tenant + workspace isolation (row 9)** — org+workspace scoping on every row, RBAC, and a contract+event layer are first-class. The ERPs are multi-tenant SaaS too, so this is parity, not lead — but it's a real strength relative to the operational gaps.

### Phase 4 — Open questions / under-evidenced rows (flagged, not answered)

- [ ] Assess & close: **SAP S/4HANA** coverage across all ten areas — entirely unverified; needs a dedicated pass.
- [ ] Assess & close: Whether competitors have **any** lending/APR equivalent, and how their promotions/reviews compare — the differentiator claim is unverified.
- [ ] Assess & close: **Manufacturing depth** (BOM versioning, multi-level routings, MES) beyond Odoo's documented MO generation.
- [ ] Assess & close: Competitor **returns/RMA, backorder, allocation-strategy** depth — only NetSuite returns-management was surfaced; not deeply compared.

### Phase 5 — Net verdict

- [ ] Assess & close: NetSuite costing & AIM — docs.oracle.com `section_N2191818`, `chapter_N2285050`, `section_N2286205`
- [ ] Assess & close: NetSuite returns mgmt — netsuite.com/portal/products/erp/order-management/returns-management
- [ ] Assess & close: Odoo inventory/valuation/reordering — odoo.com/documentation 19.0 `inventory.html`, `inventory_valuation/cheat_sheet.html`, `removal_strategies.html`; 18.0 `reordering_rules.html`
- [ ] Assess & close: D365 SCM — learn.microsoft.com `cost-management/inventory-costing-faq`, `inventory/inventory-home-page`, `procurement/procurement-sourcing-overview`, `inventory-visibility-available-to-promise`, `accounts-payable/accounts-payable-invoice-matching`
- [ ] Assess & close: SAP S/4HANA — *no primary source survived verification this pass.*

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-product/product-app-erp-benchmark-2026-06-19.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
