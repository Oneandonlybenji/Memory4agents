# Strategy: Evolving the product-app into a Full ERP

**Date:** 2026-06-19
**Basis:** `product-app-erp-benchmark-2026-06-19.md` (Odoo/NetSuite/D365/SAP benchmark) + repo baseline review.
**Baseline reality:** product-service is ~1,000 LOC, **read-projection + status-mutation** only (4 endpoints: overview, status, seasonal-offer detail, `mutations`). `mutate()` does direct snapshot writes (`updateSkuInventory`, status flips). Migrations are **platform-owned in the app-shell Flyway lane**; the `3006_product_*` schema pack is a generated artifact. Multi-tenant + contract + event spine is already strong.

---

## 0. The strategic fork — decide this first

The benchmark says the gaps are real, but "become SAP" is not the only valid response. Two coherent destinations:

| | **A. Full operational ERP** | **B. Best-of-breed inventory/commerce core + integrations** (recommended) |
|---|---|---|
| Build in product-app | Ledger, costing, P2P, planning, **GL, AP, full manufacturing** | Ledger, costing, P2P, planning |
| GL / AP / tax | Build in product | **Integrate** — finance app owns GL/AP; product *emits* journal/COGS/AP events |
| Manufacturing | Full BOM/routings/MES | Defer or assembly/kitting only |
| Differentiator | Diluted (chasing incumbents on their turf) | **Preserved** — offers/reviews/lending stay the moat |
| Effort | Very high, multi-year | High but focused; respects `boundaries.yml` |

**Recommendation: Option B.** The repo already separates finance as its own app/contract, and `boundaries.yml` forbids product owning finance concerns. Rebuilding GL/AP inside product would fight the architecture *and* the benchmark's own finding that the commerce-growth slice (offers, reviews, **lending/APR**) is the one place you lead. Build the operational core; integrate finance via the existing contract+event layer. The rest of this doc assumes Option B, and flags where Option A would diverge.

---

## 1. The keystone insight

Everything the benchmark flagged — costing, GL posting, P2P receiving, planning signals, returns — **hangs off one missing primitive: an append-only inventory transaction ledger.** Today inventory is a *snapshot* (`product_inventory_levels.available_units`). ERPs treat the ledger as source-of-truth and the level as a *derived projection*.

So the strategy is not ten parallel features; it's **one architectural shift (snapshot → ledger) that unlocks the rest in dependency order:**

```
        ┌─────────────────────────────┐
        │ P1  Inventory Txn Ledger     │  ← keystone (source of truth)
        └──────────────┬──────────────┘
          ┌────────────┼─────────────┐
          ▼            ▼             ▼
   P2 Costing+GL   P3 Procure-   (dimensions: lot/serial,
   (emit to        to-Pay        UoM, bin — designed INTO
    finance)       (receipts      P1's schema from day 1)
          │         feed ledger)
          └─────┬───────┘
                ▼
        P4 Planning / Reorder automation (needs on-hand + open-PO supply)
                ▼
        P5 Order depth (returns/RMA, backorder, allocation) + Manufacturing (stretch)
```

**Design-once decision:** give the P1 ledger optional `lot_id`, `uom`, `bin/location`, `unit_cost_cents` columns **even before those features exist**. Retrofitting dimensions into a populated ledger later is the single most expensive mistake to avoid.

---

## 2. Phased roadmap

Sizes are order-of-magnitude T-shirts (S/M/L/XL). Each phase is shippable and independently verifiable.

### Phase 0 — Foundations & ADRs · **S** · low risk
- **ADRs** (boundary/data-flow decisions per CLAUDE.md): (1) ledger-as-source-of-truth, levels become projection; (2) costing scope = moving-average + standard first, FIFO/lot-cost deferred; (3) finance integration = product emits events, **finance owns GL/AP** (Option B).
- Confirm schema-pack regen + app-shell Flyway lane flow (use the `db-change` skill; CI forbids editing applied migrations).
- Define new contract surface stubs in `@wa-aas/contracts/product`: events (`product.inventory.posted`, `product.cogs.recognized`, `product.po.received`), permissions (`product:inventory:post`, `product:procurement:*`), record types.
- Stand up a **golden-scenario parity harness** (seed → post receipts/issues → assert level + valuation + COGS) so every later phase is regression-checked.

### Phase 1 — Inventory transaction ledger · **L** · high risk (keystone)
- **Schema:** `product_inventory_transactions` (append-only): `id, organization_id, workspace_id, sku_id, inventory_node_id, txn_type[receipt|issue|transfer|adjustment|count], qty_delta, unit_cost_cents, source_doc_type, source_doc_id, lot_id?, uom?, posted_at, posted_by`. Add the dimension columns now (nullable).
- **Projection:** `product_inventory_levels` becomes derived — maintained transactionally by a **posting service** (append txn + recompute level in one DB transaction), or rebuildable from the ledger. Retire direct snapshot writes in `mutate()`.
- **Backend:** new posting endpoint/service in product-service; replace `updateSkuInventory` with ledger posting; emit `product.inventory.posted`.
- **Frontend:** movement-history view per SKU/node; add routes + readiness entries.
- **Done =** every stock change is an immutable, queryable, auditable row; levels reconcile to the ledger in the parity harness.

### Phase 2 — Costing/valuation + GL integration · **L** · high risk
- **Costing:** moving-average cost per SKU (or `product_cost_layers` table if FIFO wanted), `unit_cost_cents` captured on receipts; COGS computed on issues. Optional landed-cost allocation.
- **GL (Option B):** on receipt/issue/adjustment, emit valuation + COGS **journal events** consumed by the finance app — product does **not** write the GL. (Option A: build GL journals here — not recommended.)
- **Done =** inventory has a $ valuation; COGS recognized on issue; finance receives postable journal events; closes benchmark gaps "no costing" + "no GL posting."

