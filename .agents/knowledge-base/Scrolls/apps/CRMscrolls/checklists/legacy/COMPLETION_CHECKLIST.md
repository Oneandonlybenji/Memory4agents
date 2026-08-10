# CRM Tool Services Completion Checklist

This checklist tracks what remains to move the CRM tool service set from local-first pipelines to production-ready operator workflows.

Current local baseline:

- [x] `data-pipeline` smoke test passes.
- [x] `sales-pipeline` smoke test passes.
- [x] `external-api-handler` smoke test passes.
- [x] App-shell service-run handlers exist for `data-pipeline`, `sales-pipeline`, and `external-api-handler`.
- [x] CRM review queue backend endpoints exist for listing review-required runs and recording review actions.

## Cross-Service Completion

- [x] Confirm whether `services/crm-tool/*` stays service-local or becomes root workspace-managed; document the decision in the service README or module catalog.
- [x] Add explicit service ownership/status entries for `data-pipeline`, `sales-pipeline`, `external-api-handler`, and `crm-review-queue` wherever the repo treats service modules as cataloged architecture.
- [x] Keep all executable service commands wired into the CRM end-to-end gate (`scripts/quality/check-crm-end-to-end.mjs`, sourced from platform ops during the scripts migration).
- [x] Add a predeploy gate that runs the three CRM service smoke tests plus CRM review queue endpoint checks.
- [x] Define the artifact contract shared by service runs, CRM review queue, and downstream CRM writers.
- [x] Ensure every service-run output has stable artifact kinds, retention policy, checksum, and operator-readable handoff content.
- [x] Ensure generated artifacts never contain raw provider credentials or unredacted auth headers.

## Data Pipeline

- [ ] Validate staging manifests for contacts, companies, properties, locations, and deals using real CRM DTOs.
- [x] Verify `enriched.crm` and `enriched.crmRefs` preserve every field required by CRM frontend views and backend writers.
- [x] Finish live-provider credential setup for supported providers: Apollo, People Data Labs, Wappalyzer, Similarweb, Google Places, Hunter, ZeroBounce, and Twilio.
- [x] Define the reduced `twilio-only` launch profile so Twilio can go live while non-Twilio providers remain deferred.
- [x] Decide what to do with providers still marked `manual-config-required`: Clearbit, BuiltWith, Crunchbase, Dropcontact. Decision: keep them `deferred-contract-only` and exclude them from the `full` live provider profile until account endpoints, legal basis, and staging response contracts are approved.
- [x] Add provider probe classification for auth, permission, validation, rate-limit, retryable, and provider-down failures. Staging still must run the probes with real credentials.
- [x] Convert `apply-provider-results` output into review-required service-run artifacts rather than manual files only.
- [x] Add a backend-owned review application adapter that infers approved enrichment fields from durable service artifacts and emits application artifacts/audit ids. Direct CRM table mutation remains behind the backend-owned CRM writer follow-up.
- [x] Add regression fixtures for malformed provider payloads, stale verification, missing entity refs, duplicate CRM refs, and partial provider failures.
- [ ] Validate page-view scripts against real staging targets and confirm write paths for contacts, companies, properties, offers, and sources. Local write-path contracts are covered; real staging target execution remains.
- [x] Decide whether language page-view output needs a CRM write endpoint or should remain report-only. Decision: remain report-only until CRM owns a language profile endpoint.

## Sales Pipeline

- [ ] Validate real sales activity snapshots from CRM, chat, meetings, and notes.
- [ ] Confirm rep/territory/ownership inputs come from backend-owned CRM data, not ad hoc local fixtures.
- [x] Define how routed activities become review items, tasks, notes, activity links, or deal qualification updates.
- [x] Add backend-owned review application handling for MEDDPICC, PANT, CLOSER, routing, and task suggestion artifacts. Direct task/deal persistence remains behind the backend CRM writer follow-up.
- [x] Add tests for ambiguous entity links, missing reps, overloaded queues, stale deals, duplicate activities, and conflicting ownership.
- [ ] Confirm priority and next-action logic with the CRM team using staging examples.
- [x] Add telemetry for route count, review count, unresolved links, assignment confidence, and queue capacity.

## External API Handler

- [x] Validate provider request manifests for the initial CRM integration set.
- [x] Confirm owner scopes map to the actual credential store: user, organization, workspace/team.
- [ ] Add live read-only probe fixtures for at least one real provider before allowing production use.
- [x] Add webhook signature verification and replay-protection implementation notes to generated scaffolds.
- [x] Ensure mutating provider operations require explicit safety flags and review approval.
- [x] Connect generated integration health expectations to `/backend/integrations/health`.
- [x] Add tests for invalid base URLs, unsafe write policies, and webhook mismatch. Missing credentials and provider auth failures are covered by provider probe classification.
- [x] Decide how generated adapter scaffolds are promoted into real checked-in integration code.

