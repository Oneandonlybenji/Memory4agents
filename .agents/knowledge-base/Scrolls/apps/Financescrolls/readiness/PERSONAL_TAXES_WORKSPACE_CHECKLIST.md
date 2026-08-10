# Personal Taxes Workspace Checklist

Generated on 2026-06-06 from the Personal Tax Filing Prep plan. This checklist tracks the work required to add a multi-year Personal Taxes workspace to the Finance app for federal and Pennsylvania filing prep. V1 is manual entry plus secure document upload and export-only CPA/software packet generation. It must not directly transmit IRS or Pennsylvania returns.

## Status

- [x] Convert the Personal Tax Filing Prep plan into a Finance-owned execution checklist.
- [x] Implement the `/finance/taxes` route.
- [x] Implement backend data models, permissions, private caching controls, and export APIs.
- [x] Verify the workspace with unit, contract, backend, and browser tests.
- [x] Record runtime evidence before calling the workspace ready for review.

## Completed In This Pass

- [x] Added `@wa-aas/finance-contracts/personal-taxes` with 2025 federal/Pennsylvania source metadata, document classification, K-1 entity branching, PA income-class mapping, output evidence checks, and unresolved-warning generation.
- [x] Added preview-gated `/finance/taxes` route contract entry with `pageId: "personal-taxes"` and production navigation exclusion.
- [x] Added the Finance app Personal Taxes workspace page backed by `GET /backend/finance/taxes` with lab fallback from the shared tax contract.
- [x] Added tax export API contract entries for `GET /taxes`, `POST /taxes/exports`, and `GET /taxes/exports/{exportId}/download`.
- [x] Added backend session-authenticated tax read/export endpoints with `Cache-Control: private, no-store`.
- [x] Added dedicated permissions in `FinanceAccessPolicy`: `finance:tax:view`, `finance:tax:edit`, `finance:tax:export`, and reserved `finance:tax:file`.
- [x] Added App Shell migration and Finance schema mirror for personal tax workspace, documents, income items, deductions/credits, form outputs, and export packets.
- [x] Verified focused TypeScript and backend test coverage listed in the Verification Commands section.
- [x] Expanded the shared tax workspace contract with profile placeholders, deduction/credit records, payment records, packet artifact preview, and e-file-shaped export metadata.
- [x] Expanded backend tax sample output with Schedule 1, Schedule 2, Schedule 3, Schedule E, and Schedule SE mappings plus CSV summary, PDF document index, source-file reference, and e-file-shaped packet sections.
- [x] Updated the Personal Taxes page to render profile/payment summaries and packet artifact status from the API contract instead of a static packet list.
- [x] Added focused contract and backend assertions for profile placeholders, deductions/payments, federal schedule coverage, held packet artifacts, disabled transmission, and PA-40 packet distinction.
- [x] Expanded tax contracts with review-status transitions, K-1 federal box data, attached statement items, PA RK-1 evidence, tax audit-event records, and review-complete acknowledgement gating.
- [x] Expanded sample workspace coverage for W-2/W-2G, common 1099 families, K-1 1065/1120-S/1041, Schedule C/E categories, digital assets, deductions/credits, estimated payments, extension payments, withholding, and PA income classes.
- [x] Added shared route cache-policy metadata plus app contract checks proving tax routes require `private-no-store` and controller responses set `Cache-Control: private, no-store` and `Pragma: no-cache`.
- [x] Added backend assertions for PA RK-1 K-1 evidence, K-1 statements, review acknowledgement, audit-event exposure, and tax export create/download platform-event audit envelopes.
- [x] Updated the Personal Taxes page to show K-1 box/statement/PA schedule evidence and recent audit trail entries from API data.
- [x] Added preview-only, private/no-store tax mutation route contracts for workspace creation, document upload metadata, manual income/deduction/payment entries, review-status updates, and review-complete acknowledgement.
- [x] Added frontend API functions and React Query mutation hooks for tax intake, review, and acknowledgement flows.
- [x] Added backend session-authenticated tax edit endpoints requiring `finance:tax:edit`, returning refreshed tax workspace payloads, and publishing tax workflow platform events.
- [x] Added Personal Taxes page controls for creating a workspace, uploading W-2 metadata, adding 1099/K-1/Schedule C/Schedule E/digital-asset manual entries, marking K-1 review, acknowledging review, and exporting packets.
- [x] Added focused contract, app source, and backend tests for the expanded tax intake and review API surface.
- [x] Added `FinanceTaxRepository`/`JdbcFinanceTaxRepository` persistence for tax workspaces, document metadata, manual income entries, deductions/credits, payments, review status changes, generated form-output mappings, export packets, and export-download counters.
- [x] Added `finance_tax_payments` migration plus Finance app schema mirror/catalog coverage so payment mutations are stored in a first-class table.
- [x] Added backend service tests proving integrated tax mode calls repository persistence for intake, review, mappings, export packets, and downloads.
- [x] Added JDBC repository tests proving tenant/workspace-scoped writes to tax workspace, document, income, deduction/credit, payment, form-output, and export packet tables.
- [x] Added durable `finance_tax_audit_events` migration plus Finance app schema mirror/catalog coverage.
- [x] Added integrated repository readback overlay for persisted tax workspace, document, income, deduction/credit, payment, form-output, audit-event, and export packet rows.
- [x] Added backend/JDBC tests proving persisted tax rows and durable audit events read back into the Personal Taxes workspace response.
- [x] Added a Finance-specific tax document upload-intent route backed by the existing asset upload service, returning private document upload targets and `asset:<uuid>` secure file references.
- [x] Added asset-backed tax document metadata persistence so W-2/1099/K-1 uploads can retain original source files through `finance_tax_documents.asset_id` for packet export review.
- [x] Added Finance Playwright coverage for `/finance/taxes` rendering on desktop/mobile, workspace creation, W-2 upload, 1099-NEC/1099-INT/1099-DIV/K-1 manual entries, required-warning resolution, readiness transition, packet generation, and packet download.
- [x] Recorded authenticated backend runtime proof for `/backend/session/check`, `/backend/finance/taxes`, `/backend/finance/taxes/workspaces`, unauthenticated rejection, private/no-store headers, and scoped tax table row counts.

