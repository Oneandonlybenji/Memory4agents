# CRM — Final Finish Checklist (`crm.final`)

**Status:** 🟡 aggregation — one roadmap that rolls up every CRM checklist's open items.
**Created:** 2026-07-10 · **Owner:** CRM app · **Path:** `apps/crm-app`

---

## ⚠️ Read this first — the boxes are STALE

Every source checklist below is dated **2026-06-18 → 2026-06-30**. It is now **2026-07-10**, and CRM has moved a lot since those lists were written (29/29 route crawl green, read-500 DI-leak fixes, sidebar/IA redesign, styling parity, loading fixes — see repo memory). The repo's own `CLAUDE.md` warns these generated checklists drift, and the whole `/red` `/yellow` `/green` machinery exists *because* boxes stay unchecked after the work ships.

**So treat this document as a categorization of _checklist state_, not verified _remaining code work_.** A meaningful fraction of the ~867 open items are almost certainly **done-in-code-but-never-ticked**. Do **not** hand this to someone as a literal to-do list without verifying first.

👉 **Recommended next step:** ask me to *verify the P0 bucket only* (that's the actionable, ship-blocking set — ~a few dozen items). I'll check each against live code/routes and flip what's genuinely done, leaving a true remaining-work list.

---

## Build progress log

**2026-07-11 — triage swarm + build wave 1** (multi-agent).

- **Triage swarm (12 read-only agents)** verified 77 representative items against live code: **19 already done** (stale boxes — data-source & sync-health badges, empty-state 401/403/503 distinctions, nav categorization/subnav, optimistic-write+rollback, copy-to-clipboard, mobile card tables, mobile-overlay/Radix focus-trap), 46 partial, 5 missing, 7 unknown. Buckets: 46 buildable-frontend, 17 runtime-gated `[V]`, 8 ops, 6 big-feature. Full worklist: `tasks/wv4yoq9zf.output`.
- **Build wave 1 (6 file-disjoint agents)** — 22 items across 15 files, **type-check clean, net-zero new lint** (not committed):
  - P0.8 header-dropdown a11y — aria-labels + `aria-expanded/haspopup`, Escape + focus-trap/restore (NotificationCenter, UserMenu), route-change focus move (Layout).
  - P0.6 honest deferral of fake-success document actions (archive/folder/tag/duplicate/star/delete/rename).
  - P0.4 command-palette↔sidebar route reconciliation + governance-derived maturity badges.
  - P0.2 **drift fix** — restored the layout-collapse checks the UI-runtime gate lost in commit `c76f526c` + unit tests.
  - P1.2 configurable table density (CrmDataTable + Contacts/Companies); field-level help via the orphaned `CrmTooltip`.
- **Drift found:** the checklist claimed the CRM UI-runtime layout gate was done, but a later "structure cleanup" refactor silently dropped it — now restored.

**Deferred (need their own design pass or a running stack):** bulk row-select+bulk-write, right-side list inspector, custom-fields editor-tabs rework, shared page-template system, bottom-sheet mobile filters, extend saved-views to 4 more list pages; and all `[V]` runtime proofs, ops/secrets/migrations, and the L features (workflow runtime, invoicing, conversation-tree).

---

## How this was built

- **Sources:** every CRM-related checklist in the two active lanes — `.agents/Scrolls/crm_scrolls_0/checklists/` and `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/` (plus 2 strays). Archive/, by-source/, moved-docs/, legacy/, and generated artifact mirrors were **excluded** to avoid double-counting.
- **Extraction:** one consistent `grep` for line-start `- [ ]` across all files → **867 open items** in **28 checklists**.
- **Consolidation:** items are grouped by workstream and tagged with **priority** + **difficulty**. Where the same job appears in several checklists (e.g. "run `quality:crm-e2e`", per-entity "browser-prove CRUD", the a11y sweep, token migration), it is listed **once** with all source codes noted — nothing is dropped, overlaps are made visible rather than silently merged. Every roadmap line cites its **source code(s)** so you can trace back to the original file/line.
- **Priority inheritance:** the three `ui-ux/p0|p1|p2` lists **are** the priority axis for their items — inherited verbatim. `PRODUCTION_LAUNCH` + `SALES_READINESS` + `RUNTIME_COMPLETION` are "finish-the-app" rollups folded into P0. Implementation checklists (pipeline, workflow, enrichment, invoicing, custom-fields) map to P1 feature-completion.

## Legend

| Tag | Meaning |
|---|---|
| **P0** | Ship-blocker — must be true to call the CRM app "finished / production-sellable" |
| **P1** | Completeness & polish — makes it good, not blocking launch |
| **P2** | Differentiator — advanced/AI/analytics, do after P0+P1 |
| **S** | Small — config/copy/single-file edit, or a verification with a running stack |
| **M** | Medium — a feature inside one layer, a new component/state/nav pattern, one entity's write path |
| **L** | Large — cross-layer (schema + backend + UI), a new runtime engine, or a provider integration |
| **[V]** | Verification / runtime-gated — "browser-prove", DB readback, run-the-gate. **Most likely already done in code**; needs a live stack to confirm, not new code |

---

## 0. Source checklists (all of them, linked)

Base paths: `A/` = `.agents/Scrolls/crm_scrolls_0/checklists/` · `B/` = `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/`

### Incomplete (open items → rolled up below)

| Code | Open | Done | Checklist |
|---|---:|---:|---|
| SR | 111 | 52 | [`A/crm-app-surface-review-checklist-2026-06-25.md`](../../../../../Scrolls/crm_scrolls_0/checklists/crm-app-surface-review-checklist-2026-06-25.md) |
| NWB | 93 | 22 | [`A/crm-app-non-workflow-builder-finish-out-checklist-2026-06-19.md`](../../../../../Scrolls/crm_scrolls_0/checklists/crm-app-non-workflow-builder-finish-out-checklist-2026-06-19.md) |
| UX1 | 76 | 0 | [`B/ui-ux/p1-nice-to-have-checklist.md`](ui-ux/p1-nice-to-have-checklist.md) |
| UX2 | 70 | 0 | [`B/ui-ux/p2-interesting-to-have-checklist.md`](ui-ux/p2-interesting-to-have-checklist.md) |
| UX0 | 68 | 0 | [`B/ui-ux/p0-need-to-have-checklist.md`](ui-ux/p0-need-to-have-checklist.md) |
| TEST | 67 | 4 | [`B/CRM_TESTING_FINISH_CHECKLIST.md`](CRM_TESTING_FINISH_CHECKLIST.md) |
| LOAD | 53 | 7 | [`A/crm-ui-loading-fix-checklist-2026-06-25.md`](../../../../../Scrolls/crm_scrolls_0/checklists/crm-ui-loading-fix-checklist-2026-06-25.md) |
| CFB | 45 | 78 | [`B/ui-ux/crm-custom-fields-ui-builder-checklist-2026-06-18.md`](ui-ux/crm-custom-fields-ui-builder-checklist-2026-06-18.md) |
| LRD | 35 | 39 | [`A/crm-live-real-data-shell-route-fix-checklist-2026-06-22.md`](../../../../../Scrolls/crm_scrolls_0/checklists/crm-live-real-data-shell-route-fix-checklist-2026-06-22.md) |
| WBF | 34 | 51 | [`A/crm-workflow-builder-finish-out-checklist-2026-06-19.md`](../../../../../Scrolls/crm_scrolls_0/checklists/crm-workflow-builder-finish-out-checklist-2026-06-19.md) |
| CTO | 34 | 24 | [`B/CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_CHECKLIST_2026-06-30.md`](CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_CHECKLIST_2026-06-30.md) |
| PLC | 31 | 23 | [`B/PRODUCTION_LAUNCH_CHECKLIST.md`](PRODUCTION_LAUNCH_CHECKLIST.md) |
| WBC | 28 | 1 | [`B/CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md`](CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md) |
| PIPE | 24 | 47 | [`A/crm-pipeline-kanban-forecasting-implementation-checklist-2026-06-18.md`](../../../../../Scrolls/crm_scrolls_0/checklists/crm-pipeline-kanban-forecasting-implementation-checklist-2026-06-18.md) |
| RDY | 24 | 34 | [`B/CRM_SALES_READINESS_CHECKLIST.md`](CRM_SALES_READINESS_CHECKLIST.md) |
| LEAD | 9 | 51 | [`A/crm-sales-leaderboard-implementation-checklist-2026-06-22.md`](../../../../../Scrolls/crm_scrolls_0/checklists/crm-sales-leaderboard-implementation-checklist-2026-06-22.md) |
| LXP | 8 | 18 | [`B/ui-ux/crm-loading-experience-fix-checklist.md`](ui-ux/crm-loading-experience-fix-checklist.md) |
| CEN | 8 | 17 | [`B/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md`](CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md) |
| COEN | 7 | 88 | [`A/crm-company-enrichment-implementation-checklist-2026-06-21.md`](../../../../../Scrolls/crm_scrolls_0/checklists/crm-company-enrichment-implementation-checklist-2026-06-21.md) |
| DOCK | 7 | 18 | [`B/DOCKER_CRM_CHECKLIST.md`](DOCKER_CRM_CHECKLIST.md) |
| INV | 7 | 1 | [`B/crm-customer-invoicing-checklist.md`](crm-customer-invoicing-checklist.md) |
| RUN | 6 | 52 | [`B/CRM_RUNTIME_COMPLETION_CHECKLIST.md`](CRM_RUNTIME_COMPLETION_CHECKLIST.md) |
| DOCS | 5 | 15 | [`A/crm-document-sending-green-checklist-2026-06-22.md`](../../../../../Scrolls/crm_scrolls_0/checklists/crm-document-sending-green-checklist-2026-06-22.md) |
| COMP | 4 | 71 | [`B/crm-components.md`](crm-components.md) |
| TOOL | 4 | 16 | [`B/crm-tool.md`](crm-tool.md) |
| AIR | 4 | 0 | [`Sandboxscrolls/checklists/tools/airtable-crm-sync/market-checklist.md`](../../Sandboxscrolls/checklists/tools/airtable-crm-sync/market-checklist.md) |
| SL | 3 | 25 | [`B/ui-ux/contacts-v2-smart-lists-checklist-2026-06-25.md`](ui-ux/contacts-v2-smart-lists-checklist-2026-06-25.md) |
| DDF | 2 | 25 | [`B/CRM_DOCUMENT_DELIVERY_FINISH_CHECKLIST.md`](CRM_DOCUMENT_DELIVERY_FINISH_CHECKLIST.md) |

### Complete (0 open — linked for completeness, nothing to do)

| Code | Done | Checklist |
|---|---:|---|
| SPARK | 55 | [`A/crm-codex-spark-work-allocation-checklist-2026-06-22.md`](../../../../../Scrolls/crm_scrolls_0/checklists/crm-codex-spark-work-allocation-checklist-2026-06-22.md) |
| ROUTE | 14 | [`B/CRM_LEAD_ROUTING_AVAILABILITY_RESOLVER_CHECKLIST_2026-06-21.md`](CRM_LEAD_ROUTING_AVAILABILITY_RESOLVER_CHECKLIST_2026-06-21.md) |
| STYLE | 11 | [`.agents/Scrolls/checklists/success-app-crm-styling-parity-checklist-2026-07-07.md`](../../../../../Scrolls/checklists/success-app-crm-styling-parity-checklist-2026-07-07.md) |
| CLEAN | 10 | [`A/crm-styling-cleanup-checklist-2026-06-22.md`](../../../../../Scrolls/crm_scrolls_0/checklists/crm-styling-cleanup-checklist-2026-06-22.md) |

### Prose / no-checkbox reference docs (not counted)

- [`A/crm-route-status-reconciliation-2026-06-19.md`](../../../../../Scrolls/crm_scrolls_0/checklists/crm-route-status-reconciliation-2026-06-19.md) — route status reference
- [`B/QUALITY_GATES.md`](QUALITY_GATES.md) — gate definitions
- `.agents/reports/checklists/CRM_PROPERTY_ENRICHMENT_CHECKLIST_2026-06-21.md` — report-lane artifact
- `B/legacy/*` — superseded launch & page-migration checklists (excluded)

**Rollup:** 28 incomplete checklists · **867 open items** · 4 complete · 4 reference.

---

# ▓▓▓ P0 — Ship blockers ▓▓▓

*Must be true before the CRM app can be called "finished" / sold. Sources: UX0, PLC, RDY, RUN, LRD, LOAD, TEST, DOCK, NWB, SR.*

## P0.1 — Data honesty & source integrity
*Never show mock/lab data as production; always show where data comes from.* — `UX0, LRD, RUN, NWB`

- [ ] **S** Show active data source (backend / lab-seed / offline-fallback / unavailable) in shell + dashboard. `UX0`
- [ ] **S** Show last-sync time + sync health with clear severity language; add a "stale data" action when aging. `UX0`
- [ ] **S** Empty-state copy must distinguish "no records yet" vs "backend unavailable" vs "permission denied". `UX0`
- [ ] **M** Prevent mock/lab-seed content from ever rendering as production data (prod does not use seed/offline fallback unless an explicit lab flag is set). `UX0, NWB, LRD`
- [ ] **M** Audit every route marked `live` in `crm-entity-registry.ts`; downgrade mock-backed/incomplete pages to `demo`/`read-only`/`hybrid`/`needs-setup`; ensure `CrmLiveDataUnavailableRoute` is reachable for non-live surfaces. `UX0`
- [ ] **S** Make destructive/mutating actions state clearly whether they write backend / review-queue / local-only state. `UX0, NWB`
- [ ] **S** Dashboard-level warning when running without `/backend/profile`, `/backend/session/check`, or `/backend/crm`; link each warning to its recovery action (refresh / connect / sign in / settings). `UX0`
- [ ] **S** [V] Dashboard shows honest freshness/source labels for `docker-local-crm-backfill`; no route claims live data when `mode === "offline"`. `LRD`

## P0.2 — Runtime & loading (the app actually renders)
*The single biggest historical blocker: ports 3000/3002 alive, CSS emits, no startup-stuck screen. Much of this is likely already fixed — verify.* — `LOAD, LRD, LXP, RUN, DOCK`

- [ ] **M** Fix CRM Tailwind entrypoint: split imports + relative `@source` globs in `libraries/platform/app-shell/src/style/crm/tailwind.css`; stop drift vs the `apps/app-shell-app/...` mirror; emitted CSS must contain layout utilities (`.flex`, `.w-full`, `.h-screen`, `.flex-col`, responsive display, sidebar width) + CRM theme tokens. `LOAD`
- [ ] **S** [V] Authenticated `/crm` layout proof: `.device-surface-screen` is `flex` + viewport-height; `.crm-desktop-sidebar` < 400px + column; `.crm-shell-main` starts in first viewport; dashboard visible; desktop + mobile screenshots. `LOAD`
- [ ] **M** Extend `scripts/quality/check-crm-ui-runtime.mjs` so layout collapse **fails** the gate (shell not flex, full-width desktop sidebar, main below first viewport) + JSON fields for the computed metrics. `LOAD`
- [ ] **M** Resolve port/listener instability: `127.0.0.1:3000` refusing while Docker reports `wa-aas-app-shell` up; `3002` disappearing; add readiness checks that fail when Docker says up but host port refuses. `LRD, RDY`
- [ ] **M** Promoted dev command must start App Shell + backend + CRM subapp with stable `0.0.0.0` bindings, no stale-listener contention on 3002; update `run-crm-e2e-stack.mjs` / launch profile if unreliable. `LRD`
- [ ] **S** [V] Restore local dependency graph so the App Shell/CRM Playwright harness can start Next (past `bun install` `.bun` link breakage). `LXP, LRD`
- [ ] **S** Handle `401` from `/backend/{profile,session/check,crm}` on public `/crm` as intended auth UX (redirect w/ `returnTo=%2Fcrm` **or** explicit login CTA) — never "CRM could not finish startup". `LOAD, RUN`
- [ ] **S** [V] Docker: backend finishes Gradle/Micronaut startup; `:8080/backend/session/check` non-500; CRM reaches backend via `INTERNAL_API_BASE_URL=http://backend:8080`; `compose up --build app-shell` shows app-shell up + backend healthy. `DOCK`
- [ ] **M** Resolve local **Flyway V168 checksum drift** before claiming any DB healthy; review migration renames against already-applied versions (cannot rename applied Flyway on shared DB without a plan). `NWB, DOCK`

## P0.3 — Core record surfaces (real-backend CRUD, proven)
*Contacts, Companies, Properties, Accounts, Offers, Locations — one consistent list + detail pattern, writing to real backend with DB readback.* — `UX0, NWB, SR`

- [ ] **M** Standardize Contacts/Companies/Accounts/Properties/Offers on one table/list pattern + one record-detail shell (owner, status, last activity, related records, next action). `UX0`
- [ ] **M** Consistent filters/search/sort/pagination/saved-view affordances; columns don't overflow on tablet/mobile; row actions stable + keyboard reachable; preserve list↔detail context. `UX0`
- [ ] **S** Explicit record write actions (create / edit / assign owner / add note / add task / review change); field-level validation errors; consistent loading/error/read-only/empty states on every core route. `UX0`
- [ ] **M** [V] Browser+API+DB-readback CRUD proof per entity — contacts, companies, properties, accounts, locations, offers/niches. `NWB, SR`
- [ ] **M** Persist detail-workspace notes / pinned notes / tasks / activity logs through backend endpoints, or mark unavailable. `NWB`
- [ ] **S** Decide read-only-derived vs backend-owned for devices, vehicles, regions, salespeople, managers, deal detail — and set route metadata truthfully. `NWB`
- [ ] **S** [V] Prove live payload counts + tenant/workspace isolation with ≥1 negative read and ≥1 negative write test. `NWB, SR, LRD`

## P0.4 — Navigation & IA integrity
*Every visible nav item goes somewhere real; nothing dead or duplicated in primary nav.* — `UX0`

- [ ] **M** Keep top-level workspace model to a small operator set (Home, People, Pipeline, Growth, Content, Legal, Ops); every visible nav item maps to a real route / clear gated state / intentional unavailable screen. `UX0`
- [ ] **S** Remove duplicate/confusing primary-nav paths; keep legacy admin routes out of primary nav unless needed daily; hide deferred routes from production users unless the extended-surface flag is intentionally on. `UX0, SR, NWB`
- [ ] **M** Active workspace + child route visible across desktop sidebar, collapsed sidebar, mobile bottom nav, mobile More; add breadcrumbs to all list/detail/editor flows; route labels for all detail screens (no generic header fallback). `UX0`
- [ ] **S** Command palette searches the same route set the user can reach via nav; keyboard shortcuts never conflict with focused inputs/editors. `UX0`

## P0.5 — Dashboard as an operator surface
*Answer: what needs attention, what changed, what to do next.* — `UX0`

- [ ] **M** Rework dashboard to lead with queues / sync health / next actions (not a metric gallery); each card → a concrete destination; metrics tied to inspectable source records. `UX0`
- [ ] **M** Priority queues (hot contacts, due follow-ups, new leads, stalled records) with accessible labels; first-run onboarding recedes once real data exists. `UX0`
- [ ] **S** [V] Validate dashboard for zero-data / backend-error / slow-load / populated states; charts have readable axes + tooltips + mobile fallback; no oversized decorative panels pushing actions below the fold. `UX0`

## P0.6 — Documents & signing (core path)
*List/detail/draft/send + public signing on real backend.* — `SR, NWB, DOCS, DDF`

- [ ] **M** [V] Browser-prove documents list/detail load backend data; draft create + save; send action creates tracked delivery state; DB rows for draft/send/recipient/signing-session/interaction events. `SR, NWB, DOCS`
- [ ] **M** [V] Public signing end-to-end: session load, challenge start + verify, field completion, submit, post-sign readback; exercise document-creation + public-signing kill switches. `SR, NWB, DOCS`
- [ ] **L** Wire the two Kotlin glue points end-to-end (sendDocument→deliveryService, recordInteraction signed-branch→completionWriter) with a real Micronaut/Testcontainers test; attachment ids once real uploads land. `DDF`
- [ ] **S** Replace or explicitly defer toast-only doc actions (duplicate, reminder, archive, folder create, tag update, export, comments, audit download); finish or defer `document-bulk`. `NWB, SR`

## P0.7 — Payments, checkout & onboarding (sell-ready)
*The path that turns CRM into a product you can buy.* — `PLC, RDY`

- [ ] **L** Connect CRM offer payment-link creation to a provider-backed checkout URL generator (arbitrary offers); pick + document production provider, product IDs, webhook secrets, callback URLs. `PLC, RDY`
- [ ] **M** Verify paid/failed provider callbacks update payment-link status, order state, billing records, invoices; webhook idempotency/replay evidence; outbound webhooks + dead-letter handling. `PLC, RDY`
- [ ] **M** [V] Browser E2E: pricing → cart/checkout → provider handoff → success → onboarding; auth redirects preserve `returnTo` through cart/payment. `PLC, RDY`
- [ ] **M** Verify signup creates default org + workspace; onboarding lands CRM buyers in the CRM workspace; transactional email / verification / password reset / MFA in production. `PLC, RDY`

## P0.8 — Baseline accessibility on core flows
*Keyboard, focus, contrast on the core shell + core lists/detail. (Biome a11y lint does NOT cover these — manual audit required.)* — `UX0, PLC, TOOL, COMP`

- [ ] **M** [V] Focus order through shell header → sidebar → command palette → dashboard → tables → modals; mobile overlay/sidebar/palette/menus/modals trap + restore focus; route changes move focus/scroll predictably. `UX0`
- [ ] **S** Every icon button has an accessible name; keyboard-only nav works for dashboard + command palette + sidebar + one core list/detail pair. `UX0, COMP`
- [ ] **S** [V] Color contrast for status badges, chips, nav active states, chart labels, disabled controls; forced-colors legibility; reduced-motion respected where motion exists. `UX0, TOOL, COMP`
- [ ] **S** [V] Mobile layout at 320/375/430px + landscape-short; desktop at 1280/1440px with no overlap; loading states don't shift layout after data arrives. `UX0`

## P0.9 — Observability, kill switches, rollout
*Operators can see failures and stop features.* — `NWB, TEST, PLC, RDY`

- [ ] **M** Emit + alert on `crm.operational.alert` for: auth recovery, degraded workspace, document/signing failure, provider-auth failure, review-application failure, repeated mutation failure, checkout/webhook/order/onboarding anomalies. `NWB, PLC, RDY, TEST`
- [ ] **S** [V] Exercise kill switches live: `DISABLE_PUBLIC_SIGNING`, `DISABLE_DOCUMENT_CREATION`, `DISABLE_INTEGRATIONS`, `ENABLE_EXTENDED_SURFACES` on/off. `NWB, SR, DOCS`
- [ ] **S** Define rollout-stage envs + evidence (internal / cohort / full): `NEXT_PUBLIC_CRM_ROLLOUT_STAGE`, allowed workspace/org ids, cohorts; document rollback steps per subsystem. `NWB, TEST, PLC`
- [ ] **S** Verify CSRF, auth, rate-limit, tenant-isolation failures are fail-closed and visible. `NWB`

## P0.10 — Production env, DB migration, secrets
*Real production configuration, not sandbox.* — `PLC, RDY, TEST`

- [ ] **M** Apply CRM core/document/enrichment/payment-link migrations to production-like Postgres; `bun run db:crm:smoke`; `/backend/crm` serves live Postgres with seed/offline disabled. `PLC, RDY`
- [ ] **S** Set prod `PUBLIC_APP_ORIGIN`, `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_BACKEND_ORIGIN`, `INTERNAL_API_BASE_URL`; `SESSION_COOKIE_SECURE=true`, cookie domain/SameSite, CSRF + CORS origins; DNS/TLS/reverse-proxy/health checks. `PLC, RDY`
- [ ] **S** Remove example domains + sandbox provider values from production secret material; verify prod secret-store entries; env names match `OPERATIONAL_RUNBOOK.md` / `data-pipeline/.env.example` / `DEPLOYMENT_SECRET_MANIFEST.md`. `PLC, TEST`
- [ ] **S** Create missing `apps/crm-tool/.env.local` / set `CRM_DEV_BACKEND_TARGET`. `RDY, TEST`

## P0.11 — Quality gates green (no-skip)
*The gates that certify the above.* — `TEST, SR, LOAD, LRD, PLC, RDY`

- [ ] **S** [V] `bun run quality:crm-launch --json` (no `--skip-build --skip-types`) after `build:ci` is stable. `SR, TEST`
- [ ] **S** [V] `bun run --cwd launch quality:crm-ui-runtime -- --json` — no loading / workspace-unavailable / asset / MIME failure; tenant counts + honest source metadata render. `SR, LOAD, LRD`
- [ ] **S** [V] `bun run --cwd launch quality:crm-e2e -- --json` **without skips** (endpoints, Docker-data, service, auth-smoke) against a running stack; write/delete smoke records 200 for create/read/delete. `SR, TEST, LRD, RDY`
- [ ] **S** [V] `bun run --cwd apps/crm-tool quality:production` / `build:ci` passes in CI or a staging-capable machine (local sandbox dies in Next TS validation). `TEST`
- [ ] **S** Save JSON outputs, screenshots, DB snippets, command logs under the checklist artifact dir; add a closeout summary with commands + timestamps + paths. `SR, LOAD, LRD, TEST`

---

# ▓▓▓ P1 — Completeness & polish ▓▓▓

*Makes the CRM good and consistent; not blocking a first launch. Sources: UX1, plus the feature-implementation checklists.*

## P1.1 — Shared page patterns / `CrmPageKit` migration
*Kill the legacy one-off layouts; converge on templates.* — `UX1, UX0`

- [ ] **L** Stop adding new `LegacyWorkspaceLayout` pages; migrate highest-traffic legacy pages onto `CrmPageKit` shell sections first; add a source audit that **fails** new `LegacyWorkspaceLayout` imports. `UX0, UX1`
- [ ] **M** Create documented page templates: list, detail, dashboard, settings, editor, workflow. `UX1`
- [ ] **M** Shared toolbar patterns (search, filters, saved views, bulk actions, refresh, export) + shared section patterns (KPI strips, queue cards, activity timelines, related-record panels). `UX1`
- [ ] **M** Standardize status chips, page-level status banners (live/read-only/demo/hybrid/needs-setup), destructive-action confirmations + undo, empty states (single next action), error states (action + diagnostic + retry). `UX1`
- [ ] **S** Add a short internal usage note per shared CRM page pattern; small component gallery for CRM shell primitives; document `@wa-aas/ui` vs CRM-local split. `UX1`

## P1.2 — Lists depth: saved views, filters, bulk actions, inspector
— `UX1, SL`

- [ ] **M** Configurable table density (comfortable/compact/condensed) + column visibility controls. `UX1`
- [ ] **M** Saved filter presets (owner, status, segment, source, stage, last activity, next action); batch select + bulk actions where backend write paths exist; bulk-write preview + confirmation. `UX1`
- [ ] **M** Right-side inspector pattern for list-selected records; inline previews (notes, recent activity, related company, next task); row-level health markers (missing owner, stale, duplicate, invalid contactability, blocked). `UX1`
- [ ] **S** Optimistic state only where backend confirm + rollback exist; copy-to-clipboard for email/phone/URL/IDs/record links; export only after permission + lineage are clear. `UX1`
- [ ] **S** [V] Finish `/crm/contacts/v2` smart-lists: run `crm-route-manifest`/`crm-entity-registry`/`CrmWorkspaceSavedViewRepository` tests on a proper env; render + a date filter changes the count; deploy backend so `/backend/crm/saved-views` is live. `SL`

## P1.3 — Workflow builder / automations (full runtime)
*Two overlapping checklists: `WBF` (finish-out) + `WBC` (readiness). The heaviest single workstream.* — `WBF, WBC`

- [ ] **L** Real execution runtime: backend validates definitions before save/publish/activate; core step executors exist + tested; branch behavior is real (not just JSON); publish creates a deployable version; run history reflects execution; dry-run/test-run mode before activation. `WBC, WBF`
- [ ] **L** Connect triggers to live CRM events beyond `contact_created`: contact updated, tag/list/segment changes, form submitted, email/SMS events, purchase/cart, page visit, schedule/date, API, webhook received. `WBF, WBC`
- [ ] **L** Real side effects (tag/list/field updates, webhooks, notifications, entity create/update, MCP, AI, Creative) or mark each unsupported-step planned-only in UI + backend validation; AI/model nodes backend-owned; integration/MCP nodes policy-gated. `WBF, WBC`
- [ ] **M** Runtime safety: suppression/consent/unsubscribe/deliverability checks before live sends; idempotency keys for event-triggered runs; retry + failure classification + dead-letter; audit metadata (trigger event id, source artifact, actor, version id, target id, provider ids). `WBF`
- [ ] **M** [V] Browser-prove `/crm/automations`: create blank + from template, duplicate, edit name/trigger/step, schema-backed step config validates/saves/reloads, required-field validation, search/filter/toggle, active↔paused with rollback, delete, lifecycle panel (versions/runs/dry-run), restore; desktop + mobile. `WBF, WBC`
- [ ] **M** Reconcile Solid builder (pass `check-types` w/o suppressions, add tests, share step catalog/schema/save-normalization with React builder) **or** remove/hide from production nav. `WBF`
- [ ] **M** Make App Shell builder relationship explicit: save back through `/backend/crm/automations` **or** document/label as a separate platform tool. `WBF, WBC`
- [ ] **S** Templates become live CRM-owned records; workflow analytics based on real runs; sync schema ownership. `WBC`

## P1.4 — Pipeline, deals & forecasting
— `PIPE, RDY`

- [ ] **L** Wire `CrmReviewApplicationWriter` apply-review-delta + sales-pipeline review artifacts through `/backend/crm/review-queue` into the **real deal writer** (not just review artifacts); apply MEDDPICC/PANT/closer updates into deal `data_json`; idempotency keys; activity-to-deal linking. `PIPE`
- [ ] **M** Forecasting depth: probability defaults by stage + manager override w/ audit reason; historical forecast accuracy (commit vs closed-won, variance, slippage); stage conversion metrics; calibration report; close-date change history (currently open). `PIPE, RDY`
- [ ] **M** `PipelinePage` uses backend-owned deals as primary source; Kanban/table/forecast all live-data backed; stage movement writes audited state + blocks invalid moves; forecast totals reproducible from persisted rows + immutable snapshots. `PIPE`
- [ ] **M** Rep task queues (follow-up, meetings, proposal, contract review, payment-link + renewal follow-up); saved views + bulk actions for high-volume lists; source-to-revenue attribution views. `RDY`
- [ ] **S** [V] Repository + controller tests for deals/board/forecast; live read/write/stage-transition + DB row-count proof; browser proof for `/crm/pipeline`, `/crm/sales/pipeline`, `/crm/deals/:dealId`, forecast (desktop + mobile). `PIPE`

## P1.5 — Invoicing (new feature) + documents advanced
*Invoicing is a from-scratch build (schema→backend→UI).* — `INV, SR, NWB`

- [ ] **L** Invoicing persistence: V219 migration — `crm_customer_invoices`, `crm_invoice_line_items`, `crm_invoice_events` (tenant-scoped, RLS + indexes). `INV`
- [ ] **L** Invoicing backend: models + raw-JDBC repository + service + controller — create draft, update, list, detail, send, remind, mark-paid, void, refund, generate payment-link/hosted URL. `INV`
- [ ] **M** Webhook reconciliation (`crm_invoice_id` into checkout metadata; reconcile in `OrderService` paid/failed seam, idempotent, record events); email send (customer-invoice + reminder HTML via `EmailMailgunSender`, audit on send/remind); inbound intake (map Mailgun inbound / upload to invoice events). `INV`
- [ ] **M** Invoicing UI: `/crm/invoices` list + detail; reuse Finance `InvoiceModal` wired to real API (cents); invoice panel on contact/deal pages; register in `crm-routes.ts`. `INV`
- [ ] **S** [V] Prove invoicing: Kotlin lifecycle + webhook unit tests, contract `index.test.ts`, compile chat-gateway, build crm-app, db doctor/local-apply + readback; browser-prove list/detail/create/update/send/remind/mark-paid/void/refund/payment-link. `INV, SR`

## P1.6 — Audience & growth surfaces
*Lists, segments, tags, suppression, forms, calendars, payment links, sending domains, cold outreach.* — `NWB, SR`

- [ ] **M** [V] Browser+backend-readback CRUD/status for lists, segments, tags; suppression add/remove with consent-safe downstream enforcement. `NWB, SR`
- [ ] **M** [V] Forms/surveys create/edit/publish/intake through backend endpoints; calendars create/edit/delete + Google Calendar connect / free-busy / hold creation where creds exist. `NWB, SR`
- [ ] **M** [V] Payment-links create/edit/status via backend write (no placeholder checkout URLs); sending-domain create/verify/status/DNS instructions + provider failure handling. `NWB, SR`
- [ ] **M** Sales cold outreach builds from live CRM contacts with an explicit send/review/provider boundary (not a preview-only plan). `NWB, SR`

## P1.7 — Integrations, webhooks & providers
— `NWB, SR, TEST`

- [ ] **M** [V] Browser-prove integrations list + detail/manage, webhook create/update/delete/test, inbound signed-webhook handling (valid + invalid signature), event catalog, runtime status. `SR, NWB`
- [ ] **M** Prove current `twilio-only` provider profile (staging auth + phone lookup); keep Apollo / PDL / Wappalyzer / Similarweb / Google Places / Hunter / ZeroBounce hidden/deferred **or** complete full profile w/ creds + proof. `NWB, SR`
- [ ] **M** Provider failure classes normalize to `auth`/`permission`/`validation`/`rate-limit`/`retryable`/`provider-down` and map to user- + alert-visible states; integration health in `/backend/integrations/health`; owner scopes map to real credential-store entries. `NWB, TEST`
- [ ] **M** Prove `communication-matrix` / `data-pipeline` / `sales-pipeline` / `external-api-handler` service runs create CRM-visible artifacts; review-queue approval applies to backend endpoints (enrichment, routing, notes, tasks, activities, deal qualification, documents). `NWB, TEST`
- [ ] **S** Keep generated adapter scaffolds out of production until adapter-promotion review; safe read-only provider probe (`safety.allowNetwork=true`, mutations disabled). `TEST`

## P1.8 — Enrichment (contact + company) & service runs
*Mostly done (`COEN` 88/7); remainder is real external-provider runs + staging proof.* — `CEN, COEN, TEST`

- [ ] **M** Activate People Data Labs (+ Clearbit/Coresignal/Crunchbase) for real API runs; run a real external-provider batch; promote only verified normalized fields with provider provenance. `COEN, CEN`
- [ ] **M** Resolve remaining company website gaps: 233 BestPros without public links, directory-only solar rows, BestCompany solar rows — via external provider or search workflow. `COEN`
- [ ] **M** [V] Contact enrichment: real Twilio Lookup staging probe on a phone sample; store outputs in `crm_contact_enrichment_results`; CRM contact-detail UI renders enrichment entries against live backend; pilot email verification on 100-250 records (deferred provider, post-compliance). `CEN, TEST`
- [ ] **M** [V] Service-run staging proof: enable worker (`SERVICE_RUNS_WORKER_ENABLED=true`), validate DTO manifests, data-pipeline enrichment artifacts (`enriched-records.json`, `run-summary.json`, checksums, retention); sales routing artifacts + review-item application; page-view extraction per entity; failed runs stay failed until retry. `TEST`

## P1.9 — Custom fields / properties builder
*`CFB` is 78/45 — core built; remainder is destructive-change safety + editor polish + import mapping.* — `CFB`

- [ ] **L** Destructive-change safety: migration plans for type changes, option removal replacement/backfill, required-on-existing-null; reject unsafe edits unless a migration plan is supplied; full migration-plan enforcement. `CFB`
- [ ] **M** Editor polish: tabs (details/type/options/validation/visibility/preview/publish) + segmented controls; complete empty/loading/error/read-only/permission-denied/stale states; conflict handling when a definition changes mid-edit; full change summaries before publish; rollback guidance. `CFB`
- [ ] **M** Value renderers for list cells / cards / drawer panels / chat CRM panels; deferred handling for file/formula/lookup/user-team/computed/JSON/integration-owned fields; explicit date/datetime + timezone behavior. `CFB`
- [ ] **M** Persistence: unique active-key constraint per org/workspace/entity; lookup indexes; backfill starter `crm_custom_properties` rows from existing `custom_fields_json` without changing values; RLS/tenant runtime proof; audit events. `CFB`
- [ ] **M** Import mapping: map Airtable/schema metadata to candidate definitions w/ accept/map/ignore/deprecated/integration-owned review states; keep `CrmSegmentAudienceEvaluator` + segment/list/saved-view builders referencing active definitions; API/export naming rules so labels change without breaking keys. `CFB`
- [ ] **S** [V] Authenticated backend smoke (create definition → edit a contact/company value → read back via `/backend/crm` → deprecate/clean up); browser proof desktop + mobile; regression proof for existing sales/outreach fields (`nextStep`, `salesStage`, `outreachStage`, `company`, `website`, socials, UTM). `CFB`

## P1.10 — Sales leaderboard
*`LEAD` is 51/9 — remainder is runtime wiring + visibility modes.* — `LEAD`

- [ ] **M** Make `crm.sales.leaderboard.rank` execute against the backend leaderboard service (not palette-only metadata); emit `sales.manager_rollup.updated` only after a real rollup succeeds; keep `sales.close_probability.scored` tied to current output. `LEAD`
- [ ] **M** Visibility modes — add personal + public-display semantics (manager/team/organization/rep already backed); enforce leaderboard access so reps can't inspect out-of-scope peers; presentation controls for public-screen vs manager-dashboard mode. `LEAD`

## P1.11 — Mobile polish
— `UX1`

- [ ] **M** Mobile-specific list filters (avoid oversized desktop panels); bottom-sheet patterns for filters/previews/quick-create; swipe/quick-actions for low-risk only; primary actions in thumb reach without hiding status. `UX1`
- [ ] **M** Compact dashboard queues usable at 320px; tablet split-view for list/detail; mobile-safe chart alternatives; offline/sync warnings not hidden behind bottom nav; add mobile screenshot checks to CRM visual QA. `UX1`

## P1.12 — Visual / design-token migration
*Overlaps `crm-styling-cleanup` (complete) — remainder is inline-style + hardcoded-color debt + gallery/audit.* — `UX0, UX1, TOOL, COMP`

- [ ] **M** Replace inline styles on core shell/dashboard/record pages with tokens or shared classes; migrate hard-coded color classes to design-system tokens; add a source audit reporting inline styles + hard-coded colors + a trend report. `UX0, UX1`
- [ ] **S** Consistent card radius/border/shadow/spacing; consistent chart colors + tooltips; CRM density scale; light/dark visually aligned; add a visual token audit to CRM quality gates. `UX1, TOOL`
- [ ] **S** Keep cards/panels/tables/forms/buttons/tabs/badges/toolbars consistent; no cards-in-cards or floating-card page sections; remove decorative gradients/oversized cards. `UX0`
- [ ] **S** `crm-components`: confirm each source file belongs in the app-owned surface; mark components to migrate to `@wa-aas/ui`; add/link Storybook/API/a11y coverage; verify keyboard/responsive/forced-colors/reduced-motion. `COMP`

## P1.13 — Forms & records write UX depth
— `UX1`

- [ ] **M** Group long forms into sections with a sticky progress outline; preserve unsaved changes across accidental route changes; failed-write recovery preserves input. `UX1`
- [ ] **S** Field-level help for CRM concepts (lead score, segment, source, suppression); consistent required/optional/disabled/read-only styling; inline validation before submit; success toasts naming the changed record + next action. `UX1`
- [ ] **M** Audit-trail visibility on write-heavy surfaces; review-queue UX for approval-gated changes; bulk-write preview + confirmation. `UX1`

## P1.14 — Navigation enhancements
— `UX1`

- [ ] **M** Saved workspace shortcuts; recently-visited records/pages in command palette; route synonyms for common CRM language; local subnavigation for large workspaces (Growth, Content, Sales, Ops). `UX1`
- [ ] **S** "Related pages" links on detail screens; route-level badges (setup-required, read-only, beta, deferred); make deferred/extended surfaces discoverable without looking production-ready; route-coverage report comparing nav vs palette vs route defs. `UX1`

## P1.15 — Route disposition & scope honesty
*Decide keep/redirect/defer for the long tail so nav + registry + contract agree.* — `NWB, SR`

- [ ] **M** Record disposition (redirect/defer/complete) for: research suite (users/teams/competitors/customers/market/property/investors), decks + subroutes, lead magnets + subtypes, scripts/growth-tools, devices/vehicles/tasks/enrichment/docker-inventory, regions, niches/estimators, email audiences, conversation optimizer, brand themes, AI review, admin/internal settings. `NWB, SR`
- [ ] **M** Resolve legal-route ownership (mount working CRM pages **or** redirect to the canonical legal app); reconcile `contracts/crm/src/routes.ts` with the current 38-route GA set; reconcile `subapps.json` `platformAppId: "crm-tool"` vs `packageName: "crm-app"`; reconcile App-Shell sub-app maturity `seeded` label. `NWB, SR`
- [ ] **S** Browser-prove manager dashboard/analytics/notifications/detail + sales dashboard with live data; admin entity registry reflects route/write/prod state truthfully; remove mock-heavy interaction paths from prod routes or gate behind lab/demo. `NWB`
- [ ] **S** Airtable→CRM sync tool: confirm artifacts are agent-output caches + document the generating workflow; decide operator-surface vs headless; verify SQL matches current CRM schema (db-change guards); audit exported data for sensitive content. `AIR`

---

# ▓▓▓ P2 — Differentiators ▓▓▓

*Advanced value once P0+P1 are stable. UX2 gates every P2 feature on: P0 complete/waived, P1 patterns applied, real backend data (or labeled experimental), role/permission/audit defined, light+dark, mobile defined, empty/loading/error/permission states, an off switch, and screenshots + acceptance criteria.* — `UX2, CTO, WBC`

## P2.1 — AI assist & review-before-write
— `UX2`

- [ ] **L** AI command mode (navigate/summarize/prepare drafts, no unsafe writes); AI draft actions for emails/SMS/notes/follow-ups/document summaries; **review-before-write guardrail on every AI mutation**; kill switches independent of core CRM. `UX2`
- [ ] **M** Explainable AI review cards for enrichment/routing/segmentation/outreach; suggested field-cleanup tasks (missing owners, duplicates, invalid contactability, stale stages); AI-generated segment descriptions + risk notes with source citations. `UX2`
- [ ] **M** Confidence + provenance on recommendations; user feedback controls (useful/wrong/stale/unsafe); prompt + output audit logs for regulated workflows. `UX2`

## P2.2 — Analytics, cohorts & reporting
— `UX2`

- [ ] **L** Funnel comparisons (source/segment/owner/region/offer); cohort views (acquisition/engagement/retention/conversion); pipeline simulation (stage movement, close probability, capacity). `UX2`
- [ ] **M** Chart drilldowns → filtered source lists; anomaly indicators (volume/conversion/churn/failed-writes); trend annotations (campaigns/imports/integrations/launches); period-vs-period-vs-goal comparisons. `UX2`
- [ ] **M** Territory/property map overlays; executive summary export views; shareable read-only dashboard snapshots with permission checks. `UX2`

## P2.3 — Collaboration & review UX
— `UX2`

- [ ] **M** Record-level comments + mentions; assignment/handoff flows for owner changes; review queues embedded in record detail; approval timelines for enrichment/routing/document/outreach. `UX2`
- [ ] **M** Side-by-side diff for proposed CRM writes; "request changes" flows that create follow-up tasks; saved decision notes for rejected/changed recommendations; audit-friendly printable/exportable review packets. `UX2`
- [ ] **S** Notification preferences scoped by workspace + record type; collaborator presence only if it doesn't harm performance. `UX2`

## P2.4 — Conversation-tree import & chat optimizer
*Whole standalone checklist (`CTO`) — import external conversation trees into the CRM automation runtime + a review-gated optimizer. All P2 by nature.* — `CTO`

- [ ] **L** Save imported conversation trees through `/backend/crm/automations` as CRM-owned drafts, editable in the existing WorkflowBuilder (no parallel runtime); preserve import lineage/source metadata in the UI; keep `definition_json` valid; version history + restore survive optimizer changes. `CTO`
- [ ] **L** Runtime: add/verify dispatch hooks for inbound campaign events; normalize inbound runtime context; dry-run a conversation event through an imported tree; execute a controlled non-send/review-gated run; persist message/reply proposals as review-gated artifacts; **block unsafe live sends by default**. `CTO`
- [ ] **L** Optimizer: build input artifacts from campaign outcomes; score every node + edge; generate candidate changes as review items; gate all changes on approval; publish approved changes as a new automation version; canary/A-B rollout; internal-contact live rehearsal; enable one live channel at a time; monitor safety thresholds; auto-pause risky trees; prove rollback. `CTO`
- [ ] **S** [V] Proof set: backend `/backend/crm/automations` CRUD/publish/dry-run/execute/runs; DB rows (`crm_automations`, `_versions`, `_runs`, import-lineage); browser (`/crm/automations`, `/crm/chat-optimizer`); runtime trigger; live-send confirm; optimizer suggestion→approve→version→rollback. `CTO`

## P2.5 — Advanced automation tooling
*The `WBC` "future enhancements" tier + UX2 automation ideas.* — `WBC, UX2`

- [ ] **L** Workflow import/export; reusable subflows; workflow simulation over a batch of sample CRM records; AI-assisted workflow generation from plain-language goals. `WBC`
- [ ] **M** Workflow lint rules (overmessaging, missing exits, missing suppression checks, costly AI use); workflow marketplace/gallery for common CRM motions; automation recipe gallery + visual trigger/filter/action previews + dry-run mode. `WBC, UX2`
- [ ] **M** Integration health cards (recent syncs/errors/creds/owner scopes); provider-specific setup helpers; import mapping previews with sample transformed rows; duplicate-merge suggestions with conflict highlighting; webhook/event timelines; service-run progress visualization; rollback previews. `UX2`

## P2.6 — Personalization, home & customization
— `UX2`

- [ ] **L** Personalized home layout (role/owner-queue/last-visited); daily operating digest (new/changed records, overdue tasks, sync issues, approvals); configurable workspace lanes per persona; "next best action" panel with explainable source data. `UX2`
- [ ] **M** Smart per-record recap (recent changes, relationship context, risks, next step); relationship graph across entities; data-lineage overlay (which backend/integration/import/review produced each field); record freshness indicators. `UX2`
- [ ] **M** Workspace bookmarks for high-value filters/records/dashboards; operator notes pinned to workspaces/records; role-based workspace presets (no route-model change); admin-controlled dashboard modules. `UX2`
- [ ] **S** Safe theme customization tied to DS tokens + brand previews (documents/decks/lead-magnets/templates) + cross-theme checks; per-workspace density defaults; custom sidebar favorites w/ reset; local layout prefs that don't break shared screenshots; customization analytics. `UX2`

---

## How to use this document

1. **Don't burn it down blind.** Start with **P0 verification** (see the stale-boxes warning at the top) — many P0 `[V]` items are already satisfied by post-06-25 work.
2. **Then execute in order:** P0 → P1 → P2. Within a priority, the sections are roughly ordered by leverage.
3. **Difficulty is for planning, not gospel** — `S` items are good parallel/easy-win fodder; `L` items usually need their own checklist + design pass (workflow runtime, invoicing, conversation-tree, AI).
4. **Trace anything back** via the source code (e.g. `WBF`, `UX0`) in the § 0 table — the original checklist has the full context, dated evidence, and any partial-progress notes.
5. **Keep it in sync:** when you finish an item, tick it **and** the corresponding box in the source checklist (this is a rollup, not a replacement). Re-run the § 0 counts with:
   ```bash
   for f in <crm checklist files>; do echo "$(grep -cE '^\s*[-*] \[ \]' "$f") open | $f"; done
   ```

### Suggested first sprint (highest leverage, mostly verification)
- P0.2 runtime/loading — confirm the app renders (likely mostly done). `LOAD, LRD`
- P0.11 quality gates — get `quality:crm-e2e` green **without skips**. `TEST, SR`
- P0.1 data honesty — source/freshness labels + no-mock-as-prod. `UX0`
- P0.3 core CRUD — verify the 6 core entities against live backend. `NWB, SR`
- P0.4 nav integrity — no dead/duplicate primary-nav links. `UX0`

*Once those five are genuinely green, the CRM app is "usable & honest"; P0.6–P0.11 make it "sellable"; P1 makes it "good"; P2 makes it "differentiated".*

