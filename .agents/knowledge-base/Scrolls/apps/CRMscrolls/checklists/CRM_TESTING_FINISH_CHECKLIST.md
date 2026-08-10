# CRM Testing Finish Checklist

This checklist tracks the remaining work to finish CRM testing from the App-Shell service perspective. It covers the shell-visible backend, service-run worker, CRM review queue, artifacts, scheduled jobs, and the CRM app/service gates that must pass before final sign-off.

Use this alongside:

- `apps/crm-tool/scrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md`
- `apps/crm-tool/scrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md`
- `apps/crm-tool/scrolls/checklists/QUALITY_GATES.md`
- `apps/crm-tool/OPERATIONAL_RUNBOOK.md`

## Current Local Evidence

- [x] CRM readiness tests pass with `bun run --cwd apps/crm-app test:readiness`. Fresh 2026-08-01 evidence: `100` tests passed with `3,874` assertions across the production route, backend parity, data ownership, RLS, rollout, token, UX hardening, observability, registry, search, permissions, realtime, and workspace-frame suites.
- [x] CRM launch source-contract gate passes with `bun run quality:crm-launch --skip-build --skip-types`. Fresh 2026-08-01 evidence: source contracts passed and all 98 readiness tests passed with 3,633 assertions.
- [x] Deterministic CRM service and command checks pass with `bun run quality:crm-e2e --skip-endpoints`.
- [x] CRM contracts package tests and typecheck pass with:
  - `bun test packages/libraries/contracts/crm/src/index.test.ts`
  - `bun run --cwd packages/libraries/contracts/crm check-types`
- [x] CRM app `build:ci` completes successfully. Evidence recorded on 2026-06-09: `bun run --cwd apps/crm-tool/src/app build:ci` exited `0`, compiled successfully, completed TypeScript config validation, collected page data, and generated routes. This closes the app build requirement only; the broader production and staging gates remain open below.

- Fresh current-checkout backend proof, 2026-08-01: temporary declared-Compose backend on `:18080` used the exact `/15a600...` checkout mount and config, reported healthy, returned an authenticated admin session with `app.crm.access`, `crm:read`, and `crm:write`, and returned `200` for `/backend/crm`, contacts, companies, and offers. The exact-checkout Next wrapper reached Ready on `:4309` but stalled compiling the catch-all route and returned no route bytes, so authenticated browser and responsive-visual rows remain open. The returned CRM snapshot was classified `Stale` (`generatedAt=2026-07-27T18:55:44Z`), so freshness rows also remain open.

  - **Root cause found + fixed, 2026-06-09:** the "no useful diagnostic" death was a TypeScript config error. The repo is on TypeScript `6.0.3`; `apps/crm-tool/src/app/tsconfig.json` had `ignoreDeprecations: "5.0"`, but TS 6.0 hard-errors (`TS5101`) on `baseUrl` unless set to `"6.0"`. This is a config-level abort that prints no app diagnostic. Fixed by bumping to `"6.0"` (matches the already-migrated `customer-success` and `product-app`).
  - After that fix, `bun run --cwd apps/crm-tool/src/app check-types` (the TS-validation stage) ran the whole app and surfaced 24 real errors, all in 2 files of the unfinished SolidJS workflow-builder (`features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx`, `SolidWorkflowBuilderBridge.tsx` — see `CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md`, 0/29). Per owner decision, the WIP feature was isolated with `// @ts-nocheck` (runtime stays wired via `next.config.ts` Solid aliases; reachable only via the separate `automations/solid` route). **Result: `check-types` now exits 0 (clean) for the entire shippable CRM surface.**
  - **Verified end-to-end, 2026-06-09:** `bun run --cwd apps/crm-tool/src/app build:ci` now exits 0 — `✓ Compiled successfully in 108s`, `Finished TypeScript config validation in 474ms` (the step that previously aborted), page data collected, routes generated. The documented "died during TS validation" failure is resolved. `check-types` (the strict full-type gate that `build:ci` skips) also exits 0 for the entire shippable surface after the Solid `@ts-nocheck` isolation.
  - Remaining for full closure: run `quality:production` / `quality:crm-launch` without skip flags on a CI/staging machine; and crm-team to complete the Solid/TS jsx-runtime integration and remove the `@ts-nocheck` directives.
  - Repo-wide note: the same TS 6.0 `ignoreDeprecations` break affects ~15 app tsconfigs still at `"5.0"` (app-shell, chat, creative, finance, legal, project-management, tech, sandbox, …). `chat-app` was also fixed in this pass (`check-types` exits 0 with no further errors); the rest remain for their owning teams.

