# Product — Human Blockers (app)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `apps/product-app`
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
| Needs a human / credential / provider | 27 |
| Needs a deployed or public host | 46 |
| **Total candidate blockers** | **73** |
| Checklists scanned | 33 |

## Needs a human, credential, or provider (27)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] DECLINED — growth/marketing analytics (DAU/MAU, engagement, conversion funnel), no matching field anywhere in `@wa-aas/product-contracts`; also unrouted dead code (`const MetricsPage = lazy(...)` in `App.tsx` is imported but no `<Route>` uses it) — nothing live to retire even if the domain matched — `apps/app-shell-app/src/sandbox/src/pages/marketing/MetricsPage.tsx` _(from backend-hydration-shard-12-app-shell-sandbox-tools-2026-07-21.md)_
      <sub>`.agents/Scrolls/checklists/backend-hydration-port-product-app-2026-07-21.md:20`</sub>
- [ ] DECLINED — misclassified: content is a DORA/engineering-metrics dashboard (deployment frequency, code coverage/bugs/technical debt, sprint velocity) with zero domain overlap with product-app's real, backend-wired `/product/overview` (portfolio health, pricing posture, review workload, fulfillment risk). Retiring the URL match would silently swap a DORA dashboard for an unrelated product-ops page, so left in sandbox rather than redirected — `apps/app-shell-app/src/sandbox/src/pages/product/ProductOverviewPage.tsx`
      <sub>`.agents/Scrolls/checklists/backend-hydration-port-product-app-2026-07-21.md:31`</sub>
- [ ] Record any unavailable external dependency, credential, deployed URL, or production data access blocker.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:20`</sub>
- [ ] Live read and write paths are owned by the correct app, service, package, platform, or domain boundary.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:27`</sub>
- [ ] Required runbooks exist for Finance ingestion, Projects rollback, Chat provider fallback, Legal document/signing ownership, and Sandbox/Tech access.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:31`</sub>
- [ ] Validate live provider behavior in staging. Blocked until real provider credentials and a deployed staging URL are available.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:131`</sub>
- [ ] Chat live provider and fallback behavior is validated. Fallback behavior is covered locally; live provider validation remains blocked by provider credentials and staging access.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:168`</sub>
- [ ] Confirm staging env values and credentials are production-like and non-secret in docs.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:301`</sub>
- [ ] If a blocker depends on credentials, deployed infrastructure, DNS, provider keys, or production database access, record the exact missing dependency.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:361`</sub>
- [ ] Customer-facing APIs, billing, support, and runbooks are production-ready.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:33`</sub>
- [ ] Add upstream provider redundancy per launch geography.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:43`</sub>
- [ ] Customer can create/update/delete trunks through API/UI. Progress: `TelephonyController.kt` exposes authenticated trunk create/list and credential rotation APIs; update/delete and App Shell UI remain open.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:50`</sub>
- [ ] Customer can view trunk health and recent failures. Progress: `GET /backend/telephony/health` and provider status APIs exist; recent-failure customer view remains open.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:53`</sub>
- [ ] Customer can access recordings according to retention policy. Progress: `GET /backend/telephony/calls/{callId}/recording` proxies provider recordings with owner-scope checks; accepted retention policy and customer lifecycle proof remain open.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:55`</sub>
- [ ] Abstract phone number search/order/lease across providers. Progress: `TelephonyProvider.kt` and `GET /backend/telephony/numbers` add provider-neutral listing; number search/order/lease lifecycle remains open.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:61`</sub>
- [ ] Add port-in workflow if supported by upstream provider.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:63`</sub>
- [ ] Complete legal classification: customer of upstream, reseller, intermediate provider, gateway provider, or originating voice service provider.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:81`</sub>
- [ ] Complete E911 provider integration or prove upstream emergency service ownership.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:85`</sub>
- [ ] Upstream failover test routes around a disabled provider.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:124`</sub>
- [ ] Billing reconciliation proof: missing; no CDR/usage export reconciled with an upstream invoice sample exists yet.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:137`</sub>
- [ ] Remaining production blockers: P0/P1 checklists remain open; no multi-region deployment, secondary upstream proof, legal/compliance signoff, load test, billing reconciliation, fraud simulation, webhook replay, or call-ID-only support-debug proof exists yet.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:147`</sub>
- [ ] Persist billing/token/receivables workflows through backend-owned repositories before promoting those finance surfaces.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_CHECKLIST.md:22`</sub>
- [ ] Persist token spend, billing ledger, invoices, receivables, and credit recommendations through backend-owned repositories before production use.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_CHECKLIST.md:76`</sub>
- [ ] Add payment provider, accounting sync, and collection adapters only behind audited backend workflows.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_CHECKLIST.md:77`</sub>
- [ ] Log security-relevant events: auth failures, permission denials, CSRF/rate-limit blocks, webhook signature failures, provider credential failures, and privilege changes.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_LOGGING_CHECKLIST.md:15`</sub>
- [ ] Log integration and queue boundaries: provider failures, retries, dropped events, stale snapshots, sync failures, and DLQ/replay decisions.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_LOGGING_CHECKLIST.md:16`</sub>
- [ ] Verify host/legacy-domain redirects fire (manual request against a legacy host).
      <sub>`.agents/Scrolls/checklists/WEB_APPS_PRODUCTION_READINESS_CHECKLIST_2026-06-26.md:36`</sub>

