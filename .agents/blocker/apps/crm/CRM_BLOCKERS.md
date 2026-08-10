# Crm — Human Blockers (app)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `apps/crm-app`
Reference doc: [app-shell human blockers](../app-shell/HUMAN_SHELL_BLOCKERS.md) — the hand-curated model for this format

Open rows from this surface's checklists that look like they need a **human**:
a decision, an external credential, provider billing, a deployed host, or manual
evidence. No agent closes these regardless of fleet size.

> **First-pass extraction — needs an owner review.** These rows were matched by
> keyword, then filtered for the known false-positive shapes. The App Shell
> audit found ~40% of *raw* keyword hits were not real blockers — but that was
> measured before filtering, and the dominant shapes it found (verification
> narrative, styling debt) are now stripped upfront. So **treat ~40% as an
> app-shell-derived upper bound, not a per-surface measurement** — the residual
> rate here is likely lower, and over-pruning would discard real blockers.
> **This doc owns no rows** — close each one in the source checklist cited
> beside it.

| | Count |
| --- | ---: |
| Needs a human / credential / provider | 84 |
| Needs a deployed or public host | 102 |
| **Total candidate blockers** | **186** |
| Checklists scanned | 47 |

## Needs a human, credential, or provider (84)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] 7. Inbound intake: map Mailgun inbound (`/backend/mailgun/webhooks/inbound`) / upload to invoice events (vendor invoice / payment reply).
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-customer-invoicing-checklist.md:28`</sub>
- [ ] Close `PRODUCTION_LAUNCH_CHECKLIST.md` rows for payment provider decision, checkout callbacks, onboarding, production env/DNS/TLS/session settings, live write proof, and observability/runbook evidence.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM.final.md:235`</sub>
- [ ] Execute at least one credentialed contact-enrichment provider path in staging and prove the backend write plus CRM UI render.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM.final.md:259`</sub>
- [ ] Prove conversation-tree import, dry-run, publish, optimizer review, and rollback against backend HTTP, browser UI, direct DB, and provider lanes.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM.final.md:262`</sub>
- [ ] Build out customer invoicing from persistence through provider webhook reconciliation and CRM UI/email proof.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM.final.md:263`</sub>
- [ ] At least one contact enrichment result is written through the backend/provider path.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md:21`</sub>
- [ ] Pilot email verification on 100-250 Batch A records in staging using a deferred provider only after credentials and compliance approval.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md:95`</sub>
- [ ] Store provider outputs in `crm_contact_enrichment_results`; verify CRM UI renders enrichment entries on contact detail pages.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md:100`</sub>
- [ ] Promote only verified normalized fields and record provider provenance.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md:105`</sub>
- [ ] Pilot person/profile enrichment only after company dedupe and provider approval.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md:116`</sub>
- [ ] Live-send proof: provider confirms delivery or records failure.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_CHECKLIST_2026-06-30.md:368`</sub>
- [ ] Production provider evidence exists for email/SMS/storage, including delivery failure handling and vendor data-processing terms.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md:47`</sub>
- [ ] Add notification tests for provider success, provider failure, retry, bounce, suppression, and partial delivery.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md:196`</sub>
- [ ] Verify provider configuration in production-like runtime without exposing credentials in logs or artifacts.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md:199`</sub>
- [ ] Add `bun run security:secrets` or equivalent proof after touching configs, provider integration, or audit exports.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md:223`</sub>
- [ ] Confirm vendor DPAs/security terms for Mailgun, Twilio, object storage, analytics, monitoring, and any identity-verification provider.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md:239`</sub>
- [ ] Runtime proof captures authenticated CRM sender flow from `/crm/documents`, public signer flow from `/sign/session/:token`, backend API responses, database rows, provider delivery evidence, and final export readback.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md:289`</sub>
- [ ] 2026-08-01 CRM signing diagnostics redaction backend targeted test lane remains open: source coverage was added in `CrmDocumentDeliveryServiceTest` for redacting failed provider email/signing-link details, but the focused `./gradlew :test --project-cache-dir /tmp/chat-gateway-gradle-project-cache-20260801 --tests "chat.gateway.documents.CrmDocumentDeliveryServiceTest.a failed send is recorded as a failed delivery without blocking other recipients" ... --no-daemon` reached root `:kspKotlin`, stayed silent, and was interrupted before selected test execution.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md:403`</sub>
- [ ] 2026-07-31 secret hygiene proof remains open: `bun run security:secrets` fails on pre-existing vendored archive references under `.agents/models/claude/skills-vendored-archive/firebase-apk-scanner/references/vulnerabilities.md` lines 22, 596, and 742; rechecked after the asset scoped-download authorization tranche, with no new signing, asset, credential, or token secrets added in the signing compliance tranches.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md:432`</sub>
- [ ] Phase F: security/privacy controls, retention/legal-hold runbooks, and provider evidence.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md:444`</sub>
- [ ] Provider delivery evidence with sensitive data redacted.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md:457`</sub>
- [ ] Re-run this checklist for any change to legal text, merge fields, pricing clauses, signer roles, routing order, authentication policy, retention handling, or processor use.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_TEMPLATE_COMPLIANCE_REVIEW_CHECKLIST_2026-07-31.md:15`</sub>
- [ ] If EU/UK advanced or qualified signatures are needed, the template is routed to an approved provider path instead of the in-house signer.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_TEMPLATE_COMPLIANCE_REVIEW_CHECKLIST_2026-07-31.md:39`</sub>
- [ ] Pricing, term length, renewal, cancellation, liability, governing law, and payment clauses are reviewed.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_TEMPLATE_COMPLIANCE_REVIEW_CHECKLIST_2026-07-31.md:47`</sub>
- [ ] Risk tier is selected: low, standard, elevated, or provider-required.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_TEMPLATE_COMPLIANCE_REVIEW_CHECKLIST_2026-07-31.md:64`</sub>
- [ ] Email OTP, SMS OTP, access code, SSO, or identity-verification provider evidence is required when the risk tier calls for it.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_TEMPLATE_COMPLIANCE_REVIEW_CHECKLIST_2026-07-31.md:67`</sub>
- [ ] Final artifact format is selected: immutable HTML plus audit certificate, PDF/A, or provider-backed signed PDF.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_TEMPLATE_COMPLIANCE_REVIEW_CHECKLIST_2026-07-31.md:74`</sub>
- [ ] Vendor DPA/security-term evidence is attached for each processor used by this template.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_TEMPLATE_COMPLIANCE_REVIEW_CHECKLIST_2026-07-31.md:88`</sub>
- [ ] Pricing clauses changed.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_TEMPLATE_COMPLIANCE_REVIEW_CHECKLIST_2026-07-31.md:128`</sub>
- [ ] Processor/vendor path changed.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_TEMPLATE_COMPLIANCE_REVIEW_CHECKLIST_2026-07-31.md:133`</sub>
- [ ] **L** Connect CRM offer payment-link creation to a provider-backed checkout URL generator (arbitrary offers); pick + document production provider, product IDs, webhook secrets, callback URLs. `PLC, RDY`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:179`</sub>
- [ ] **M** Verify paid/failed provider callbacks update payment-link status, order state, billing records, invoices; webhook idempotency/replay evidence; outbound webhooks + dead-letter handling. `PLC, RDY`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:180`</sub>
- [ ] **M** [V] Browser E2E: pricing → cart/checkout → provider handoff → success → onboarding; auth redirects preserve `returnTo` through cart/payment. `PLC, RDY`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:181`</sub>
- [ ] **M** Emit + alert on `crm.operational.alert` for: auth recovery, degraded workspace, document/signing failure, provider-auth failure, review-application failure, repeated mutation failure, checkout/webhook/order/onboarding anomalies. `NWB, PLC, RDY, TEST`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:195`</sub>
- [ ] **S** Set prod `PUBLIC_APP_ORIGIN`, `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_BACKEND_ORIGIN`, `INTERNAL_API_BASE_URL`; `SESSION_COOKIE_SECURE=true`, cookie domain/SameSite, CSRF + CORS origins; DNS/TLS/reverse-proxy/health checks. `PLC, RDY`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:204`</sub>
- [ ] **S** Remove example domains + sandbox provider values from production secret material; verify prod secret-store entries; env names match `OPERATIONAL_RUNBOOK.md` / `data-pipeline/.env.example` / `DEPLOYMENT_SECRET_MANIFEST.md`. `PLC, TEST`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:205`</sub>
- [ ] **L** Connect triggers to live CRM events beyond `contact_created`: contact updated, tag/list/segment changes, form submitted, email/SMS events, purchase/cart, page visit, schedule/date, API, webhook received. `WBF, WBC`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:245`</sub>
- [ ] **M** Runtime safety: suppression/consent/unsubscribe/deliverability checks before live sends; idempotency keys for event-triggered runs; retry + failure classification + dead-letter; audit metadata (trigger event id, source artifact, actor, version id, target id, provider ids). `WBF`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:247`</sub>
- [ ] **M** [V] Payment-links create/edit/status via backend write (no placeholder checkout URLs); sending-domain create/verify/status/DNS instructions + provider failure handling. `NWB, SR`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:276`</sub>
- [ ] **M** Sales cold outreach builds from live CRM contacts with an explicit send/review/provider boundary (not a preview-only plan). `NWB, SR`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:277`</sub>
- [ ] **M** Prove current `twilio-only` provider profile (staging auth + phone lookup); keep Apollo / PDL / Wappalyzer / Similarweb / Google Places / Hunter / ZeroBounce hidden/deferred **or** complete full profile w/ creds + proof. `NWB, SR`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:283`</sub>
- [ ] **M** Provider failure classes normalize to `auth`/`permission`/`validation`/`rate-limit`/`retryable`/`provider-down` and map to user- + alert-visible states; integration health in `/backend/integrations/health`; owner scopes map to real credential-store entries. `NWB, TEST`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:284`</sub>
- [ ] **S** Keep generated adapter scaffolds out of production until adapter-promotion review; safe read-only provider probe (`safety.allowNetwork=true`, mutations disabled). `TEST`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:286`</sub>
- [ ] **M** Activate People Data Labs (+ Clearbit/Coresignal/Crunchbase) for real API runs; run a real external-provider batch; promote only verified normalized fields with provider provenance. `COEN, CEN`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:291`</sub>
- [ ] **M** Resolve remaining company website gaps: 233 BestPros without public links, directory-only solar rows, BestCompany solar rows — via external provider or search workflow. `COEN`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:292`</sub>
- [ ] **M** [V] Contact enrichment: real Twilio Lookup staging probe on a phone sample; store outputs in `crm_contact_enrichment_results`; CRM contact-detail UI renders enrichment entries against live backend; pilot email verification on 100-250 records (deferred provider, post-compliance). `CEN, TEST`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:293`</sub>
- [ ] **M** Integration health cards (recent syncs/errors/creds/owner scopes); provider-specific setup helpers; import mapping previews with sample transformed rows; duplicate-merge suggestions with conflict highlighting; webhook/event timelines; service-run progress visualization; rollback previews. `UX2`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:387`</sub>
- [ ] CRM is not production-sell-ready until production provider, payment, DB, env, onboarding, browser, accessibility, and observability proof in `PRODUCTION_LAUNCH_CHECKLIST.md` is complete.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md:17`</sub>
- [ ] Pick and document the production payment provider, product IDs, webhook secrets, and callback URLs.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md:54`</sub>
- [ ] Connect arbitrary CRM offer payment-link creation to provider-backed checkout URL generation.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md:55`</sub>
- [ ] Verify paid/failed provider callbacks update CRM payment-link status, order state, billing records, and invoices.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md:56`</sub>
- [ ] Run browser E2E for pricing -> cart/checkout -> provider handoff -> success -> onboarding.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md:60`</sub>
- [ ] Set production CRM/app-shell URL env, cookie security, CSRF origins, CORS origins, DNS, TLS, reverse proxy, and health checks.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md:63`</sub>
- [ ] Alert on checkout failures, webhook failures, order anomalies, onboarding failures, CRM mutation failures, provider auth failures, and review-queue application failures.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md:64`</sub>
- [ ] Queue one external-api-handler service run from the integrations UI and confirm owner-scoped credential refs are used.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:52`</sub>
- [ ] Validate malformed, stale, missing-ref, duplicate-ref, and partial-provider regression fixtures remain covered.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:61`</sub>
- [ ] Run Twilio-only phone validation with `--provider-profile twilio-only --live` after credentials are verified.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:62`</sub>
- [ ] Confirm provider artifacts contain no raw credentials, auth headers, or provider tokens.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:63`</sub>
- [ ] Add live read-only probe fixtures for at least one real provider before production use.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:86`</sub>
- [ ] Run a safe read-only provider probe with `safety.allowNetwork=true` and mutating operations disabled.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:87`</sub>
- [ ] Confirm owner scopes map to actual credential-store entries for user, organization, workspace, or team scope.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:88`</sub>
- [ ] Confirm provider failures normalize to `auth`, `permission`, `validation`, `rate-limit`, `retryable`, or `provider-down`.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:89`</sub>
- [ ] Confirm approved enrichment/routing changes refresh CRM frontend query keys without manual schema fixes.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:98`</sub>
- [ ] Verify live provider/API credentials exist in the approved staging secret store.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:103`</sub>
- [ ] Verify production secret-store entries before production expansion.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:104`</sub>
- [ ] Confirm documented provider env names match `apps/crm-tool/OPERATIONAL_RUNBOOK.md`, `services/crm/data-pipeline/.env.example`, and `env/DEPLOYMENT_SECRET_MANIFEST.md`.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:105`</sub>
- [ ] Confirm alerts exist for service-run failure spikes, review queue backlog, provider auth failures, repeated application failures, auth recovery failures, and mutation failures.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:111`</sub>
- [ ] Confirm no secrets, auth headers, or provider tokens appear in artifacts, logs, screenshots, or tickets.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:124`</sub>
- [ ] Mark CRM final sign-off complete only after local gates, staging endpoint probes, live provider probes, review approvals, and UI/backend verification all pass.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:125`</sub>
- [ ] Add browser E2E coverage for pricing -> cart/checkout -> provider handoff -> success -> onboarding.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:18`</sub>
- [ ] Connect CRM payment-link creation to a provider-backed checkout URL generator for arbitrary CRM offers.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:26`</sub>
- [ ] Verify paid/failed provider callbacks update CRM payment-link status, order state, and billing records.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:27`</sub>
- [ ] Pick and document the production launch provider, product IDs, webhook secrets, and dashboard callback URLs.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:41`</sub>
- [ ] Verify provider environments are production, not sandbox, for the launch deployment.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:42`</sub>
- [ ] Add webhook idempotency/replay evidence for the selected launch provider.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:43`</sub>
- [ ] Verify order paid/failed webhooks update organization billing state and invoices.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:44`</sub>
- [ ] Set `SESSION_COOKIE_SECURE=true`, cookie domain, SameSite policy, CSRF origins, and allowed CORS origins for the production URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:68`</sub>
- [ ] Configure DNS, TLS, reverse proxy, and health checks for the public CRM/app-shell URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:69`</sub>
- [ ] Remove example domains and sandbox provider values from production secret material.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:70`</sub>
- [ ] Add provider-specific setup helpers where integrations fail frequently.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/p2-interesting-to-have-checklist.md:69`</sub>
- [ ] [P0][test] Cover capacity conflicts, specialty ties, unavailable users, cross-tenant denial, and manual override.
      <sub>`.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md:473`</sub>