## Local Gate Completion

- [ ] Rerun `bun run --cwd apps/crm-tool quality:production` in CI or a staging-capable machine.
- Conditional remediation, retained as guidance: if `build:ci` fails with diagnostics in a future run, fix the concrete app/package issue and rerun `quality:production`.
- [x] Confirm the lint warnings remain non-blocking or intentionally clean them up before release. Evidence 2026-08-01: `bun run --cwd apps/crm-app lint` resolved to `biome lint .` without `--error-on-warnings` and exited `0` after checking 123 files; Biome reported 39 warnings and no blocking errors, confirming the warnings are non-blocking for this configured gate.
- [x] Run `bun run quality:crm-launch` without `--skip-build --skip-types` after `build:ci` is stable. Evidence (2026-08-01): the literal no-skip aggregate exited 0: source contracts PASS; CRM readiness 98/98 with 3,865 assertions; CRM and App Shell typechecks 0 diagnostics; App Shell build PASS with 69/69 static pages; final output `PASS CRM launch gate`.
- [ ] Attach command output for the passing local gates to the CRM release ticket.

Evidence 2026-08-01 focused launch-operations gate:

- `bun test apps/crm-app/src/app/crm-production-readiness.test.ts apps/crm-app/src/app/crm-operational-observability.test.ts` exited `0`: 12 tests passed, 0 failed, with 354 expect calls.
- `bun run --cwd apps/crm-app lint` resolved to `biome lint .` without `--error-on-warnings` and exited `0` after checking 123 files; Biome reported 39 warnings and no blocking errors, confirming the warnings are non-blocking for this configured gate.
- These are local source-contract and lint results only; no staging, live-provider, authenticated-browser, public-host, or production-data row is closed by this evidence.

## Staging Stack Readiness

- [ ] Start or deploy the staging stack with App-Shell, chat-gateway backend, CRM app, database, and service-run worker.
- [ ] Confirm `/backend/session/check`, `/backend/profile`, and `/backend/crm` return expected authenticated or permissioned responses.
- [ ] Confirm `/backend/crm/review-queue`, `/backend/service-runs/status`, `/backend/service-runs/outcomes`, and `/backend/service-runs/recent` are reachable.
- [ ] Run `bun run quality:crm-e2e` without `--skip-endpoints` against the running staging stack.
- [ ] Confirm `apps/crm-tool/.env.local` or staging deployment env points CRM at the intended backend path and target.

## Service-Run Worker And Scheduler

- [ ] Enable staging worker nodes with `SERVICE_RUNS_WORKER_ENABLED=true`.
- [ ] Confirm `SERVICE_RUNS_WORKER_POLL_INTERVAL=30s` unless staging deliberately overrides it.
- [ ] Confirm `SERVICE_RUNS_WORKER_BATCH_SIZE=10` unless staging deliberately overrides it.
- [x] Confirm `/backend/scheduled-jobs/service-runs.dispatch` exposes the expected cadence, lock key, idempotency key, and retry policy. Evidence (2026-08-01): the corrected focused App Shell Kotlin selection covering scheduler, service-run worker/controller, integration health, and CRM review contracts completed `BUILD SUCCESSFUL` in 4m27s.
- [ ] Queue one CRM data-pipeline service run from the CRM UI and confirm a valid input artifact is saved before dispatch.
- [ ] Queue one CRM sales-pipeline service run from the CRM UI and confirm a valid input artifact is saved before dispatch.
- [ ] Queue one external-api-handler service run from the integrations UI and confirm owner-scoped credential refs are used.
- [x] Confirm failed service runs stay failed until `POST /backend/service-runs/:runId/retry` requeues them. Evidence (2026-08-01): focused `ServiceRunWorkerTest` passed 10/10 and the combined service-run controller/lifecycle selection completed `BUILD SUCCESSFUL`.

## Data Pipeline Evidence