## Needs a deployed or public host (46)

Cannot be proven from local code — needs a real deployment.

- [ ] Do not use generated token names from `design_system/base/tokens/generated` directly in production app CSS.
      <sub>`.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/product-app.md:35`</sub>
- [ ] Migrate the ~55 `--app-css-product-app-*` (~150 refs) staging vars to DS tokens.
      <sub>`.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/PRODUCT_DS_GAP_CLOSURE_2026-07-11.md:28`</sub>
- [ ] Identify the managed production database backup source.
      <sub>`.agents/Scrolls/checklists/cto-move-14-dr-rls-productionization-checklist.md:17`</sub>
- [ ] Define a disposable restore target that cannot mutate production.
      <sub>`.agents/Scrolls/checklists/cto-move-14-dr-rls-productionization-checklist.md:19`</sub>
- [ ] Schedule recurring production-like restore drills.
      <sub>`.agents/Scrolls/checklists/cto-move-14-dr-rls-productionization-checklist.md:42`</sub>
- [ ] Link evidence to release/ops guardrails.
      <sub>`.agents/Scrolls/checklists/cto-move-14-dr-rls-productionization-checklist.md:51`</sub>
- [ ] Final staging suite passes against the deployed staging URL before production promotion.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:32`</sub>
- [ ] Run Playwright route smoke for all Tier 2 GA routes. Blocked until a deployed staging URL is available.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:164`</sub>
- [ ] Verify standard users cannot access unsupported surfaces in deployed or staging runtime. Local contract/proxy tests pass; deployed runtime proof was not run.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:260`</sub>
- [ ] Deploy the Full GA candidate to staging.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:300`</sub>
- [ ] Run Playwright route smoke for every GA route. Blocked until a deployed staging URL is available.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:309`</sub>
- [ ] Run mobile smoke where required by app docs. Blocked until a deployed staging URL is available.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:310`</sub>
- [ ] Verify standard-user route visibility. Local route/access contracts are covered; deployed staging verification remains blocked.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:311`</sub>
- [ ] Verify admin/internal route gating. Local route/access contracts are covered; deployed staging verification remains blocked.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:312`</sub>
- [ ] Update final release notes and promotion decision record. Promotion decision record is created; final release notes wait on deployed staging evidence.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:315`</sub>
- [ ] Staging suite passes against the deployed URL.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:319`</sub>
- [ ] No seeded, bridge, fixture, demo, or offline fallback path is reachable in production mode outside approved local/dev behavior.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:321`</sub>
- [ ] The release owner can approve or reject Full GA with clear evidence.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:323`</sub>
- [ ] Production reads use validated backend APIs.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:333`</sub>
- [ ] Production writes use owned contracts and documented semantics.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:334`</sub>
- [ ] Runbook or README docs cover operations and rollback needs.
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:340`</sub>
- [ ] Final staging suite against deployed URL
      <sub>`.agents/Scrolls/checklists/full-ga-production-waves.md:355`</sub>
- [ ] Multi-region SIP/media edge is resilient and observable.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:31`</sub>
- [ ] Deploy SIP edge in at least two regions.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:39`</sub>
- [ ] Deploy rtpengine/media relay in at least two regions.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:40`</sub>
- [ ] Support can debug a failed call from call ID alone. Progress: sample call trace tool validates file-based call ID correlation; production trace ingestion and support exercise remain open.
      <sub>`.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md:130`</sub>
