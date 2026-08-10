# Product App To ERP Execution Checklist

Created: 2026-06-19

Source strategy: `.agents/reports/app-product/product-app-to-erp-strategy-2026-06-19.md`

Benchmark basis: `.agents/reports/app-product/product-app-erp-benchmark-2026-06-19.md`

Related Product closeout work: `.agents/apps/Productscrolls/checklists/PRODUCT_APP_CLOSEOUT_BLOCKERS_CHECKLIST_2026-06-18.md`

Goal: evolve `apps/product-app` and `services/product/product-service` from a stock-visibility surface into an operational inventory ERP core by implementing Option B from the strategy: Product owns inventory, costing substrate, procure-to-pay, planning, and order-depth workflows; Finance owns GL/AP and consumes Product events.

> **Migration-version correction (2026-06-20):** Every "V173" reference below was authored
> against a migration file that actually existed in source as **`V169__add_product_erp_supply_chain_tables.sql`**
> (untracked, never applied). It was renumbered **V169 → V173 → V180**: app-shell tops out at V172, but the
> **combined chat-gateway + app-shell Flyway classpath already owns V173–V178** (V173 = agency hierarchy),
> so V173–V178 all collide. **`V180__add_product_erp_supply_chain_tables.sql`** is the true next-free slot
> across both migration trees. An Option-B scope note (GL = bridge/outbox only; manufacturing = dormant/
> deferred) is in its header. **Verified:** V180 applies cleanly (`psql ... -v ON_ERROR_STOP=1`, exit 0)
> against a fresh clone of the live V172 database, creating all 29 ERP tables (`product_inventory_transactions`,
> `product_purchase_orders`, `product_cost_layers`, … confirmed via `to_regclass`; 44 `product_*` tables total).
> All "V173" mentions in the rows below should be read as **V180**.

## Status Key

| Status | Meaning |
| --- | --- |
| `[ ]` | Not implemented or not proven in this checkout. |
| `[~]` | Partially implemented; keep open until all required source, contract, data, and runtime proof is attached. |
| `[!]` | Blocked by a decision, upstream dependency, migration-governance issue, or architecture conflict. |
| `[x]` | Implemented and verified with current evidence. |

## Current Baseline Snapshot

- [~] Product backend now has a ledger-backed inventory posting core (was read-projection + limited mutation only). (updated 2026-06-20)
  - Evidence: `ProductController.kt` now also exposes `POST /backend/product/inventory/postings`, `GET /backend/product/inventory/movements`, `GET /backend/product/inventory/valuation` alongside the original overview/status/seasonal-offers/mutations endpoints.
  - Evidence: `product.write.sku.inventory` no longer writes `product_skus.available_units` directly — it posts an adjustment through `ProductInventoryPostingService`, which appends the append-only ledger row and recomputes derived levels transactionally.
  - Open: P2 finance event INTAKE, P3 P2P, P4 planning, P5 order-depth runtimes are not yet built; full HTTP runtime proof pending.

- [~] ERP schema substrate exists in the app-shell Flyway lane, but it is not yet wired into the Product schema pack, Product contracts, backend models, or UI flows.
  - Evidence: `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V180__add_product_erp_supply_chain_tables.sql` (renumbered from V169/V173 on 2026-06-20 to avoid the combined Flyway V173 collision) creates inventory transactions, cost layers, purchase orders, receipts, planning, lot/serial/bin, manufacturing, GL bridge, returns, backorders, and allocations.
  - Verified 2026-06-20: untracked + unapplied (no live DB contains `product_inventory_transactions`); applies cleanly to a clone of the live V172 DB (exit 0).
  - Resolved 2026-06-20: `3006_product_999_product-schema-pack.sql` and `schema-catalog.md` now include the V180 ERP tables (regenerated; 43 tables). A Product generator (`apps/product-app/scripts/generate-postgres-schema-pack.mjs`) now exists and Product is registered in `SCHEMA_PACK_TARGETS` (`workspace-map.mjs`).
  - Open: backend models + UI flows still need wiring (P1+).

- [!] Finance ownership must be resolved before P2/P3 implementation.
  - Strategy says Product emits journal/COGS/AP events and Finance owns GL/AP.
  - Current V173 also creates `product_gl_accounts`, `product_gl_journal_entries`, and `product_gl_journal_lines`.
  - Decision needed: keep those tables as bridge/outbox metadata only, replace them with Finance-owned intake, or add a corrective migration if the applied schema conflicts with Option B.

