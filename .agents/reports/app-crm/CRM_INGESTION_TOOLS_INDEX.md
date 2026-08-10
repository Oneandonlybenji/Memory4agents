# CRM Ingestion Tools — Script Index

Index of every tool/script that **listens for external signals (job posts, keywords, social posts, leads) and populates the CRM** with information. Generated 2026-06-14.

Each pipeline is a small Node/Bun CLI under `services/crm/*` with a common verb set
(`validate` → `plan` → run → `apply`). They never write Postgres directly — they emit a
**CRM write plan** and apply it through the App-Shell backend endpoints `/backend/crm/*`.

Invocation: from the service dir `bun run <verb>` (or `node src/index.js <verb>`), or via the
root scripts noted per tool.

---

## 1. Job Post / Keyword Listener  ⭐ the "listen to job posts & keywords" tool
- **Path:** `services/crm/job-post-listener/`
- **Does:** Ingests a manifest of `sources`, `keywords` (hiring/operational signals), `jobPosts`,
  `socialPosts`, `people`; extracts hiring signals, companies, and contacts; emits a CRM write plan.
- **Run (root scripts):** `bun run crm:listener <verb>` or `bun run job-posts:listen <verb>`
- **Verbs:** `validate` · `plan` · `listen --input <m>.json --output <dir>` ·
  `apply --input <m>.json --confirm --crm-session-cookie <token>`
- **Populates:** `crm_companies` (`/backend/crm/companies`), `crm_sources` (`/backend/crm/sources`),
  `crm_contacts` — verified only (`/backend/crm/contacts`), plus people-discovery research targets.
- **Schedule field:** manifest `schedule.cadence` = `hourly` | `weekly` | `fortnightly` | `monthly`.
- **Key files:** `src/index.js`, `src/pipeline.js`,
  `examples/input/sample-job-post-listening-request.json`,
  `examples/input/sample-social-post-listening-request.json`

## 2. Data Pipeline — enrichment & provider runs
- **Path:** `services/crm/data-pipeline/`
- **Does:** Enriches contacts/companies/properties/locations/offers via paid providers; builds
  family trees and research targets.
- **Run:** `bun run --cwd services/crm/data-pipeline <verb>`
- **Verbs:** `validate` · `plan` · `providers` · `enrich` ·
  `run-providers --entity [companies|contacts] --provider <id> --live` · `apply-provider-results` ·
  `family-tree --contact <id>`
- **Providers:** Apollo, People Data Labs, Clearbit, Wappalyzer, SimilarWeb, Google Places,
  BuiltWith, Crunchbase (company); Apollo People, PDL Person, Hunter, ZeroBounce, Twilio Lookup,
  Dropcontact (contact). Registry: `src/providers.js`.
- **Populates:** `crm_contacts`, `crm_companies`, `crm_properties`, `crm_locations`, `crm_offers`.
- **Key files:** `src/index.js`, `src/pipeline.js`, `src/providers.js`,
  `examples/input/sample-data-request.json`

### 2b. Page-view research scripts (root scripts, per-entity)
Research one URL and optionally `--write` it to the CRM:

| Script | Writes to |
|---|---|
| `bun run company:page-view <url> [--write]`  | `/backend/crm/companies` |
| `bun run contact:page-view <session_id> --url <url> [--write]` | `/backend/crm/contacts` |
| `bun run property:page-view <url> [--write]` | `/backend/crm/properties` |
| `bun run location:page-view <url> [--write]` | `/backend/crm/locations` |
| `bun run offer:page-view <url> [--write]`    | `/backend/crm/offers` |
| `bun run source:page-view <url> [--write]`   | `/backend/crm/sources` |
| `bun run campaign:page-view <url> [--write]` | `/backend/creative` (not CRM) |
| `bun run language:page-view <url>`           | report-only (no write) |

Files: `services/crm/data-pipeline/scripts/page-view/<entity>/page-view.mjs`

## 3. Sales Pipeline — lead & activity routing
- **Path:** `services/crm/sales-pipeline/`
- **Does:** Routes sales activities/leads to reps; generates MEDDPICC/PANT/CLOSER suggestions and
  review queues; emits CRM write plans.
- **Run (root):** `bun run sales:pipeline <verb>`
- **Verbs:** `validate` · `plan` · `route` · `lead-validate` · `lead-plan` · `lead-route`
- **Populates:** `crm_contacts` (lead mutation) + activity/routing metadata.
- **Key files:** `src/index.js`, `src/pipeline.js`, `src/lead-routing.js`,
  `examples/input/sample-sales-request.json`, `sample-lead-routing-request.json`

## 4. External API Handler — connector scaffolding
- **Path:** `services/crm/external-api-handler/`
- **Does:** Plans/scaffolds/probes/manages external API integrations (Shopify, HubSpot, Salesforce…);
  emits adapter manifests + improvement backlogs. (Scaffolding/planning — not a live runner yet.)
- **Run:** `bun run --cwd services/crm/external-api-handler <verb>`
- **Verbs:** `validate` · `plan` · `create` · `test [--live]` · `manage` · `improve` · `catalog`
- **Key files:** `src/index.js`, `src/planner.js`,
  `examples/input/shopify-api-request.json`, `initial-crm-integration-requests.json`

## 5. Review Queue (backend-owned)
- **Path:** `services/crm/review-queue/` (docs boundary; logic in App-Shell)
- **Endpoint:** `/backend/crm/review-queue`
- **Backend:** `services/App-Shell/.../crm/review/CrmReviewQueueController.kt`,
  `CrmReviewApplicationWriter.kt`

---

## Backend write endpoints (where all pipelines converge)
Owned by `services/App-Shell`:

| Entity | Endpoint |
|---|---|
| Companies | `/backend/crm/companies` |
| Contacts | `/backend/crm/contacts` |
| Sources (social posts) | `/backend/crm/sources` |
| Properties | `/backend/crm/properties` |
| Locations | `/backend/crm/locations` |
| Offers | `/backend/crm/offers` |
| Review queue | `/backend/crm/review-queue` |

## Events & workflows
- **CRM event catalog:** `apps/app-shell-app/platform/contracts/crm-events.ts` (re-exported from
  `libraries/contracts/crm/src/crm-events.ts`) — `contact.*`, `company.*`, `property.*`,
  `*.enrichment.completed`, `document.*`, `webhook.test`, Google-calendar OAuth events; deal/task
  events are stubbed/planned.
- **Snapshot import workflow (Temporal, queue `crm-sync`):**
  `services/App-Shell/.../workflows/crm/snapshot/*.kt` — bulk Airtable→Postgres imports.

## Data model & schema
- **Contracts:** `libraries/contracts/crm/src/data-models.ts` —
  `CrmCompanyRecord`, `CrmContactRecord`, `CrmPropertyRecord`, `CrmLocationRecord`, `CrmOfferRecord`.
- **Postgres schema pack:** `apps/crm-tool/db/postgres-schema/3002_crm_*.sql`
  (core tables `crm_contacts/companies/properties/locations/sources/offers`,
  `*_enrichment_runtime` staging, `crm_sync_runs`, `crm_documents`, `crm_events`).
  Refresh: `bun run --cwd apps/crm-tool schema:postgres`.

## Gaps (not yet implemented)
- **No email / IMAP / Gmail inbox listener.** Airtable has an `Inbox` source category, but no
  inbound-email connector.
- **No RSS / news-feed poller.**
- **No generic inbound-webhook receiver** for CRM (webhooks today are outbound fire-and-forget per
  the event catalog).

These would be additive connectors that emit the same manifest shape the listeners already consume.
