# Legal Team Needs Gap Closure Checklist

Source assessment: [../reports/LEGAL_TEAM_NEEDS_GAP_ASSESSMENT.md](../reports/LEGAL_TEAM_NEEDS_GAP_ASSESSMENT.md)

Created: 2026-06-22

Purpose: turn the Legal team gap assessment into executable work. A row is complete only when the implementation exists in the current worktree and focused verification is recorded here.

## Status

- Current state: all P0, P1, and P2 rows are implemented with focused frontend and backend proof.
- Promotion boundary: CRM remains the document artifact and signing execution owner until an explicit ADR, route-contract change, and runbook update say otherwise.
- Staging boundary: deployed `/legal/*` promotion proof remains tracked in [LEGAL_APP_FINISH_PROMOTION_CHECKLIST.md](LEGAL_APP_FINISH_PROMOTION_CHECKLIST.md); this checklist is product/workflow completeness, not staging promotion.

## P0 - Legal Operating Backbone

- [x] Legal intake queue exists.
  - Required proof: schema/API/model supports structured legal requests with source app, requester, request type, priority, SLA/due date, status, business owner, related record, and description.
  - Required proof: Legal UI exposes an intake/triage queue instead of only starting from contracts/compliance/IP/litigation pages.
  - Evidence:
    - Added executable migration `services/chat/chat-gateway/src/main/resources/db/migration/V190__add_legal_operating_backbone.sql` with `legal_requests`.
    - Added Legal schema-pack coverage in `apps/legal-app/schema_legal/postgres/3008_legal_010_legal_core.sql`, `3008_legal_020_legal_indexes.sql`, `3008_legal_999_legal-schema-pack.sql`, and `schema-catalog.md`.
    - Added `legalRequests` to the Legal TypeScript contract, Kotlin overview model, JDBC repository, frontend payload assertions, and workspace model.
    - Added `/legal` Legal Operations dashboard with an Intake Queue table.
    - Verification: `bun run --cwd apps/legal-app/src/app check-types` passed.
    - Verification: `bun test apps/legal-app/src/app/contract.test.ts apps/legal-app/src/app/hooks/useLegalWorkspaceModel.test.ts apps/legal-app/src/app/models/legal-page-adapters.test.ts apps/legal-app/src/app/legal-contract-lifecycle-ui.test.ts apps/legal-app/src/app/legal-route-data-state.test.ts apps/legal-app/src/app/legal-route-smoke.test.ts apps/legal-app/src/app/legal-api-contract.test.ts apps/legal-app/src/app/legal-schema-pack-contract.test.ts apps/app-shell-app/contracts/legal/src/index.test.ts libraries/contracts/legal/src/index.test.ts` passed 35 tests / 417 expectations.

- [x] Matter ownership exists.
  - Required proof: schema/API/model supports legal matters with owner, matter type, priority, status, deadline, business owner, outside counsel, confidential/privileged classification, and activity summary.
  - Required proof: Legal UI shows matter ownership and deadlines in a durable matter queue or dashboard.
  - Evidence:
    - Added `legal_matters` to executable migration `V190__add_legal_operating_backbone.sql`.
    - Added Legal schema-pack and schema catalog coverage for `legal_matters`.
    - Added `legalMatters` to the Legal TypeScript contract, Kotlin overview model, JDBC repository, frontend payload assertions, and workspace model.
    - Added `/legal` Matter Ownership table with owner, outside counsel, priority, deadline, activity summary, and privilege/confidential flags.
    - Verification: focused Legal frontend typecheck and contract/model/schema tests passed with the commands recorded above.

