# CRM Ingestion Tools — Script Index — Report

> Companion report for [`CRM_INGESTION_TOOLS_INDEX.md`](../../../app-crm/CRM_INGESTION_TOOLS_INDEX.md).

## Purpose / what it catalogs
Indexes every tool/script under `services/crm/*` that listens for external signals (job posts,
keywords, social posts) and writes into the CRM. Documents each pipeline's verb set
(`validate`→`plan`→run→`apply`), invocation commands, what CRM tables/endpoints it populates, and
the backend write endpoints all pipelines converge on. Serves engineers extending or debugging CRM
ingestion, plus anyone auditing what feeds `crm_companies`/`crm_contacts`/`crm_sources`/etc.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated narrative index (dated "Generated 2026-06-14") describing five pipelines,
  their verbs, and cross-references to contracts/schema — not a mechanically regenerated file list.
  The batch's `refresh`/`check` commands are the generic `.agents` index-integrity tooling
  (link-checking), not a content generator for this specific doc.

## Coverage & known gaps
Covers 5 pipelines (job-post/keyword listener, data-pipeline enrichment, sales-pipeline routing,
external-api-handler scaffolding, review-queue) plus the backend endpoint table, event/workflow
cross-references, and the data model/schema pack. The doc is explicit about its own gaps: no
email/IMAP/Gmail inbox listener, no RSS/news-feed poller, no generic inbound-webhook receiver for
CRM — called out under "Gaps (not yet implemented)" rather than hidden. Dated a month before this
pass (2026-06-14); no verification was done here that the five pipelines' paths/verbs still match
the filesystem — treat the content as authored-then-unaudited in this session.

## How to use it
Reach for this before building a new CRM ingestion connector (to see the manifest shape/verb
convention already in use) or when tracing which script populated a given `crm_*` row. Read
top-to-bottom — it's short (~120 lines) — rather than grepping; the "Backend write endpoints" table
near the bottom is the fastest way to find where a given entity is written.