- [ ] Complete a manual keyboard pass: tab order, stage movement, sheet close, focus restore, deal navigation, filters, and retry actions.
      <sub>`.agents/Scrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md:173`</sub>
- [ ] [P2][test] Cover missing inputs, stale inputs, fallback scoring, manual override separation, and copy/metadata display.
      <sub>`.agents/Scrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md:237`</sub>
- [ ] Leave any credential-, environment-, deployment-, or human-signoff-dependent item open with a blocker and next action.
      <sub>`.agents/Scrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md:302`</sub>

## Needs a deployed or public host (102)

Cannot be proven from local code — needs a real deployment.

- [ ] Add parity tests (canvas render + save round-trip) BEFORE touching the renderer — `WorkflowBuilder.tsx` is ~production and large
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-builders-workflows-checklist-2026-07-10.md:10`</sub>
- [ ] Remove compatibility routes after production telemetry proves the threshold.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-page-ownership-review-2026-07-16.md:47`</sub>
- [ ] Run the staging-capable release gate set from `CRM_TESTING_FINISH_CHECKLIST.md`: `quality:production`/`build:ci`, authenticated `/backend/crm*`, review queue, service-run dispatch, and staging DTO validation.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM.final.md:234`</sub>
- [ ] Complete the shared workflow-contract mapping before changing the large production workflow renderer.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM.final.md:261`</sub>
- [ ] Retire CRM compatibility routes only after production telemetry and owner acceptance are recorded.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM.final.md:265`</sub>
- [ ] Current `twilio-only` staging proof includes a real Twilio auth probe and phone lookup artifact.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md:20`</sub>
- [ ] Run Twilio Lookup staging proof against a small phone-validation sample from the 2,292 phone candidates.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md:90`</sub>
- [ ] Approved optimizer changes publish a new automation version with rollback proof.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_CHECKLIST_2026-06-30.md:65`</sub>
- [ ] Add canary or A/B rollout control.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_CHECKLIST_2026-06-30.md:263`</sub>
- [ ] Prove rollback.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_CHECKLIST_2026-06-30.md:292`</sub>
- [ ] Optimizer proof: suggestion artifact, review item, approved apply, new version, rollback path.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_CHECKLIST_2026-06-30.md:369`</sub>
- [ ] Legal/compliance signs off the jurisdiction and document-type matrix before production claims say "compliant".
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md:38`</sub>
- [ ] Release decision with named approvers and open waivers, if any.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md:460`</sub>
- [ ] **M** Prevent mock/lab-seed content from ever rendering as production data (prod does not use seed/offline fallback unless an explicit lab flag is set). `UX0, NWB, LRD`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:123`</sub>
- [ ] **S** Remove duplicate/confusing primary-nav paths; keep legacy admin routes out of primary nav unless needed daily; hide deferred routes from production users unless the extended-surface flag is intentionally on. `UX0, SR, NWB`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:157`</sub>
- [ ] **M** Verify signup creates default org + workspace; onboarding lands CRM buyers in the CRM workspace; transactional email / verification / password reset / MFA in production. `PLC, RDY`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:182`</sub>
- [ ] **S** Define rollout-stage envs + evidence (internal / cohort / full): `NEXT_PUBLIC_CRM_ROLLOUT_STAGE`, allowed workspace/org ids, cohorts; document rollback steps per subsystem. `NWB, TEST, PLC`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:197`</sub>
- [ ] **M** Apply CRM core/document/enrichment/payment-link migrations to production-like Postgres; `bun run db:crm:smoke`; `/backend/crm` serves live Postgres with seed/offline disabled. `PLC, RDY`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:203`</sub>
- [ ] **S** [V] `bun run --cwd apps/crm-tool quality:production` / `build:ci` passes in CI or a staging-capable machine (local sandbox dies in Next TS validation). `TEST`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:214`</sub>
- [ ] **S** Optimistic state only where backend confirm + rollback exist; copy-to-clipboard for email/phone/URL/IDs/record links; export only after permission + lineage are clear. `UX1`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:238`</sub>
- [ ] **S** [V] Finish `/crm/contacts/v2` smart-lists: run `crm-route-manifest`/`crm-entity-registry`/`CrmWorkspaceSavedViewRepository` tests on a proper env; render + a date filter changes the count; deploy backend so `/backend/crm/saved-views` is live. `SL`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:239`</sub>
- [ ] **M** [V] Browser-prove `/crm/automations`: create blank + from template, duplicate, edit name/trigger/step, schema-backed step config validates/saves/reloads, required-field validation, search/filter/toggle, active↔paused with rollback, delete, lifecycle panel (versions/runs/dry-run), restore; desktop + mobile. `WBF, WBC`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:248`</sub>
- [ ] **M** Reconcile Solid builder (pass `check-types` w/o suppressions, add tests, share step catalog/schema/save-normalization with React builder) **or** remove/hide from production nav. `WBF`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:249`</sub>
- [ ] **M** [V] Service-run staging proof: enable worker (`SERVICE_RUNS_WORKER_ENABLED=true`), validate DTO manifests, data-pipeline enrichment artifacts (`enriched-records.json`, `run-summary.json`, checksums, retention); sales routing artifacts + review-item application; page-view extraction per entity; failed runs stay failed until retry. `TEST`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:294`</sub>
- [ ] **M** Editor polish: tabs (details/type/options/validation/visibility/preview/publish) + segmented controls; complete empty/loading/error/read-only/permission-denied/stale states; conflict handling when a definition changes mid-edit; full change summaries before publish; rollback guidance. `CFB`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:300`</sub>
- [ ] **S** "Related pages" links on detail screens; route-level badges (setup-required, read-only, beta, deferred); make deferred/extended surfaces discoverable without looking production-ready; route-coverage report comparing nav vs palette vs route defs. `UX1`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:337`</sub>
- [ ] **L** Optimizer: build input artifacts from campaign outcomes; score every node + edge; generate candidate changes as review items; gate all changes on approval; publish approved changes as a new automation version; canary/A-B rollout; internal-contact live rehearsal; enable one live channel at a time; monitor safety thresholds; auto-pause risky trees; prove rollback. `CTO`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:379`</sub>
- [ ] **S** [V] Proof set: backend `/backend/crm/automations` CRUD/publish/dry-run/execute/runs; DB rows (`crm_automations`, `_versions`, `_runs`, import-lineage); browser (`/crm/automations`, `/crm/chat-optimizer`); runtime trigger; live-send confirm; optimizer suggestion→approve→version→rollback. `CTO`
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md:380`</sub>
- [ ] Apply CRM migrations to production-like Postgres and run `bun run db:crm:smoke`.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md:57`</sub>
- [ ] Verify production signup creates default organization/workspace access and lands CRM buyers in the CRM workspace.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md:61`</sub>
- [ ] Verify production transactional email, email verification, password reset, and MFA paths.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md:62`</sub>
- [ ] Promote content/enablement surfaces into production when ready: decks, lead magnets, scripts/training, cold outreach, and sales resources.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md:84`</sub>
- [ ] Rerun `bun run --cwd apps/crm-tool quality:production` in CI or a staging-capable machine.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:30`</sub>
- [ ] Confirm the lint warnings remain non-blocking or intentionally clean them up before release.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:32`</sub>
- [ ] Attach command output for the passing local gates to the CRM release ticket.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:34`</sub>
- [ ] Start or deploy the staging stack with App-Shell, chat-gateway backend, CRM app, database, and service-run worker.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:38`</sub>
- [ ] Run `bun run quality:crm-e2e` without `--skip-endpoints` against the running staging stack.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:41`</sub>
- [ ] Confirm `apps/crm-tool/.env.local` or staging deployment env points CRM at the intended backend path and target.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:42`</sub>
- [ ] Enable staging worker nodes with `SERVICE_RUNS_WORKER_ENABLED=true`.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:46`</sub>
- [ ] Confirm `SERVICE_RUNS_WORKER_POLL_INTERVAL=30s` unless staging deliberately overrides it.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:47`</sub>
- [ ] Confirm `SERVICE_RUNS_WORKER_BATCH_SIZE=10` unless staging deliberately overrides it.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:48`</sub>
- [ ] Validate staging manifests for contacts, companies, properties, locations, and deals using real CRM DTOs.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:57`</sub>
- [ ] Run data-pipeline enrichment for at least one contact and one company against staging data.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:58`</sub>
- [ ] Validate contact page-view extraction against a real staging target.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:67`</sub>
- [ ] Validate company page-view extraction against a real staging target.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:68`</sub>
- [ ] Validate property page-view extraction against a real staging target.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:69`</sub>
- [ ] Validate offer page-view extraction against a real staging target.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:70`</sub>
- [ ] Validate source page-view extraction against a real staging target.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:71`</sub>
- [ ] Confirm priority and next-action logic with the CRM team using staging examples.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:79`</sub>
- [ ] Keep generated adapter scaffolds out of production code until adapter-promotion review is approved.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:91`</sub>
- [ ] Confirm the operational runbook is linked from the release ticket.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:112`</sub>
- [ ] Fill CRM staging sign-off evidence in this checklist or the CRM release ticket for data-pipeline enrichment.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:116`</sub>
- [ ] Attach rollback or kill-switch notes for each workflow.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md:123`</sub>
- [ ] Dry-run/test-run mode exists before production activation.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md:204`</sub>
- [ ] Builder UX is production-polished.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md:251`</sub>
- [ ] Verify production auth redirects preserve `returnTo` through cart/payment steps.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:19`</sub>
- [ ] Verify signup creates a default organization and workspace in the production backend.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:53`</sub>
- [ ] Verify transactional email, email verification, password reset, and MFA paths in production.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:55`</sub>
- [ ] Apply CRM core/document/enrichment/payment-link migrations to the production Postgres database.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:59`</sub>
- [ ] Run `bun run db:crm:smoke` against the production-like database.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:60`</sub>
- [ ] Verify `/backend/crm` serves live Postgres data with seed/offline fallback disabled in production.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:61`</sub>
- [ ] Set production `PUBLIC_APP_ORIGIN`, `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_BACKEND_ORIGIN`, and `INTERNAL_API_BASE_URL`.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:67`</sub>
- [ ] FOLLOW-UP (qa-verifier): compile + run new backend test `CrmWorkspaceSavedViewRepositoryTest` on warm dep cache; deploy backend so `/backend/crm/saved-views` is live
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/contacts-v2-smart-lists-checklist-2026-06-25.md:48`</sub>
- [ ] Deploy without replacing a healthy artifact with an unproven candidate.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/crm-contacts-leadcaravan-integration-design-checklist-2026-07-21.md:220`</sub>
- [ ] Confirm a new controlled Lead Caravan contact appears in the deployed Contacts page.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/crm-contacts-leadcaravan-integration-design-checklist-2026-07-21.md:223`</sub>
- [ ] Confirm the team can identify source, intent, qualification, owner, and next action from the deployed page.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/crm-contacts-leadcaravan-integration-design-checklist-2026-07-21.md:224`</sub>
- [ ] Record rollback instructions and the deployed artifact provenance.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/crm-contacts-leadcaravan-integration-design-checklist-2026-07-21.md:225`</sub>
- [ ] Source, tests, browser, backend, database, and deployed proof are all recorded.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/crm-contacts-leadcaravan-integration-design-checklist-2026-07-21.md:237`</sub>
- [ ] Add rollback or restore guidance for accidental deprecation/type changes.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/crm-custom-fields-ui-builder-checklist-2026-06-18.md:167`</sub>
- [ ] Open: backend source exists, full KSP-included compile previously passed, earlier backend custom-property tests passed, and rollback database smoke passed. After adding the currency backend allow-list entry, the focused backend rerun is blocked by unrelated Gradle/KSP/generated-output and customer-success test-compile failures, and authenticated runtime proof has not yet exercised `/backend/crm/custom-properties` over HTTP because the local backend did not bind `8080` during the bounded Docker attempt.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/crm-custom-fields-ui-builder-checklist-2026-06-18.md:266`</sub>
- [ ] Run authenticated backend/data proof before marking the loading experience production-ready.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/crm-loading-experience-fix-checklist.md:120`</sub>
- [ ] All verification gates above have dated evidence in this checklist or the production launch checklist.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/crm-loading-experience-fix-checklist.md:146`</sub>
- [ ] Make deferred/extended surfaces discoverable without making them look production-ready.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/p1-nice-to-have-checklist.md:33`</sub>
- [ ] Add optimistic state only where backend confirmation and rollback are implemented.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/p1-nice-to-have-checklist.md:46`</sub>
- [ ] Add rollback previews where backend support exists.
      <sub>`.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/p2-interesting-to-have-checklist.md:74`</sub>