## V1 Scope Guardrails

- [x] Limit V1 to federal plus Pennsylvania resident filing-prep support, starting with tax year 2025.
- [x] Support multi-year workspaces through versioned tax-year data and ruleset metadata.
- [x] Keep V1 export-only. Disable any direct IRS, Pennsylvania, or myPATH transmission.
- [x] Show filing-prep support language only; do not present the app as legal or tax advice.
- [x] Require user or CPA review before any workspace can be marked review complete.
- [x] Keep all tax data tenant-scoped, private, and `no-store`.
- [x] Keep the route hidden from production navigation until preview approval is explicitly recorded.
- [x] Never show a "ready to file" state while required documents, review flags, or source mappings are unresolved.

## Source Inventory

- [x] Encode the IRS document checklist: personal info, W-2, 1099s, 1095-A, digital assets, deductions and credits, self-employment records, and estimated payments.
- [x] Encode IRS Form 1040/1040-SR schedule coverage for Schedule 1, Schedule 2, Schedule 3, Schedule C, Schedule E, and Schedule SE where applicable.
- [x] Encode K-1 handling for partnership Form 1065, S corporation Form 1120-S, and estate/trust Form 1041 beneficiary K-1s.
- [x] Encode Pennsylvania PA-40 resident filing prep, eight PA income classes, 3.07% PIT, W-2/1099 attachment rules, PA RK-1/NRK-1 handling, and myPATH/export support.
- [x] Add source-version metadata to every ruleset: jurisdiction, tax year, form or instruction URL, retrieved date, effective date, confidence, and review status.
- [x] Add a source-review step before enabling generated federal or PA mappings for user review.

## Route And Navigation

- [x] Add shared Finance route contract entry for `/finance/taxes` with `pageId: "personal-taxes"`.
- [x] Gate the route as preview/lab until the readiness gates in this checklist are satisfied.
- [x] Add navigation under Reporting or a dedicated Tax group without exposing it in production GA nav.
- [x] Add route-visibility tests proving production navigation does not show Personal Taxes while preview-gated.
- [x] Add route-readiness contract tests proving the tax page is discoverable only through the intended preview path.

## Permissions And Privacy

- [x] Add `finance:tax:view`.
- [x] Add `finance:tax:edit`.
- [x] Add `finance:tax:export`.
- [x] Reserve `finance:tax:file` for future e-file/provider integration only.
- [x] Enforce tenant and workspace isolation on every tax read/write/export route.
- [x] Require authenticated session context for all user tax APIs.
- [x] Ensure document downloads and packet exports are authorization-checked.
- [x] Add audit trail records for document upload, extraction, manual entry, review status changes, export creation, and export download.
- [x] Confirm HTTP responses for tax workspace data and exports use private/no-store cache behavior.

