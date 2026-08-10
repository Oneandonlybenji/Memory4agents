# CUSTOMER_SUCCESS.final — Customer Success App Checklist Master Index & P0/P1/P2 Priority

Single source of truth linking **every** Customer Success checklist and ranking each one P0/P1/P2
by ship-impact. Priority is assigned per-checklist (the whole checklist as a unit), then the
remaining open work inside each is summarized so you can burn down top-to-bottom.

- **P0 — Ship-blockers.** A paying customer cannot safely sign up, pay, and use Customer Success (or the live Lead Caravan checkout that funds it) in production until these close. Live money, promotion/go-live gates, and production-runtime proof live here.
- **P1 — Core capability & experience.** Makes the workspace genuinely useful for a VP of Customer Success and adds differentiated self-serve capability. Not release-gating for the first promotion, but the reason to build the app out.
- **P2 — Hygiene, polish, mechanical, and superseded.** Tokenization, component inventory, and stale hand-copies kept for the record.

Generated 2026-07-11 from live checklist state. All links are relative to this
`checklists/` directory. Counts are `done/total`; refresh by re-running the grep in each file.

---

## Snapshot (all active checklists)

| Priority | Checklist | Done/Total | State |
| --- | --- | --- | --- |
| **P0** | [LEAD_CARAVAN_LAUNCH_KIT_CHECKOUT_CONVERSION_CHECKLIST_2026-06-23.md](./LEAD_CARAVAN_LAUNCH_KIT_CHECKOUT_CONVERSION_CHECKLIST_2026-06-23.md) | 8/10 | 2 open — live checkout is broken (payment config 500) |
| **P0** | [CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md](./CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md) | 14/31 | 17 open — registry-promotion / go-live gate |
| **P0** | [CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md](./CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md) | 29/44 | 15 open — write-authz + deployed/prod proof gates |
| **P1** | [VP_CUSTOMER_SUCCESS_FEATURE_GAP_CHECKLIST_2026-06-22.md](./VP_CUSTOMER_SUCCESS_FEATURE_GAP_CHECKLIST_2026-06-22.md) | 70/99 | 29 open — VP retention/renewal/escalation depth |
| **P1** | [LEAD_CARAVAN_BOOKING_SCHEDULER_CHECKLIST_2026-06-23.md](./LEAD_CARAVAN_BOOKING_SCHEDULER_CHECKLIST_2026-06-23.md) | 0/16 | 16 open — self-serve booking scheduler (greenfield) |
| **P2** | [customer-success.md](./customer-success.md) | 16/20 | 4 open — CSS tokenization hygiene |
| **P2** | [customer-success-components.md](./customer-success-components.md) | 9/13 | 4 open — component inventory (superseded copy) |

Totals across active checklists: **146 done / 233 tracked** (~87 open).

---

## P0 — Ship-blockers

Two distinct go-live spines live here: the **live Lead Caravan checkout that actually takes money**, and the **promotion + release-hardening gate** that turns `/success` from a registry-disabled, functionally-empty workspace into something a paying tenant can use in production. No amount of green unit tests substitutes for live payment proof and a non-empty deployed workspace.

### [LEAD_CARAVAN_LAUNCH_KIT_CHECKOUT_CONVERSION_CHECKLIST_2026-06-23.md](./LEAD_CARAVAN_LAUNCH_KIT_CHECKOUT_CONVERSION_CHECKLIST_2026-06-23.md) — 8/10
The `$1` Caravan Launch Kit checkout at `leadcaravan.com/checkout-launch-kit`. Conversion/UX fixes (message match, mobile CTA order, email-required delivery, minimal header, dead express-checkout divider) are all closed. The 2 open rows are the ones that matter most: **the live checkout is broken** — `GET /backend/front-end/public/lead-caravan/payments/config` returns `HTTP 500` so the Square card field never initializes (a paying customer literally cannot pay), and the final **live-behavior verification** can only pass once that config route serves JSON on the live host. Pure money + production-runtime; close first.

### [CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md](./CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md) — 14/31
The registry-promotion / go-live gate. The manual lifecycle write surface (account CRUD, activity, milestone/renewal update, stakeholder edit/remove) is wired UI→tenant-scoped backend and frontend proof is green, but the workspace is still **registry-disabled and functionally empty**. Open work: **cross-app ingestion/backfill** so `success_*` populates automatically from CRM/projects/chat/finance (the blocker that makes the workspace usable), **DB-level RLS** (currently app-layer `organization_id` scoping only), focused Kotlin backend test proof, telemetry verification, and **deployed/authenticated route smoke for all `/success/*` routes**. This is the gate that decides whether the app can be promoted at all.

### [CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md](./CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md) — 29/44
Turns the 2026-06-25 surface review into release-hardening for the `/success` workspace. Frontend-proof restore and surface inventory are done; several open rows are explicitly **DEFERRED** pending a product decision + live-data audit (lifecycle enum DB constraints/alignment) or a browser/Playwright runner (screenshot capture, deployed-host behavior). The load-bearing open rows are the acceptance gates the promotion depends on: **mutation writes require explicit Customer Success write authorization**, shared contracts cover read *and* write routes, full frontend suite + production build green, focused backend tests green, and the checklist/component lanes stop pointing at stale `apps/customer-success` paths.