- [ ] Phase 2 gate: 25/50 row server-backed queue is production-ready without Account Play data.
      <sub>`.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md:362`</sub>
- [ ] [P0][release] Apply migrations in the approved environment with pre/post counts.
      <sub>`.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md:574`</sub>
- [ ] [P0][release] Run bounded backfills and review collision/unresolved artifacts.
      <sub>`.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md:575`</sub>
- [ ] [P0][release] Enable server-backed queue flag for an internal cohort.
      <sub>`.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md:576`</sub>
- [ ] [P0][release] Enable Account Play/committee/MEDDPICC flags for an internal cohort.
      <sub>`.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md:577`</sub>
- [ ] [P0][release] Verify telemetry, error rates, authorization failures, queue latency, and data drift.
      <sub>`.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md:578`</sub>
- [ ] [P0][release] Exercise rollback/fallback without losing explicit relationships or evidence.
      <sub>`.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md:579`</sub>
- [ ] [P0][release] Expand rollout only after observation criteria pass.
      <sub>`.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md:580`</sub>
- [ ] [P0][retirement] Retire the old preview only after desktop/mobile/browser parity and rollback proof.
      <sub>`.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md:585`</sub>
- [ ] Run CRM `check-types`, `lint`, `test:production`, and `build:ci`.
      <sub>`.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md:595`</sub>