- [x] Deadline calendar coverage exists.
  - Required proof: Legal model/API returns deadline events spanning requests, matters, contracts, reviews, obligations, compliance controls, IP assets, and litigation.
  - Required proof: UI shows deadline risk and overdue/upcoming buckets.
  - Evidence:
    - Added backend-derived `deadlineEvents` for legal requests, legal matters, contracts, contract reviews, obligations, compliance controls, IP renewal dates, and litigation.
    - Added IP renewal deadline derivation in `services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalReadRepository.kt` with `sourceType = "ip"` and route `/legal/intellectual-property`.
    - Added `/legal` Deadline Calendar overdue, upcoming, and high-risk buckets plus row-level bucket badges in `apps/legal-app/src/features/legal/pages/dashboard.tsx`.
    - Verification: `legal-api-contract.test.ts` covers IP deadline source/route ownership and `legal-contract-lifecycle-ui.test.ts` covers dashboard deadline risk buckets.

- [x] Legal permissions and privilege affordances exist.
  - Required proof: model/schema has confidential/privileged flags and access policy fields for legal records.
  - Required proof: UI makes privileged/confidential state visible and avoids presenting sensitive data as ordinary shared business data.
  - Evidence:
    - Added executable migration `services/chat/chat-gateway/src/main/resources/db/migration/V197__add_legal_access_policy_fields.sql` with `confidential`, `privileged`, and `access_policy` coverage for Legal-owned contract, review, clause, obligation, request, matter, compliance, IP, and litigation records.
    - Mirrored the access fields and access indexes in the Legal schema pack, combined schema pack, and schema catalog.
    - Wired `confidential`, `privileged`, and `accessPolicy` through the Legal TypeScript contracts, Kotlin overview models, JDBC repository, frontend payload assertions, local seed model, and page adapters.
    - Updated `/legal` search, restricted-work, and deadline tables to show policy badges from backend data; updated Contracts, Compliance, IP, and Litigation tables to show access policy/confidential/privileged badges.
    - Verification: `bun run --cwd apps/legal-app/src/app check-types` passed.
    - Verification: `bun test apps/legal-app/src/app/contract.test.ts apps/legal-app/src/app/hooks/useLegalWorkspaceModel.test.ts apps/legal-app/src/app/models/legal-page-adapters.test.ts apps/legal-app/src/app/legal-contract-lifecycle-ui.test.ts apps/legal-app/src/app/legal-route-data-state.test.ts apps/legal-app/src/app/legal-route-smoke.test.ts apps/legal-app/src/app/legal-api-contract.test.ts apps/legal-app/src/app/legal-schema-pack-contract.test.ts apps/app-shell-app/contracts/legal/src/index.test.ts libraries/contracts/legal/src/index.test.ts` passed 35 tests / 417 expectations.

- [x] Search and evidence retrieval has a first usable slice.
  - Required proof: UI can search core Legal records across contracts, requests, matters, reviews, clauses, obligations, compliance, IP, and litigation summaries.
  - Evidence:
    - Added `searchRecords` to `createLegalWorkspaceModel`, covering requests, matters, contracts, reviews, clauses, obligations, compliance, IP, and litigation summaries.
    - Added `/legal` dashboard search table over the normalized Legal search records.
    - Verification: `useLegalWorkspaceModel.test.ts` asserts request search coverage and total cross-record search count.
    - Verification: focused Legal frontend typecheck and contract/model/schema tests passed with the commands recorded above.

## P0 - Contract Lifecycle

