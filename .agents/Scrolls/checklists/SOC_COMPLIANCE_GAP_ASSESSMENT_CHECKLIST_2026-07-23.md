---
status: active
source-report: .agents/reports/data-security-compliance/SOC_COMPLIANCE_GAP_ASSESSMENT.md
source-basename: SOC_COMPLIANCE_GAP_ASSESSMENT.md
category: data-security-compliance
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/SOC_COMPLIANCE_GAP_ASSESSMENT_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# SOC_COMPLIANCE_GAP_ASSESSMENT — execution checklist

Source report: `SOC_COMPLIANCE_GAP_ASSESSMENT.md` (`.agents/reports/data-security-compliance/SOC_COMPLIANCE_GAP_ASSESSMENT.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** SOC Compliance Readiness Checklists — sections: How To Use These Checklists; Current Direction; Checklist 1: SOC 2 Readiness; Checklist 2: SOC 1 Scope Gate And ICFR Readiness; Source References.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/data-security-compliance/SOC_COMPLIANCE_GAP_ASSESSMENT.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Decide audit report target: readiness assessment, Type I, or Type II.
- [ ] Define the exact system boundary: applications, APIs, infrastructure, data stores, CI/CD, support processes, and excluded systems.
- [ ] Decide Trust Services Criteria scope: Security required; Availability/Confidentiality/Processing Integrity/Privacy optional by product need.
- [ ] Create a SOC 2 control matrix mapping CC1-CC9 to control owner, cadence, implementation evidence, operating evidence, and status.
- [ ] Identify subservice organizations and inherited controls: cloud provider, DNS/CDN, GitHub, dependency/security tooling, email/SMS/payment vendors if used.
- [ ] Draft the system description auditors would test against: services provided, principal service commitments, infrastructure, people/process controls, and complementary user entity controls.
- [ ] Assign executive sponsor, security owner, system owner, and control owners for each SOC 2 control family.
- [ ] Publish and approve the core policy set: information security, access control, change management, incident response, risk management, vendor management, backup/DR, vulnerability management, acceptable use, data classification, and retention.
- [ ] Establish employee/contractor onboarding evidence: NDA/confidentiality, security training, role approval, device/security baseline, and access request approval.
- [ ] Establish offboarding evidence: access removal, device return or wipe, credential revocation, and owner signoff.
- [ ] Create a formal risk register and schedule recurring risk assessment reviews.
- [ ] Create a vendor/subprocessor inventory with data handled, business owner, contract/DPA status, SOC report review, and renewal review cadence.
- [ ] Publish customer-facing security commitments or a security overview that matches the controls actually operated.
- [ ] Re-check the repo control evidence from `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md`.
- [ ] Prove branch protection is enabled for protected branches: required reviews, required status checks, no direct pushes, and stale-review dismissal where appropriate.
- [ ] Prove CODEOWNERS or equivalent ownership review is enforced for production-impacting changes.
- [ ] Prove GitHub `environment: production` approvals are enforced for production deploys.
- [ ] Capture required-checks evidence for lint, type checks, tests, secret scanning, dependency review, CodeQL/SAST, image scanning, release policy, SBOM/provenance, and migration guards.
- [ ] Define the monthly change-management sample process: pull request sample, approver, test evidence, deploy evidence, rollback evidence.
- [ ] Confirm emergency-change and rollback procedures are documented and tested.
- [ ] Re-check permission catalog coverage, forbidden-grant checks, role bundles, and RLS enforcement against current code.
- [ ] Prove least-privilege production access for GitHub, cloud, database, observability, and third-party systems.
- [ ] Establish periodic access reviews with reviewer, evidence, exceptions, and removal proof.
- [ ] Replace placeholder SOPS age recipients with real recipients and real encrypted secrets.
- [ ] Prove the decrypt/deploy path works with real SOPS keys without exposing secrets in logs or artifacts.
- [ ] Prove encryption in transit and at rest for production data stores, backups, object storage, and service-to-service paths.
- [ ] Record physical security inheritance from cloud/subservice SOC reports rather than trying to prove physical access in repo.
- [ ] Re-check `.agents/knowledge-base/infra/monitoring/SIGNALS.md` and update the control matrix with current monitoring gaps.
- [ ] Deploy or identify the production metrics backend and dashboards for service health, error rates, latency, saturation, and queue/job health.
- [ ] Configure alert routing and on-call paging for production incidents.

### Phase 3 — How To Use These Checklists

- [ ] Assess & close: `[ ]` means the item is open or not yet proven in this artifact.
- [ ] Assess & close: `[x]` means the item has current evidence and an owner/date recorded.
- [ ] Assess & close: Keep repo proof, live production proof, and manual/org proof separate.
- [ ] Assess & close: SOC Type I readiness means control design can be shown at a point in time.
- [ ] Assess & close: SOC Type II readiness means controls operated effectively over an evidence window, typically 3-12 months.
- [ ] Assess & close: A licensed CPA firm must perform the actual SOC examination.

### Phase 4 — Checklist 1: SOC 2 Readiness

- [ ] Assess & close: Evidence:
- [ ] Assess & close: Evidence:
- [ ] Assess & close: Evidence:
- [ ] Assess & close: Evidence:
- [ ] Assess & close: Evidence:
- [ ] Assess & close: Evidence:
- [ ] Assess & close: Evidence:
- [ ] Assess & close: Evidence:

### Phase 5 — Checklist 2: SOC 1 Scope Gate And ICFR Readiness

- [ ] Assess & close: Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#applicability-gate`; repo search found no SOC 1 contract/procurement/auditor demand.
- [ ] Assess & close: Owner: WA-AAS control owner
- [ ] Assess & close: Date: 2026-06-15
- [ ] Assess & close: Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#applicability-gate`; `apps/finance-app/FINANCE_DATA_READINESS_CHECKLIST.md` keeps Finance transitional with production/staging and scheduled-ingestion gaps.
- [ ] Assess & close: Owner: WA-AAS control owner
- [ ] Assess & close: Date: 2026-06-15
- [ ] Assess & close: Evidence: `.agents/reports/data-security-compliance/SOC_1_OUT_OF_SCOPE_MEMO_2026_06_15.md#applicability-gate`; finance APIs and service tools were reviewed as authenticated internal/preview/local artifact surfaces, not customer-on-behalf-of money movement.
- [ ] Assess & close: Owner: WA-AAS control owner

### Phase 6 — Source References

- [ ] Assess & close: AICPA SSAE No. 18 resource: https://www.aicpa-cima.com/resources/download/aicpa-statement-on-standards-for-attestation-engagements-no-18
- [ ] Assess & close: SOC 2 Common Criteria overview: https://secureframe.com/hub/soc-2/common-criteria
- [ ] Assess & close: Trust Services Criteria overview: https://secureframe.com/hub/soc-2/trust-services-criteria
- [ ] Assess & close: Trust Services Criteria audit guidance: https://linfordco.com/blog/trust-services-critieria-principles-soc-2/
- [ ] Assess & close: Repo evidence to re-check before closing items: `.agents/knowledge-base/guardrails/{SECURITY-AND-SECRETS,RELEASE-AND-RUNTIME-OPS,CODE-QUALITY-AND-CI}.md`, `.agents/knowledge-base/infra/monitoring/SIGNALS.md`, `services/finance/*`, `apps/finance-app/*`, `module-catalog.yml`.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/data-security-compliance/SOC_COMPLIANCE_GAP_ASSESSMENT.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