- [ ] Capture deployed release provenance and rollback readiness separately from local proof.
      <sub>`.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md:602`</sub>
- [ ] Phase 6 gate: rollout meets success measures with no unresolved security, tenant, data-loss, performance, or rollback blocker.
      <sub>`.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md:603`</sub>
- [ ] Deployed/public and rollback proof is attached if rollout is in scope.
      <sub>`.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md:653`</sub>
- [ ] Publish an isolated contacts-page commit and open a production PR.
      <sub>`.agents/Scrolls/checklists/crm-contacts-page-ux-review-2026-07-16.md:44`</sub>
- [ ] Merge through the gated release train and verify `https://app.leadcaravan.com/crm/contacts` after promotion.
      <sub>`.agents/Scrolls/checklists/crm-contacts-page-ux-review-2026-07-16.md:46`</sub>
- [ ] Remove compatibility routes only after the telemetry threshold is proven in production.
      <sub>`.agents/Scrolls/checklists/crm-deferred-route-disposition-execution-2026-07-16.md:27`</sub>
- [ ] Define route telemetry, operational alerts, rollout cohort, and rollback trigger.
      <sub>`.agents/Scrolls/checklists/crm-deferred-route-disposition-execution-2026-07-16.md:41`</sub>
- [ ] Confirm the production React builder, route exposure, and tenant-scoped frontend API use the canonical automation contract without demo fallback.
      <sub>`.agents/Scrolls/checklists/crm-deferred-route-disposition-execution-2026-07-16.md:142`</sub>
