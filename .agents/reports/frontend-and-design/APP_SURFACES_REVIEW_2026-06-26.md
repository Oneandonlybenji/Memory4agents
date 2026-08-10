# App Surfaces Review — Architecture + Code-Quality Audit

- **Date:** 2026-06-26
- **Branch:** `cleanup/app-shell-structure`
- **Scope:** All 12 Next.js app surfaces under `apps/**` (architecture walkthrough + issue hunt)
- **Method:** Parallel per-surface review agents, headline finding independently verified

---

## 1. What the "web app" actually is

It is not one app — it is a **host shell + 11 mounted product surfaces**, all Next.js (16 / React 19), all hitting **one** Micronaut JVM backend (the chat-gateway) over HTTP. The shell owns auth, security headers, and routing; each product app is a self-contained SPA mounted under its own basePath.

```
app-shell-app  ──hosts──▶  /chat /crm /finance /creative /projects
 (host runtime,            /product /tech /success /legal /game  + front-end
  BFF, /sandbox)           each: [[...path]] catch-all → ClientRoot → bootstrapSubApp
        │
        └──/api/* (CSRF + bot guard) ──▶  Micronaut JVM @ 127.0.0.1:8080  ──▶  Postgres
```

**The uniform pattern** (10 of 12 apps): a single catch-all route `src/app/[[...path]]/page.next.tsx` (`force-dynamic`) → `ClientRoot` → `bootstrapSubApp({appId})` → a client-rendered React-Router SPA. Backend access goes through `@wa-aas/static-server` (`fetchBackendData` / `fetchBackendApi`) to `/backend/<domain>/*` — **never** a direct `services/**` import. Most apps carry a live / offline / "not-yet-implemented" data mode so they render offline.

---

## 2. What each surface does

| Surface | Mount | What it does | Maturity |
|---|---|---|---|
| **app-shell-app** | host | The runtime everything else mounts in. ~70 BFF route handlers (auth, admin/control-plane, payment checkouts: paddle/square/stripe/whop/sezzle/authorizenet, chat-plugin manifests), CSP/security headers, the merged `/sandbox` SPA. | Real, large (993 files) |
| **crm-app** | `/crm` | Contacts/companies/deals/pipelines, documents + e-signing, invoicing, growth (lists/segments/automations/workflow-builder), sales-outreach, telephony. Has kill-switches + staged rollout. | Real, large; some deferred routes on mock data |
| **chat-app** | `/chat` | Chat/inbox, assistant (LLM-plugin bridge + local fallback), voice transcription (Cloudflare Whisper), offline-first. Best-hardened proxy in the repo. | Real |
| **finance-app** | `/finance` | Dashboard, bank accounts, cash-flow, approvals, reports, taxes, finance-tools + 19 preview "sandbox-finance" pages behind flags. | Real but **large stubbed backend surface** |
| **creative-app** | `/creative` | Marketing workspace: campaigns, creatives, assets, audiences, pixel setup + ~19 builder/lab modules. | Real, but carries scraped-site demo clutter |
| **project-management-app** | `/projects` | Projects/tasks/team/workload/schedule, automations, GitHub, Ably realtime. Fail-closed prod data gating. | Real, mature; 2 backend-pending surfaces |
| **product-app** | `/product` | Catalog, offers, inventory, purchase orders, returns, planning. | Real; duplicated stale page set |
| **tech-app** | `/tech` | Admin/ops (api-docs, token-management, servers). Requires `platform.admin`. | Real; dead Xano scaffolding inside |
| **legal-app** | `/legal` | Contracts builder, compliance, IP, litigation. | Real; one 1100-line page w/ inline data |
| **customer-success-app** | `/success` | Accounts, activity logging. | Seeded/transitional, not live |
| **game-app** | `/game` | "Game Studio" — server-authoritative physics sim + canvas replay. | Real, working |
| **front-end** | `/` (public) | **Placeholder** — every route renders the same hero that just echoes the path as a title. | Stub |

---

## 3. Issues, by severity

### 🔴 High

- **The shell's proxy middleware is not wired into Next.** `apps/app-shell-app/src/app/proxy.ts:782` exports `proxy` (+ `config.matcher` at `:1131`), shaped exactly as Next middleware, but Next only loads from a file named `middleware.ts` exporting `middleware`/default — and **no `middleware.ts` exists anywhere in `apps/`** (verified by `find`). So host/legacy-domain redirects, the `/backend/*` matcher proxy, `app-route-state` cookies, and `/launchpad` + `/onboarding` session-gating are **inactive in production** (standalone `server.js` honors only `middleware.ts`).
  - *Caveat:* page-level `getAuthedSessionWithProfile` and the `/api/*` BFF still guard data, so this is **not** a blanket auth bypass — but the intended edge layer is dead.
  - *Fix:* add `apps/app-shell-app/src/middleware.ts` re-exporting `{ middleware: proxy, config }` (or rename the file + export).