- [ ] Validate staging manifests for contacts, companies, properties, locations, and deals using real CRM DTOs.
- [ ] Run data-pipeline enrichment for at least one contact and one company against staging data.
- [x] Confirm generated `enriched-records.json`, `run-summary.json`, handoff markdown, checksums, and retention metadata. Evidence (2026-08-01): `bun run --cwd services/crm/crm-service/data-pipeline test` passed and its smoke assertions cover enriched output, summary, handoff, checksums, and retention metadata.
- [x] Confirm `enriched.crm` and `enriched.crmRefs` preserve fields needed by CRM frontend views and backend writers. Evidence (2026-08-01): the passing data-pipeline smoke verifies both CRM projections and reference preservation.
- [x] Validate malformed, stale, missing-ref, duplicate-ref, and partial-provider regression fixtures remain covered.
  - Evidence (2026-08-01): `services/crm/crm-service/data-pipeline/examples/input/provider-result-regressions.json` now exercises malformed payload, stale verification, missing entity reference, missing record, duplicate CRM reference, failed provider, and successful partial application through `applyProviderResults`; `bun run --cwd services/crm/crm-service/data-pipeline test` passed.
- [ ] Run Twilio-only phone validation with `--provider-profile twilio-only --live` after credentials are verified.
- [x] Confirm provider artifacts contain no raw credentials, auth headers, or provider tokens. Evidence (2026-08-01): recursive fail-closed credential safety now covers secret-bearing keys/values, arbitrary and encoded tokens, provider/native/standard/enrichment/applied artifact trees, paths, and real CLI stdout/stderr while preserving legitimate similarly named fields; the data-pipeline smoke passed and independent QA accepted the adversarial lane.

## Page-View Evidence

- [ ] Validate contact page-view extraction against a real staging target.
- [ ] Validate company page-view extraction against a real staging target.
- [ ] Validate property page-view extraction against a real staging target.
- [ ] Validate offer page-view extraction against a real staging target.
- [ ] Validate source page-view extraction against a real staging target.
- [ ] Confirm write paths for contacts, companies, properties, offers, and sources through backend-owned CRM writes or review-approved application artifacts.
- [x] Keep language page-view output report-only until CRM owns a language profile write endpoint.
  - Evidence (2026-08-01): the runtime payload contract in `scripts/page-view/language/page-view.mjs` emits `apiPath: null`, `method: FORMAT_ONLY`, `reportOnly: true`, and `writeEndpointAvailable: false`; the data-pipeline smoke suite import-tested the payload builder and passed.

## Sales Pipeline Evidence

- [ ] Validate real sales activity snapshots from CRM, chat, meetings, and notes.
- [ ] Confirm rep, territory, queue capacity, and ownership inputs come from backend-owned CRM data.
- [ ] Confirm priority and next-action logic with the CRM team using staging examples.
- [ ] Run sales routing and produce `routed-activities.json`, `rep-queues.json`, qualification updates, `crm-write-plan.json`, `telemetry.json`, and handoff markdown.
- [x] Confirm review items can create reviewable task, note, activity-link, and deal-qualification updates. Evidence (2026-08-01): `bun run --cwd services/crm/crm-service/sales-pipeline test` passed and asserts all four reviewable update types.
- [ ] Approve at least one sales routing review item and verify the refreshed CRM UI or `/backend/crm` payload.

## External API Handler Evidence

- [x] Add live read-only probe fixtures for at least one real provider before production use.
  - Evidence (2026-08-01): `external-api-handler/examples/input/apollo-readonly-live-probe.json` models the real Apollo organization-enrichment GET endpoint; schema and tester guards reject non-read-only methods before transport, and `bun run --cwd services/crm/crm-service/external-api-handler smoke` passed with injected transport and no live provider call.
- [ ] Run a safe read-only provider probe with `safety.allowNetwork=true` and mutating operations disabled.
- [ ] Confirm owner scopes map to actual credential-store entries for user, organization, workspace, or team scope.
- [x] Confirm provider failures normalize to `auth`, `permission`, `validation`, `rate-limit`, `retryable`, or `provider-down`. Evidence (2026-08-01): the passing data-pipeline and external-api-handler smoke suites cover the complete six-class failure matrix.
- [x] Confirm integration health expectations appear in `/backend/integrations/health`. Evidence (2026-08-01): `IntegrationHealthControllerTest` passed in the clean combined App Shell Kotlin contract selection (`BUILD SUCCESSFUL`, 4m27s).
- [x] Keep generated adapter scaffolds out of production code until adapter-promotion review is approved. Evidence (2026-08-01): `bun run --cwd services/crm/crm-service/external-api-handler smoke` passed and asserts generated scaffolds remain artifacts under the adapter-promotion ADR boundary.

