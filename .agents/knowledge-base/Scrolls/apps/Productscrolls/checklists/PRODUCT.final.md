# PRODUCT.final — Product App Checklist Master Index & P0/P1/P2 Priority

Single source of truth linking **every** Product-app checklist and ranking each one P0/P1/P2
by ship-impact. Priority is assigned per-checklist (the whole checklist as a unit), then the
remaining open work inside each is summarized so you can burn down top-to-bottom.

- **P0 — Ship-blockers.** A paying customer cannot safely sign up, pay, and use Product in production until these close. Production-runtime proof, live-stack proof gates, and "make the writes real" live here.
- **P1 — Core capability & experience.** Makes Product genuinely useful and differentiated (ERP evolution, offer builders, real mutation/permission/a11y coverage). Not release-gating for a first paid pass, but the reason to keep investing.
- **P2 — Hygiene, polish, mechanical, and closed.** Tokenization, component inventory, and DS-coverage bookkeeping. None block ship or capability.

Generated 2026-07-11 from live checklist state. All links are relative to this
`checklists/` directory. Counts are `done/total` over checkbox rows only (`^\s*[-*] \[.\]`);
refresh by re-running the grep in each file.

---

## Snapshot (all active checklists)

| Priority | Checklist | Done/Total | State |
| --- | --- | --- | --- |
| **P0** | [PRODUCT_APP_COMPLETION_CHECKLIST.md](./PRODUCT_APP_COMPLETION_CHECKLIST.md) | 122/164 | 42 open — real writes, backend snapshot, live/authenticated smoke |
| **P0** | [PRODUCT_APP_CLOSEOUT_BLOCKERS_CHECKLIST_2026-06-18.md](./PRODUCT_APP_CLOSEOUT_BLOCKERS_CHECKLIST_2026-06-18.md) | 21/49 | 28 open — local runtime/proxy proof, mutation refresh, a11y proof |
| **P1** | [PRODUCT_APP_TO_ERP_CHECKLIST_2026-06-19.md](./PRODUCT_APP_TO_ERP_CHECKLIST_2026-06-19.md) | 31/68 | 37 open — wire V180 ERP substrate into pack/contracts/UI |
| **P1** | [PRODUCT_APP_CHECKLIST.md](./PRODUCT_APP_CHECKLIST.md) | 5/25 | 20 open — mutation flows, permissions, IA/a11y/E2E, list scaling |
| **P1** | [product-builders-workflows-checklist-2026-07-10.md](./product-builders-workflows-checklist-2026-07-10.md) | 0/5 | 5 open — mount-or-delete the offer funnel builder, persist workflow |
| **P2** | [product-components.md](./product-components.md) | 52/56 | 4 open — component inventory / DS coverage |
| **P2** | [projects-components.md](./projects-components.md) | 45/49 | 4 open — Project Management component inventory (adjacent app) |
| **P2** | [product-app.md](./product-app.md) | 0/20 | 20 open — CSS tokenization hygiene |

Totals across active checklists: **276 done / 436 tracked** (~160 open).

---

## P0 — Ship-blockers

Nothing about Product is "shippable to a paying customer" until these two close. The common
thread is **production runtime + real persistence + live-stack proof**, which no amount of
green app-local unit tests substitutes for.

### [PRODUCT_APP_COMPLETION_CHECKLIST.md](./PRODUCT_APP_COMPLETION_CHECKLIST.md) — 122/164
The "move `apps/product-app` from structurally working to production-ready for real users" release gate. App-local tests, typecheck, build, session-gated `/backend/product` (401 without a session), the SQL schema pack, and backend reads/writes against Product Postgres are already green. The 42 open rows are the release evidence: **make every UI-exposed Product write real and prove a mutation changes a row + refreshes the UI**, backend template-metadata guards, and the cross-app rows that ingest Product gaps into Project Management plus an **authenticated browser smoke covering Product mutation success**.

### [PRODUCT_APP_CLOSEOUT_BLOCKERS_CHECKLIST_2026-06-18.md](./PRODUCT_APP_CLOSEOUT_BLOCKERS_CHECKLIST_2026-06-18.md) — 21/49
The finish-readiness blocker list; rows stay open until the exact proof passes in the current checkout. The P0 contract/test-health block (seasonal-offer contract drift, diagnostics path drift) is closed. What remains is the **live-runtime P0 block**: the App Shell proxy still targets a dead `localhost:8080`, so unauthenticated `GET /backend/product/status` is unverified through the running stack, plus real offer-state persistence proof, supplier/tracking list operations once their contracts promote, and the **Product accessibility proof** (focus order, contrast). This is the evidence layer the completion gate depends on.

---

## P1 — Core capability & experience

Where Product's value lives beyond a first usable pass — the ERP evolution and the differentiated
builder surfaces. Not first-paid-pass gating, but the reason to keep building.