- [x] Contract edits are durably modeled.
  - Required proof: schema/API/model can represent contract parties, versions, clauses, recipients, approval status, and signature/handoff state beyond a workflow outbox acknowledgement.
  - Required proof: builder/preview reads the durable model instead of only local hardcoded sample state.
  - Evidence:
    - Added executable migration `services/chat/chat-gateway/src/main/resources/db/migration/V199__add_legal_contract_edit_collections.sql` with `legal_contract_parties`, `legal_contract_versions`, `legal_contract_version_clauses`, `legal_contract_recipients`, and `legal_contract_approval_steps`.
    - Mirrored the contract edit collections and indexes in `apps/legal-app/schema_legal/postgres/3008_legal_010_legal_core.sql`, `3008_legal_020_legal_indexes.sql`, `3008_legal_999_legal-schema-pack.sql`, `3008_legal_030_legal_bootstrap_seed.sql`, and `schema-catalog.md`.
    - Wired contract parties, versions, version clauses, recipients, and approval steps through `apps/app-shell-app/contracts/legal/src/index.ts`, `libraries/contracts/legal/src/index.ts`, `services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalModels.kt`, `LegalReadRepository.kt`, and `LegalService.kt`.
    - Updated `apps/legal-app/src/features/legal/pages/contract-builder.tsx` and `contract-preview.tsx` to hydrate edit/preview state from `useLegalWorkspaceModel` collections instead of hardcoded edit-mode/sample contract state.
    - Verification: `bun run --cwd apps/legal-app/src/app check-types` passed.
    - Verification: `bun test apps/legal-app/src/app/contract.test.ts apps/legal-app/src/app/hooks/useLegalWorkspaceModel.test.ts apps/legal-app/src/app/models/legal-page-adapters.test.ts apps/legal-app/src/app/legal-contract-lifecycle-ui.test.ts apps/legal-app/src/app/legal-route-data-state.test.ts apps/legal-app/src/app/legal-route-smoke.test.ts apps/legal-app/src/app/legal-api-contract.test.ts apps/legal-app/src/app/legal-schema-pack-contract.test.ts apps/app-shell-app/contracts/legal/src/index.test.ts libraries/contracts/legal/src/index.test.ts` passed 35 tests / 417 expectations.
    - Verification: `./gradlew :legal-service:test --tests chat.gateway.legal.LegalServiceTest` from `services/chat/chat-gateway` passed.

- [x] CRM document execution bridge is first-class in Legal.
  - Required proof: Legal response includes CRM document handoff status fields that make artifact owner, signing status, recipient progress, audit/certificate availability, and failure state visible.
  - Required proof: Legal UI links directly to the CRM-owned document artifact/status where appropriate.
  - Evidence:
    - Added `V195__add_legal_contract_handoff_state.sql` with CRM artifact owner, CRM route, signature status, recipient progress, audit certificate status, handoff status, and failure reason fields.
    - Added the same fields to `apps/legal-app/schema_legal/postgres/3008_legal_010_legal_core.sql`, `3008_legal_999_legal-schema-pack.sql`, `3008_legal_020_legal_indexes.sql`, `3008_legal_030_legal_bootstrap_seed.sql`, and `schema-catalog.md`.
    - Wired the fields through `apps/app-shell-app/contracts/legal/src/index.ts`, `libraries/contracts/legal/src/index.ts`, `services/legal/legal-service/src/main/kotlin/chat/gateway/legal/LegalModels.kt`, and `LegalReadRepository.kt`.
    - Added Legal Contracts handoff badges and CRM document links in `apps/legal-app/src/features/legal/pages/contracts.tsx`.
    - Verification: `legal-api-contract.test.ts`, `legal-schema-pack-contract.test.ts`, `contract.test.ts`, `useLegalWorkspaceModel.test.ts`, and Legal contract package tests cover the new fields.

- [x] Review, clause, and obligation queues are visible in Legal.
  - Required proof: UI surfaces contract reviews, clause library, and obligations as actionable queues, not only hidden overview arrays.
  - Evidence:
    - Added a Legal Contracts `Lifecycle Queues` tab with Review Queue, Clause Library, and Obligations tables backed by `model.contractReviews`, `model.clauseLibrary`, and `model.obligations`.
    - Verification: `apps/legal-app/src/app/legal-contract-lifecycle-ui.test.ts` asserts the lifecycle queues consume those backend collections.

- [x] Placeholder contract actions are wired or explicitly unavailable.
  - Required proof: download, delete, edit, save, approval, send, copy, and export controls either call a real backend/route or render a disabled/unavailable state with clear ownership.
  - Evidence:
    - Existing edit/preview controls route to Legal pages; save draft, send for signature, request approval, and send to client use `submitLegalRuntimeMutation`.
    - Disabled Legal-owned PDF download/delete/export controls with CRM ownership titles in `contracts.tsx`, `contract-builder.tsx`, and `contract-preview.tsx`.
    - Copy link uses the browser clipboard and print uses `window.print()`.
    - Verification: `legal-contract-lifecycle-ui.test.ts` asserts CRM-owned document file operations are explicitly unavailable in Legal.

