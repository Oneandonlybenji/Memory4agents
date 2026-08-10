# CRM Document Signing Release Gate - 2026-08-01

Status: No-Go for production compliance claims until the linked readiness checklist is closed or every remaining critical gap has a dated legal/compliance waiver.
Owner lane: CRM documents, `apps/crm-app` and `/backend/crm/documents`.
Primary checklist: `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md`.

This gate is an engineering release control. It does not provide legal advice and does not turn the in-house signing flow into a certified, qualified, notarized, or trust-service-provider signature product.

## Blocking Rule

Release cannot claim the CRM agreement-sending and signing workflow is compliance ready unless one of these is true:

- Every critical checklist row in the primary readiness checklist is checked with source, test, runtime, provider, or legal evidence.
- Every unchecked critical row has a waiver that names the approver, approval date, scope, customer segment, expiration date, compensating controls, and rollback condition.

Rows that require legal/compliance, provider, runtime, security, or data-retention proof cannot be waived by engineering alone.

## Critical Evidence Groups

- Legal scope and counsel approval for jurisdictions and supported document classes.
- Signer consent text, consent hash/version, signer intent, and post-signing evidence retrieval.
- Identity/authentication policy by template, recipient, jurisdiction, and risk tier.
- Tamper-evident audit evidence, append-only normal app paths, export certificate, and hash verification.
- Exact source/final document rendering, source/final artifact hashes, attachments, and malware-scan policy.
- Sequential signing lifecycle, resend/reassign/revoke/void/decline/expiration behavior, and delivery outbox or retry policy.
- Provider evidence for email/SMS/storage/monitoring and vendor DPA/security-term confirmation.
- Tenant isolation, secret hygiene, sensitive-data protection, and token invalidation policy.
- Accessibility, browser/runtime proof, database readback, provider delivery readback, and final export readback.

## Waiver Requirements

A waiver must be stored with the release record and include:

- Checklist row id or exact checklist text.
- Why the row is not closed.
- Named legal/compliance approver when the row affects legal, privacy, security, retention, provider, or customer-facing claims.
- Named engineering owner for the compensating control.
- Expiration date or condition that forces re-review.
- Customer/document scope where the waiver applies.
- Customer-facing claim language that is still allowed.
- Customer-facing claim language that is blocked.

## No-Go Conditions

Release remains blocked if any of these are true:

- The readiness checklist status is `Open` and no waiver covers the remaining critical rows.
- A sender can expose raw signing links for compliance-required templates.
- A signer can complete without consent, document review, required fields, and authentication policy evidence.
- A completed document lacks exportable audit evidence, source/final hash evidence, or integrity verification.
- Provider delivery, database rows, or browser runtime proof cannot be produced for the release candidate.
- Legal/compliance has not approved the jurisdiction and document-type matrix.

## Evidence To Attach Before Go

- The final readiness checklist diff or version.
- Browser proof for authenticated sender and public signer flows.
- Backend/API proof for create, send, challenge, verify, sign, export, and integrity endpoints.
- Database readback for documents, recipients, events, signing sessions, deliveries, completions, and assets.
- Provider evidence with secrets and recipient PII redacted according to policy.
- Final export and integrity verification output.
- Named release decision with approvers, waivers, expiration dates, and blocked claim language.