## CRM Review Queue

- [x] Persist reviewer id, decision note, applied field list, application artifact refs, and audit event ids as first-class review metadata.
- [x] Group review items by CRM entity type, source entity id, service command, confidence, and severity.
- [x] Link review queue actions to concrete CRM writers for contacts, companies, properties, deals, tasks, notes, activities, and documents.
- [x] Make `approve` apply through backend-owned CRM review application handling, not direct service mutation.
- [x] Make `reject` and `request-changes` preserve enough context for follow-up service runs.
- [x] Add artifact preview UX for review items in CRM. Artifact diff remains a follow-up.
- [x] Add tests for rejected runs, request-changes history, application artifacts, and audit ids. Scoped access coverage remains in existing operator access tests.

## Backend And Worker Runtime

- [x] Confirm service-run worker enablement, batch size, retry behavior, and scheduler config for staging. Staging contract is documented in `services/App-Shell/app-shell/README.md` and `services/chat-app/chat-gateway/chat_docs/redpanda-temporal-dev-run.md`: worker disabled by default, enable with `SERVICE_RUNS_WORKER_ENABLED=true`, default poll interval `30s`, default batch size `10`, scheduler catalog entry `service-runs.dispatch`, scheduled-job wrapper retry policy `3x/30s`, and failed service-run records are manually requeued through `/backend/service-runs/:runId/retry`.
- [x] Confirm service-run creation from CRM UI always saves a valid input artifact before queueing the run.
- [x] Add operator permissions for creating service runs, retrying runs, reading artifacts, and applying review queue actions.
- [x] Add endpoint coverage for `/backend/service-runs`, `/backend/service-runs/status`, `/backend/service-runs/outcomes`, `/backend/service-runs/recent`, `/backend/artifacts`, and `/backend/crm/review-queue`.
- [x] Confirm service-run failures emit platform events with enough metadata for dashboards and alerts.
- [x] Define retention windows for input artifacts, output artifacts, provider-run artifacts, and application-result artifacts.

## CRM App Integration

- [x] Confirm `DataEnrichmentPage` creates valid data-pipeline and sales-pipeline input artifacts before queueing service runs. Wiring specific selected CRM records from all entity pages remains follow-up.
- [x] Confirm `IntegrationsPage` can create, test, manage, and improve `external-api-handler` runs from saved provider manifests.
- [x] Add loading, empty, failed, retrying, review-required, and applied UI states for service-run cards.
- [x] Add artifact preview links for JSON and Markdown outputs.
- [x] Ensure route visibility matches production scope and rollout controls.
- [x] Validate that approved enrichment/routing results appear in CRM frontend views without manual schema fixes. Local contract refreshes CRM data/document query keys from backend writer targets; staging UI evidence remains in final sign-off.

## Operations And Release

- [ ] Store live provider/API credentials in the approved secret store and document env names. Env names are documented in `apps/crm-tool/OPERATIONAL_RUNBOOK.md`, `services/crm-tool/data-pipeline/.env.example`, and `env/DEPLOYMENT_SECRET_MANIFEST.md`; live secret-store presence still needs staging/prod verification.
- [x] Add provider rate-limit and retry policy notes to the CRM operational runbook.
- [x] Add alerts for service-run failure spikes, review queue backlog, provider auth failures, and repeated application failures.
- [x] Add a staging sign-off packet for each launch workflow: input manifest, generated artifacts, live probe result, applied result, and UI screenshot or backend verification.
- [x] Keep `document-bulk` deferred until backend-backed bulk send exists.
- [x] Keep CRM persistence backend-owned until a concrete app-owned data slice is approved.

## Final Sign-Off

- [x] Local CRM service smoke tests pass.
- [ ] CRM app readiness and production quality gates pass. Local readiness and repo launch source-contract gates pass; full `quality:production` remains open because `build:ci` was terminated in this sandbox after Next compile success during Next TypeScript validation.
- [ ] CRM end-to-end script passes against a running staging stack. Deterministic local `quality:crm-e2e --skip-endpoints` passes; staging backend/shell endpoint probes remain.
- [ ] Review queue can approve and apply at least one enrichment delta end to end.
- [ ] Sales routing can create reviewable deal qualification updates from real activity data.
- [ ] External API handler can run a safe live probe with staging credentials.
- [ ] All production secrets, rollout flags, kill switches, alerts, and runbooks are documented. Local docs cover env names, rollout/kill switches, alerts, and runbooks; final sign-off still needs live secret-store verification and staging evidence packet links.