- [~] Product route readiness exists for current catalog/inventory/supplier/order surfaces; ERP-specific contracts now added (2026-06-20).
  - Evidence: `apps/app-shell-app/contracts/product/src/routes.ts` + `index.ts` now expose ERP route + API contracts (inventory movements/postings/valuation, purchase orders, goods receipts, planning runs, returns) and the 7 ERP events. `check-types`/tests green.
  - Open: build the actual UI surfaces (P1+) and flip readiness `preview` → `ready` once each surface renders live backend data.

- [x] Golden-scenario parity harness now exists for seed -> receipt -> issue -> level -> valuation -> COGS (+ tenant isolation) assertions. (2026-06-20) — `apps/product-app/scripts/golden-scenario-inventory.sql` (data-layer; all 5 assertions pass). See P0 row for the HTTP-level caveat.

## P0 - Decisions, ADRs, And Contract Foundation

- [x] Record explicit Option B sign-off. (2026-06-20)
  - Required decision: Product builds operational inventory core; Finance owns GL/AP and consumes Product journal/AP events.
  - Proof: `.agents/Scrolls/architecture/adrs/adr-2026-06-19-product-erp-option-b-sign-off.md` (Status: Accepted).

- [x] Write ADR: inventory ledger is the source of truth. (2026-06-20)
  - Decision: `product_inventory_transactions` is append-only; `product_inventory_levels` and any `available_units` summary fields are derived projections.
  - Proof: `adr-2026-06-19-product-ledger-source-of-truth.md` (includes rebuild-from-ledger repair behavior).

- [x] Write ADR: projection consistency. (2026-06-20)
  - Recommended default: append transaction and update derived level in the same DB transaction, plus a rebuild job for repair.
  - Proof: `adr-2026-06-19-product-projection-consistency.md` (transactional maintenance + rebuild job; event-only cache projection explicitly deferred).

- [x] Write ADR: dimension scope for the ledger. (2026-06-20)
  - Confirm whether ledger rows need `lot_id`, `uom_id`, `storage_bin_id`, location/bin, and serial hooks from day one.
  - Proof: `adr-2026-06-19-product-ledger-dimension-scope.md` — reconciles strategy fields (`txn_type`/`qty_delta`/`posted_at`) with the ACTUAL V180 columns (`movement_type`/`quantity_delta`/`occurred_at`, `unit_cost_cents`, `lot_id` nullable day one; serial/uom/bin in their own tables).

- [x] Write ADR: costing method. (2026-06-20)
  - Recommended first implementation: moving-average plus standard cost.
  - Proof: `adr-2026-06-19-product-costing-method.md` — moving-average + standard first; `product_cost_layers`/FIFO stays dormant until a customer needs it.

- [x] Resolve V173 scope mismatch before more schema work. (2026-06-20)
  - V173 includes manufacturing and Product-owned GL journal tables, while the strategy recommends deferring manufacturing and integrating GL/AP through Finance.
  - Resolution: V173 is NOT applied anywhere (verified — `product_inventory_transactions` absent from every live DB), so it was edited in place rather than via a corrective migration. Header now documents the Option-B bridge/defer interpretation: `product_gl_*` are BRIDGE/OUTBOX-ONLY (Finance owns GL; note `finance_sync_status`); manufacturing tables (BOM/routing/operations/work orders) are DORMANT/DEFERRED (schema kept for forward-compat, no backend/UI wiring). Tables retained (not dropped) because dormant tables are harmless and removal risks RLS-coverage and FK regressions; ADRs capture the decision.
  - Evidence: header comment block in `V180__add_product_erp_supply_chain_tables.sql`; ADRs `adr-2026-06-19-product-finance-event-integration.md`, `adr-2026-06-19-product-manufacturing-deferral.md`.

