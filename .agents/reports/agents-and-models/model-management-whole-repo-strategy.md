# Model-Management Whole-Repo Strategy

Date: 2026-06-14
Status: Checklist 1 complete; Checklists 2-4 pending
Source research: `.agents/Scrolls/research/model-management-api-data-enrichment-catalog-2026-06-14.md`

This document turns the model-management enrichment research into four executable checklists. The first checklist is the current implementation focus.

## Operating Decision

Model-management should become the build-time catalog and contract layer for repo-wide model/data context. Domain services execute provider calls, backend-owned data stores persist results, and apps consume normalized backend outputs. Provider credentials, raw vendor payloads, and production fallback behavior must never move into app frontends.

## Checklist 1 - Provider Catalog And Model-Management Contract

Goal: create a canonical provider catalog in `services/App-Shell/model-management` that can drive generated DTOs, app provider cards, provider readiness checks, and model-context routing.

- [x] Verify current model-management ownership points:
  - `services/App-Shell/model-management/webApp/scripts/schemaGraphGenerator.ts` owns schema graph source coverage.
  - `services/App-Shell/model-management/generator/src/main/resources/backendcrud/core-domains-config.json` already uses resource-backed generator config.
  - CRM enrichment tables already provide contact, property, and company result surfaces.
- [x] Add `provider-data-catalog.json` under model-management generator resources.
  - Evidence: `services/App-Shell/model-management/generator/src/main/resources/provider-data-catalog.json`.
- [x] Add a schema/validation contract for the catalog.
  - Evidence: `services/App-Shell/model-management/generator/src/main/resources/provider-data-catalog.schema.json`.
  - Evidence: `services/App-Shell/model-management/generator/src/main/kotlin/generator/provider/catalog/ProviderDataCatalog.kt`.
- [x] Seed the catalog with the current CRM production/deferred providers:
  - Twilio Lookup current.
  - Hunter, ZeroBounce, People Data Labs, Apollo, Wappalyzer, Similarweb, and Google Places deferred.
- [x] Add a focused test that proves:
  - provider ids are unique and stable.
  - no provider executes from an app/frontend path.
  - Twilio Lookup is the only current provider.
  - every provider has docs, auth secret refs, execution surface, result surface, TTL, normalized fields, and model-context fields.
- [x] Document the catalog fields as the source for future generated CRM provider cards and app-shell readiness cards.
  - Evidence: `provider-data-catalog.schema.json` defines the contract fields; this checklist names the downstream generated surfaces.
- [x] Update this checklist with verification evidence after the focused test runs.
  - Evidence: `bun run --cwd services/App-Shell/model-management gradle :generator:test --tests generator.provider.catalog.ProviderDataCatalogTest` passed on 2026-06-14.

Exit evidence:

- `provider-data-catalog.json` exists and is parseable.
- Focused model-management generator test passes.
- The checklist states which provider entries are current versus deferred.

## Checklist 2 - CRM Execution And Result Persistence

Goal: connect one low-risk deferred provider to backend-owned CRM execution using fixtures first, then staging credentials.

- [ ] Pick the first deferred provider for fixture-backed execution:
  - Recommended: ZeroBounce email validation or Hunter email verifier.
- [ ] Add a provider runner under `services/crm/data-pipeline` or the backend CRM service boundary, not under `apps/crm-tool`.
- [ ] Add request/response fixtures for success, invalid input, provider auth failure, rate limit, and provider-down behavior.
- [ ] Normalize results into existing CRM result tables:
  - contact email validation uses `crm_contact_enrichment_results`.
  - company/provider data uses `crm_company_enrichment_results`.
  - property/address data uses `crm_property_enrichment_results`.
- [ ] Preserve provenance in result rows:
  - provider id/name/type, source, status, confidence, `verified_at`, `expires_at`, and raw `data_json`.
- [ ] Add a replay-safe job id or record key rule.
- [ ] Keep search/discovery outputs separate from CRM contact creation; search creates review tasks, enrichment updates approved records.
- [ ] Add a smoke test or script that writes a normalized fixture result without live credentials.
- [ ] Add staging-probe instructions for the provider, but do not mark production enabled until live proof exists.

Exit evidence:

- Fixture-backed runner passes locally.
- Normalized result shape matches the current CRM result schema.
- CRM launch profile still keeps non-proven providers deferred.

## Checklist 3 - Cross-App Consumption And Model Context

Goal: make enriched data useful across apps without duplicating vendor integrations or leaking raw provider state.

- [ ] Define app-facing context contracts from catalog fields:
  - CRM: contact/company/property enrichment summaries.
  - Chat: routing, deliverability, identity confidence, and escalation hints.
  - Customer success: account health, billing, renewal risk, and verified contact context.
  - Finance: Stripe/Plaid/FRED/SEC/market context as provenance-backed summaries.
  - Legal: entity, filing, case-law, and compliance context with citations.
  - Product/creative: brand, SEO, traffic, product, and design context.
  - Tech/app-shell: provider health, dependency/security, and integration state.
- [ ] Add model-context field allowlists to the provider catalog before exposing any provider payload to model prompts.
- [ ] Add derived-summary rules that retain source/provider ids and do not overwrite source facts.
- [ ] Add app-shell provider readiness cards:
  - configured/missing credential.
  - last probe.
  - last success/failure class.
  - result table target.
  - launch profile status.
- [ ] Update app consumers to read normalized backend results, not provider-specific payloads.
- [ ] Add browser/runtime proof for the first app surface that shows applied enriched data.

Exit evidence:

- One target app renders backend-provided enriched data.
- App-shell surfaces provider health without exposing secrets.
- Model prompt/context payloads contain only allowlisted fields with source ids.

## Checklist 4 - Governance, CI, And Production Promotion

Goal: make provider adoption durable, reviewed, and safe for production rollout.

- [ ] Register model-management as a real repo tool if it remains whole-repo infrastructure:
  - `launch/module-catalog.yml`.
  - `launch/ownership.yml`.
- [ ] Replace stale `services/sandbox/model-management` references in docs/CLI defaults where they affect current workflows.
- [ ] Add a catalog validation command or Gradle task.
- [ ] Add CI/quality coverage that fails on catalog drift or invalid provider entries.
- [ ] Define production promotion gates:
  - credential configured.
  - staging live probe.
  - cost/rate-limit review.
  - compliance/TOS review.
  - backend write proof.
  - app UI applied-result proof.
- [ ] Keep `twilio-only` as the current CRM production profile until every required proof exists for additional providers.
- [ ] Add provider cost/usage observability and failure-class reporting.
- [ ] Add delete/retention/opt-out rules for PII-bearing providers.
- [ ] Re-run model-management graph/source tests when new persisted schemas are introduced.

Exit evidence:

- Catalog validation is automated.
- Production provider promotion requires proof, not only catalog presence.
- Ownership and stale-path drift are closed or explicitly tracked.

## Current Work Log

- 2026-06-14: Converted the prior strategy/research into four execution checklists.
- 2026-06-14: Started Checklist 1.
- 2026-06-14: Added provider catalog schema, seed catalog, Kotlin loader/validator, and focused catalog test.
- 2026-06-14: Verified Checklist 1 catalog work with `bun run --cwd services/App-Shell/model-management gradle :generator:test --tests generator.provider.catalog.ProviderDataCatalogTest`.
- 2026-06-14: Tightened Checklist 1 evidence so the focused test locks the provider id list, current/deferred launch states, required provider fields, and schema-file parseability; reran the same focused test successfully.