- [ ] Run staging desktop/mobile QA and a deployed staging smoke test with real platform prerequisites loaded.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_CHECKLIST.md:16`</sub>
- [ ] Wire production alerting and dashboards for ingestion, snapshots, API failures, and route-load failures.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_CHECKLIST.md:23`</sub>
- [ ] Complete the ops runbook and signoff criteria, including token rotation, rollback rehearsal, and module-catalog promotion requirements.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_CHECKLIST.md:24`</sub>
- [ ] Run the desktop/mobile QA matrix from `QA_CHECKLIST.md` against staging.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_CHECKLIST.md:39`</sub>
- [ ] Run finance schema-pack smoke checks against staging with platform prerequisites loaded.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_CHECKLIST.md:67`</sub>
- [ ] Define rollback criteria for bad snapshots and rehearse re-ingesting the last known-good export.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_CHECKLIST.md:68`</sub>
- [ ] Route `finance.ingestion.*`, `finance.snapshot.*`, and `finance.route.load_failed` into production alerting.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_CHECKLIST.md:90`</sub>
- [ ] Add a deployed staging smoke test covering auth, route load, runtime status, and one known snapshot-backed value.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_CHECKLIST.md:92`</sub>
- [ ] Add production signoff criteria before changing `module-catalog.yml` from `transitional`.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_CHECKLIST.md:95`</sub>
- [ ] Emit structured logs or structured platform events instead of free-form production-only output.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_LOGGING_CHECKLIST.md:8`</sub>
- [ ] Set `coverageStatus` to `instrumented` only when production runtime logging already exists.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_LOGGING_CHECKLIST.md:23`</sub>
- [ ] Validate all GA Creative routes against a deployed staging URL.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:24`</sub>
- [ ] Validate `/backend/creative` snapshot freshness against production-like Creative data.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:25`</sub>
- [ ] Remove production dependence on `@sandbox/*` aliases once hidden bridge routes are retired.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:30`</sub>
- [ ] Confirm Ably realtime invalidation reaches the Creative app after writes in staging.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:41`</sub>
- [ ] Add or verify Playwright smoke coverage for the Creative GA route set against staging.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:71`</sub>
- [ ] Promote Creative in `module-catalog.yml` only after staging, backend, and QA gates pass.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:72`</sub>
- [ ] Add Creative to the optimized production profile only after promotion approval.
      <sub>`.agents/Scrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md:73`</sub>
- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/production-startup-guardrails.md` and confirm which findings are still true in the current repo
      <sub>`.agents/Scrolls/checklists/PRODUCTION_STARTUP_GUARDRAILS_CHECKLIST_2026-07-23.md:36`</sub>
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/production-startup-guardrails.md` so it reflects reality (or mark it retired)
      <sub>`.agents/Scrolls/checklists/PRODUCTION_STARTUP_GUARDRAILS_CHECKLIST_2026-07-23.md:52`</sub>

## Checklists scanned (33)

- `.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/product-app.md`
- `.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/product-builders-workflows-checklist-2026-07-10.md`
- `.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/product-components.md`
- `.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/PRODUCT.final.md`
- `.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/PRODUCT_APP_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/PRODUCT_APP_CLOSEOUT_BLOCKERS_CHECKLIST_2026-06-18.md`
- `.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/PRODUCT_APP_COMPLETION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/PRODUCT_APP_TO_ERP_CHECKLIST_2026-06-19.md`
- `.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/PRODUCT_DS_GAP_CLOSURE_2026-07-11.md`
- `.agents/knowledge-base/Scrolls/apps/Productscrolls/checklists/projects-components.md`
- `.agents/Scrolls/checklists/APPS_PRODUCT_APP_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/backend-hydration-port-product-app-2026-07-21.md`
- `.agents/Scrolls/checklists/CHAT_APP_PRODUCTION_READINESS_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CRM_PRODUCTION_READINESS_ASSESSMENT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/CRM_PRODUCTION_READINESS_PLAN_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/cto-move-14-dr-rls-productionization-checklist.md`
- `.agents/Scrolls/checklists/FINANCE_PRODUCTION_READINESS_INDEX_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/full-ga-production-waves.md`
- `.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md`
- `.agents/Scrolls/checklists/LEADCARAVAN_PRODUCT_GALLERY_INDEX_2026_07_10_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/production-launch-board.md`
- `.agents/Scrolls/checklists/PRODUCTION_CHECKLIST.md`
- `.agents/Scrolls/checklists/PRODUCTION_LOGGING_CHECKLIST.md`
- `.agents/Scrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md`
- `.agents/Scrolls/checklists/PRODUCTION_SCOPE.md`
- `.agents/Scrolls/checklists/PRODUCTION_STARTUP_GUARDRAILS_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/PRODUCT_APP_ERP_BENCHMARK_2026_06_19_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/PRODUCT_APP_TO_ERP_STRATEGY_2026_06_19_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/PRODUCT_COMPONENTS_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SERVICE_PRODUCT.final.md`
- `.agents/Scrolls/checklists/SUCCESS_PRODUCT_LEGAL_TECH_GAME_PAGE_INDEX_2026_07_16_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/TOOLS_PRODUCTION_DIFFICULTY_ADOPTION_INDEX_2026_06_11_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/WEB_APPS_PRODUCTION_READINESS_CHECKLIST_2026-06-26.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
