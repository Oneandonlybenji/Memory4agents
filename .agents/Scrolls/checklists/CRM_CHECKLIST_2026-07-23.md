---
status: active
source-report: .agents/reports/strategy-and-assessments/crud-audit/crm.md
source-basename: crm.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/CRM_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CRM — execution checklist

Source report: `crm.md` (`.agents/reports/strategy-and-assessments/crud-audit/crm.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM App — UI-to-DB CRUD Audit — sections: Summary; CRUD matrix; Gaps & observations.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/crud-audit/crm.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Summary

- [ ] Assess & close: **17 true orphan tables** — schema exists but **zero SQL references** anywhere in the backend or scripts (no C/R/U/D at all). These are unbuilt features (clauses, renewals, api_keys, media_kits, pitch/property/deck folders, growth_tools, lead_scoring_rules, vsl/webinar templates, etc.).
- [ ] Assess & close: **6 write-only "growth tool" tables** — `crm_brand_themes`, `crm_decks`, `crm_lead_magnets`, `crm_script_templates`, `crm_notifications`, `crm_ai_review_results` are `INSERT`-ed by the workspace-write controller but **never read, updated, or deleted** anywhere.
- [ ] Assess & close: **Membership join tables are a real gap** — `crm_contact_list_memberships` and `crm_contact_tag_memberships` are only populated by a **dev backfill script**; there is no UI write path for adding a contact to a list/tag (tag memberships are at least read back via a JOIN; list memberships are neither read nor written from product code).
- [ ] Assess & close: The **core entity data** (`crm_contacts/companies/deals/properties/locations/sources/offers`) is populated **both** by UI forms (`PostgresCrmEntityWriteRepository`) **and** by the Airtable sync / snapshot ingest, and read back by the dynamic `PostgresCrmFrontendRepository`.

### Phase 3 — Gaps & observations

- [ ] Assess & close: **17 orphan tables (24% of the schema)** have no SQL anywhere — a large "schema ahead of code" surface. Concentrated in two unbuilt feature clusters: **sales collateral** (decks/folders/categories, pitch_decks, property_decks, media_kits, vsl/webinar/lead-magnet templates & folders) and **admin/governance** (api_keys, admin_analytics_snapshots, lead_scoring_rules, company_targets, clauses, renewals, templates, growth_tools).
- [ ] Assess & close: **No table in the entire CRM schema has a real user-facing DELETE except** the 7 core entities (`deleteByRecordKey`), `crm_deals`, `crm_automations`, `crm_forms_and_surveys`, `crm_suppressed_contacts`, and `crm_settings_webhooks`. Everything else (lists, segments, tags, custom properties, saved views, accounts, documents, calendar bookings, notes/tasks-adjacent) is **create/read/update only** — users can accumulate records but not remove them from the UI.
- [ ] Assess & close: **6 write-only growth-tool tables** (`brand_themes`, `decks`, `lead_magnets`, `script_templates`, `notifications`, `ai_review_results`) accept writes but are never read back from the DB — either dead writes or the corresponding list views read from the Airtable snapshot rather than these tables. `crm_notifications` write-only is the most user-visible smell (no way to fetch/dismiss notifications).
- [ ] Assess & close: **Membership is broken/UI-less:** `crm_contact_list_memberships` (no read or UI write at all) and `crm_contact_tag_memberships` (read via JOIN, but only written by a dev backfill). Adding a contact to a list/tag has no product write path; the list/tag rows themselves are CRU but the join is not.
- [ ] Assess & close: **Read-only tables (no writer in product code):** `crm_channels`, `crm_automation_templates`, `crm_workflow_insights`, `crm_integrations`, `crm_record_refs`, and the `crm_airtable.*` metadata pair — these are surfaced in the UI but seeded by migrations / sync / snapshot rather than user actions.
- [ ] Assess & close: **Backend-only (sync/ingest, no UI trigger):** `crm_sync_runs` (snapshot plumbing), `crm_agreements` and `crm_jobs` (Airtable sync / job tooling create), `crm_enrichment_providers`/`crm_enrichment_rules` (seeded/background). Their reads are UI-visible but no UI creates them.
- [ ] Assess & close: **Dual write paths to watch:** the 7 core entities are written both by the UI (`PostgresCrmEntityWriteRepository`) and by Airtable sync + snapshot ingest + numerous `platform-ops/scripts/dev/backfill-*.mjs` scripts. The dev backfill scripts write a much wider set of tables than the UI does (incl. the membership join tables) — they are the only writers for several of them.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/crud-audit/crm.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