---

## P1 — Core capability & experience

Where the product value lives: VP-grade retention depth and a live self-serve booking capability. Not first-promotion gating, but the reason to keep building.

### [VP_CUSTOMER_SUCCESS_FEATURE_GAP_CHECKLIST_2026-06-22.md](./VP_CUSTOMER_SUCCESS_FEATURE_GAP_CHECKLIST_2026-06-22.md) — 70/99
Defines what a VP of Customer Success needs before `/success` is an executive retention, adoption, renewal, and escalation workspace. Roughly two-thirds done. Most open rows are **blocked on the same prereqs as COMPLETION** — cross-app ingestion/backfill (Prereq A) and a historical snapshot model (Prereq B): full ARR waterfall (retained/expansion/churned), GRR/NRR with period selection, retention forecast categories, health-movement trends, a true weighted health-score model with override + audit, and forecast/filter math tests. Several are marked `partial` (current-state versions shipped, historical/movement deltas blocked). Burn down *after* ingestion + snapshots exist, or the math has no inputs.

### [LEAD_CARAVAN_BOOKING_SCHEDULER_CHECKLIST_2026-06-23.md](./LEAD_CARAVAN_BOOKING_SCHEDULER_CHECKLIST_2026-06-23.md) — 0/16
Greenfield: a real self-serve calendar scheduler on `leadcaravan.com` with DB-backed availability (no double-booking), Kotlin-owned slot generation via `ZoneId.of("America/New_York")` so DST is authoritative, and Google Calendar free/busy sync deferred to v2. Full stack still to build: `V218` bookings migration + unique/exclusion constraint, availability + atomic-hold booking endpoints (409 on race) with tests, and the static Astro booking/confirmed pages + booking engine. Net-new lead-capture capability, not gating the existing paid flow, so it sits at the top of P1 rather than in P0.

---

## P2 — Hygiene, polish, mechanical & superseded

Keep the surface healthy and the record straight; none of these block promotion or capability.

### Open
- **[customer-success.md](./customer-success.md) — 16/20.** CSS tokenization hygiene for `apps/customer-success-app/src/style/app.css` (already 0 raw colors/units/effects). Open: visual parity review (desktop + mobile before/after), reduced-motion, forced-colors legibility, and a post-migration build/type check.
- **[customer-success-components.md](./customer-success-components.md) — 9/13.** Component inventory & DS coverage tasks (confirm app-owned files, mark `@wa-aas/ui` migration candidates, add Storybook/API/a11y, verify keyboard/responsive/forced-colors/reduced-motion). **Superseded** — its banner points to the authoritative auto-generated inventory at `design_system/checklists/app-components/customer-success-components.md` (34 components under the current `customer-success-app` path); this copy still lists 8 under the dead `apps/customer-success/` path. Kept for history.

---

## Legacy / superseded (do not burn down here)

No `legacy/` subdirectory exists under this `checklists/` directory. The stale hand-copy `customer-success-components.md` is retained in place above (P2) rather than moved, per its own superseded banner.

Related lanes outside this directory (Customer-Success-adjacent, owned elsewhere; these are what the `CHECKLIST_RYG_INDEX.md` actually tracks):
- Design-system app-pages: `tool/landing-page-design-system-inventory/checklists/app-pages/apps/customer-success.md` (1/6)
- Design-system app-tokenization: `.../app-tokenization/apps/customer-success.md` (33/36)
- Design-system app-components: `.../app-components/customer-success-components.md` (11/14) — the auto-generated 34-component inventory that supersedes the copy in this folder.

---

## Suggested burn-down order

1. **P0 live money** — `LEAD_CARAVAN_LAUNCH_KIT_CHECKOUT` first: fix the payment-config `500` so the Square card field initializes, then capture live-behavior proof. A broken checkout is the only row here where a customer literally cannot pay.
2. **P0 promotion spine** — `CUSTOMER_SUCCESS_COMPLETION` cross-app ingestion/backfill (unblocks the empty-workspace problem) → DB-level RLS + focused backend tests → deployed `/success/*` route smoke. This is the gate that lets the app be promoted at all.
3. **P0 release-hardening** — `CUSTOMER_SUCCESS_APP_SURFACE_REVIEW` write-authz on mutations + read/write contract coverage + full-suite/prod-build green; leave the DEFERRED enum-constraint and browser-tooling rows parked until their product decision / Playwright runner exists.
4. **P1 depth** — `VP_CUSTOMER_SUCCESS_FEATURE_GAP` once ingestion (Prereq A) + historical snapshots (Prereq B) land, so ARR waterfall / GRR-NRR / forecast / health-score math has real inputs.
5. **P1 capability** — `LEAD_CARAVAN_BOOKING_SCHEDULER` greenfield stack when there's room for a net-new lead-capture surface.
6. **P2** — fold tokenization + component-inventory into whatever page/component you're already touching; don't schedule standalone, and prefer the auto-generated design-system inventory over the superseded copy here.
