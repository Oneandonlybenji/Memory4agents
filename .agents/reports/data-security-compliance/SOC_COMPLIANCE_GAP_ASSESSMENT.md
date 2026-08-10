# SOC Compliance Readiness Checklists

> **Status:** Internal self-assessment converted into execution checklists; not an audit opinion.
> **Date:** 2026-06-15
> **Scope:** WA-AAS (`agent-ready-app-shell-repo`) monorepo, branch `cleanup/app-shell-structure`.
> **Source assessment:** Repo control evidence was mapped from `.agents/knowledge-base/guardrails/*`, `.agents/knowledge-base/infra/monitoring/SIGNALS.md`, `services/finance/*`, `apps/finance-app/*`, and `module-catalog.yml`.
> **Rule:** Do not check an item complete unless the evidence is current, dated, and linked in the evidence notes.

---

## How To Use These Checklists

- `[ ]` means the item is open or not yet proven in this artifact.
- `[x]` means the item has current evidence and an owner/date recorded.
- Keep repo proof, live production proof, and manual/org proof separate.
- SOC Type I readiness means control design can be shown at a point in time.
- SOC Type II readiness means controls operated effectively over an evidence window, typically 3-12 months.
- A licensed CPA firm must perform the actual SOC examination.

## Current Direction

| Track | Current decision | Why |
| --- | --- | --- |
| SOC 2 | Applicable and worth pursuing first | WA-AAS is a service/system platform; Security/Common Criteria is the natural starting point. |
| SOC 1 | Currently out of scope | No customer financial-statement system-of-record, payments, disbursement, payout, or billing-on-behalf-of path was identified. |

The original assessment found strong technical change-management and repo control activity, with the largest SOC 2 blockers in organizational controls, runtime monitoring/alerting, live security-control proof, and evidence operations. SOC 1 should stay out of scope unless customer contracts or product scope change.

---

## Checklist 1: SOC 2 Readiness

**Goal:** Make WA-AAS ready for a SOC 2 readiness review, then a Type I or Type II audit path.

**Primary criteria:** Security/Common Criteria (CC1-CC9). Decide explicitly whether Availability, Confidentiality, Processing Integrity, or Privacy should be added later.

### 1. Audit Scope And Control Matrix

- [ ] Decide audit report target: readiness assessment, Type I, or Type II.
  - Evidence:
  - Owner:
  - Date:
- [ ] Define the exact system boundary: applications, APIs, infrastructure, data stores, CI/CD, support processes, and excluded systems.
  - Evidence:
  - Owner:
  - Date:
- [ ] Decide Trust Services Criteria scope: Security required; Availability/Confidentiality/Processing Integrity/Privacy optional by product need.
  - Evidence:
  - Owner:
  - Date:
- [ ] Create a SOC 2 control matrix mapping CC1-CC9 to control owner, cadence, implementation evidence, operating evidence, and status.
  - Evidence:
  - Owner:
  - Date:
- [ ] Identify subservice organizations and inherited controls: cloud provider, DNS/CDN, GitHub, dependency/security tooling, email/SMS/payment vendors if used.
  - Evidence:
  - Owner:
  - Date:
- [ ] Draft the system description auditors would test against: services provided, principal service commitments, infrastructure, people/process controls, and complementary user entity controls.
  - Evidence:
  - Owner:
  - Date:

### 2. Organizational Governance And Policies

- [ ] Assign executive sponsor, security owner, system owner, and control owners for each SOC 2 control family.
  - Evidence:
  - Owner:
  - Date:
- [ ] Publish and approve the core policy set: information security, access control, change management, incident response, risk management, vendor management, backup/DR, vulnerability management, acceptable use, data classification, and retention.
  - Evidence:
  - Owner:
  - Date:
- [ ] Establish employee/contractor onboarding evidence: NDA/confidentiality, security training, role approval, device/security baseline, and access request approval.
  - Evidence:
  - Owner:
  - Date:
- [ ] Establish offboarding evidence: access removal, device return or wipe, credential revocation, and owner signoff.
  - Evidence:
  - Owner:
  - Date:
- [ ] Create a formal risk register and schedule recurring risk assessment reviews.
  - Evidence:
  - Owner:
  - Date:
- [ ] Create a vendor/subprocessor inventory with data handled, business owner, contract/DPA status, SOC report review, and renewal review cadence.
  - Evidence:
  - Owner:
  - Date:
- [ ] Publish customer-facing security commitments or a security overview that matches the controls actually operated.
  - Evidence:
  - Owner:
  - Date:

### 3. Change Management And CI/CD Controls

- [ ] Re-check the repo control evidence from `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md`.
  - Evidence:
  - Owner:
  - Date:
- [ ] Prove branch protection is enabled for protected branches: required reviews, required status checks, no direct pushes, and stale-review dismissal where appropriate.
  - Evidence:
  - Owner:
  - Date:
- [ ] Prove CODEOWNERS or equivalent ownership review is enforced for production-impacting changes.
  - Evidence:
  - Owner:
  - Date:
- [ ] Prove GitHub `environment: production` approvals are enforced for production deploys.
  - Evidence:
  - Owner:
  - Date:
- [ ] Capture required-checks evidence for lint, type checks, tests, secret scanning, dependency review, CodeQL/SAST, image scanning, release policy, SBOM/provenance, and migration guards.
  - Evidence:
  - Owner:
  - Date:
- [ ] Define the monthly change-management sample process: pull request sample, approver, test evidence, deploy evidence, rollback evidence.
  - Evidence:
  - Owner:
  - Date:
- [ ] Confirm emergency-change and rollback procedures are documented and tested.
  - Evidence:
  - Owner:
  - Date:

### 4. Access Control, Tenant Isolation, And Encryption

- [ ] Re-check permission catalog coverage, forbidden-grant checks, role bundles, and RLS enforcement against current code.
  - Evidence:
  - Owner:
  - Date:
- [ ] Prove least-privilege production access for GitHub, cloud, database, observability, and third-party systems.
  - Evidence:
  - Owner:
  - Date:
- [ ] Establish periodic access reviews with reviewer, evidence, exceptions, and removal proof.
  - Evidence:
  - Owner:
  - Date:
- [ ] Replace placeholder SOPS age recipients with real recipients and real encrypted secrets.
  - Evidence:
  - Owner:
  - Date:
- [ ] Prove the decrypt/deploy path works with real SOPS keys without exposing secrets in logs or artifacts.
  - Evidence:
  - Owner:
  - Date:
- [ ] Prove encryption in transit and at rest for production data stores, backups, object storage, and service-to-service paths.
  - Evidence:
  - Owner:
  - Date:
- [ ] Record physical security inheritance from cloud/subservice SOC reports rather than trying to prove physical access in repo.
  - Evidence:
  - Owner:
  - Date:

### 5. Runtime Operations, Monitoring, Incident Response, And DR

- [ ] Re-check `.agents/knowledge-base/infra/monitoring/SIGNALS.md` and update the control matrix with current monitoring gaps.
  - Evidence:
  - Owner:
  - Date:
- [ ] Deploy or identify the production metrics backend and dashboards for service health, error rates, latency, saturation, and queue/job health.
  - Evidence:
  - Owner:
  - Date:
- [ ] Configure alert routing and on-call paging for production incidents.
  - Evidence:
  - Owner:
  - Date:
- [ ] Define SLOs or operational thresholds and prove alerts fire when thresholds are crossed.
  - Evidence:
  - Owner:
  - Date:
- [ ] Centralize logs for security-relevant events, admin actions, auth events, deploys, and data access where required.
  - Evidence:
  - Owner:
  - Date:
- [ ] Publish the incident response plan and run at least one tabletop exercise.
  - Evidence:
  - Owner:
  - Date:
- [ ] Maintain an incident log, including "no incidents" attestations for months with no events.
  - Evidence:
  - Owner:
  - Date:
- [ ] Prove backup creation, retention, offsite durability, and restore against the real managed production database.
  - Evidence:
  - Owner:
  - Date:
- [ ] Run and record a disaster recovery drill with RTO/RPO results and follow-up actions.
  - Evidence:
  - Owner:
  - Date:

### 6. Edge, Network, And Vulnerability Controls

- [ ] Resolve the tunnel-vs-load-balancer ADR so edge controls are attached to the real production path.
  - Evidence:
  - Owner:
  - Date:
- [ ] Apply and prove Cloudflare edge security controls: WAF managed rules, rate limits, DNSSEC, SSL Full (strict), HSTS, and origin protection.
  - Evidence:
  - Owner:
  - Date:
- [ ] Capture Terraform/apply output or API/dashboard exports showing the live edge state.
  - Evidence:
  - Owner:
  - Date:
- [ ] Define vulnerability severity SLAs and exception handling.
  - Evidence:
  - Owner:
  - Date:
- [ ] Prove recurring vulnerability/dependency scans and remediation tracking.
  - Evidence:
  - Owner:
  - Date:
- [ ] Prove production image/container provenance, pinning, signing, and release attestation are enforced.
  - Evidence:
  - Owner:
  - Date:

### 7. Evidence Operations And Type II Window

- [ ] Choose the evidence system of record: GRC tool, ticketing system, Drive folder, or repo-owned evidence index.
  - Evidence:
  - Owner:
  - Date:
- [ ] Define monthly evidence collection for access reviews, change samples, vendor reviews, vulnerabilities, backups, incidents, monitoring, security training, and policy acknowledgements.
  - Evidence:
  - Owner:
  - Date:
- [ ] Establish auditor-ready naming and retention for screenshots, exports, command output, and tickets.
  - Evidence:
  - Owner:
  - Date:
- [ ] Complete a readiness review with a CPA firm or qualified advisor.
  - Evidence:
  - Owner:
  - Date:
- [ ] Start the Type II evidence clock only after the control matrix is implemented and operating.
  - Evidence:
  - Owner:
  - Date:

### SOC 2 Exit Criteria

- [ ] Every CC1-CC9 control has an owner, implementation evidence, operating evidence, cadence, and exception process.
- [ ] GitHub protection, SOPS, Cloudflare edge controls, monitoring/alerting, and DR have live proof rather than repo-only declarations.
- [ ] Organizational controls exist outside the repo and have recurring evidence.
- [ ] A readiness reviewer agrees the evidence set is sufficient to start Type I or Type II fieldwork.

---

## Checklist 2: SOC 1 Scope Gate And ICFR Readiness

**Goal:** Keep SOC 1 out of scope unless WA-AAS becomes relevant to customers' internal control over financial reporting (ICFR). If it becomes in scope, define the transaction-processing controls before pursuing audit work.

**Current determination:** Out of scope based on the assessed finance footprint. The existing modules appear to support WA-AAS internal billing, credit optimization, formula parsing, and internal finance analysis, not customer financial-statement transaction processing.

**2026-06-15 gate closure:** SOC 1 remains out of scope. Evidence and product triggers are recorded in `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md`. Sections 2-5 below are closed as not applicable under the negative applicability gate; reopen them before any finance/payments/ledger/customer-reporting feature becomes customer ICFR-relevant.

### 1. SOC 1 Applicability Gate

- [x] Confirm whether any customer contract, procurement request, or auditor request requires a SOC 1 report.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#applicability-gate`; repo search found no SOC 1 contract/procurement/auditor demand.
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Confirm whether WA-AAS processes transactions that customers rely on for their own financial statements.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#applicability-gate`; `apps/finance-app/FINANCE_DATA_READINESS_CHECKLIST.md` keeps Finance transitional with production/staging and scheduled-ingestion gaps.
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Confirm whether WA-AAS performs money movement, payouts, disbursements, payment processing, payroll, tax reporting, claims processing, or billing on behalf of customers.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#applicability-gate`; finance APIs and service tools were reviewed as authenticated internal/preview/local artifact surfaces, not customer-on-behalf-of money movement.
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Confirm whether customer-facing reports from WA-AAS are used as source evidence for customer ICFR assertions.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#applicability-gate`; available report/export surfaces are transitional or preview-gated and not documented as customer ICFR source reports.
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] If all applicability checks are negative, write and approve a SOC 1 out-of-scope memo.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Revisit the scope memo before launching any new finance, payments, ledger, invoicing, payout, or customer-reporting feature.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#product-triggers-for-re-review`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15