## Data Model

- [x] Add `tax_return_workspaces`: tax year, filing status, federal/state targets, residency dates, review status, tenant/workspace ownership, created/updated metadata.
- [x] Add `tax_documents`: uploaded files, document type, issuer, tax year, taxpayer/spouse/dependent ownership, extraction status, review status, source file hash.
- [x] Add `tax_income_items`: W-2, 1099, K-1, business, rental, investment, retirement, unemployment, gambling, and digital asset records.
- [x] Add `tax_deductions_credits`: itemized deductions, education, childcare, retirement/HSA/FSA, energy/vehicle, estimated payments, withholding, PA-specific credits and deductions.
- [x] Add `tax_form_outputs`: federal and PA line mappings, warnings, packet exports, source references, ruleset references, and audit trail.
- [x] Make source file hashes immutable after document creation.
- [x] Require every calculated or mapped output to point back to a source document, manual entry, or ruleset citation.

## First Screen Workspace

- [x] Make the first screen the working tax dashboard, not a landing page.
- [x] Add tax year selector.
- [x] Show federal and Pennsylvania status.
- [x] Show document checklist completion.
- [x] Show missing information panel.
- [x] Show review/export status.
- [x] Show unresolved warning count and blocking review flags.
- [x] Distinguish "ready for review" from any future "ready to file" concept.

## Intake: Profile

- [x] Capture taxpayer, spouse, and dependent profile records.
- [x] Add SSN/ITIN placeholders without exposing real sensitive values unnecessarily in UI.
- [x] Capture prior-year AGI, PIN, and IP PIN flags.
- [x] Capture address and Pennsylvania residency dates.
- [x] Capture bank routing/account placeholders for refund or payment workflow.
- [x] Add validation warnings for missing personal information required by the federal or PA packet.

## Intake: Income

- [x] Support W-2 manual entry and upload.
- [x] Support 1099-NEC, 1099-MISC, 1099-K, 1099-INT, 1099-DIV, 1099-B, 1099-R, 1099-G, SSA-1099, and W-2G.
- [x] Support K-1 from Form 1065, Form 1120-S, and Form 1041.
- [x] Support Schedule C self-employment records.
- [x] Support Schedule E rentals, royalties, and pass-through records.
- [x] Support digital asset transaction intake and unresolved-review flags.
- [x] Classify each income item into federal categories and Pennsylvania income classes.
- [x] Flag missing source documents where manual entries require review.

## Intake: Deductions, Credits, Payments

- [x] Capture mortgage interest, charity, and medical itemized deduction inputs.
- [x] Capture property tax itemized deduction inputs.
- [x] Capture student, teacher, and education credit inputs.
- [x] Capture childcare and dependent-care inputs.
- [x] Capture retirement, HSA, and FSA inputs.
- [x] Capture energy and vehicle credit inputs.
- [x] Capture federal and state estimated payments.
- [x] Capture extension payments.
- [x] Capture withholding records by document/source.
- [x] Capture PA tax forgiveness eligibility inputs.
- [x] Capture PA school district and local fields where needed for packet completeness.

## K-1 Handling

- [x] Require entity type selection: partnership, S corporation, or estate/trust.
- [x] Capture federal box/code data.
- [x] Capture attached statement items.
- [x] Track basis review flags.
- [x] Track at-risk review flags.
- [x] Track passive activity review flags.
- [x] Prevent silent application of losses while basis, at-risk, or passive activity flags are unresolved.
- [x] Capture PA Schedule RK-1/NRK-1 where available.
- [x] Flag federal K-1-only records for Pennsylvania review.

## Federal Output Mapping

- [x] Generate reviewed Form 1040/1040-SR mapping data.
- [x] Generate Schedule 1 mappings when applicable.
- [x] Generate Schedule 2 mappings when applicable.
- [x] Generate Schedule 3 mappings when applicable.
- [x] Generate Schedule C mappings when applicable.
- [x] Generate Schedule E mappings when applicable.
- [x] Generate Schedule SE mappings when applicable.
- [x] Link each federal output line to source evidence and ruleset citations.

## Pennsylvania Output Mapping

- [x] Generate reviewed PA-40 mapping data.
- [x] Distinguish PA-40 values from federal 1040 values in the UI and export packet.
- [x] Map records into Pennsylvania income classes.
- [x] Apply Pennsylvania resident filing-prep assumptions only when residency data supports them.
- [x] Track W-2/1099 attachment requirements.
- [x] Track PA RK-1/NRK-1 evidence separately from federal K-1 evidence.
- [x] Link each Pennsylvania output line to source evidence and ruleset citations.

