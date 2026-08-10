# Customer Success — Human Blockers (app)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `apps/customer-success-app`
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

| | Count |
| --- | ---: |
| Needs a human / credential / provider | 4 |
| Needs a deployed or public host | 10 |
| **Total candidate blockers** | **14** |
| Checklists scanned | 16 |

## Needs a human, credential, or provider (4)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] Verify billing and collection context remains delegated to Finance.
      <sub>`.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md:60`</sub>
- [ ] Define a health score model that separates manual CSM health from computed lifecycle risk. (partial: `computeRiskDrivers` separates the manual CSM `health` flag from rule-based current-state risk drivers and labels each; a true weighted score model is still open.)
      <sub>`.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/VP_CUSTOMER_SUCCESS_FEATURE_GAP_CHECKLIST_2026-06-22.md:86`</sub>
- [ ] Add weighted signals for product adoption, support/chat volume, open issues, billing status, onboarding progress, project blockers, CSAT/NPS, renewal proximity, activity recency, and sponsor coverage. (partial: rule-based drivers cover open issues, renewal proximity, CSAT, activity recency, sponsor coverage, and manual health from the current model; adoption/chat-volume/billing/project-blocker signals need ingestion — Prereq A.)
      <sub>`.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/VP_CUSTOMER_SUCCESS_FEATURE_GAP_CHECKLIST_2026-06-22.md:87`</sub>
- [ ] Add tests for signal weighting, manual override priority, stale inputs, and tenant scoping. (partial: `health-drivers.test.ts` covers driver evaluation + stale inputs (13 tests); weighting/override-priority tests await those features.)
      <sub>`.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/VP_CUSTOMER_SUCCESS_FEATURE_GAP_CHECKLIST_2026-06-22.md:92`</sub>

## Needs a deployed or public host (10)

Cannot be proven from local code — needs a real deployment.

- [ ] Verify deployed or production-host behavior separately from local proof. *(DEFERRED — no deployed host URL or credentials available in this environment; criterion is explicitly conditional on a promotion request. Owner: `customer-success-team` / benjilee94@gmail.com; revisit when promotion to a staging/prod host is requested.)*
      <sub>`.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md:133`</sub>
- [ ] Customer Success production build completes.
      <sub>`.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md:139`</sub>
- [ ] Deployed/live proof captured separately when promotion is requested.
      <sub>`.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md:147`</sub>
- [ ] Run deployed route smoke for `/success`.
      <sub>`.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md:47`</sub>
- [ ] Run deployed route smoke for `/success/overview`.
      <sub>`.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md:48`</sub>
- [ ] Run deployed route smoke for `/success/accounts`.
      <sub>`.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md:49`</sub>
- [ ] Run deployed route smoke for `/success/onboarding`.
      <sub>`.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md:50`</sub>
- [ ] Run deployed route smoke for `/success/renewals`.
      <sub>`.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md:51`</sub>
- [ ] Run deployed route smoke for `/success/portal`.
      <sub>`.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md:52`</sub>
- [ ] Confirm loading, empty, stale, and backend-error states are visible on every production-candidate route.
      <sub>`.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md:61`</sub>

## Checklists scanned (16)

- `.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/customer-success-components.md`
- `.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/customer-success.md`
- `.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS.final.md`
- `.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_APP_SURFACE_REVIEW_CHECKLIST_2026-06-25.md`
- `.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_DS_GAP_CLOSURE_2026-07-11.md`
- `.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/LEAD_CARAVAN_BOOKING_SCHEDULER_CHECKLIST_2026-06-23.md`
- `.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/LEAD_CARAVAN_LAUNCH_KIT_CHECKOUT_CONVERSION_CHECKLIST_2026-06-23.md`
- `.agents/knowledge-base/Scrolls/apps/CustomerSuccessscrolls/checklists/VP_CUSTOMER_SUCCESS_FEATURE_GAP_CHECKLIST_2026-06-22.md`
- `.agents/Scrolls/checklists/APPS_CUSTOMER_SUCCESS_APP_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CUSTOMER_SUCCESS_APP_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CUSTOMER_SUCCESS_COMPONENTS_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CUSTOMER_SUCCESS_PROD_READINESS_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CUSTOMER_SUCCESS_SITES_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CUSTOMER_SUCCESS_WRITE_PATH_DESIGN_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SERVICE_CUSTOMER_SUCCESS.final.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
