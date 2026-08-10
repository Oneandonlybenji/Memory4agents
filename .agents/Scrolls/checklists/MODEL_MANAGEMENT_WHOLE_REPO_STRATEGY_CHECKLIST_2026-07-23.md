---
status: active
source-report: .agents/reports/agents-and-models/model-management-whole-repo-strategy.md
source-basename: model-management-whole-repo-strategy.md
category: agents-and-models
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/MODEL_MANAGEMENT_WHOLE_REPO_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# MODEL_MANAGEMENT_WHOLE_REPO_STRATEGY — execution checklist

Source report: `model-management-whole-repo-strategy.md` (`.agents/reports/agents-and-models/model-management-whole-repo-strategy.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Model-Management Whole-Repo Strategy — sections: Operating Decision; Checklist 1 - Provider Catalog And Model-Management Contract; Checklist 2 - CRM Execution And Result Persistence; Checklist 3 - Cross-App Consumption And Model Context; Checklist 4 - Governance, CI, And Production Promotion; Current Work Log.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/model-management-airtable-intake-agent-checklist-2026-06-26.md` — 9/10 done (90%), name-overlap score 2
  - `.agents/Scrolls/archive/checklists/agents/model-management-linkage-checklist.md` — 8/8 done (100%), name-overlap score 2
  - `.agents/Scrolls/archive/checklists/model-management-linkage-checklist.md` — 8/8 done (100%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/agents-and-models/model-management-whole-repo-strategy.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Pick the first deferred provider for fixture-backed execution:
- [ ] Add a provider runner under `services/crm/data-pipeline` or the backend CRM service boundary, not under `apps/crm-tool`.
- [ ] Add request/response fixtures for success, invalid input, provider auth failure, rate limit, and provider-down behavior.
- [ ] Normalize results into existing CRM result tables:
- [ ] Preserve provenance in result rows:
- [ ] Add a replay-safe job id or record key rule.
- [ ] Keep search/discovery outputs separate from CRM contact creation; search creates review tasks, enrichment updates approved records.
- [ ] Add a smoke test or script that writes a normalized fixture result without live credentials.
- [ ] Add staging-probe instructions for the provider, but do not mark production enabled until live proof exists.
- [ ] Define app-facing context contracts from catalog fields:
- [ ] Add model-context field allowlists to the provider catalog before exposing any provider payload to model prompts.
- [ ] Add derived-summary rules that retain source/provider ids and do not overwrite source facts.
- [ ] Add app-shell provider readiness cards:
- [ ] Update app consumers to read normalized backend results, not provider-specific payloads.
- [ ] Add browser/runtime proof for the first app surface that shows applied enriched data.
- [ ] Register model-management as a real repo tool if it remains whole-repo infrastructure:
- [ ] Replace stale `services/sandbox/model-management` references in docs/CLI defaults where they affect current workflows.
- [ ] Add a catalog validation command or Gradle task.
- [ ] Add CI/quality coverage that fails on catalog drift or invalid provider entries.
- [ ] Define production promotion gates:
- [ ] Keep `twilio-only` as the current CRM production profile until every required proof exists for additional providers.
- [ ] Add provider cost/usage observability and failure-class reporting.
- [ ] Add delete/retention/opt-out rules for PII-bearing providers.
- [ ] Re-run model-management graph/source tests when new persisted schemas are introduced.

### Phase 3 — Checklist 1 - Provider Catalog And Model-Management Contract

- [ ] Assess & close: `services/App-Shell/model-management/webApp/scripts/schemaGraphGenerator.ts` owns schema graph source coverage.
- [ ] Assess & close: `services/App-Shell/model-management/generator/src/main/resources/backendcrud/core-domains-config.json` already uses resource-backed generator config.
- [ ] Assess & close: CRM enrichment tables already provide contact, property, and company result surfaces.
- [ ] Assess & close: Evidence: `services/App-Shell/model-management/generator/src/main/resources/provider-data-catalog.json`.
- [ ] Assess & close: Evidence: `services/App-Shell/model-management/generator/src/main/resources/provider-data-catalog.schema.json`.
- [ ] Assess & close: Evidence: `services/App-Shell/model-management/generator/src/main/kotlin/generator/provider/catalog/ProviderDataCatalog.kt`.
- [ ] Assess & close: Twilio Lookup current.
- [ ] Assess & close: Hunter, ZeroBounce, People Data Labs, Apollo, Wappalyzer, Similarweb, and Google Places deferred.

### Phase 4 — Checklist 2 - CRM Execution And Result Persistence

- [ ] Assess & close: Recommended: ZeroBounce email validation or Hunter email verifier.
- [ ] Assess & close: contact email validation uses `crm_contact_enrichment_results`.
- [ ] Assess & close: company/provider data uses `crm_company_enrichment_results`.
- [ ] Assess & close: property/address data uses `crm_property_enrichment_results`.
- [ ] Assess & close: provider id/name/type, source, status, confidence, `verified_at`, `expires_at`, and raw `data_json`.
- [ ] Assess & close: Fixture-backed runner passes locally.
- [ ] Assess & close: Normalized result shape matches the current CRM result schema.
- [ ] Assess & close: CRM launch profile still keeps non-proven providers deferred.

### Phase 5 — Checklist 3 - Cross-App Consumption And Model Context

- [ ] Assess & close: CRM: contact/company/property enrichment summaries.
- [ ] Assess & close: Chat: routing, deliverability, identity confidence, and escalation hints.
- [ ] Assess & close: Customer success: account health, billing, renewal risk, and verified contact context.
- [ ] Assess & close: Finance: Stripe/Plaid/FRED/SEC/market context as provenance-backed summaries.
- [ ] Assess & close: Legal: entity, filing, case-law, and compliance context with citations.
- [ ] Assess & close: Product/creative: brand, SEO, traffic, product, and design context.
- [ ] Assess & close: Tech/app-shell: provider health, dependency/security, and integration state.
- [ ] Assess & close: configured/missing credential.

### Phase 6 — Checklist 4 - Governance, CI, And Production Promotion

- [ ] Assess & close: `launch/module-catalog.yml`.
- [ ] Assess & close: `launch/ownership.yml`.
- [ ] Assess & close: credential configured.
- [ ] Assess & close: staging live probe.
- [ ] Assess & close: cost/rate-limit review.
- [ ] Assess & close: compliance/TOS review.
- [ ] Assess & close: backend write proof.
- [ ] Assess & close: app UI applied-result proof.

### Phase 7 — Current Work Log

- [ ] Assess & close: 2026-06-14: Converted the prior strategy/research into four execution checklists.
- [ ] Assess & close: 2026-06-14: Started Checklist 1.
- [ ] Assess & close: 2026-06-14: Added provider catalog schema, seed catalog, Kotlin loader/validator, and focused catalog test.
- [ ] Assess & close: 2026-06-14: Verified Checklist 1 catalog work with `bun run --cwd services/App-Shell/model-management gradle :generator:test --tests generator.provider.catalog.ProviderDataCatalogTest`.
- [ ] Assess & close: 2026-06-14: Tightened Checklist 1 evidence so the focused test locks the provider id list, current/deferred launch states, required provider fields, and schema-file parseability; reran the same focused test successfully.

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/agents-and-models/model-management-whole-repo-strategy.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