### 2. Finance System Production Gate

Only continue this section if the applicability gate shows SOC 1 is required.

- [x] Not applicable under the 2026-06-15 out-of-scope gate: identify the in-scope financial system of record and its boundaries.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: make the finance data pipeline production-live; dispatch-only, fenced, or transitional paths are not enough for Type II evidence.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: map transaction flow from source event to metering, ledger, invoice/report, adjustment, reversal, and archive.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: define upstream and downstream systems, interfaces, data owners, and reconciliation points.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: define user-control considerations and customer responsibilities.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15

### 3. Transaction-Processing Controls

- [x] Not applicable under the 2026-06-15 out-of-scope gate: completeness control evidence for source events posting to ledger/invoice/report.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: accuracy control evidence for rates, formulas, terms, credits, taxes/fees, and calculations.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: validity and authorization control evidence for transaction posting.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: interface integrity evidence for Airtable/Sheets/Postgres/services/jobs.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: cutoff evidence for accounting-period recording.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: segregation-of-duties evidence for approver, biller, deployer, and ledger-adjuster responsibilities.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: financial audit trail evidence for ledger changes, corrections, approvals, and exports.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: exception-handling evidence for failed, duplicate, late, or corrected transactions.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: rate/formula change-control evidence.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15

### 4. SOC 1 ITGC Dependencies

These can inherit from the SOC 2 readiness track only when the controls are live and evidenced.

- [x] Not applicable under the 2026-06-15 out-of-scope gate: logical-access review evidence for an in-scope SOC 1 finance system.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: change-management evidence over SOC 1 finance code, schemas, rates, formulas, and jobs.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: scheduled-job and interface monitoring evidence for an in-scope SOC 1 finance system.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: backup/restore evidence for an in-scope SOC 1 finance data store.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: incident/problem-management records for finance-impacting SOC 1 events.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: vendor/subservice review evidence for providers affecting customer financial reporting data.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15

### 5. SOC 1 Evidence Window

- [x] Not applicable under the 2026-06-15 out-of-scope gate: build a SOC 1 control matrix with control objective, risk, control, owner, frequency, evidence, and sample method.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: complete a scoping call with a CPA firm before investing in Type I or Type II work.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: complete a Type I design review before starting Type II sampling.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15
- [x] Not applicable under the 2026-06-15 out-of-scope gate: start the Type II evidence clock only after the in-scope finance system is production-live and controls are operating.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
  - Owner: WA-AAS control owner
  - Date: 2026-06-15

### SOC 1 Exit Criteria

- [x] SOC 1 is documented as out of scope, with product triggers for re-review.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#product-triggers-for-re-review`
- [x] Conditional path is not applicable under the 2026-06-15 out-of-scope gate; if SOC 1 becomes required, the in-scope financial system must be production-live and have transaction-processing controls for completeness, accuracy, validity, interface integrity, cutoff, segregation of duties, and audit trail before audit work starts.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`
- [x] CPA scoping is deferred until a SOC 1 trigger fires; no Type II sampling starts while SOC 1 is out of scope.
  - Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#conditional-soc-1-work`

---

## Source References

- AICPA SSAE No. 18 resource: https://www.aicpa-cima.com/resources/download/aicpa-statement-on-standards-for-attestation-engagements-no-18
- SOC 2 Common Criteria overview: https://secureframe.com/hub/soc-2/common-criteria
- Trust Services Criteria overview: https://secureframe.com/hub/soc-2/trust-services-criteria
- Trust Services Criteria audit guidance: https://linfordco.com/blog/trust-services-critieria-principles-soc-2/
- Repo evidence to re-check before closing items: `.agents/knowledge-base/guardrails/{SECURITY-AND-SECRETS,RELEASE-AND-RUNTIME-OPS,CODE-QUALITY-AND-CI}.md`, `.agents/knowledge-base/infra/monitoring/SIGNALS.md`, `services/finance/*`, `apps/finance-app/*`, `module-catalog.yml`.
