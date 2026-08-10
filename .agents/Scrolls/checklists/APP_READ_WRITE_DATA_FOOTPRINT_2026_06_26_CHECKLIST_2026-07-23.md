---
status: active
source-report: .agents/reports/strategy-and-assessments/APP_READ_WRITE_DATA_FOOTPRINT_2026-06-26.md
source-basename: APP_READ_WRITE_DATA_FOOTPRINT_2026-06-26.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11,12,13,14
queued-from: .agents/Scrolls/checklists-queue/APP_READ_WRITE_DATA_FOOTPRINT_2026_06_26_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# APP_READ_WRITE_DATA_FOOTPRINT_2026_06_26 — execution checklist

Source report: `APP_READ_WRITE_DATA_FOOTPRINT_2026-06-26.md` (`.agents/reports/strategy-and-assessments/APP_READ_WRITE_DATA_FOOTPRINT_2026-06-26.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** App Read/Write Data Footprint — All Apps — sections: How data flows in this repo; Summary matrix; app-shell-app; crm-app; chat-app; finance-app; customer-success-app; project-management-app.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/APP_READ_WRITE_DATA_FOOTPRINT_2026-06-26.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — How data flows in this repo

- [ ] Assess & close: **Local Drizzle layer is usually a stub.** Most apps have `src/lib/db/{schema.ts,index.ts}` that wires a `postgres-js` client but exports an **empty schema** (`export {}`) — "backend-owned, no app tables yet." Two apps are exceptions (see notes).
- [ ] Assess & close: **Route handlers are often just proxies.** Where an app has `src/app/api/**` handlers (frequently named `route.next.ts`, which a plain `route.ts` search misses), they typically **forward to `/backend/*`** rather than persist anything.
- [ ] Assess & close: **The store of record is Postgres behind the JVM.** External services (Cloudflare, Airtable, Resend, payment providers, LLMs) are reached either through the backend or, in a few named cases, directly.

### Phase 3 — crm-app

- [ ] Assess & close: **`/backend/crm` (full CRUD):** contacts, companies, properties, locations, sources, offers (POST/PUT/DELETE); deals + pipeline/board/forecast/leaderboard (GET + stage-transition POST); notes & tasks (GET/POST/PUT/DELETE); workspace objects — tags, lists, segments, suppression, accounts, payment-links, calendars (POST/PUT); custom-properties, saved-views, forms, webhooks, automations (GET/POST/PUT/DELETE + publish/versions/runs); admin/permissions (GET + role PUTs); documents + e-sign flows (POST); enrichment runs (POST); docker-inventory (GET); sending-domains (GET/POST); `messages/send` (POST — live email/SMS).
- [ ] Assess & close: **`/backend/email`:** messages/lists/subscribers (GET), import + sends (POST).
- [ ] Assess & close: **`/backend/assets`:** upload-intents (POST) + complete (POST) + download (GET); upload PUTs to a returned presigned URL.
- [ ] Assess & close: **`/backend/service-runs`, `/integrations`, `/artifacts`, `/platform-events`:** observability/health (GET) + service-run create/retry (POST).
- [ ] Assess & close: **Comms (all backend-proxied):** `/backend/twilio/*`, `/backend/infobip/*`, `/backend/telephony/*`, `/backend/chat/*` — numbers (GET), calls/messages/whatsapp/email (POST).
- [ ] Assess & close: **Auth:** `session/check` (GET), `auth/login` (POST), `session/logout` (POST), `profile` (GET).

### Phase 4 — chat-app

- [ ] Assess & close: **`chat` (primary):** READ — `bootstrap`, `chats`, `search`, `users`, `chats/{id}/messages`, message comments, `overrides`, `notifications`. WRITE — create chat, resolve, send message, comments, chat `state`, overrides + decisions, notification read/dismiss, `attachments/upload`, `tools/llm/ask`, `errors`.
- [ ] Assess & close: **Outbound message providers (all POST):** `/backend/{provider}/chat/{id}/messages` for twilio, mailgun, whatsapp, instagram, messenger, imessage, x, linkedin, telegram, slack, teams, discord.
- [ ] Assess & close: **twilio / bland-ai (phone):** READ `phone-numbers`, `call-logs`; WRITE `calls`, `voice/token`, supervision-token, `bland-ai/calls`.
- [ ] Assess & close: **crm:** READ `/backend/crm` overview; WRITE `/backend/crm/documents`.
- [ ] Assess & close: **projects:** READ overview. **integrations:** READ `/backend/integrations/health`.

### Phase 5 — finance-app

- [ ] Assess & close: **READ (GET):** overview, accounts, cash-flow, vendors, accounting (+ roll-forward/close/adjustments/bank-reconciliation/intercompany/statements), planning (budget-versions, forecast-assumptions), employees, reports (+ export download), taxes (+ export download), status, cards (+ operations/authorizations).
- [ ] Assess & close: **WRITE (POST/PUT) — direct user actions:** expenses (POST create, PUT approve); report/tax exports (POST); tax workspaces/documents/income-items/deductions/payments (POST) + review-status/review-complete (PUT); card lifecycle — issue/freeze/activate/unfreeze/expire/terminate (POST), spend-controls (PUT). Tax-doc binary upload goes via the **assets** domain (PUT to `/backend/assets/lab/{id}` + complete POST).

### Phase 6 — customer-success-app

- [ ] Assess & close: **READ:** one aggregate `overview` snapshot (accounts, milestones, renewals, escalations, QBRs, feedback, templates, portals, event logs in one payload).
- [ ] Assess & close: **WRITE (the bulk, ~20 endpoints):** accounts (POST create, PATCH update, POST activity, POST transfer-owner); onboarding (PATCH milestone, POST templates + apply); renewals (PATCH + stage-event POST); stakeholders (PATCH, DELETE); escalations (POST, PATCH); feedback (POST); QBRs (POST/PATCH + action-items); portals (POST/PATCH portal-workspace).

### Phase 7 — project-management-app

- [ ] Assess & close: **`projects` (READ + heavy WRITE):** READ — overview, tasks, sprints, attachments. WRITE — projects (POST/PUT/DELETE + favorite); tasks (POST + comments/subtasks/dependencies); time-entries (POST/PUT/DELETE); sprints (POST/PUT/DELETE); attachments (POST/DELETE).
- [ ] Assess & close: **`projects/workflows` (READ + WRITE):** list/catalog/versions/runs (GET); create/update + validate/dry-run/test-run/restore/publish/disable/archive (POST/PUT).
- [ ] Assess & close: **`projects/scrolls-approvals`:** GET + PUT. **`projects/collaboration`:** whiteboards/mind-maps/approvals/slas/docs/integrations (definition-driven CRUD).
- [ ] Assess & close: **`assets`:** upload-intents + complete (POST), download (GET). **`team`:** overview (GET). **`ably`:** token (GET). **Auth:** login (POST), session/check (POST), profile (GET).
- [ ] Assess & close: `src/lib/db/schema.ts` (~28KB) defines a full native `project_management` Postgres schema (projects, tasks, subtasks, comments, dependencies, schedule, time-entries, activity logs, etc.) — but it's **never queried at runtime** (drizzle-kit migration target, backend-owned mirror).
- [ ] Assess & close: The **runtime** store: raw `postgres-js` against the `airtable_mirror` schema, via `src/lib/airtable-mirror/repository.server.ts`.

### Phase 8 — product-app

- [ ] Assess & close: **READ (GET):** overview, status, seasonal-offers/{id}, inventory movements + valuation, purchase-orders (+/{id}), planning runs + atp, returns.
- [ ] Assess & close: **WRITE (POST):** generic `mutations`; inventory postings; purchase-orders + receipts; planning runs + suggestion convert; returns + transitions.

### Phase 9 — legal-app

- [ ] Assess & close: **READ (GET):** `/backend/legal` (single aggregate overview — contracts, parties, versions, clauses, recipients, approvals, compliance, IP, litigation, operations); status.
- [ ] Assess & close: **WRITE (POST):** generic `contracts/actions`; plus app-local write endpoints (`LEGAL_WRITE_ENDPOINTS`, noted as not-yet-in-contracts): requests, matters, contracts/draft, compliance/controls, ip-assets, litigation matters/hearings/documents/docket-entries/settlements, operations/records.

### Phase 10 — creative-app

- [ ] Assess & close: **creative/projects-directory:** READ only (list + by id).
- [ ] Assess & close: **creative/landing-page-projects (READ + WRITE):** READ list/get/publish-state; WRITE create (POST), update (PUT), domains (POST/DELETE), verify-domain (POST), publish/republish/unpublish (POST), delete (DELETE).
- [ ] Assess & close: **assets:** READ download (GET); WRITE upload-intents + complete (POST) + presigned PUT.
- [ ] Assess & close: **email (Mailgun-backed):** READ messages/subscribers/lists; WRITE messages, subscribers (+import), lists (+members), sends.
- [ ] Assess & close: **ably:** READ token (GET). **tracking:** READ pixel/performance (GET).

### Phase 11 — game-app

- [ ] Assess & close: **WRITE (POST):** `engine/generate`, `engine/simulate`, `sessions/from-scene`, `sessions/{id}/step`, `sessions` (create).
- [ ] Assess & close: **READ (GET):** `sessions/{id}`.
- [ ] Assess & close: The contract exposes more (inventory, wallet, loadouts, leaderboards) but only the above are wired.

### Phase 12 — tech-app

- [ ] Assess & close: **tech:** READ `/backend/tech`, `/backend/tech/status`; WRITE `agent-workflows/run` (backend returns 501 stub).
- [ ] Assess & close: **chat:** READ `chats`, `chats/{id}/messages`; WRITE `chats/resolve`.
- [ ] Assess & close: **twilio:** WRITE `chat/{id}/messages`, `calls`; READ `call-logs`.
- [ ] Assess & close: **user-preferences:** READ GET; WRITE PUT (`credentials: include`).
- [ ] Assess & close: **platform-events:** GET/POST/PUT — served by **local mock shims** in dev, not the real JVM.

### Phase 13 — Cross-cutting observations

- [ ] Assess & close: **Persistence is overwhelmingly backend-owned.** 10 of 12 apps own no runtime tables; their `src/lib/db` is a wired-but-empty Drizzle stub. The system of record is the single JVM's Postgres. The two real exceptions are `app-shell-app` (`local_ops` Cloudflare routing) and `project-management-app` (`airtable_mirror`).
- [ ] Assess & close: **Several apps follow an aggregate-read / fine-grained-write shape** (`customer-success-app`, `legal-app`, partly `finance-app`): one coarse `overview` GET feeds the UI, then many narrow POST/PUT/PATCH endpoints mutate. This concentrates read load on one endpoint per app.
- [ ] Assess & close: **`finance-app` is the notable read-only-at-runtime case:** its heavy writer (`PUT /backend/finance/snapshot`) lives entirely outside the app, in the Airtable ingestion path. There is no raw→normalized bridge — the snapshot PUT is the only writer.
- [ ] Assess & close: **Two Airtable sync agents exist** (`finance-app`, `project-management-app`), both offline/operator-run, both writing raw mirror schemas to Dockerized Postgres. The PM one's "LLM-matching" label is currently a misnomer — it does deterministic column-name matching, no LLM call.
- [ ] Assess & close: **Route handlers named `route.next.ts`** (not `route.ts`) are easy to miss — they exist in `chat-app`, `product-app`, `project-management-app`, `game-app`, and `tech-app`, and several are real read/write paths (esp. PM's `airtable_mirror` CRUD).
- [ ] Assess & close: **Direct external integrations are rare and named:** Cloudflare API (app-shell), Cloudflare Workers AI + OpenAI/Gemini/Claude (chat-app), Resend (tech-app), Airtable (finance/PM sync scripts). Payment providers, Twilio, Infobip, Mailgun, Ably, and object storage are all backend-brokered, never holding keys in the app.

### Phase 14 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/APP_READ_WRITE_DATA_FOOTPRINT_2026-06-26.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
