---
status: active
source-report: .agents/reports/app-product/product-app-to-erp-strategy-2026-06-19.md
source-basename: product-app-to-erp-strategy-2026-06-19.md
category: app-product
lane: Productscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/PRODUCT_APP_TO_ERP_STRATEGY_2026_06_19_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# PRODUCT_APP_TO_ERP_STRATEGY_2026_06_19 — execution checklist

Source report: `product-app-to-erp-strategy-2026-06-19.md` (`.agents/reports/app-product/product-app-to-erp-strategy-2026-06-19.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Strategy: Evolving the product-app into a Full ERP — sections: 0. The strategic fork — decide this first; 1. The keystone insight; 2. Phased roadmap; 3. Execution mechanics (repo-specific, non-negotiable); 4. Sequencing, dependencies, and the one-line "why"; 5. Risks & open decisions to resolve before P1; Bottom line.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/PRODUCT_APP_TO_ERP_CHECKLIST_2026-06-19.md` — 31/68 done (46%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-product/product-app-to-erp-strategy-2026-06-19.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 2. Phased roadmap

- [ ] Assess & close: **ADRs** (boundary/data-flow decisions per CLAUDE.md): (1) ledger-as-source-of-truth, levels become projection; (2) costing scope = moving-average + standard first, FIFO/lot-cost deferred; (3) finance integration = product emits events, **finance owns GL/AP** (Option B).
- [ ] Assess & close: Confirm schema-pack regen + app-shell Flyway lane flow (use the `db-change` skill; CI forbids editing applied migrations).
- [ ] Assess & close: Define new contract surface stubs in `@wa-aas/contracts/product`: events (`product.inventory.posted`, `product.cogs.recognized`, `product.po.received`), permissions (`product:inventory:post`, `product:procurement:*`), record types.
- [ ] Assess & close: Stand up a **golden-scenario parity harness** (seed → post receipts/issues → assert level + valuation + COGS) so every later phase is regression-checked.
- [ ] Assess & close: **Schema:** `product_inventory_transactions` (append-only): `id, organization_id, workspace_id, sku_id, inventory_node_id, txn_type[receipt|issue|transfer|adjustment|count], qty_delta, unit_cost_cents, source_doc_type, source_doc_id, lot_id?, uom?, posted_at, posted_by`. Add the dimension columns now (nullable).
- [ ] Assess & close: **Projection:** `product_inventory_levels` becomes derived — maintained transactionally by a **posting service** (append txn + recompute level in one DB transaction), or rebuildable from the ledger. Retire direct snapshot writes in `mutate()`.
- [ ] Assess & close: **Backend:** new posting endpoint/service in product-service; replace `updateSkuInventory` with ledger posting; emit `product.inventory.posted`.
- [ ] Assess & close: **Frontend:** movement-history view per SKU/node; add routes + readiness entries.

### Phase 3 — 3. Execution mechanics (repo-specific, non-negotiable)

- [ ] Assess & close: **Contract-first:** extend `apps/app-shell-app/contracts/product` (records, endpoints, events, permissions) *before* backend. Generated clients over hand-written duplicates.
- [ ] Assess & close: **Schema:** new migrations in the **app-shell Flyway lane** (platform-owned); regenerate the `3006_product_*` schema pack; never edit an applied migration (CI guard). Use the `db-change` / `create-table` skills.
- [ ] Assess & close: **Backend:** evolve `product-service` (controller/service/repository/models). The current `mutate()` snapshot pattern becomes **posting**; add controllers for PO/receipt/planning.
- [ ] Assess & close: **Boundaries:** `apps/**` must not import `services/**`; product must not own finance GL/AP — **integrate via contract + events** (this is why Option B fits the architecture). Domains stay pure.
- [ ] Assess & close: **Frontend:** register each surface in `productCanonicalPathById` + `productRouteReadiness`; respect subapp isolation + design tokens.
- [ ] Assess & close: **Verify per phase:** `lint`, `check-types`, `check:repo-structure`, scoped `test`, `qa:fast`; widen when touching contracts/boundaries. Run the Phase-0 parity harness every phase.
- [ ] Assess & close: **Document:** ADR per architectural decision; update nearest README; run `memory:refresh` after structural changes.

### Phase 4 — 5. Risks & open decisions to resolve before P1

- [ ] Assess & close: **Projection consistency** — maintain levels transactionally vs. rebuild-from-ledger vs. event-driven cache. (Recommend transactional maintenance + a rebuild job for repair.)
- [ ] Assess & close: **Dimension scope at ledger design** — confirm lot/serial/UoM/bin columns go in P1 schema even if dormant. (Strongly recommend yes.)
- [ ] Assess & close: **Finance contract readiness** — does the finance app expose a journal/AP intake contract today? If not, P2/P3 integration needs a finance-side workstream (cross-team dependency).
- [ ] Assess & close: **Costing method** — moving-average first is simplest; FIFO needs cost-layer tables. Confirm with the business which customers need which.
- [ ] Assess & close: **Option A vs B sign-off** — manufacturing + native GL/AP are the swing items; get an explicit decision so P5/finance scope is bounded.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-product/product-app-to-erp-strategy-2026-06-19.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