- [ ] Record route/runtime telemetry, alert and rollback triggers, then promote the route only when every production proof lane is green.
      <sub>`.agents/Scrolls/checklists/crm-deferred-route-disposition-execution-2026-07-16.md:149`</sub>
- [ ] [P1][test] Cover loading, stale-data, partial query failure, retry, filtered zero, true zero, read-only, permission-disabled, mutation progress, success, and rollback.
      <sub>`.agents/Scrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md:150`</sub>
- [ ] Run route-manifest, production-scope, navigation, permission, and focused pipeline tests.
      <sub>`.agents/Scrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md:209`</sub>
- [ ] [performance][measure] Capture LCP, INP, CLS, FCP, TBT, request count, transferred bytes, and route bundle impact in a production-like authenticated build.
      <sub>`.agents/Scrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md:259`</sub>
- [ ] CRM route-manifest, production-scope, navigation, permission, and saved-view tests pass.
      <sub>`.agents/Scrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md:266`</sub>
- [ ] Production-like performance measurements and budgets are recorded.
      <sub>`.agents/Scrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md:287`</sub>
- [ ] Record rollback/recovery behavior for backend failure and partial refresh failure.
      <sub>`.agents/Scrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md:295`</sub>
- [ ] Do not claim deployed backend provenance: the running backend and Lead Caravan fallback containers are mounted from `/61c89...`, not this `/030b...` checkout.
      <sub>`.agents/Scrolls/checklists/leadcarvan-crm-contact-sync-2026-07-21.md:44`</sub>