### [PRODUCT_APP_TO_ERP_CHECKLIST_2026-06-19.md](./PRODUCT_APP_TO_ERP_CHECKLIST_2026-06-19.md) — 31/68
The strategic bet: evolve Product + `services/product/product-service` from a stock-visibility surface into an operational inventory **ERP core** (Option B — Product owns inventory, costing, procure-to-pay, planning, order-depth; Finance consumes Product events via bridge/outbox). The V180 ERP schema substrate applies cleanly (29 tables) but is **not yet wired into the Product schema pack, contracts, backend models, or UI**. Open work: ledger-backed endpoints, moving-average/standard costing, COGS on issue/ship, P1 tests — and a gating decision, **Finance ownership must be resolved before P2/P3 implementation**.

### [PRODUCT_APP_CHECKLIST.md](./PRODUCT_APP_CHECKLIST.md) — 5/25
The original "Must Ship" app checklist; the canonical runtime structure, alpha-route classification, and seed/demo-data gating are done, and it is now largely **superseded in detail by the two P0 lists**. Its 20 open rows are core capability/readiness: real loading/error/empty states, **real mutation flows + retry/refresh**, record-detail recovery, role/permission handling, route-IA clarity, accessibility coverage, E2E for critical journeys, URL-persisted state, search/filter, list pagination/virtualization, and wiring `schema`/`fields`/`data-map` pages to real contract data.

### [product-builders-workflows-checklist-2026-07-10.md](./product-builders-workflows-checklist-2026-07-10.md) — 0/5
Scoping/decision list for the **Offer Funnel Builder** (system A30). The real drag-and-drop builder (`product_components/offer-creation/screens/funnel-builder.tsx`, 3,321 lines, `react-dnd`) is unmounted; the live route renders a lighter static dashboard. Open: decide mount-vs-delete, back the funnel with a **persisted product-workflow contract** (the stated alpha-exit condition), replace mock funnel/stage/scenario constants, and decide the fate of the sibling prototypes (`RevenueSimulator`, `AnalyticsHub`, `AIOptimization`).

---

## P2 — Hygiene, polish, mechanical & closed

Keep Product healthy and the inventory record straight; none of these block ship or capability.
All three are inventory/tokenization bookkeeping generated from the app surface.

### Open
- **[product-components.md](./product-components.md) — 52/56.** Product component inventory & DS coverage: confirm app-owned files still belong, mark `@wa-aas/ui` migration candidates, add Storybook/API/a11y coverage, verify keyboard/responsive/forced-colors/reduced-motion for interactive UI.
- **[projects-components.md](./projects-components.md) — 45/49.** Same coverage tasks for the **Project Management** app surface (`apps/project-management`) — an adjacent app whose inventory happens to live in this Product lane. The four generic coverage rows are open; the per-file inventory rows are checked.
- **[product-app.md](./product-app.md) — 0/20.** Strict CSS tokenization for `apps/product-app` (16 CSS files; raw colors/effects/typography already at 0, 27 raw units remain). All eight token-category tasks plus verification/build rows are open.

### Closed (retained for evidence)
- None. Every Product checklist still has open rows.

---

## Legacy / superseded (do not burn down here)

No `./legacy/` subdirectory exists in this checklist lane. Related lanes outside this
directory (Product-adjacent, owned elsewhere, tracked in the RYG index rather than here):
- Design-system component inventory: `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/product-components.md` (53/107) and `.../projects-components.md` (47/50).
- Design-system tokenization/pages: `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-tokenization/apps/product-app.md` and `.../app-pages/apps/product-app.md` (0/5).

---

## Suggested burn-down order

1. **P0 runtime spine** — `PRODUCT_APP_CLOSEOUT_BLOCKERS` local runtime/proxy: repoint the dead `localhost:8080` target and verify `GET /backend/product/status` through the running App Shell stack. This unblocks every live-proof row downstream.
2. **P0 real writes** — `PRODUCT_APP_COMPLETION` "make Product writes real": prove a supported mutation changes a row and the UI refreshes, then the authenticated browser smoke. Close the closeout accessibility proof alongside.
3. **P1 ERP capability** — `PRODUCT_APP_TO_ERP`: resolve the Finance-ownership gate, then wire the V180 substrate into the Product schema pack/contracts/models/UI and add ledger-backed endpoints + costing.
4. **P1 capability polish** — `PRODUCT_APP_CHECKLIST` mutation/permission/IA/a11y/E2E rows (dedupe against the P0 completion rows you already closed); decide the `product-builders-workflows` offer-builder fate.
5. **P2** — fold `product-components` / `projects-components` / `product-app.md` tokenization into whatever component or CSS you're already touching; don't schedule standalone.