## P0 - Compliance, IP, Litigation Depth

- [x] Compliance workflow depth exists.
  - Required proof: compliance data supports frameworks, controls, evidence, tests, findings, owners, policy links, audits, and remediation.
  - Required proof: UI distinguishes evidence/finding/remediation state from simple summary status.
  - Evidence:
    - Added executable migration `services/chat/chat-gateway/src/main/resources/db/migration/V196__deepen_legal_compliance_ip_litigation.sql` with compliance framework, control, evidence, test, finding, owner, policy, audit, and remediation fields.
    - Mirrored the compliance fields in the Legal schema pack and bootstrap seed.
    - Wired compliance fields through the Legal TypeScript contracts, Kotlin models, JDBC repository, payload assertions, local model, and page adapter.
    - Updated `apps/legal-app/src/features/legal/pages/compliance.tsx` to show evidence status, test status, finding counts, remediation state/due date, owner, policy, and audit state from backend data.
    - Verification: `contract.test.ts`, `legal-api-contract.test.ts`, `legal-schema-pack-contract.test.ts`, `useLegalWorkspaceModel.test.ts`, and `legal-page-adapters.test.ts` cover the widened compliance payload and adapter mapping.

- [x] IP portfolio depth exists.
  - Required proof: IP data supports registration/application numbers, jurisdictions, classes, filing dates, renewal dates, license/assignment chain, usage evidence, and enforcement state.
  - Required proof: UI stops deriving portfolio facts from placeholder adapter defaults.
  - Evidence:
    - Added executable migration `V196__deepen_legal_compliance_ip_litigation.sql` with IP application number, registration number, jurisdiction, class, filing date, renewal date, license/assignment summary, usage evidence, enforcement status, and access control fields.
    - Mirrored the IP fields in the Legal schema pack and bootstrap seed.
    - Wired IP fields through the Legal TypeScript contracts, Kotlin models, JDBC repository, payload assertions, local model, and page adapter.
    - Updated `apps/legal-app/src/features/legal/pages/intellectual-property.tsx` to render backend portfolio, license, assignment, usage, enforcement, and renewal data instead of adapter-derived placeholder facts.
    - Verification: `legal-page-adapters.test.ts` asserts backend IP fields feed the page model and the placeholder-default scan found no old `N/A`/fabricated registration defaults in the adapter path.

- [x] Litigation/matter depth exists.
  - Required proof: litigation data supports parties, counsel, documents, docket entries, holds, hearings, discovery, settlement authority, spend, and privileged notes.
  - Required proof: UI stops deriving hearings/documents/settlements from one summary matter row.
  - Evidence:
    - Added executable migration `V196__deepen_legal_compliance_ip_litigation.sql` with litigation matter type, case number, filing date, judge, parties, counsel, estimated value, document count, docket entry count, legal hold status, discovery status, settlement authority, spend, privileged notes, and hearing status.
    - Added executable migration `services/chat/chat-gateway/src/main/resources/db/migration/V198__add_legal_litigation_child_records.sql` with `legal_litigation_hearings`, `legal_litigation_documents`, `legal_litigation_docket_entries`, and `legal_litigation_settlements`.
    - Mirrored litigation matter and child-record fields in the Legal schema pack, combined schema pack, schema catalog, and bootstrap seed.
    - Wired litigation child collections through TypeScript contracts, Kotlin models, JDBC repository, service overview response, frontend payload assertions, local model, workspace model, and source-level UI tests.
    - Updated `apps/legal-app/src/features/legal/pages/litigation.tsx` so Hearings, Documents, Docket, and Settlements tabs map backend child collections instead of deriving rows from one matter summary record.
    - Verification: `legal-contract-lifecycle-ui.test.ts` asserts the Litigation page consumes `model.litigationHearings`, `model.litigationDocuments`, `model.litigationDocketEntries`, and `model.litigationSettlements`.
    - Verification: `bun run --cwd apps/legal-app/src/app check-types` passed.
    - Verification: `bun test apps/legal-app/src/app/contract.test.ts apps/legal-app/src/app/hooks/useLegalWorkspaceModel.test.ts apps/legal-app/src/app/models/legal-page-adapters.test.ts apps/legal-app/src/app/legal-contract-lifecycle-ui.test.ts apps/legal-app/src/app/legal-route-data-state.test.ts apps/legal-app/src/app/legal-route-smoke.test.ts apps/legal-app/src/app/legal-api-contract.test.ts apps/legal-app/src/app/legal-schema-pack-contract.test.ts apps/app-shell-app/contracts/legal/src/index.test.ts libraries/contracts/legal/src/index.test.ts` passed 35 tests / 417 expectations.