- [ ] Do not create a fake production sales lead solely for proof; a controlled test-contact submission and cleanup still require an approved production QA window.
      <sub>`.agents/Scrolls/checklists/leadcarvan-crm-contact-sync-2026-07-21.md:45`</sub>

## Checklists scanned (47)

- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/accountant-offer-crm-company-import-2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/artifacts/CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_2026-07-16/proof-log.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/artifacts/CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_2026-07-16/workspace-frame-parity-matrix.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/BENJI_ALL_CRM_RECORDS_VISIBILITY_CHECKLIST_2026-08-01.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-airtable-base-postgres-import-checklist-2026-07-27.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-all-pages-live-data-load-2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-builders-workflows-checklist-2026-07-10.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-companies-niche-meddpicc-review-2026-07-21.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-components.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-customer-invoicing-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-page-ownership-review-2026-07-16.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-pipeline-product-review-2026-07-17.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-smart-filter-tab-filter-move-2026-07-29.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/crm-tool.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM.final.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_CHECKLIST_2026-06-30.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DEPENDENCY_AND_PLATFORM_ADOPTION_CHECKLIST_2026-07-16.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_DELIVERY_FINISH_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_TEMPLATE_COMPLIANCE_REVIEW_CHECKLIST_2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DS_GAP_CLOSURE_2026-07-11.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_FINAL_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_LEAD_ROUTING_AVAILABILITY_RESOLVER_CHECKLIST_2026-06-21.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_RUNTIME_COMPLETION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_TESTING_FINISH_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/DOCKER_CRM_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/QUALITY_GATES.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/contacts-v2-smart-lists-checklist-2026-06-25.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/crm-contacts-leadcaravan-integration-design-checklist-2026-07-21.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/crm-custom-fields-ui-builder-checklist-2026-06-18.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/crm-loading-experience-fix-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/p0-need-to-have-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/p1-nice-to-have-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/p2-interesting-to-have-checklist.md`
- `.agents/Scrolls/checklists/backend-hydration-port-crm-app-2026-07-21.md`
- `.agents/Scrolls/checklists/crm-companies-account-play-meddpicc-implementation-2026-07-21.md`
- `.agents/Scrolls/checklists/crm-competitor-research-enrichment-2026-07-16.md`
- `.agents/Scrolls/checklists/crm-contacts-page-ux-review-2026-07-16.md`
- `.agents/Scrolls/checklists/crm-deferred-route-disposition-execution-2026-07-16.md`
- `.agents/Scrolls/checklists/crm-pipeline-improvement-implementation-checklist-2026-07-17.md`
- `.agents/Scrolls/checklists/leadcarvan-crm-contact-sync-2026-07-21.md`
- `.agents/Scrolls/checklists/success-app-crm-styling-parity-checklist-2026-07-07.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