- **crm-app ships untypechecked production code.** `apps/crm-app/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx:2` is `@ts-nocheck`, runtime-wired but excluded from typecheck (0/29 checklist done).

### 🟠 Medium

- **finance-app**: a large share of `src/features/finance/api.ts` (~2,600 lines) returns `"Not yet implemented."` placeholders (overview/accounts/cash-flow/vendors/accounting — defs at lines 2128, 2159, 2180, 2199, 2218). Big visible surface, thin backend. Also no README.
- **project-management-app**: `features/projects-notifications/api.ts:39` and `features/projects-saved-views/api.ts:29` return `not-yet-implemented`; notifications uses `forceLiveOnly: true` → **throws in prod**, so those surfaces are non-functional.
- **creative-app**: routable scraped-site clone pages (`src/app/2026-05-27T…_advanced_dupe/`, `src/app/recreate/`) that `readFileSync` from the gitignored reports tree → always hit `FALLBACK_HTML`. One renders external `srcDoc` in an iframe with a very permissive `allow=` and no `sandbox` (`2026-05-27T20-39-29-857Z_advanced_dupe/page.next.tsx:55`). Delete these.
- **tech-app**: dead Xano scaffolding with placeholder secrets `XANO_API_KEY='YOUR_XANO_API_KEY_HERE'` (`src/lib/xano-todo-service.ts:39-40`) in an import chain (`raid-backend-manager.ts`) used nowhere. Plus a fragile cross-app context alias (mount-or-crash, documented blocker #4).
- **customer-success-app**: confirmed orphaned `customer-success_pages/` (~15 files, README says "slated for deletion"); a misplaced *different* subapp (`Active/wa-aas`, actually `front-end`) living inside it; a `services -> ../../services` symlink that invites a boundary breach.
- **product-app**: duplicate stale `product_pages/` set parallel to live `src/app/pages/` — unclear which ships.
- **`typescript.ignoreBuildErrors: true`** in app-shell-app (`src/app/next.config.ts:185`) and front-end (`next.config.ts:9`) — type errors won't fail builds.

### 🟡 Low / hygiene

- **front-end** is effectively dead (label generator) with a likely-broken token import (`globals.css:3` imports `@wa-aas/design-system-base/tokens.css` but no such dep/alias in the active config) and an unused inner `next.config.ts`.
- **game-app**: orphaned `game/EngineGameView.tsx` (126 lines, never imported) + unused `generateEngine`/`step` exports (`game/api.ts:23,60`).
- CRM/chat/finance carry mock data rendered in real-looking UI (e.g. `chat_components/AgentHomeView.tsx:29` `//TODO: CONTAINS MODELS AND MOCK DATA`; finance `AccountsReceivablePage.tsx:211` hardcoded KPI).
- Misleading sample URLs: creative `PixelSetupPage.tsx:54` (`pixel.netflix-ads.com`), crm `signflow.app` / `yourapp.com` — placeholders, not secrets.
- Hardcoded `127.0.0.1:8080` backend fallbacks across several apps (all env-overridable — acceptable).
- CSP duplicated in app-shell (`api/app-route-state/route.ts:29-32` vs `next.config.ts:140-160`) — drift risk.
- Default dev admin creds `test@test.com`/`test` in crm `features/crm-core/config.ts:72-73` (gated to dev + localhost + auto-login flag — low real risk).

---

## 4. The good news

- **No `apps/** → services/**` boundary violations anywhere** — verified across all 12. Backend access is uniformly through `@wa-aas/static-server`.
- **No committed secrets** (only dev localhost CSP and dead placeholders).
- chat-app's backend proxy (`src/app/api/backend/proxy.ts`) is genuinely well-hardened (timing-safe compares, header stripping, no XFF spoofing, route-policy allowlist) — a good model for the others.

---

## 5. Recommended next action

The single most actionable item is the High finding: **wire up the shell middleware** (`apps/app-shell-app/src/middleware.ts`). It is a one-file fix that silently restores a whole edge layer the rest of the app assumes is running. Sequence the Medium items (stubbed backends, dead-page deletion, orphan cleanup) into the existing `cleanup/app-shell-structure` work.