- [x] Placeholder non-contract actions are wired or explicitly unavailable.
  - Required proof: new assessment, generate report, register IP asset, new case, schedule hearing, upload document, and settlement controls either call a real backend/route or render a disabled/unavailable state with clear ownership.
  - Evidence:
    - Disabled Compliance New Assessment, Generate Report, framework/audit/report view/download controls with the title `Unavailable in Legal: compliance write/export actions need a Legal backend mutation route.`
    - Disabled IP Register IP Asset and visible view/download/edit/delete controls with the title `Unavailable in Legal: IP write/export actions need a Legal backend mutation route.`
    - Disabled Litigation New Case, Schedule Hearing, Upload Document, New Settlement, and visible row actions with the title `Unavailable in Legal: litigation write/export actions need a Legal backend mutation route.`
    - Verification: `legal-contract-lifecycle-ui.test.ts` covers the non-contract unavailable-action titles and primary controls.

## P1 - Legal Operations

- [x] Outside counsel management exists.
  - Required proof: data/UI supports counsel contacts, matter budgets, invoices/accruals, billing guidelines, and counsel performance.
  - Evidence:
    - Added executable migration `services/chat/chat-gateway/src/main/resources/db/migration/V203__add_legal_operations_records.sql` with `legal_operations_records` category `outside_counsel` and fields for firm/contact, role, budget, spend, accruals, invoice status, billing guidelines, and performance score.
    - Mirrored operations records in the Legal schema pack, combined schema pack, indexes, and schema catalog; wired `legalOperations` through TypeScript contracts, Kotlin models, JDBC repository, Legal service response, frontend payload assertions, local model seed, route data state, and `useLegalWorkspaceModel`.
    - Added `/legal` dashboard `Legal Operations Coverage` rows for outside counsel, including firm, spend, invoice, owner, due date, risk, and access-policy flags.
    - Verification: focused Legal typecheck, Bun suite, and Legal service Gradle test passed with the commands recorded in Closeout Verification.

- [x] Corporate governance surface exists.
  - Required proof: data/UI supports entities, approvals, board consents, annual filings, officer/director records, policies, insurance, and cap/equity references.
  - Evidence:
    - Added `legal_operations_records` category `governance` with entity, approval, board consent, annual filing, officer/director, policy, insurance, and cap/equity fields.
    - Added local seed and dashboard coverage for governance records with board consent status, annual filing due date, owner, due date, risk, and access-policy flags.
    - Verification: `legal-contract-lifecycle-ui.test.ts` asserts the governance category and `boardConsentStatus` dashboard coverage; `legal-api-contract.test.ts` keeps operations fields aligned across TypeScript/Kotlin/repository sources.

- [x] Privacy/regulatory workflow depth exists.
  - Required proof: data/UI supports DSARs, incidents, breach assessment, regulator notices, cookie/marketing consent review, and jurisdiction-specific obligations.
  - Evidence:
    - Added `legal_operations_records` category `privacy_regulatory` with workflow type, DSAR status, incident status, breach assessment, regulator notice, cookie/marketing consent review, jurisdiction, and obligation fields.
    - Added local seed and dashboard coverage for privacy/regulatory records with breach assessment and regulator notice status.
    - Verification: `legal-contract-lifecycle-ui.test.ts` asserts the privacy/regulatory category and `breachAssessmentStatus` dashboard coverage.

