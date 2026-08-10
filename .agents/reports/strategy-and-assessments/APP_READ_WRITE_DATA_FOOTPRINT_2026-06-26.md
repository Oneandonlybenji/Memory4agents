# App Read/Write Data Footprint — All Apps

_Generated 2026-06-26. Scope: every app under `apps/**` (excluding the `apps/scripts` tooling folder). For each app: what backend data it **reads** vs **writes**, where that data actually lives, and whether the app is read-only, write-heavy, or balanced._

## How data flows in this repo

The apps are **Next.js frontends**. With one corner-case exception, they own **no persistent storage themselves**. Durable reads/writes happen by calling the **single backend JVM** (the `chat-gateway` aggregate) over string-literal paths shaped `/backend/<domain>/<resource>`. The HTTP method is the read/write signal: **GET = read**, **POST/PUT/PATCH/DELETE = write**.

Three recurring patterns to keep in mind when reading the table:

- **Local Drizzle layer is usually a stub.** Most apps have `src/lib/db/{schema.ts,index.ts}` that wires a `postgres-js` client but exports an **empty schema** (`export {}`) — "backend-owned, no app tables yet." Two apps are exceptions (see notes).
- **Route handlers are often just proxies.** Where an app has `src/app/api/**` handlers (frequently named `route.next.ts`, which a plain `route.ts` search misses), they typically **forward to `/backend/*`** rather than persist anything.
- **The store of record is Postgres behind the JVM.** External services (Cloudflare, Airtable, Resend, payment providers, LLMs) are reached either through the backend or, in a few named cases, directly.

## Summary matrix

| App | Primary backend domain(s) | Read/Write balance | App-local persistence | Direct external services |
|---|---|---|---|---|
| **app-shell-app** | `/backend/*` (auth, identity, registry, admin, checkout, chat-plugin, dashboards) — host/proxy | Write-heavy (writes land in backend) | **Yes** — `local_ops` Postgres (`cloudflare_domains`, `cloudflare_tunnel_hostnames`) | **Cloudflare API** (DNS/zones/tunnels) |
| **crm-app** | `/backend/crm` (+ email, assets, service-runs, twilio/infobip/telephony, chat) | Balanced, write-leaning (primary CRM editor) | None (empty Drizzle, backend-owned) | None direct (all comms backend-proxied) |
| **chat-app** | `/backend/chat` (+ 12 outbound message providers, twilio/bland-ai, crm, projects) | Write-heavy (message sends) | None at runtime (44-table Drizzle mirror exists but unused) | Cloudflare Workers AI; OpenAI / Gemini / Claude (in route handlers) |
| **finance-app** | `/backend/finance` (snapshot-backed) | **Read-dominant** (snapshot reader) | None (empty Drizzle); SQL packs in `db/` are migration artifacts | None at runtime; offline Airtable sync script |
| **customer-success-app** | `/backend/customer-success` | Write-heavy (1 aggregate read, ~20 mutations) | None (empty Drizzle) | None (bundled wa-aas marketing site has a stateless auth proxy) |
| **project-management-app** | `/backend/projects` (+ workflows, collaboration, assets, team, ably) | Write-heavy / balanced (full CRUD) | **Yes** — runtime `airtable_mirror` Postgres via route handlers; `project_management` Drizzle schema is migration-only | Airtable REST API (offline sync script) |
| **product-app** | `/backend/product` (inventory/procurement/planning/returns ERP) | Balanced (10 reads / 8 writes) | Filesystem only (diagnostics reports) | Optional niche-research provider (unset by default) |
| **legal-app** | `/backend/legal` (contracts + litigation) | Write-heavy (2 reads / 12 write paths) | None (empty Drizzle) | None |
| **creative-app** | `/backend/creative` (landing-page builder) (+ email, assets, ably, tracking) | Balanced, write-capable | None (empty Drizzle) | Ably, Mailgun, presigned object store — all via backend |
| **game-app** | `/backend/game` (engine/sessions) | Write-leaning, thin | None | None (proxy-only to JVM) |
| **tech-app** | `/backend/tech` (+ chat/twilio, user-preferences, platform-events) | Balanced, multi-domain | None at runtime (empty Drizzle); some filesystem writes (dev) | **Resend** (email, direct proxy) |
| **front-end** | — none — | **Static** (zero data footprint) | None | None |

