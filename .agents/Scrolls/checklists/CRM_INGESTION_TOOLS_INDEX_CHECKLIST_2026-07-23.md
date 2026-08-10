---
status: active
source-report: .agents/reports/app-crm/CRM_INGESTION_TOOLS_INDEX.md
source-basename: CRM_INGESTION_TOOLS_INDEX.md
category: app-crm
lane: CRMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10
queued-from: .agents/Scrolls/checklists-queue/CRM_INGESTION_TOOLS_INDEX_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CRM_INGESTION_TOOLS_INDEX — execution checklist

Source report: `CRM_INGESTION_TOOLS_INDEX.md` (`.agents/reports/app-crm/CRM_INGESTION_TOOLS_INDEX.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM Ingestion Tools — Script Index — sections: 1. Job Post / Keyword Listener  ⭐ the "listen to job posts & keywords" tool; 2. Data Pipeline — enrichment & provider runs; 3. Sales Pipeline — lead & activity routing; 4. External API Handler — connector scaffolding; 5. Review Queue (backend-owned); Backend write endpoints (where all pipelines converge); Events & workflows; Data model & schema.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-crm/CRM_INGESTION_TOOLS_INDEX.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1. Job Post / Keyword Listener  ⭐ the "listen to job posts & keywords" tool

- [ ] Assess & close: **Path:** `services/crm/job-post-listener/`
- [ ] Assess & close: **Does:** Ingests a manifest of `sources`, `keywords` (hiring/operational signals), `jobPosts`,
- [ ] Assess & close: **Run (root scripts):** `bun run crm:listener <verb>` or `bun run job-posts:listen <verb>`
- [ ] Assess & close: **Verbs:** `validate` · `plan` · `listen --input <m>.json --output <dir>` ·
- [ ] Assess & close: **Populates:** `crm_companies` (`/backend/crm/companies`), `crm_sources` (`/backend/crm/sources`),
- [ ] Assess & close: **Schedule field:** manifest `schedule.cadence` = `hourly` | `weekly` | `fortnightly` | `monthly`.
- [ ] Assess & close: **Key files:** `src/index.js`, `src/pipeline.js`,

### Phase 3 — 2. Data Pipeline — enrichment & provider runs

- [ ] Assess & close: **Path:** `services/crm/data-pipeline/`
- [ ] Assess & close: **Does:** Enriches contacts/companies/properties/locations/offers via paid providers; builds
- [ ] Assess & close: **Run:** `bun run --cwd services/crm/data-pipeline <verb>`
- [ ] Assess & close: **Verbs:** `validate` · `plan` · `providers` · `enrich` ·
- [ ] Assess & close: **Providers:** Apollo, People Data Labs, Clearbit, Wappalyzer, SimilarWeb, Google Places,
- [ ] Assess & close: **Populates:** `crm_contacts`, `crm_companies`, `crm_properties`, `crm_locations`, `crm_offers`.
- [ ] Assess & close: **Key files:** `src/index.js`, `src/pipeline.js`, `src/providers.js`,

### Phase 4 — 3. Sales Pipeline — lead & activity routing

- [ ] Assess & close: **Path:** `services/crm/sales-pipeline/`
- [ ] Assess & close: **Does:** Routes sales activities/leads to reps; generates MEDDPICC/PANT/CLOSER suggestions and
- [ ] Assess & close: **Run (root):** `bun run sales:pipeline <verb>`
- [ ] Assess & close: **Verbs:** `validate` · `plan` · `route` · `lead-validate` · `lead-plan` · `lead-route`
- [ ] Assess & close: **Populates:** `crm_contacts` (lead mutation) + activity/routing metadata.
- [ ] Assess & close: **Key files:** `src/index.js`, `src/pipeline.js`, `src/lead-routing.js`,

### Phase 5 — 4. External API Handler — connector scaffolding

- [ ] Assess & close: **Path:** `services/crm/external-api-handler/`
- [ ] Assess & close: **Does:** Plans/scaffolds/probes/manages external API integrations (Shopify, HubSpot, Salesforce…);
- [ ] Assess & close: **Run:** `bun run --cwd services/crm/external-api-handler <verb>`
- [ ] Assess & close: **Verbs:** `validate` · `plan` · `create` · `test [--live]` · `manage` · `improve` · `catalog`
- [ ] Assess & close: **Key files:** `src/index.js`, `src/planner.js`,

### Phase 6 — 5. Review Queue (backend-owned)

- [ ] Assess & close: **Path:** `services/crm/review-queue/` (docs boundary; logic in App-Shell)
- [ ] Assess & close: **Endpoint:** `/backend/crm/review-queue`
- [ ] Assess & close: **Backend:** `services/App-Shell/.../crm/review/CrmReviewQueueController.kt`,

### Phase 7 — Events & workflows

- [ ] Assess & close: **CRM event catalog:** `apps/app-shell-app/platform/contracts/crm-events.ts` (re-exported from
- [ ] Assess & close: **Snapshot import workflow (Temporal, queue `crm-sync`):**

### Phase 8 — Data model & schema

- [ ] Assess & close: **Contracts:** `libraries/contracts/crm/src/data-models.ts` —
- [ ] Assess & close: **Postgres schema pack:** `apps/crm-tool/db/postgres-schema/3002_crm_*.sql`

### Phase 9 — Gaps (not yet implemented)

- [ ] Assess & close: **No email / IMAP / Gmail inbox listener.** Airtable has an `Inbox` source category, but no
- [ ] Assess & close: **No RSS / news-feed poller.**
- [ ] Assess & close: **No generic inbound-webhook receiver** for CRM (webhooks today are outbound fire-and-forget per

### Phase 10 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-crm/CRM_INGESTION_TOOLS_INDEX.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