### Phase 3 — Procure-to-Pay · **L** · medium risk
- **Schema:** `product_purchase_orders`, `product_purchase_order_lines`, `product_goods_receipts` (+lines). `product_suppliers` already exists (has `lead_time_days`). RFQ optional/later.
- **Flow:** PO → approval (RBAC + status, or the repo's workflow layer) → goods receipt **posts a receipt transaction into the P1 ledger at PO cost** (feeds P2 costing) → three-way match → emit **AP liability event** to finance.
- **Done =** full PO→receive→match→AP loop; receiving drives inventory + costing; closes "no P2P."

### Phase 4 — Planning & replenishment automation · **M** · medium risk
- Replace static `reorder_point` with a **planning run**: need = on-hand (projection) + open-PO supply + demand (orders) vs. reorder point + safety stock; auto-propose/create POs (Phase 3).
- Add safety stock + per-node lead time; **ATP** = available − reserved + inbound.
- **Done =** reorder automation, safety stock, ATP; closes "no MRP/planning."

### Phase 5 — Order depth + Manufacturing · **M → XL** · stretch
- **Order depth (M):** returns/RMA (posts receipt txns), backorders, allocation strategy, multi-warehouse sourcing — all ledger-backed.
- **Manufacturing (XL, Option A only):** BOM/routings/work orders; consumes components (issue) + produces FG (receipt) on the ledger. Lowest near-term ROI — **defer or scope to assembly/kitting** unless a real manufacturing customer demands it.

### Parallel cross-cutting workstreams (low risk, incremental)
- **Dimensions** (lot/serial/batch, UoM conversions, bin-level locations): activate the columns reserved in P1; thread through posting + receiving.
- **PIM/pricing enrichment:** product variants/attribute matrix, UoM, discounts/price rules/contract pricing on the existing price-book tables.
- **Keep the moat:** offers, reviews, lending — don't regress; they're the benchmark's identified differentiator.

---

## 3. Execution mechanics (repo-specific, non-negotiable)

- **Contract-first:** extend `apps/app-shell-app/contracts/product` (records, endpoints, events, permissions) *before* backend. Generated clients over hand-written duplicates.
- **Schema:** new migrations in the **app-shell Flyway lane** (platform-owned); regenerate the `3006_product_*` schema pack; never edit an applied migration (CI guard). Use the `db-change` / `create-table` skills.
- **Backend:** evolve `product-service` (controller/service/repository/models). The current `mutate()` snapshot pattern becomes **posting**; add controllers for PO/receipt/planning.
- **Boundaries:** `apps/**` must not import `services/**`; product must not own finance GL/AP — **integrate via contract + events** (this is why Option B fits the architecture). Domains stay pure.
- **Frontend:** register each surface in `productCanonicalPathById` + `productRouteReadiness`; respect subapp isolation + design tokens.
- **Verify per phase:** `lint`, `check-types`, `check:repo-structure`, scoped `test`, `qa:fast`; widen when touching contracts/boundaries. Run the Phase-0 parity harness every phase.
- **Document:** ADR per architectural decision; update nearest README; run `memory:refresh` after structural changes.

---

## 4. Sequencing, dependencies, and the one-line "why"

| Phase | Unlocks | Depends on | Why this order |
|---|---|---|---|
| P0 Foundations | safe iteration | — | ADRs + parity harness prevent expensive rework |
| **P1 Ledger** | audit, history, costing substrate | P0 | keystone; everything posts to it |
| P2 Costing+GL | valuation, COGS, finance | P1 | needs txn cost data |
| P3 P2P | inbound supply, supplier cost | P1 (+P2 for cost) | receipts post to ledger |
| P4 Planning | reorder auto, ATP | P1 + P3 | needs on-hand + open-PO supply |
| P5 Order/Mfg | RMA, allocation, BOM | P1 | all ledger-backed |

**If you do only three things:** P1 ledger → P2 costing+GL integration → P3 P2P. That converts the product-app from "stock-visibility surface" to "operational inventory ERP core" and closes the three highest-impact benchmark gaps.

---

## 5. Risks & open decisions to resolve before P1

1. **Projection consistency** — maintain levels transactionally vs. rebuild-from-ledger vs. event-driven cache. (Recommend transactional maintenance + a rebuild job for repair.)
2. **Dimension scope at ledger design** — confirm lot/serial/UoM/bin columns go in P1 schema even if dormant. (Strongly recommend yes.)
3. **Finance contract readiness** — does the finance app expose a journal/AP intake contract today? If not, P2/P3 integration needs a finance-side workstream (cross-team dependency).
4. **Costing method** — moving-average first is simplest; FIFO needs cost-layer tables. Confirm with the business which customers need which.
5. **Option A vs B sign-off** — manufacturing + native GL/AP are the swing items; get an explicit decision so P5/finance scope is bounded.

---

## Bottom line

One architectural move — **make an append-only inventory ledger the source of truth** — is the spine that turns the product-app into an ERP. Build the operational core (ledger → costing → P2P → planning) inside product; **integrate finance, don't rebuild it**; keep offers/reviews/lending as the differentiator. That path closes every verified benchmark gap with NetSuite/Odoo/D365 while staying inside the repo's boundaries — and avoids the un-winnable race to clone SAP's full stack.
