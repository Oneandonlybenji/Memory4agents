# CRM Document Template Compliance Review Checklist - 2026-07-31

Status: Required governance gate - open until completed for each live agreement template.
Owner: crm-team
Applies to: Every CRM agreement template that can be sent for customer signature through `/backend/crm/documents`.
Related readiness gate: `CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md`.

This is an engineering and operating checklist, not legal advice. Legal/compliance must approve the
completed review record before the template can be enabled for live customers.

## Use Rules

- [ ] Create one completed copy of this checklist per agreement template and template version.
- [ ] Block live-customer enablement until legal/compliance, template owner, engineering, and support approvals are recorded.
- [ ] Re-run this checklist for any change to legal text, merge fields, pricing clauses, signer roles, routing order, authentication policy, retention handling, or processor use.
- [ ] Preserve the approved checklist with the template version evidence so later disputes can prove which controls applied.
- [ ] Until app-level approval enforcement exists, the launch approver must reject any template missing a completed review record.

## Template Record

- [ ] Template name:
- [ ] Template id or record key:
- [ ] Template version:
- [ ] Owning team:
- [ ] Template owner:
- [ ] Legal reviewer:
- [ ] Compliance reviewer:
- [ ] Engineering reviewer:
- [ ] Support reviewer:
- [ ] Intended launch date:
- [ ] Review completion date:

## Jurisdiction And Document-Type Scope

- [ ] Approved launch jurisdictions are listed.
- [ ] Document type/category is listed.
- [ ] The template is not used for blocked classes unless counsel explicitly approves the class in writing.
- [ ] Wills, trusts, powers of attorney, court filings, notices requiring paper delivery, notarized documents, regulated healthcare/finance/legal records, and qualified-signature workflows are either excluded or specifically approved.
- [ ] If EU/UK advanced or qualified signatures are needed, the template is routed to an approved provider path instead of the in-house signer.
- [ ] Launch copy does not represent the in-house workflow as certified, notarized, advanced, or qualified.

## Legal Text And Merge Fields

- [ ] Legal text source is identified.
- [ ] Legal text owner approved the exact final text.
- [ ] Merge fields are listed with source system, data owner, required/optional status, and fallback behavior.
- [ ] Pricing, term length, renewal, cancellation, liability, governing law, and payment clauses are reviewed.
- [ ] Any dynamic clause selection logic is documented and approved.
- [ ] Preview evidence proves the signer sees the exact final generated agreement before signing.
- [ ] Source asset id and SHA-256 hash evidence are recorded when the template uses uploaded source files.

## Signers, Routing, And Authority

- [ ] Required signer roles are listed.
- [ ] Viewer roles are listed separately and cannot sign or decline.
- [ ] Parallel or sequential routing is selected and approved.
- [ ] Sequential routing order is documented for every required signer.
- [ ] Recipient reassign policy is approved.
- [ ] Sender/admin override policy is approved and cannot forge signer completion.
- [ ] Required signer authority checks are documented for the target customer segment.

## Authentication And Intent

- [ ] Risk tier is selected: low, standard, elevated, or provider-required.
- [ ] Approved signer authentication method is selected for the risk tier.
- [ ] "None" authentication is allowed only for explicitly low-risk templates.
- [ ] Email OTP, SMS OTP, access code, SSO, or identity-verification provider evidence is required when the risk tier calls for it.
- [ ] Consent text version and hash are recorded.
- [ ] Final sign action copy is reviewed.
- [ ] Typed, drawn, uploaded, and click-to-sign methods are confirmed to produce equivalent evidence fields when enabled.

## Evidence Packet Requirements

- [ ] Final artifact format is selected: immutable HTML plus audit certificate, PDF/A, or provider-backed signed PDF.
- [ ] Final artifact includes signer names, roles, timestamps in UTC, auth method, consent version/hash, field values, signature value or image, attachment evidence, delivery evidence, and audit trail.
- [ ] Source-document hash and final-rendered hash are included.
- [ ] Integrity verification API output is recorded for the completed template smoke.
- [ ] Export packet escaping has been verified for dynamic text fields.
- [ ] Decline, expiration, revoke/void, resend, and reassign evidence expectations are documented for this template.

## Delivery, Processor, And Privacy Controls

- [ ] Invitation delivery channel is selected and processor is listed.
- [ ] Delivery success/failure evidence requirements are listed.
- [ ] SMS delivery is separately reviewed if SMS links are enabled.
- [ ] Reminder schedule, sender controls, suppression, and opt-out behavior are approved if reminders are enabled.
- [ ] Privacy-policy and terms references cover electronic records, retention, processors, and support access.
- [ ] Vendor DPA/security-term evidence is attached for each processor used by this template.
- [ ] Sensitive logs and monitoring dashboards are reviewed for redaction of tokens, OTPs, access codes, signature values, and PII.

## Retention, Legal Hold, And Support

- [ ] Retention schedule is selected for drafts, sent incomplete documents, completed agreements, audit trails, attachments, and delivery logs.
- [ ] Legal hold behavior is documented and visible to compliance admins.
- [ ] Data-subject request handling distinguishes records that can be deleted from records retained under contract or legal hold.
- [ ] Support flow for paper-copy requests is documented.
- [ ] Support flow for electronic-consent withdrawal is documented.
- [ ] Support flow for evidence export, decline dispute, signer identity dispute, leaked signing link, and wrong recipient is documented.
- [ ] Backup/restore expectations preserve artifacts, audit records, and integrity verification evidence.

## Runtime Proof Before Live Use

- [ ] Authenticated sender creates a draft from the template.
- [ ] Source upload or generated agreement preview is visible before send.
- [ ] Send creates the expected recipients, sessions, deliveries, and audit events.
- [ ] Public signer session loads without authenticated CRM shell access.
- [ ] Required authentication challenge and verification work for the selected risk tier.
- [ ] Signer reviews the final agreement, accepts consent, completes required fields, and signs.
- [ ] Completion persists the final artifact, hashes, audit trail, recipient state, and delivery evidence.
- [ ] Export readback and integrity verification pass.
- [ ] Negative proof covers invalid token, expired token, revoked/invalidated token, wrong recipient, and cross-tenant denial.
- [ ] Accessibility proof covers keyboard flow, visible focus, screen-reader labels, error recovery, and mobile layout.

## Approval Record

- [ ] Template owner approval name/date:
- [ ] Legal approval name/date:
- [ ] Compliance approval name/date:
- [ ] Engineering approval name/date:
- [ ] Support approval name/date:
- [ ] Launch approver name/date:
- [ ] Open waivers with approver/date/rationale:

## Change-Control Triggers

- [ ] Legal text changed.
- [ ] Merge fields changed.
- [ ] Pricing clauses changed.
- [ ] Signer roles changed.
- [ ] Routing order changed.
- [ ] Authentication policy changed.
- [ ] Retention or legal-hold handling changed.
- [ ] Processor/vendor path changed.
- [ ] Export artifact format changed.
- [ ] Public signing UX or consent text changed.

Any checked trigger requires a new template version review before live-customer use.