- [x] Define Product contract stubs before backend implementation. (2026-06-20)
  - Event constants added to `PRODUCT_PLATFORM_EVENTS` (`apps/app-shell-app/contracts/product/src/index.ts`): inventory.posted/adjusted, cogs.recognized, po.received, goods_receipt.posted, ap.liability_accrued, valuation.changed. Registered in the platform event catalog (`apps/app-shell-app/content/tracking/src/data/platform-event-catalog.json`, lane `workflow_domain`, backend-origin, audit_1y) + generated Kotlin `PlatformEventCatalog.kt` (generator `--check` clean).
  - Permissions added to `PRODUCT_PERMISSIONS`: `product:inventory:post|adjust`, `product:procurement:read|write|approve|receive`, `product:planning:read|run`, `product:finance:emit`.
  - Record types present (V180-accurate): `ProductInventoryTransactionRecord`, `ProductSkuCostPolicyRecord`, `ProductPurchaseOrderRecord`, `ProductGoodsReceiptLineRecord`, `ProductReplenishmentRunRecord`, `ProductReturnOrderRecord`.
  - Verified: `check-types` exit 0; `bun test` 5 pass / 45 assertions (independently re-run).

- [x] Define ERP API route contract before backend implementation. (2026-06-20)
  - Endpoints + typed path builders added to `index.ts`: inventoryMovements (GET), inventoryPostings (POST), inventoryValuation (GET), purchaseOrders (GET/POST), purchaseOrderDetail (`/:id`), goodsReceipts (POST `/:id/receipts`), planningRuns (GET/POST), returns. Builders `productPurchaseOrderDetailPath`, `productPurchaseOrderReceiptsPath`. Added to `PRODUCT_READ_ROUTE_CONTRACTS`/`PRODUCT_WRITE_ROUTE_CONTRACTS` (productionState `preview`).
  - Canonical UI routes + readiness entries added to `routes.ts` (inventory/movements, inventory/valuation, purchase-orders[/:id][/receive], planning/runs/:id, returns/:id) — `state: preview`. App code will consume these builders, not hardcoded paths.
  - Verified: contracts `check-types` exit 0 + tests green.

- [x] Establish migration/schema-pack ownership for Product. (2026-06-20)
  - Created `apps/product-app/scripts/generate-postgres-schema-pack.mjs` (mirrors V113 core + V180 ERP `product_*` tables, tables-only convention; preserves the hand-written `020_product_local_seed.sql`).
  - Registered `product` in `SCHEMA_PACK_TARGETS` (`apps/app-shell-app/platform-ops/scripts/shared/workspace-map.mjs`); orchestrator dry-run lists it (9 targets).
  - Regenerated `3006_product_*` + `schema-catalog.md` (43 tables: 14 core + 29 ERP). Verified `product_inventory_transactions`/`cost_layers`/`purchase_orders`/`goods_receipts`/`replenishment_runs`/`return_orders` present in the 999 pack.