**Read-only / static:** `front-end` (no data at all), `finance-app` (read-dominant; its big writer lives outside the app).
**Write-heavy:** `chat-app`, `customer-success-app`, `legal-app`, `project-management-app`, `app-shell-app`.
**Only two apps own real local tables:** `app-shell-app` (`local_ops` Cloudflare routing) and `project-management-app` (`airtable_mirror`). Everything else is backend-owned.

---

## app-shell-app

**Role:** host/proxy shell. ~62 route handlers under `src/app/api/**` that almost all forward to the backend JVM (`${INTERNAL_API_BASE_URL}/backend/<domain>/...` via `@/lib/api/micronaut`), attaching the session cookie.

| Area | Reads | Writes | Backed by |
|---|---|---|---|
| auth (`login`, `signup`, `logout`, `forgot/reset-password`, `verify-email`, `verify-login-code`, `csrf`, `mobile-token`) | session/csrf | credentials, password resets, email verify | proxy → `/backend/auth/*`, `/backend/session/logout` |
| identity/session | GET session | — | `@wa-aas/control-plane-services/identity` (in-process lib) |
| registry | granted apps, permissions, flags | — | proxy (resolves workspace access) |
| admin (control-plane, permissions, feature-flags, search, services, webhooks, workflows) | configs, health, telemetry | mutations, retries, reruns, webhook config | proxy → `/backend/organization-admin*`, `/backend/platform-events/*` |
| admin/cloudflare (zones, dns-records, site-domains, tunnel, sync-core) | zones/DNS/tunnel/status | DNS records, tenant domain add/remove | **External Cloudflare API** + **local `local_ops` Postgres** |
| payments/checkout (paddle, sezzle, square, whop, authorizenet, offer checkout) | — | checkout initiation | proxy → `/backend/checkout/<provider>` (no provider SDK/keys in this app) |
| dashboards (events, export) | dashboard-hub data | operational events | proxy + observability emit |
| chat-plugin (openai / claude / gemini manifest + tools) | chats/messages/state/integrations | send, state, integration credentials, manual-sync | proxy → `/backend/chat/*` |

**Local persistence:** the one genuine app-owned store — `src/lib/db/` defines the `local_ops` schema (`cloudflare_domains`, `cloudflare_tunnel_hostnames`), created by `db/postgres/init/3000_shell_001_cloudflare_dns.sql`. Read/written **only** by the admin/cloudflare handlers (lazy-loaded; degrades gracefully if DB down — static `TENANT_REGISTRY` stays authoritative).
**External services:** Cloudflare API (direct, via `@/lib/cloudflare` `CloudflareClient`). Payment providers and LLMs are proxied only — no SDKs/keys here.
**Verdict:** thin proxy/auth hub. Write-heavy overall, but writes land in the backend; the only local data-owner + direct integration is the admin/cloudflare corner.

---

## crm-app

**Backend domains:** `/backend/crm` is the primary surface, full CRUD, plus several satellite domains. No local route handlers, no local tables, no direct third-party calls.

- **`/backend/crm` (full CRUD):** contacts, companies, properties, locations, sources, offers (POST/PUT/DELETE); deals + pipeline/board/forecast/leaderboard (GET + stage-transition POST); notes & tasks (GET/POST/PUT/DELETE); workspace objects — tags, lists, segments, suppression, accounts, payment-links, calendars (POST/PUT); custom-properties, saved-views, forms, webhooks, automations (GET/POST/PUT/DELETE + publish/versions/runs); admin/permissions (GET + role PUTs); documents + e-sign flows (POST); enrichment runs (POST); docker-inventory (GET); sending-domains (GET/POST); `messages/send` (POST — live email/SMS).
- **`/backend/email`:** messages/lists/subscribers (GET), import + sends (POST).
- **`/backend/assets`:** upload-intents (POST) + complete (POST) + download (GET); upload PUTs to a returned presigned URL.
- **`/backend/service-runs`, `/integrations`, `/artifacts`, `/platform-events`:** observability/health (GET) + service-run create/retry (POST).
- **Comms (all backend-proxied):** `/backend/twilio/*`, `/backend/infobip/*`, `/backend/telephony/*`, `/backend/chat/*` — numbers (GET), calls/messages/whatsapp/email (POST).
- **Auth:** `session/check` (GET), `auth/login` (POST), `session/logout` (POST), `profile` (GET).