- [x] Legal hold and e-discovery workflow exists.
  - Required proof: data/UI supports hold notices, custodians, preservation status, collections, productions, and release approvals.
  - Evidence:
    - Added `legal_operations_records` category `legal_hold` with hold notice, custodian count, preservation, collection, production, and release approval fields.
    - Added operations due dates into backend `deadlineEvents` with `sourceType = recordCategory`, so legal hold dates participate in Legal deadline reporting.
    - Added dashboard coverage for legal hold rows with notice status, custodian count, production status, owner, due date, risk, and access-policy flags.
    - Verification: `legal-contract-lifecycle-ui.test.ts` asserts the legal hold category and `holdNoticeStatus` dashboard coverage.

- [x] Operational reporting exists.
  - Required proof: dashboards expose SLA, cycle time, aging, risk, workload, deadlines, outside counsel spend, and business-unit reporting.
  - Evidence:
    - Added `legal_operations_records` category `operational_reporting` with SLA status, cycle time, aging bucket, workload count, outside counsel spend, business unit, and risk fields.
    - Added workspace summary counts for every Legal operations category and dashboard metric detail for total operations records.
    - Added dashboard coverage for operational reporting with SLA, cycle days, outside counsel spend, owner, due date, and risk.
    - Verification: `useLegalWorkspaceModel.test.ts` asserts operations summary/search counts; `legal-contract-lifecycle-ui.test.ts` asserts `outsideCounselSpend` dashboard coverage.

- [x] Notification and escalation loop exists.
  - Required proof: due-date reminders, overdue alerts, approval nudges, deadline escalation, and owner digesting are modeled or integrated.
  - Evidence:
    - Added `legal_operations_records` category `notification_escalation` with notification type, reminder status, overdue alert status, approval nudge status, escalation level, and digest cadence fields.
    - Added dashboard coverage for notification/escalation rows with escalation level and digest cadence.
    - Verification: `legal-contract-lifecycle-ui.test.ts` asserts the notification/escalation category and `escalationLevel` dashboard coverage.

- [x] Legal-owned attachment/file metadata exists.
  - Required proof: Legal records can attach or reference evidence, outside counsel documents, signed PDFs, exhibits, filings, and privileged notes under clear ownership.
  - Evidence:
    - Added `legal_operations_records` category `attachment` with file name/type, storage policy, owner app, evidence type, outside counsel document, signed PDF, exhibit, filing, and privileged note fields.
    - Added dashboard coverage for attachment rows with file name, owner app, storage policy, privilege state, owner, due date, risk, and access-policy flags.
    - Verification: `legal-contract-lifecycle-ui.test.ts` asserts the attachment category and `storagePolicy` dashboard coverage.

## P2 - Assistive And Cross-App Workflows

- [x] AI/legal assist flow exists with guardrails.
  - Required proof: clause comparison, fallback suggestions, obligation extraction, risk summaries, privilege-safe prompts, and review-required outputs are represented with human review.
  - Evidence:
    - Added `legal_operations_records` category `ai_assist` with assist type, clause comparison, fallback suggestion, obligation extraction, risk summary, prompt policy, output policy, human review status, and reviewer fields.
    - Added dashboard coverage for AI assist rows with assist type, prompt policy, human review status, owner, due date, risk, and access-policy flags.
    - Verification: `legal-api-contract.test.ts` checks `humanReviewStatus` operations alignment; `legal-contract-lifecycle-ui.test.ts` asserts the AI assist category and `promptPolicy` dashboard coverage.

- [x] Policy/training/attestation workflows exist.
  - Required proof: employee attestations, policy exceptions, training status, and annual reviews are represented.
  - Evidence:
    - Added `legal_operations_records` category `policy_attestation` with policy name, attestation status, exception status, training status, annual review status, employee population, and completion rate fields.
    - Added dashboard coverage for policy/attestation rows with policy name, attestation status, training status, owner, due date, risk, and access-policy flags.
    - Verification: `legal-api-contract.test.ts` checks `attestationStatus` operations alignment; `legal-contract-lifecycle-ui.test.ts` asserts the policy/attestation category and dashboard coverage.