## Document Upload And Review

- [x] Add secure upload flow for W-2, 1099, and K-1 documents.
- [x] Store uploaded file metadata with document type, issuer, tax year, owner, and source hash.
- [x] Mark extracted values as unreviewed until a user confirms them.
- [x] Preserve original uploaded files for packet export subject to retention policy.
- [x] Add unresolved warning generation for missing required fields, unknown document type, mismatched tax year, and missing owner.
- [x] Add review status transitions and tests for unreviewed, needs info, reviewed, blocked, and ready for packet.

## Export Packet

- [x] Generate normalized JSON.
- [x] Generate CSV summaries.
- [x] Generate PDF document index.
- [x] Include source files or secured source-file references.
- [x] Include federal line mapping.
- [x] Include Pennsylvania line mapping.
- [x] Include unresolved warning list.
- [x] Include source-version/ruleset citation manifest.
- [x] Include signed or acknowledged "review complete" status when applicable.
- [x] Include an e-file-shaped internal schema while keeping direct transmission disabled.
- [x] Add export authorization and download audit behavior.

## Tests

- [x] Unit test IRS and Pennsylvania ruleset mapping by tax year.
- [x] Unit test document type classification.
- [x] Unit test K-1 entity branching.
- [x] Unit test Pennsylvania income-class mapping.
- [x] Unit test unresolved-warning generation.
- [x] Contract test `/finance/taxes` route readiness.
- [x] Contract test tax permissions.
- [x] Contract test private/no-store caching behavior.
- [x] Contract test tax export API shape.
- [x] Backend test tenant isolation.
- [x] Backend test document metadata storage.
- [x] Backend test source hash immutability.
- [x] Backend test review status transitions.
- [x] Backend test export packet generation.
- [x] Contract test tax intake/edit API shape.
- [x] App source test tax intake/edit mutation wiring.
- [x] Backend test tax edit authorization, upload defaults, manual entries, review status updates, review acknowledgement, and tax workflow events.
- [x] Backend test repository-backed tax workspace, intake, review, form-output, export packet, and download persistence.
- [x] JDBC repository test tenant-scoped tax persistence SQL for workspace, document, income, deduction/credit, payment, form-output, and export packet tables.
- [x] Backend test repository-backed readback of persisted tax rows and durable audit events.
- [x] Browser test desktop create-workspace flow.
- [x] Browser test mobile create-workspace flow.
- [x] Browser test upload/manual-enter W-2, 1099-NEC, 1099-DIV/INT, and K-1.
- [x] Browser test required-field resolution.
- [x] Browser test federal plus PA readiness changes from incomplete to ready for review.
- [x] Browser test export packet creation and download.

## Acceptance Gates

- [x] Production navigation does not expose `/finance/taxes` until preview-gated approval is recorded.
- [x] No "ready to file" state appears while required documents, review flags, or source mappings are unresolved.
- [x] Every calculated/mapped output links to a source document, manual entry, or ruleset citation.
- [x] Pennsylvania packet explicitly distinguishes PA-40 values from federal 1040 values.
- [x] Export packet contains normalized data, document index, source evidence, warning list, and ruleset citation manifest.
- [x] Runtime proof includes authenticated session checks, route/API responses, private/no-store headers, and tenant-isolation evidence.
- [x] Checklist is updated with verification commands and evidence before any gate is marked complete.

## Verification Commands