**Local persistence:** `src/lib/db/schema.ts` is empty (`export {}`, "schema-pack-only"). Drizzle client instantiated but persists nothing.
**Local route handlers:** none.
**External services:** none direct — Twilio/Infobip/telephony reached only through the JVM.
**Verdict:** balanced, write-leaning. The primary editor of the CRM data model. Primary domain `/backend/crm`.

---

## chat-app

**Conventions:** `backendQueryOptions`/`fetchBackendData` with no method = GET (read); explicit `method: "POST"` = write. All `/backend/*` calls route through the app's own same-origin proxy facade (`src/app/api/backend/[...backendPath]/route.next.ts`).

- **`chat` (primary):** READ — `bootstrap`, `chats`, `search`, `users`, `chats/{id}/messages`, message comments, `overrides`, `notifications`. WRITE — create chat, resolve, send message, comments, chat `state`, overrides + decisions, notification read/dismiss, `attachments/upload`, `tools/llm/ask`, `errors`.
- **Outbound message providers (all POST):** `/backend/{provider}/chat/{id}/messages` for twilio, mailgun, whatsapp, instagram, messenger, imessage, x, linkedin, telegram, slack, teams, discord.
- **twilio / bland-ai (phone):** READ `phone-numbers`, `call-logs`; WRITE `calls`, `voice/token`, supervision-token, `bland-ai/calls`.
- **crm:** READ `/backend/crm` overview; WRITE `/backend/crm/documents`.
- **projects:** READ overview. **integrations:** READ `/backend/integrations/health`.

**Local persistence:** `src/lib/db/schema.ts` is a large (~44-table) Drizzle mirror of `inbox_os` + `crm_airtable` schemas, but **no feature code imports the client** — scaffolding only, effectively backend-owned.
**Local route handlers:** backend proxy facade (read+write passthrough); `transcribe` (POST, Cloudflare Workers AI, no persistence); `openai/chat-plugin/tools` (POST, LLM calls, no persistence).
**External services:** Cloudflare Workers AI (Whisper transcription); OpenAI, Google Gemini, Anthropic Claude (LLM tool calls).
**Verdict:** write-heavy, chat-centric. Message-send writes dominate (core + 12 channels); satellite read-only domains. All durable data in the backend.

---

## finance-app

**Backend domain:** exclusively `/backend/finance` (base `FINANCE_API_BASE_PATH`), via `fetchBackendApi`. Every read surface is **snapshot-backed** (`dataPolicy: "snapshot-read"`).

- **READ (GET):** overview, accounts, cash-flow, vendors, accounting (+ roll-forward/close/adjustments/bank-reconciliation/intercompany/statements), planning (budget-versions, forecast-assumptions), employees, reports (+ export download), taxes (+ export download), status, cards (+ operations/authorizations).
- **WRITE (POST/PUT) — direct user actions:** expenses (POST create, PUT approve); report/tax exports (POST); tax workspaces/documents/income-items/deductions/payments (POST) + review-status/review-complete (PUT); card lifecycle — issue/freeze/activate/unfreeze/expire/terminate (POST), spend-controls (PUT). Tax-doc binary upload goes via the **assets** domain (PUT to `/backend/assets/lab/{id}` + complete POST).

**The snapshot PUT writer:** `PUT /backend/finance/snapshot` is the primary writer of the normalized `finance_*` tables, but **the app frontend never issues it.** It is driven out-of-band by `services/finance/db/personal-db/scripts/finance/ingest-snapshot.ts`. Confirmed: **no raw→normalized bridge exists in the finance backend** — the snapshot PUT is the only path into the tables the app reads.
**Local persistence:** empty Drizzle (`export {}`, mode `transition-hybrid`). `apps/finance-app/db/` holds SQL schema packs (migration/seed artifacts, not a runtime connection).
**Local route handlers:** none.
**External services — Airtable sync (offline/operator-run, not in request path):** `scripts/sync-airtable-to-finance.mjs` reads the Airtable "4. Finance" base, writes a raw mirror to Postgres `finance_airtable_raw`, maps it to a `RawFinanceExport`, and hands it to `ingest-snapshot.ts` → `PUT /backend/finance/snapshot`.
**Verdict:** read-dominant at runtime — the app is a snapshot reader with a secondary set of direct write actions. The heavy writer is external (the sync/ingestion path). Primary domain `/backend/finance`.