- [x] Cross-app legal risk dashboards exist.
  - Required proof: legal risk can be viewed against CRM deals, finance spend, HR requests, security reviews, projects, and customer obligations.
  - Evidence:
    - Added `legal_operations_records` category `cross_app_risk` with source app, source record type/id, CRM deal, finance spend, HR request, security review, project, customer obligation, risk area, risk level, and mitigation status fields.
    - Added dashboard coverage for cross-app risk rows with source app/record, risk area, risk level, owner, due date, and access-policy flags.
    - Verification: `legal-api-contract.test.ts` checks `riskArea` operations alignment; `legal-contract-lifecycle-ui.test.ts` asserts the cross-app risk category and dashboard coverage.

## Closeout Verification

- [x] Legal schema pack and executable backend migrations agree on the completed workflow tables/fields.
  - Evidence: `V190__add_legal_operating_backbone.sql`, `V195__add_legal_contract_handoff_state.sql`, `V196__deepen_legal_compliance_ip_litigation.sql`, `V197__add_legal_access_policy_fields.sql`, `V198__add_legal_litigation_child_records.sql`, `V199__add_legal_contract_edit_collections.sql`, and `V203__add_legal_operations_records.sql` are mirrored in the Legal schema pack and schema catalog.
  - Evidence: `legal-schema-pack-contract.test.ts` covers the Legal read indexes, including contract handoff/access indexes, contract edit collection indexes, compliance remediation, IP renewal, litigation hold/access, litigation child-record indexes, and operations-record indexes.
- [x] Legal TypeScript contract package and Kotlin service models agree.
  - Evidence: `legal-api-contract.test.ts` checks Legal overview arrays, contract handoff/edit fields, compliance/IP/litigation operational fields, litigation child arrays, operations records, and access-policy fields across TypeScript and Kotlin model sources.
- [x] Legal frontend model adapters consume backend data without inventing material facts.
  - Evidence: `legal-page-adapters.test.ts` asserts compliance, IP, and litigation page adapters consume backend operational and access-policy fields instead of generating portfolio, owner, party, document, spend, or policy defaults.
  - Evidence: `rg -n "Legal Team|Backend snapshot|Unassigned|Counterparty|estimatedValue: 0|docketEntries: 0|filingDate: \"N/A\"|expirationDate: \"N/A\"|Organization-wide" apps/legal-app/src/app/models/legal-page-adapters.ts apps/legal-app/src/app/models/legal-page-adapters.test.ts apps/legal-app/src/features/legal/pages/compliance.tsx apps/legal-app/src/features/legal/pages/intellectual-property.tsx apps/legal-app/src/features/legal/pages/litigation.tsx` returned no matches.
- [x] Focused Legal frontend tests pass.
  - Evidence: `bun run --cwd apps/legal-app/src/app check-types` passed.
  - Evidence: `bun test apps/legal-app/src/app/contract.test.ts apps/legal-app/src/app/hooks/useLegalWorkspaceModel.test.ts apps/legal-app/src/app/models/legal-page-adapters.test.ts apps/legal-app/src/app/legal-contract-lifecycle-ui.test.ts apps/legal-app/src/app/legal-route-data-state.test.ts apps/legal-app/src/app/legal-route-smoke.test.ts apps/legal-app/src/app/legal-api-contract.test.ts apps/legal-app/src/app/legal-schema-pack-contract.test.ts apps/app-shell-app/contracts/legal/src/index.test.ts libraries/contracts/legal/src/index.test.ts` passed 35 tests / 417 expectations.
- [x] Focused Legal backend tests pass.
  - Evidence: `./gradlew --no-daemon :legal-service:test --tests chat.gateway.legal.LegalServiceTest` from `services/chat/chat-gateway` passed.
  - Evidence: Gradle completed `:legal-service:compileKotlin`, `:legal-service:compileTestKotlin`, and `:legal-service:test` successfully in 4m 44s.
- [x] This checklist has evidence on every completed row.