- [x] `bun test libraries/contracts/finance/src/index.test.ts libraries/contracts/finance/src/personal-taxes.test.ts` - 19 pass, 0 fail.
- [x] `bun --cwd apps/finance-app/src/app test finance-write-surfaces.test.ts finance-api-contract.test.ts route-contract.test.ts route-visibility.test.ts navigation.test.ts` - 55 pass, 0 fail.
- [x] `bun run --cwd libraries/contracts/finance check-types`
- [x] `bun run --cwd apps/finance-app/src/app check-types`
- [x] `bun run --cwd apps/finance-app/src/app build` - production build successful after adding Personal Taxes route/browser workflow coverage.
- [x] `./gradlew --no-daemon --no-parallel :app-shell:test --tests chat.gateway.finance.FinanceServiceTest --tests chat.gateway.finance.FinancePersonalTaxSchemaTest` from `services/chat/chat-gateway` - build successful.
- [x] `./gradlew --no-daemon --no-parallel --no-build-cache :app-shell:test --tests chat.gateway.finance.FinanceServiceTest` from `services/chat/chat-gateway` - build successful.
- [x] `./gradlew --no-daemon --no-parallel --no-build-cache :app-shell:test --tests chat.gateway.finance.JdbcFinanceTaxRepositoryTest` from `services/chat/chat-gateway` - build successful.
- [x] `./gradlew --no-daemon --no-parallel --no-build-cache :app-shell:test --tests chat.gateway.finance.FinancePersonalTaxSchemaTest` from `services/chat/chat-gateway` - build successful.
- [x] `./gradlew --no-daemon --no-parallel --no-build-cache :app-shell:test --tests chat.gateway.finance.FinanceServiceTest --tests chat.gateway.finance.JdbcFinanceTaxRepositoryTest --tests chat.gateway.finance.FinancePersonalTaxSchemaTest` from `services/chat/chat-gateway` - build successful.
- [x] `./gradlew --no-daemon --no-parallel --no-build-cache :app-shell:test --tests chat.gateway.finance.FinanceServiceTest --tests chat.gateway.finance.JdbcFinanceTaxRepositoryTest --tests chat.gateway.finance.FinancePersonalTaxSchemaTest` from `services/chat/chat-gateway` after secure upload integration - build successful.
- [x] `./gradlew --no-daemon --no-parallel --no-build-cache :app-shell:test --tests chat.gateway.finance.FinanceServiceTest --tests chat.gateway.finance.JdbcFinanceTaxRepositoryTest --tests chat.gateway.finance.FinancePersonalTaxSchemaTest` from `services/chat/chat-gateway` after contract document-type whitelist alignment - build successful.
- [x] `node_modules/.bin/playwright test -c apps/app-shell-next/platform-ops/scripts/testing/playwright.finance.config.ts` - 18 passed, 2 expected mobile/desktop interaction skips.
- [x] Runtime `curl` evidence: login `test@test.com` returned 200 and session cookies; authenticated `GET /backend/session/check` returned 200; authenticated `GET /backend/finance/taxes` returned 200 with `Cache-Control: private, no-store` and `Pragma: no-cache`; unauthenticated `GET /backend/finance/taxes` returned 401.
- [x] Runtime mutation evidence: authenticated `POST /backend/finance/taxes/workspaces` returned 200 with `Cache-Control: private, no-store` and persisted a tax audit event.
- [x] Runtime tenant-scope evidence from Postgres: authenticated organization/workspace counts were `workspaces=1`, `audit=1`, `documents=0`, and `foreign_workspaces=0`.

## Closure Evidence

- [x] Repository-backed create/update flows for tax workspaces, documents, income items, deductions/credits, form outputs, and export packets.
- [x] Secure document upload integration with asset storage and review transitions.
- [x] Repository-backed readback plus durable audit-record persistence for expanded intake, K-1, review, and audit records.
- [x] Browser tests for desktop/mobile workspace creation, upload/manual entry, readiness transition, and packet export.
- [x] Authenticated runtime proof against a running backend, including no-store headers and tenant isolation evidence.

## Source URLs To Track

- IRS document checklist: `https://www.irs.gov/filing/gather-your-documents`
- IRS Form 1040/1040-SR: `https://www.irs.gov/forms-pubs/about-form-1040`
- IRS Schedule C instructions: `https://www.irs.gov/instructions/i1040sc`
- IRS Schedule SE instructions: `https://www.irs.gov/instructions/i1040se`
- IRS partnership K-1 instructions: `https://www.irs.gov/instructions/i1065`
- IRS S corporation K-1 instructions: `https://www.irs.gov/instructions/i1120ssk`
- IRS estate/trust K-1 instructions: `https://www.irs.gov/instructions/i1041sk1`
- Pennsylvania PIT overview: `https://www.pa.gov/agencies/revenue/resources/tax-types-and-information/personal-income-tax`
- Pennsylvania return filing service: `https://www.pa.gov/services/revenue/file-a-pennsylvania-income-tax-return`
- Pennsylvania PIT guide: `https://www.pa.gov/agencies/revenue/forms-and-publications/pa-personal-income-tax-guide/brief-overview-and-filing-requirements`
- 2025 PA-40 instructions PDF: `https://www.pa.gov/content/dam/copapwp-pagov/en/revenue/documents/formsandpublications/formsforindividuals/pit/documents/2025/2025_pa-40in.pdf`