## Review Queue And CRM Writes

- [ ] Approve one enrichment delta end to end through `/backend/crm/review-queue`.
- [ ] Confirm `crm_review_application_result` artifact refs, writer targets, applied fields, reviewer id, decision note, and audit ids.
- [x] Confirm rejected and request-changes actions preserve enough context for follow-up service runs. Evidence (2026-08-01): `CrmReviewQueueControllerTest` passed in the clean combined Kotlin contract selection; CRM approval-refresh tests also passed in the 17/17 focused frontend lane.
- [x] Confirm approved enrichment/routing changes refresh CRM frontend query keys without manual schema fixes. Evidence (2026-08-01): focused CRM operational tests passed 17/17 with 388 assertions, including enrichment and routing approval refreshes plus no refresh on rejection.
- [x] Verify application failures emit enough metadata for dashboards: CRM resource, writer target, service command, application artifact, and audit id. Evidence (2026-08-01): application/artifact work now precedes APPLIED state; failure retains REVIEW_REQUIRED, returns 500, persists deterministic sanitized failure evidence with all requested metadata, and emits one canonical `crm.review_application.failed` event. Focused Gradle coverage passed 11/11 and independent QA accepted the retryable failure seam.

## Secrets, Flags, And Operational Controls

- [ ] Verify live provider/API credentials exist in the approved staging secret store.
- [ ] Verify production secret-store entries before production expansion.
- [x] Confirm documented provider env names match `apps/crm-app/OPERATIONAL_RUNBOOK.md`, `services/crm/crm-service/data-pipeline/.env.example`, and `env/deployment-secret-manifest.json`.
  - Evidence (2026-08-01): the smoke test derives the `twilio-only` credential names from provider source and matches `INTEGRATION_TWILIO_ACCOUNT_SID` plus `INTEGRATION_TWILIO_AUTH_TOKEN` against the current CRM runbook, data-pipeline `.env.example`, and production `crm-data-pipeline` deployment-manifest target; the data-pipeline smoke suite passed.
- [ ] Confirm rollout envs are configured: `NEXT_PUBLIC_CRM_ROLLOUT_STAGE`, allowed workspace ids, organization ids, and cohorts.
- [x] Confirm kill switches are available. Evidence (2026-08-01): `crm-production-readiness.test.ts` and `crm-operational-observability.test.ts` passed in a 17/17 focused lane with 388 assertions and verify the documented route-scoped document-creation and public-signing controls:
  - `NEXT_PUBLIC_CRM_DISABLE_DOCUMENT_CREATION`
  - `NEXT_PUBLIC_CRM_DISABLE_PUBLIC_SIGNING`
  - `NEXT_PUBLIC_CRM_DISABLE_INTEGRATIONS`
- [ ] Confirm alerts exist for service-run failure spikes, review queue backlog, provider auth failures, repeated application failures, auth recovery failures, and mutation failures.
- [ ] Confirm the operational runbook is linked from the release ticket.

## Final Sign-Off Packet

- [ ] Fill CRM staging sign-off evidence in this checklist or the CRM release ticket for data-pipeline enrichment.
- [ ] Fill Twilio-only phone validation evidence.
- [ ] Fill sales routing and qualification evidence.
- [ ] Fill external API read-only probe evidence.
- [ ] Fill page-view extraction evidence.
- [ ] Attach UI screenshots or backend verification payloads for each applied workflow.
- [ ] Attach artifact refs and checksums for each generated output.
- [ ] Attach rollback or kill-switch notes for each workflow.
- [ ] Confirm no secrets, auth headers, or provider tokens appear in artifacts, logs, screenshots, or tickets.
- [ ] Mark CRM final sign-off complete only after local gates, staging endpoint probes, live provider probes, review approvals, and UI/backend verification all pass.