---

## customer-success-app

**Backend domain:** single domain `/backend/customer-success` (via `fetchBackendData`).

- **READ:** one aggregate `overview` snapshot (accounts, milestones, renewals, escalations, QBRs, feedback, templates, portals, event logs in one payload).
- **WRITE (the bulk, ~20 endpoints):** accounts (POST create, PATCH update, POST activity, POST transfer-owner); onboarding (PATCH milestone, POST templates + apply); renewals (PATCH + stage-event POST); stakeholders (PATCH, DELETE); escalations (POST, PATCH); feedback (POST); QBRs (POST/PATCH + action-items); portals (POST/PATCH portal-workspace).

**Local persistence:** empty Drizzle shim ("persistence owned by the App-Shell backend migration path"). `src/app/data.ts` carries local seed/empty fixtures for `local-seed`/`empty` data modes — constants, not a store.
**Local route handlers:** only inside the bundled marketing site `Active/wa-aas/` — an `auth/[...path]` **pass-through proxy** to `APP_SHELL_ORIGIN`, and a static `llms.txt`. Other `Active/` sites ship no handlers; the main app has none.
**External services:** App-Shell origin (the marketing site's auth proxy target); no third-party SaaS direct.
**Verdict:** write-heavy. Reads = one aggregate snapshot; everything else is mutations across the customer-success lifecycle.

---

## project-management-app

**Backend domains:** `/backend/projects` (core), via `fetchBackendApi`. Full CRUD plus a **second, real app-local Postgres store** (the Airtable mirror) that is separate from the projects data.

- **`projects` (READ + heavy WRITE):** READ — overview, tasks, sprints, attachments. WRITE — projects (POST/PUT/DELETE + favorite); tasks (POST + comments/subtasks/dependencies); time-entries (POST/PUT/DELETE); sprints (POST/PUT/DELETE); attachments (POST/DELETE).
- **`projects/workflows` (READ + WRITE):** list/catalog/versions/runs (GET); create/update + validate/dry-run/test-run/restore/publish/disable/archive (POST/PUT).
- **`projects/scrolls-approvals`:** GET + PUT. **`projects/collaboration`:** whiteboards/mind-maps/approvals/slas/docs/integrations (definition-driven CRUD).
- **`assets`:** upload-intents + complete (POST), download (GET). **`team`:** overview (GET). **`ably`:** token (GET). **Auth:** login (POST), session/check (POST), profile (GET).

**Local persistence (two stores):**
1. `src/lib/db/schema.ts` (~28KB) defines a full native `project_management` Postgres schema (projects, tasks, subtasks, comments, dependencies, schedule, time-entries, activity logs, etc.) — but it's **never queried at runtime** (drizzle-kit migration target, backend-owned mirror).
2. The **runtime** store: raw `postgres-js` against the `airtable_mirror` schema, via `src/lib/airtable-mirror/repository.server.ts`.

**Local route handlers (`route.next.ts`, under `src/app/api/airtable/`, currently untracked):** READ `tables` (list), `tables/[table]` (rows, paginated + search); WRITE `tables/[table]` (POST create row), `rows/[id]` (PATCH update, DELETE). Store = app-local Dockerized Postgres `airtable_mirror.*`. Consumer: `AirtableExplorer.tsx`.
**External services — Airtable sync:** `scripts/sync-airtable-to-projects.mjs` (`sync:airtable`) reads the Airtable REST API (base "5. Personal"), upserts into Postgres `personal_airtable.tasks`, then clears native `project_management_*` tables so the backend re-bootstraps `/backend/projects`. **Note:** despite the "LLM-matching" framing, this live script does deterministic column-name matching — **no LLM/Anthropic/OpenAI call exists in it.**
**Verdict:** write-heavy / balanced toward writes. Primary domain `projects` (full CRUD). Secondary: a genuine app-local `airtable_mirror` store with its own read/write handlers, plus an out-of-band sync agent.

---

## product-app

**Backend domain:** `/backend/product` (ERP-style), via `fetchBackendData`.

- **READ (GET):** overview, status, seasonal-offers/{id}, inventory movements + valuation, purchase-orders (+/{id}), planning runs + atp, returns.
- **WRITE (POST):** generic `mutations`; inventory postings; purchase-orders + receipts; planning runs + suggestion convert; returns + transitions.

**Local persistence:** empty Drizzle (`export {}`); `data.ts` holds local seed/fallback only.
**Local route handlers (`route.next.ts`, `src/app/api/diagnostics/`):** `latest` (GET, read latest persisted diagnostics report); `run` (POST, cron-auth-gated, runs diagnostics + persists report + emits event). **Store = filesystem**, not a DB — JSON/MD written to `.agents/reports/evidence-and-runs/product-diagnostics/`. Operational telemetry only, not product data.
**External services:** optional niche-catalog enrichment provider (`PRODUCT_RESEARCH_PROVIDER_URL`, unset by default → offline filesystem analysis).
**Verdict:** balanced, leans read-with-action (10 GET / 8 POST). Primary domain: product/inventory ERP. Only app-local persistence is diagnostics reports on disk.

---

## legal-app

**Backend domain:** `/backend/legal`, via `fetchBackendData`.

- **READ (GET):** `/backend/legal` (single aggregate overview — contracts, parties, versions, clauses, recipients, approvals, compliance, IP, litigation, operations); status.
- **WRITE (POST):** generic `contracts/actions`; plus app-local write endpoints (`LEGAL_WRITE_ENDPOINTS`, noted as not-yet-in-contracts): requests, matters, contracts/draft, compliance/controls, ip-assets, litigation matters/hearings/documents/docket-entries/settlements, operations/records.

**Local persistence:** empty Drizzle (`export {}`); real Postgres schema lives in `apps/legal-app/schema_legal/postgres` (backend boundary). `src/app/models/legal.ts` is local seed/adapter data.
**Local route handlers:** none.
**External services:** none.
**Verdict:** write-heavy / balanced toward writes — 2 reads (aggregate overview + status) vs 12 write paths. Primary domain: contract lifecycle + litigation management.

---

## creative-app

**Backend domains:** `/backend/creative` (landing-page builder is the core), via `fetchBackendData`.

- **creative/projects-directory:** READ only (list + by id).
- **creative/landing-page-projects (READ + WRITE):** READ list/get/publish-state; WRITE create (POST), update (PUT), domains (POST/DELETE), verify-domain (POST), publish/republish/unpublish (POST), delete (DELETE).
- **assets:** READ download (GET); WRITE upload-intents + complete (POST) + presigned PUT.
- **email (Mailgun-backed):** READ messages/subscribers/lists; WRITE messages, subscribers (+import), lists (+members), sends.
- **ably:** READ token (GET). **tracking:** READ pixel/performance (GET).

**Local persistence:** empty Drizzle (`export {}`, mode `transition-hybrid`).
**Local route handlers:** none — `api.ts` files are client fetch wrappers. The "landing-page-project repository" is the **backend Kotlin** `CreativeLandingPageProjectRepository.kt` (Postgres, org+workspace scoped); the local smoke test only reads that Kotlin source as text to assert workspace scoping.
**External services:** Ably (realtime), Mailgun (email), presigned object store (R2/S3-style) — all brokered via the backend.
**Verdict:** balanced, write-capable. Primary domain: creative landing-page builder (projects + assets + publish lifecycle), secondarily email. All persistence backend/JVM-owned.

---

## game-app

**Backend domain:** single domain `/backend/game`, via `fetchBackendData`.

- **WRITE (POST):** `engine/generate`, `engine/simulate`, `sessions/from-scene`, `sessions/{id}/step`, `sessions` (create).
- **READ (GET):** `sessions/{id}`.
- The contract exposes more (inventory, wallet, loadouts, leaderboards) but only the above are wired.

**Local persistence:** none — no `src/lib/db`, no Drizzle.
**Local route handlers:** one — `api/backend-proxy/[...path]/route.next.ts`, a generic dev passthrough proxy to `${BACKEND_ORIGIN}/backend/<path>`. No store.
**External services:** none direct.
**Verdict:** thin, write-leaning client over the single `game` domain. No local persistence; proxy-only to the JVM.

---

## tech-app

**Backend domains (multi-domain hub):**
- **tech:** READ `/backend/tech`, `/backend/tech/status`; WRITE `agent-workflows/run` (backend returns 501 stub).
- **chat:** READ `chats`, `chats/{id}/messages`; WRITE `chats/resolve`.
- **twilio:** WRITE `chat/{id}/messages`, `calls`; READ `call-logs`.
- **user-preferences:** READ GET; WRITE PUT (`credentials: include`).
- **platform-events:** GET/POST/PUT — served by **local mock shims** in dev, not the real JVM.

**Local persistence:** `src/lib/db/` wires a Drizzle/postgres-js client but `schema.ts` is empty (`export {}`) — wired, owns no tables, backend-owned.
**Local route handlers (`route.next.ts`):** backend-proxy passthrough; `backend/platform-events` + `/strategy` (mock shims); `backend/user-preferences` (in-memory mock shim); `agent-workflows` (GET, reads filesystem palette); `agent-workflows/run` (POST proxy to 501 seam); `agent-workflows/export` (POST — **writes a `.js` file to disk**, dev-only); `wcag/latest-report` (GET, reads filesystem); `resend/[...path]` (proxy to **external Resend API**).
**External services:** Resend (email, direct proxy). Twilio is backend-proxied. Micro-apps (`currency-commodities-desk`, `tokeneyesyou-com`, `responsive-qa-lab`, `_template`) are fixtures-only (manifest + fixtures + README, no live code; no real market-data APIs wired).
**Verdict:** the heaviest/most balanced of the lighter apps — multi-domain (tech, chat/twilio, user-preferences) with substantial writes. Local persistence is filesystem-only (dev) plus mock shims; one true external integration (Resend).

---

## front-end

**Backend domains:** none — zero `/backend/` references anywhere in `src`.
**Local persistence:** none.
**Local route handlers:** none.
**External services:** none.
**Verdict:** a static public/marketing shell. The only component (`src/app/PublicRoute.tsx`) maps public paths (`/`, `/features`, `/pricing`, `/docs`, `/login`, etc.) to page titles. **Zero data footprint.**

---

## Cross-cutting observations

1. **Persistence is overwhelmingly backend-owned.** 10 of 12 apps own no runtime tables; their `src/lib/db` is a wired-but-empty Drizzle stub. The system of record is the single JVM's Postgres. The two real exceptions are `app-shell-app` (`local_ops` Cloudflare routing) and `project-management-app` (`airtable_mirror`).
2. **Several apps follow an aggregate-read / fine-grained-write shape** (`customer-success-app`, `legal-app`, partly `finance-app`): one coarse `overview` GET feeds the UI, then many narrow POST/PUT/PATCH endpoints mutate. This concentrates read load on one endpoint per app.
3. **`finance-app` is the notable read-only-at-runtime case:** its heavy writer (`PUT /backend/finance/snapshot`) lives entirely outside the app, in the Airtable ingestion path. There is no raw→normalized bridge — the snapshot PUT is the only writer.
4. **Two Airtable sync agents exist** (`finance-app`, `project-management-app`), both offline/operator-run, both writing raw mirror schemas to Dockerized Postgres. The PM one's "LLM-matching" label is currently a misnomer — it does deterministic column-name matching, no LLM call.
5. **Route handlers named `route.next.ts`** (not `route.ts`) are easy to miss — they exist in `chat-app`, `product-app`, `project-management-app`, `game-app`, and `tech-app`, and several are real read/write paths (esp. PM's `airtable_mirror` CRUD).
6. **Direct external integrations are rare and named:** Cloudflare API (app-shell), Cloudflare Workers AI + OpenAI/Gemini/Claude (chat-app), Resend (tech-app), Airtable (finance/PM sync scripts). Payment providers, Twilio, Infobip, Mailgun, Ably, and object storage are all backend-brokered, never holding keys in the app.
