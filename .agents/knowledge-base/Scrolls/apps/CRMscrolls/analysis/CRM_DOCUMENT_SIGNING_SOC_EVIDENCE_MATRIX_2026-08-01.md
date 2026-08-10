# CRM Document Signing SOC Evidence Matrix

Date: 2026-08-01
Workflow: CRM in-house document sending and signing
Status: Evidence map only; not a SOC 2 or SOC 3 attestation.

## Source Anchors

- AICPA & CIMA - 2017 Trust Services Criteria, with revised points of focus 2022: https://www.aicpa-cima.com/resources/download/2017-trust-services-criteria-with-revised-points-of-focus-2022
- AICPA & CIMA - SOC 3 overview: https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-3

## Use Rules

- Do not claim SOC 2 compliance, SOC 3 compliance, or audit readiness from this matrix alone.
- Treat this as a control-evidence map for enterprise sales, internal scoping, and auditor prep.
- A CPA firm must define the audit scope, period, control descriptions, population samples, evidence requests, and final opinion.
- SOC 3 public claims should only follow an appropriate SOC report and approved public-use language.

## Candidate Scope

- In scope: CRM document draft creation, source-asset capture, recipient routing, signer authentication, public signing sessions, consent capture, completion persistence, delivery records, final export packet, integrity checks, retention/legal-hold runbooks, and support operations.
- Out of scope until explicitly approved: non-U.S. e-signing, consumer/high-risk document classes, qualified/eIDAS signatures, identity-proofing provider flows, SMS invitation delivery, and PDF/PDF-A provider-backed artifact generation.

## Evidence Map

| Control Area | Candidate SOC Category | Current Evidence | Open Evidence Gap | Launch Gate |
| --- | --- | --- | --- | --- |
| Governance and accountable owners | Security CC1, CC2 | Compliance checklist and operations/template runbooks define required owners and approvals. | Named legal, compliance, engineering, support, and launch approvers are not captured. | Owner register must be completed before sales or production claims. |
| Risk and legal scope | Security CC3, Privacy | Legal scope matrix defines U.S.-only, B2B/commercial scope, blocked document classes, and state permitlist gates. | Counsel approval date and signed scope acceptance are missing. | Legal/compliance approval required before "compliant" language. |
| Access control and signer authentication | Security CC6 | Backend proof covers token hashing, OTP/access-code challenge paths, lockouts, rate-limit tiering, and authenticated signer anti-forgery. | Policy-driven template risk tiers and admin override governance remain open. | Compliance-required templates must block signer auth of `none`. |
| Tenant isolation | Security CC6, Confidentiality | Existing tests cover scoped child recipient/event reads, public token joins, authenticated interaction denial, and asset download denial. | Database RLS and broader authenticated list/get/export/send API cross-tenant tests remain open. | RLS/runtime tenant proof required for launch. |
| Change management for templates and document versions | Security CC8, Processing Integrity | Template review checklist defines owner sign-off and change-control triggers. | Admin-visible template/version history and sent-document content locking are not implemented. | Template/version audit history required before live templates. |
| Processing completeness and accuracy | Processing Integrity | Completion persistence, final hash capture, export rendering, delivery evidence export, and integrity API proof are recorded. | End-to-end create -> upload -> send -> auth -> sign -> export runtime proof remains open. | Full smoke against real backend/database required. |
| Audit trail integrity | Security CC7, Processing Integrity | Audit events include actor, recipient, auth, consent, client metadata, delivery/export evidence, and UTC timestamps across focused tests. | Append-only enforcement and hash-chain/signed audit-envelope controls remain open. | Tamper-detection design must be implemented or formally waived. |
| Confidentiality of signing links and secrets | Security CC6, Confidentiality | Public tokens are stored by hash; public responses omit raw tokens and token hashes; CRM sender clipboard fallback was removed and send response mapping accepts missing tokens. | Backend compile proof for nullable-token send-response sanitization is blocked by current Gradle/KSP instability. | Backend compile/test proof required before release. |
| Availability and recovery | Availability | Retention/legal-hold runbook defines backup/restore drill expectations and evidence retrieval checks. | No restored database/object-store drill has been run for this workflow. | Restore drill and integrity readback required. |
| Vendor and subprocessor governance | Confidentiality, Privacy, Security CC9 | Provider evidence requirements are listed for Mailgun, Twilio, object storage, analytics, monitoring, and identity verification. | Executed DPAs/security terms are not confirmed from account records. | Vendor DPA/security-term confirmation required. |
| Privacy lifecycle | Privacy | Retention/legal-hold runbook defines data-subject access, correction, deletion, restriction, retained evidence, and legal-hold denial handling. | Runtime legal-hold tables, purge jobs, privacy-policy references, and processor notices remain open. | Privacy-policy/terms references and runtime enforcement required. |
| Monitoring and incident response | Security CC7 | Operations runbook defines support and incident handling; tests emit security events for suspicious public-token and auth failures. | Alerts for delivery failures, public signing error rates, OTP lockouts, export failures, audit-write failures, and token probes need production tuning. | Monitoring dashboard/alert proof required. |
| Report use and customer claims | SOC 2 / SOC 3 report-use governance | This matrix separates implementation evidence from attestation claims. | CPA scope, management assertion, auditor report, and approved sales language are missing. | No SOC 2/SOC 3 claims until signed approval exists. |

## Sales-Language Guardrail

Allowed before attestation:

- "We maintain an internal SOC evidence map for CRM document signing controls."
- "Specific controls and evidence can be reviewed under NDA as part of vendor security review."

Not allowed before attestation:

- "SOC 2 compliant"
- "SOC 2 ready"
- "SOC 3 certified"
- "Auditor-approved e-signing controls"

## Required Closeout Evidence

- Legal requirements matrix with counsel approval date.
- Named owner and launch approver register.
- Backend and frontend test outputs for the signed workflow.
- Browser/runtime proof for sender and signer flows.
- Database/object-store restore drill with final export integrity verification.
- Vendor DPA/security-term confirmation record.
- Monitoring and alert proof for the production-like environment.
- CPA/auditor scoping decision if enterprise sales will reference SOC 2 or SOC 3.
