# Web Apps Production-Readiness Strategy

- **Date:** 2026-06-26
- **Branch context:** `cleanup/app-shell-structure`
- **Scope:** All 12 Next.js app surfaces under `apps/**` + shared `@wa-aas/app-shell`
- **Source review:** [`../frontend-and-design/APP_SURFACES_REVIEW_2026-06-26.md`](../frontend-and-design/APP_SURFACES_REVIEW_2026-06-26.md)
- **Execution checklist:** [`../../Scrolls/checklists/WEB_APPS_PRODUCTION_READINESS_CHECKLIST_2026-06-26.md`](../../Scrolls/checklists/WEB_APPS_PRODUCTION_READINESS_CHECKLIST_2026-06-26.md)

> **Goal:** drive every web app surface from "renders + offline-mocked" to **production-ready against the live Micronaut JVM backend**, with the shell edge layer active, no untypechecked/stubbed code paths shipping as if real, and per-app completion checklists burned down.

---

## 1. Where we are (from the review)

The platform is a **host shell + 11 mounted product surfaces**, all Next.js, all reaching one Micronaut JVM over `/backend/*`. Boundaries are clean (no `apps → services` violations) and no secrets are committed — the architecture is sound. The gap to production is **not** structural; it is three recurring patterns:

1. **A dead edge layer.** The shell's `proxy.ts` is middleware-shaped but never wired (wrong filename/export), so host redirects, `/backend/*` proxying, route-state cookies, and `/launchpad`+`/onboarding` gating are inert in prod.
2. **Stubbed backends behind real-looking UI.** finance, projects-notifications/saved-views, chat/finance profiles, and many CRM "deferred" routes render polished surfaces on `"not-yet-implemented"`/mock data.
3. **Leftover scaffolding shipping as routable code.** scraped-site clones (creative), dead Xano service (tech), orphaned `*_pages/` sets (product, customer-success), placeholder front-end.

## 2. Readiness tiers (target state per app)

| Tier | Definition |
| --- | --- |
| **T0 — Edge live** | Shell middleware wired; host redirects, `/backend/*` proxy, route-state cookies, session gating all active. |
| **T1 — Typed & clean** | No `@ts-nocheck`/`ignoreBuildErrors` masking on shipped paths; dead scaffolding removed. |
| **T2 — Backend-real** | Every routed surface reads the live JVM; `not-yet-implemented`/mock fallbacks either removed or explicitly flagged not-GA and hidden behind a flag. |
| **T3 — GA** | App-local `lint`/`check-types`/`test`/`build` green; per-app completion checklist burned down; promoted in nav. |

## 3. Strategy — sequence by leverage, not by app

The work is **cross-cutting first, then per-app**, because the highest-leverage fixes (the shell edge layer, the build-error masking) protect every surface at once.

- **Wave 0 — Restore the edge (1 file, repo-wide effect).** Wire `apps/app-shell-app/src/middleware.ts` re-exporting `{ middleware: proxy, config }` from `src/app/proxy.ts`. Verify redirects + gating actually fire. This is the single highest-ROI change in the whole program.
- **Wave 1 — Stop shipping lies.** Remove the `typescript.ignoreBuildErrors` masks (or fix what they hide), de-`@ts-nocheck` the CRM workflow builder, and delete dead scaffolding (creative scraped pages, tech Xano chain, orphaned `*_pages/`, customer-success misplaced subapp). These are deletions + config — low risk, high signal.
- **Wave 2 — Make backends real, app by app.** For each app, replace `not-yet-implemented` fallbacks with live JVM endpoints, or gate the unbuilt surface behind a flag and hide it from nav so users never hit a dead screen. Drive this through the **existing per-app completion checklists** (below), not a new parallel plan.
- **Wave 3 — GA gates.** App-local `lint`/`check-types`/`test`/`build` green per app; promote in nav; close the per-app checklist.

> **Gating philosophy (inherited from the Shell checklist):** local/offline green is **not** production proof. A surface is only "backend-real" when proven against the live JVM with an authenticated session — never inferred from offline/lab data modes.

## 4. Per-app ownership — reuse existing checklists

Do **not** invent new per-app plans where one exists. The master checklist coordinates; these own the detail:

| App | Existing completion checklist |
| --- | --- |
| app-shell-app | `.agents/apps/Shellscrolls/checklists/src/app/APP_SHELL_NEXT_WORKING_CHECKLIST.md`, `.agents/Scrolls/checklists/APP_SHELL_DATA_FULLY_WORKING_GAP_CLOSURE_CHECKLIST.md` |
| crm-app | (none dedicated — see master checklist Wave 1/2 rows) |
| chat-app | `.agents/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md` |
| finance-app | `.agents/apps/Financescrolls/checklists/` |
| creative-app | `.agents/Scrolls/checklists/CREATIVE_DATA_FULLY_WORKING_CHECKLIST.md` |
| project-management-app | `.agents/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST.md` |
| product-app | `.agents/apps/Productscrolls/checklists/PRODUCT_APP_COMPLETION_CHECKLIST.md` |
| tech-app | `.agents/apps/Techscrolls/checklists/TECH_APP_COMPLETION_CHECKLIST.md` |
| legal-app | `.agents/apps/Legalscrolls/checklists/LEGAL_APP_SURFACE_COMPLETION_CHECKLIST_2026-06-25.md` |
| customer-success-app | `.agents/apps/CustomerSuccessscrolls/checklists/` |
| game-app | (small — see master checklist) |
| front-end | (placeholder — decide build vs delete; see master checklist) |

## 5. Decisions still open

- **front-end**: build out the public/marketing surface, or delete it and let the standalone `/sites/*` cover public pages? (Currently a label-generating stub.)
- **Stubbed surfaces**: per app, the call is *finish the backend* vs *hide behind a flag for GA*. Default to hide-and-flag unless the endpoint is near-done.
- **Mock data in shipped UI**: acceptable as an explicit offline data-mode fallback; **not** acceptable as the only data source on a promoted route.

## 6. Definition of done (program level)

- [ ] Shell middleware live and verified (Wave 0).
- [ ] No `ignoreBuildErrors` / `@ts-nocheck` on any shipped path (Wave 1).
- [ ] No dead scaffolding routable under any `apps/*/src/app` (Wave 1).
- [ ] Every **promoted** route is backend-real or flag-hidden (Wave 2).
- [ ] All 12 apps pass app-local `lint`/`check-types`/`test`/`build` (Wave 3).
- [ ] Every per-app completion checklist closed or explicitly deferred with rationale.