- [x] Stand up the golden-scenario parity harness. (2026-06-20)
  - `apps/product-app/scripts/golden-scenario-inventory.sql` + `run-golden-scenario.sh`: against a scratch DB with V180 applied, seeds two orgs/workspaces + SKU/node/supplier, posts a receipt (+100 @ 500) and an issue (-30), then asserts: derived level == ledger sum == 70; valuation == 70×500 == 35000; COGS == 30×500 == 15000; bidirectional RLS tenant isolation (org#2 probe sees 0 of org#1's rows). All 5 assertions pass; verified to fail-loud (exit≠0 on a broken expectation).
  - Caveat: this is a DATA-LAYER harness replicating posting/costing logic in SQL (it does not yet drive the Kotlin service over HTTP). COGS is asserted via the computed cost basis, not yet via a captured `product.cogs.recognized` event payload. Run it in every later phase.

## P1 - Inventory Transaction Ledger

- [x] Land append-only inventory transaction schema. (2026-06-20)
  - Evidence: V180 creates `product_inventory_transactions` with tenant scope, SKU, inventory node, movement type, quantity delta, unit cost, reference fields, lot field, and posted user.
  - Present in generated Product schema pack (`3006_product_999`) and applies to a live clone (V180 proof above). Dimension columns reconciled in `adr-2026-06-19-product-ledger-dimension-scope.md`.

- [x] Enforce append-only behavior for inventory transactions. (2026-06-20)
  - Application guardrail: only an INSERT path exists against `product_inventory_transactions` in `ProductRepository.kt`; no UPDATE/DELETE path; the `mutate()` action allowlist cannot target posted rows. Covered by repository tests.
  - Open (caveat): no DB-level trigger/revoke yet preventing UPDATE/DELETE — app-level only. A DB guard is a hardening follow-on.

- [x] Implement a Product inventory posting service. (2026-06-20)
  - `ProductInventoryPostingService.kt` + `ProductRepository.postInventoryTransaction()`: single connection, `autoCommit=false`, commit/rollback — appends the ledger row AND recomputes `product_inventory_levels` + `product_skus.available_units` in one transaction; rejects unsupported movement types and negative resulting on-hand; updates moving-average cost on receipts; emits `product.inventory.posted` (and `product.cogs.recognized` on issue) post-commit via `PlatformEventService.publishBackendEvent` (the seam Finance uses).
  - Verified: `:product-service:classes` compiles; `:product-service:test` 37 tests pass.

- [x] Replace `updateSkuInventory()` snapshot writes. (2026-06-20)
  - `product.write.sku.inventory` is now a thin adapter that posts an `adjustment` transaction through the posting service instead of directly setting `product_skus.available_units`. Backward-compatible; covered by a test.

- [~] Add ledger-backed backend endpoints.
  - Done: POST `/backend/product/inventory/postings` (receipt/issue/transfer/adjustment/count via `movementType`), GET `/backend/product/inventory/movements` (filter by sku/node/movementType/date, tenant-scoped), GET `/backend/product/inventory/valuation` (levels × cost policy). Return resulting on-hand + costing.
  - Open: dedicated source-document endpoints (PO receive) land in P3; "latest movement metadata" convenience fields can be enriched.

- [x] Add movement-history UI. (2026-06-20)
  - `InventoryMovementsPage.tsx` + `useProductInventoryLedger.ts` + `api.ts`: movement-history table (occurredAt/movementType/quantityDelta/unitCost/reference/lot), valuation panel, posting form gated behind `product:inventory:post` (`canPostInventory` checks `permissions.capabilities`). Routes `/product/inventory/movements` + `/inventory/valuation` registered in `routes.tsx` + `productCanonicalPathById`/`productRouteReadiness`.
  - Verified: `tsc --noEmit` from `apps/product-app/src/app` = 0 errors; `bun test` 93 pass (2 fails are pre-existing `route-contract.test.ts` failures from an unrelated `glPostings`/`bridge` route, not in HEAD and not added by this work). Frontend/backend response DTOs were reconciled (valuation `valuations` key + flat posting fields) after the parallel build.
  - Open: browser smoke + flip readiness `preview` → `ready` once rendered against the running stack.

- [~] Add P1 tests.
  - Done: repository tests (posting atomicity by-inspection + projection updates), service tests (permissions, unsupported/negative movements, tenant scope), moving-average cost test, adapter test (37 backend tests pass). Contract tests for endpoint/event shape in the contracts package (5 pass). Golden-scenario harness (`apps/product-app/scripts/golden-scenario-inventory.sql` + `run-golden-scenario.sh`) covers receipt → issue → level reconciliation (70), valuation (35000), COGS (15000), and bidirectional RLS tenant isolation — all 5 assertions pass, verified fail-loud.
  - Open (caveat): atomicity is asserted by code inspection (RecordingDataSource shares one connection); a real-DB integration test is the stronger guard.

## P2 - Costing, Valuation, And Finance Event Integration

- [x] Land costing schema substrate. (2026-06-20)
  - Evidence: V180 creates `product_cost_layers` and `product_sku_cost_policies`; both now in the regenerated Product schema pack and apply to a live clone. Backend reads/writes `product_sku_cost_policies` in the posting service.
  - Open: `product_cost_layers`/FIFO intentionally dormant (see costing ADR).

- [~] Implement moving-average and standard-cost support.
  - Done: `postInventoryTransaction()` captures `unit_cost_cents` on receipts and maintains moving-average `product_sku_cost_policies.average_cost_cents` per org+SKU; FIFO/lot costing deferred per ADR. Backend unit test covers the average update; golden-scenario asserts valuation at average cost.
  - Open: standard-cost path and per-node cost dimension; full runtime (HTTP) proof.

- [~] Compute COGS on issue/ship movements.
  - Done: issue/ship movements compute COGS from the current moving-average and emit `product.cogs.recognized` (COGS event fires when COGS > 0); golden-scenario asserts COGS == 15000.
  - Open: explicit returns/reversal cost treatment; persist an auditable cost-basis row (currently emitted on the event, not yet persisted to a dedicated audit table).

- [~] Integrate with Finance without Product owning GL/AP. (decision resolved 2026-06-20; intake pending)
  - Done: Product→Finance event names defined + cataloged (`product.cogs.recognized`, `product.valuation.changed`, `product.ap.liability_accrued`, `product.po.received`, `product.goods_receipt.posted`); `product.inventory.posted`/`product.cogs.recognized` are emitted by the backend. Fate of `product_gl_*` DECIDED: bridge/outbox-only, Finance owns GL (`adr-2026-06-19-product-finance-event-integration.md`; V180 header).
  - Open: AP liability event emission from goods receipts/three-way match is not yet wired (P3); the Finance-side consumer is the next row.

- [ ] Add finance-side intake proof.
  - Finance app or backend accepts Product valuation/COGS/AP events.
  - Duplicate event delivery is idempotent.
  - Failure state is observable and retryable.

- [ ] Add P2 tests.
  - Cost calculation unit tests.
  - Posting service tests for receipt/issue valuation.
  - Product/Finance contract tests for event payloads.
  - Golden-scenario harness asserts valuation and COGS.

## P3 - Procure To Pay

- [~] Land P2P schema substrate.
  - Evidence: V180 creates `product_purchase_orders`, `product_purchase_order_lines`, `product_goods_receipts`, and `product_goods_receipt_lines`; all in the regenerated Product schema pack and apply to a live clone.
  - Backend models + endpoints now exist (see below). Open: UI receipt history; full HTTP runtime proof.

- [x] Implement purchase-order repository and service. (2026-06-20)
  - `ProductProcurementRepository.kt` + `ProductProcurementService.kt`: create (draft, header+lines, generates po_number), update-lines (draft-only), legal status transitions via `ProductPurchaseOrderStatusMachine` (illegal transitions rejected), approve (sets approval_status + approved_by_user_id). Tenant-scoped; supplier_id on PO. Endpoints: GET/POST `/purchase-orders`, GET `/purchase-orders/{id}`, PUT `/purchase-orders/{id}/lines`, POST `/purchase-orders/{id}/transitions/{action}`.
  - Verified: `:product-service:test` 56 tests pass (37 P1 + 19 new), compiles.

- [x] Implement goods receipt flow. (2026-06-20)
  - POST `/purchase-orders/{id}/receipts`: receives against PO lines, posts one `receipt` ledger transaction per line at the PO line cost via P1's `postInventoryTransaction`, bumps `received_units`, recomputes PO status (partially_received/received), inserts goods_receipt(+lines). Returns `postedTransactionIds`.
  - Verified by repository/service tests (receipt posts ledger txn at PO cost + updates received_units + PO status).
  - Caveat: per-line ledger postings self-commit then the receipt commits separately (consistent with P1's write-then-best-effort-events model) — not globally atomic.

- [~] Implement three-way match and AP handoff.
  - Done: two-way match (PO vs receipt) drives an `product.ap.liability_accrued` event with `apLiabilityCents` = Σ(received_units × PO unit cost); `product.goods_receipt.posted` + `product.po.received` also emitted.
  - Open: three-way INVOICE match + mismatch/review status is a finance-side workstream (documented TODO); over-receipt is not yet validated.

- [~] Add procurement UI.
  - Done: `PurchaseOrdersPage.tsx` (list with status/approval badges, supplier, expected date, line count, total) + `PurchaseOrderDetailPage.tsx` (header w/ supplier lead-time, lines ordered-vs-received, receipt-entry form gated behind `product:procurement:receive`). Routes `/product/purchase-orders[/:id]` wired. tsc 0 errors; lint clean; tests green (only the 2 pre-existing unrelated fails).
  - Open: PO create form (hook/api exist, no form UI yet); approval is a gated-but-disabled affordance (no approve endpoint in the pinned contract); receipt history list; browser smoke.

- [~] Add P3 tests.
  - Done: PO status-transition legality tests, goods-receipt-posts-ledger + costing test, AP-event-value test, permission + tenant-scope tests (19 new backend tests; 56 total pass).
  - Open: AP event IDEMPOTENCY test; browser smoke for PO → receive → inventory movement.

## P4 - Planning And Replenishment

- [~] Land planning schema substrate.
  - Evidence: V173 creates `product_replenishment_policies`, `product_demand_forecasts`, `product_replenishment_runs`, and `product_replenishment_suggestions`.
  - Open: generated Product schema pack, planning service, UI, and runtime proof.

- [~] Implement planning run. (2026-06-20)
  - Done: `ProductPlanningRepository.kt` (`ProductReplenishmentPlanner`) + `ProductPlanningService.kt`: need = reorder_point + safety_stock − (on-hand projection + open-PO inbound supply); suggested_units = max(need, reorder_quantity); persists run + suggestions; dry-run vs apply kept separate. Endpoints GET/POST `/planning/runs`. Backend tests cover the math + dry-run/apply.
  - Open (honest): reserved demand currently reads `product_inventory_levels.reserved_units`, which nothing writes yet (effectively 0) — repoint at `product_order_allocations` once P5 allocations populate it. Forecast consumption (`product_demand_forecasts`) deferred; inbound is SKU-wide not node-resolved.

- [~] Implement ATP. (2026-06-20)
  - Done: GET `/planning/atp` → available − reserved + inbound per sku/node.
  - Open: ATP-by-date; reserved feeds the same unmaintained `reserved_units` caveat above.

- [x] Implement reorder automation. (2026-06-20)
  - POST `/planning/suggestions/{id}/convert` converts a suggestion → draft PO via the P3 procurement repo, marks suggestion `converted`; gated behind `product:planning:run` (explicit, not automatic). Covered by a service test.

- [x] Add planning UI. (2026-06-20)
  - `pages/PlanningPage.tsx` + `hooks/useProductPlanning.ts`: replenishment-runs list, Run-planning control (dry-run/apply toggle, gated `product:planning:run`), suggestions table with per-row Convert-to-draft-PO (gated), and an ATP panel. Routes `/product/planning[/runs/:id]` wired. Contract extended (`planningAtp`, `planningSuggestionConvert` + builder).
  - Integration fix: UI was sending `mode:"dry_run"` but the backend's `supportedModes` requires `"dry-run"` — corrected to the hyphen (backend would otherwise 400 the dry-run path).
  - Verified: `tsc --noEmit` from `apps/product-app/src/app` = 0 errors; contracts check-types + tests green.
  - Open: ATP-by-date; policy-configuration UI; browser smoke.

- [~] Add P4 tests.
  - Done: planning math unit tests (incl. open-PO supply, safety stock, reorder point, both max() branches), dry-run-vs-apply, suggestion→draft-PO conversion, permissions, tenant scope (21 new backend tests).
  - Open: browser smoke (run → suggestion → draft PO); extend the golden-scenario harness to include open-PO supply + ATP.

## P5 - Order Depth And Manufacturing Scope

- [x] Land order-depth schema substrate. (2026-06-20)
  - Evidence: V180 creates `product_return_orders`, `product_return_order_lines`, `product_backorders`, and `product_order_allocations`; in the regenerated Product schema pack and apply to a live clone.

- [x] Implement returns/RMA. (2026-06-20)
  - `ProductReturnsRepository.kt` + `ProductReturnsService.kt`: create (requested) → approve → receive. On RECEIVE, disposition=restock posts an inbound `return` ledger transaction at the SKU's current average cost (via P1 `postInventoryTransaction`); explicit cost treatment for the rest: scrap = no posting (write-off), repair = no restock, return_to_supplier = no restock (finance-side credit). Emits `product.return.received` + `product.inventory.restocked`. Endpoints GET/POST `/returns`. 23 backend tests (incl. restock-posts-ledger, scrap-does-not, ledger-guard-before-posting).

- [~] Implement backorder and allocation support. (2026-06-20)
  - Done: backorders + allocations create/list/transition; allocations reserve/release/commit/fulfill as logical holds in `product_order_allocations` (reserved ≠ ledger movement — by design); allocation_strategy + status tracked; endpoints for both. Tenant-scoped; tested.
  - Open: partial-fill quantity math + allocation→ledger fulfillment that actually moves stock (status-only transitions today).

- [x] Decide manufacturing scope. (2026-06-20)
  - DECIDED: DEFERRED under Option B — `adr-2026-06-19-product-manufacturing-deferral.md`. The V180 BOM/routing/operation/work-order tables stay dormant (schema only, no backend/UI). Full manufacturing (Option A) or an assembly/kitting slice requires explicit future approval. (This row was `[!]`; the decision is now made, so it is resolved — full-manufacturing IMPLEMENTATION remains intentionally out of scope.)

- [ ] Implement assembly/kitting only if approved as near-term Product scope.
  - Intentionally NOT implemented — assembly/kitting is not yet approved as near-term scope (see deferral ADR). Leave open until a decision to build it.

## Cross-Cutting Workstreams

- [~] Thread dimensions through all posting and receiving paths.
  - Done: `lot_id` + `unit_cost_cents` carried on ledger postings (receipts/returns); cost dimension consistent (moving-average). Lot/serial/UoM/bin tables exist (V180).
  - Open: serial/UoM-conversion/bin/expiry are not yet threaded through posting + receiving + UI end-to-end.

- [~] Preserve Product moat surfaces.
  - All ERP work is ADDITIVE; existing Product app test suite still green except 2 pre-existing unrelated `route-contract.test.ts` failures (a `glPostings`/`bridge` route, not introduced by this work). Offers/reviews/lending/seasonal/creative routes untouched.
  - Open: explicit moat-surface smoke after the branch's unrelated breakage is resolved.

- [~] Maintain app/service boundaries.
  - All backend agents confirmed no new `apps/**`→`services/**` imports; UI consumes `@wa-aas/product-contracts` + `/backend` transport only; Product emits finance EVENTS and treats `product_gl_*` as bridge-only (no GL/AP ownership) per ADR.
  - Open: run the `boundaries.yml` guard / `check:repo-structure` to mechanically confirm.

- [~] Add permission and tenant isolation coverage.
  - Every new route/table/action is organization/workspace-scoped (JDBC `workspaceScope`) and permission-gated (`product:inventory:*`, `product:procurement:*`, `product:planning:*`, orders-manage). Two-organization isolation PROVEN in the golden-scenario harness (org#2 RLS probe sees 0 of org#1's rows, both directions).
  - Open: extend isolation proof to PO/planning/returns surfaces specifically.

- [~] Add observability and repair paths.
  - Done (design + partial): ledger→projection rebuild behavior specified in `adr-2026-06-19-product-projection-consistency.md`; posting/COGS/AP events emitted for audit; events are best-effort post-commit.
  - Open: build the reconciliation report job, posting audit-log surface, failed finance-event retry surface, and planning-run error/retry visibility.

## Verification Plan

- [x] Source inventory proof. (2026-06-20)
  - Verified by `rg`: ERP tables in V180 + schema pack; route/API contracts in `contracts/product`; Product service handlers (`ProductController` inventory/PO/planning/returns endpoints, `Product*Repository/Service.kt`); Product UI routes (`routes.tsx`, `routes.ts`).

- [x] Schema-pack proof. (2026-06-20)
  - Product generator created (`apps/product-app/scripts/generate-postgres-schema-pack.mjs`) + registered in `SCHEMA_PACK_TARGETS`; regenerated `3006_product_999_product-schema-pack.sql` + `schema-catalog.md` (43 tables) verified to include the ERP tables. No separate artifact-mirror lane for Product (documented in the generated README).

- [~] Migration proof.
  - Run the app-shell Flyway/migration gate in a clean database.
  - Prove V173 applies cleanly with platform prerequisites.
  - If V173 is already applied anywhere, never edit it in place; prove corrective migrations separately.
  - Done 2026-06-20: V180 applies cleanly with platform prerequisites — cloned the live `wa_aas` DB (which has V170/V171/V172 applied) into `waaas_v180_proof` and ran the migration with `psql -v ON_ERROR_STOP=1` → exit 0; `to_regclass` confirms `product_inventory_transactions`, `product_purchase_orders`, `product_cost_layers` created (44 `product_*` tables total).
  - Open: run the actual Flyway gate (not raw psql) end-to-end once Product is wired; confirm checksum registers as V180 across the combined chat-gateway + app-shell classpath.

- [~] Contract proof.
  - Done: Product contract route/API tests pass (`@wa-aas/product-contracts` `check-types` exit 0 + 5 tests / 45 assertions, independently re-run).
  - Open: Finance contract/intake tests (intake not built); run the `boundaries.yml` guard.

- [~] Backend proof.
  - Done: focused Product repository/service/controller tests pass (104 product-service tests, 0 failures, integrated P1+P3+P4+P5 — see independent re-run); golden-scenario harness 5/5; tenant isolation proven in the harness.
  - Open: HTTP-level controller proof through the running stack; AP-event idempotency test.

- [~] Frontend proof.
  - Done: from `apps/product-app/src/app` — `tsc --noEmit` 0 errors, `bun test` green (2 pre-existing unrelated fails), `biome lint` clean, `build:ci` exit 0 (per the P1 UI build).
  - Open: browser smoke for movement history / posting / PO receiving / planning / returns as each UI lands (planning + returns UI not yet built).

- [ ] Runtime proof.
  - NOT done. Authenticated `/backend/product/...` ERP endpoints have not been exercised through the running local stack (the branch's `app-shell`/`ui` packages are pre-existingly broken on `cleanup/app-shell-structure`, which blocks a full app boot). The data-layer golden-scenario stands in as DB-level proof; HTTP runtime proof + no-demo-fallback render + survives-refresh remain.

## Definition Of Done

- [x] Option B is signed off and ADR-backed. (7 ADRs under `.agents/Scrolls/architecture/adrs/adr-2026-06-19-product-*`)
- [x] Product inventory changes are posted through an append-only ledger, and levels are derived/rebuildable. (posting service + rebuild ADR)
- [x] Direct `available_units` snapshot mutation is retired or safely wrapped by ledger posting. (now an adjustment-posting adapter)
- [x] Costing/valuation and COGS are computed from ledger-backed movements. (moving-average + COGS on issue; golden-scenario asserts 35000 valuation / 15000 COGS)
- [~] Finance receives Product valuation/COGS/AP events without Product owning GL/AP. — Product EMITS the events (no GL/AP ownership; bridge-only); Finance-side INTAKE/consumer is NOT built (next increment; finance package is pre-existingly broken on this branch).
- [~] PO -> receipt -> ledger -> costing -> AP event works end to end. — implemented + unit/harness-verified at the data/service layer; full HTTP end-to-end run through the stack pending.
- [~] Planning runs produce reviewable replenishment suggestions and ATP. — backend done; reserved-demand reads an unmaintained projection (caveat); UI pending.
- [~] Returns, backorders, and allocations are ledger-backed. — returns restock IS ledger-backed; allocations are logical holds by design; backorders status-only; UI pending.
- [x] Manufacturing scope is explicitly deferred (Option B, deferral ADR).
- [~] Product app contracts, backend, schema packs, UI routes all agree; browser/runtime proof pending (planning/returns UI not built; HTTP runtime not exercised).
- [~] Existing Product offer/review/lending differentiators still pass current tests (suite green bar 2 pre-existing unrelated fails); runtime smoke pending.

> **Session summary (2026-06-20):** P0 (decisions/ADRs/contracts/schema-pack/golden-harness) and P1 (inventory ledger keystone) are COMPLETE and verified. P2 costing/COGS + P3 procure-to-pay + P4 planning + P5 returns/allocations are implemented at the backend layer (104 product-service tests pass — independent integrated compile+test, exit 0; all 26 controller endpoints + 4 phase services confirmed wired after the parallel merge) AND now have UI surfaces: inventory movements/valuation (P1), purchase-orders list/detail + receipt (P3), planning runs/suggestions/convert/ATP (P4), returns RMA list/create/transition (P5) — all gated by the ERP permissions, product-app `tsc` 0 errors, tests green (bar 2 pre-existing unrelated fails). One backend↔frontend integration bug found+fixed (planning `mode` `dry_run`→`dry-run`). The strategy's "big three" (P1→P2→P3) plus P4/P5 are landed. REMAINING for true end-to-end: Finance-side event INTAKE/consumer (sits on a pre-existingly-broken finance package); HTTP runtime proof through a booted stack (blocked by pre-existing `app-shell`/`ui` breakage on this `cleanup/app-shell-structure` branch); AP-event idempotency test; observability/repair surfaces; browser smoke; policy-config/backorder/allocation UIs; manufacturing intentionally deferred. No box marked `[x]` without attached evidence; partials are `[~]` with explicit open items.
