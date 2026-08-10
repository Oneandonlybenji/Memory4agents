# CRM Document Signing Compliance Operations Runbook - 2026-07-31

Status: Draft engineering runbook. Legal/compliance approval is still required before production claims say "compliant".
Owner lane: CRM documents, `apps/crm-app` and `/backend/crm/documents`.
Related checklist: `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md`.

This runbook is operational guidance for the in-house CRM electronic-signature workflow. It is not legal advice and does not convert the in-house flow into a certified, qualified, notarized, or trust-service-provider signature product.

## Current Source Of Truth

- CRM sender UI: `apps/crm-app/src/features/documents/pages/document-editor.tsx`
- CRM document list/detail UI: `apps/crm-app/src/features/documents/pages/documents.tsx` and `apps/crm-app/src/features/documents/pages/document-detail.tsx`
- Public signer UI: `apps/crm-app/src/features/documents/pages/sign.tsx`
- Backend controller: `services/legal/legal-service/documents/CrmDocumentsController.kt`
- Backend service: `services/legal/legal-service/documents/CrmDocumentsService.kt`
- Backend write repository: `services/legal/legal-service/documents/CrmDocumentsWriteRepository.kt`
- Delivery service: `services/legal/legal-service/documents/CrmDocumentDeliveryService.kt`
- Export renderer: `services/legal/legal-service/documents/CrmDocumentExportRenderer.kt`

## Supported Support Actions

### Evidence Export

When a sender, support agent, or compliance reviewer needs evidence for a completed or declined document:

1. Confirm the requester is authorized for the document organization/workspace.
2. Open the CRM document detail page for the document id.
3. Export the final audit packet through the authenticated CRM document export endpoint: `GET /backend/crm/documents/{documentId}/export`.
4. For completed documents, run the integrity endpoint before sending the export: `GET /backend/crm/documents/{documentId}/integrity`.
5. Preserve the exported artifact, integrity response, requester, timestamp, and reason in the support case.
6. Do not paste raw signing tokens, OTPs, access codes, or signature values into the support case.

Implemented evidence today:

- Full audit-event export without the normal detail-view event limit.
- UTC-labeled certificate timestamps.
- Source asset hash evidence when a source upload was used.
- Final rendered artifact SHA-256 evidence for completed documents.
- Signer attachment evidence by asset id, filename, content type, size, hash, and upload timestamp.
- Signing invitation provider evidence when delivery rows exist.
- Declined recipient timestamp/reason in the export packet.

Open evidence gaps:

- PDF/PDF-A canonical artifact decision.
- Source-file-backed rendering in the signer view.
- Hash chain or signed audit envelope.
- Full browser/runtime proof against a live backend/database.

### Decline Dispute

When a signer disputes a declined document:

1. Confirm the requester's identity and relationship to the document.
2. Read the document events and export packet.
3. Verify the declined recipient row includes `declined_at` and `decline_reason`.
4. Verify the audit event `document.declined` exists for the recipient.
5. Verify the sender notification event `document.decline_notification.sent` or `document.decline_notification.failed` exists.
6. Send the requester only the minimum necessary evidence packet. Redact unrelated recipients' PII when policy requires it.
7. If the signer says the decline was accidental, do not edit existing audit records. Create a new document version or wait for the future reassign/resend flow after legal approves the policy.

Implemented today:

- Decline stops completion.
- Decline reason is stored on recipient/document state and rendered in export.
- Public decline emails the original sender actor from `document.sent`.
- Later signing by an already-declined recipient is rejected.

Open gaps:

- Formal dispute-resolution policy.
- Reassign/resend flow for accidental decline.
- Legal-approved corrective event taxonomy.

### Signer Identity Dispute

When a signer claims someone else signed:

1. Export the audit packet and integrity response.
2. Inspect the signer auth method, challenge sent/verified timestamps, failed attempts, lockout state, client IP, and user-agent metadata.
3. Confirm the event actor and recipient id match the signing session recipient.
4. Confirm `document.signed` includes consent version/hash/action/timestamp and signature method evidence.
5. Confirm the final rendered hash matches the exported packet.
6. Escalate to compliance if the template required a stronger identity policy than the stored auth method.

Open gaps:

- Policy-driven identity tier by template, recipient, jurisdiction, and risk.
- SSO or identity-verification provider evidence.
- Runtime/browser proof for the full identity challenge path.

### Support-Assisted Resend

Current policy: support must not manually reuse, forward, or paste existing signing tokens for compliance-required templates.

Allowed today:

- Confirm whether original delivery rows exist.
- Ask the sender to create a new document when a fresh signing session is required.
- Use the evidence export to explain what happened on the previous document.

Not yet implemented:

- A first-class resend flow that invalidates or versions prior links.
- Retryable transactional outbox delivery.
- Reminder schedule controls.

### Revoke Or Void Request

Current policy: support must not represent a document as revoked or voided unless the first-class backend flow has written the terminal status, invalidated active sessions, and appended the lifecycle audit event.

Allowed today:

- Use the CRM document detail Revoke/Void action or authenticated backend route for scoped sent, viewed, or partially signed documents when the requester is authorized.
- Require a nonblank reason and preserve the requester, timestamp, and reason in the support case.
- Verify the document detail shows terminal `revoked` or `voided` status before telling the requester the action is complete.
- Verify the audit/export packet contains the lifecycle event and that active public signing sessions were invalidated.
- Preserve the exported evidence packet and the request.
- Advise the sender to create a replacement document only after legal/compliance approves the replacement path.

Not yet implemented:

- Automated recipient notification after revoke/void.
- First-class replacement/supersession links between the old document and the new document.

### Token Rotation And Invalidation Strategy

Raw public signing tokens are bearer secrets and are never stored as raw values. The backend stores token hashes and resolves public sessions by hashing the presented token.

Current strategy by trigger:

- Revoke/void: use the first-class revoke/void flow. Active signing sessions for the document are set to `invalidated`, the terminal document status is stored, and `document.revoked` or `document.voided` is appended.
- Resend: do not reuse or paste the original raw signing link. Until first-class resend exists, require a replacement document so new signing sessions and delivery evidence are minted under a new document record.
- Recipient change or wrong recipient: do not edit the existing recipient after send. Revoke or void the sent document when appropriate, then create a replacement document with the corrected recipient. Future reassign support must append old/new recipient evidence and invalidate the old recipient's sessions before issuing a new link.
- Suspected compromise or leaked link: preserve evidence, avoid recording the raw token, revoke/void the affected document when authorized and still open, and issue a replacement document only after compliance approves the incident path.
- Expiration: let expired sessions remain expired; do not rotate an expired link in place.

Future resend/reassign implementation must version or invalidate prior sessions in the same transaction or reliable outbox path that records replacement delivery evidence.

## Incident Runbook

### Leaked Signing Link

Severity: high for regulated or high-value documents; medium otherwise.

1. Record the reported token exposure time, reporter, document id if known, and exposure channel.
2. Do not paste the raw token into the incident record.
3. Check whether the token still resolves and whether the signing session is active.
4. If the document is not completed, escalate to engineering to invalidate active signing sessions or disable the document through an approved manual path.
5. Notify the sender that existing links may be compromised and a replacement document may be required.
6. Preserve audit events, delivery rows, and security events.

Open product gaps:

- First-class resend/reassign token replacement.
- Runtime proof for leaked-link handling.

### Wrong Recipient

Severity: high.

1. Confirm the intended and actual recipient details.
2. Export current document evidence.
3. Check delivery evidence and public signing session recipient binding.
4. If no signer action occurred, escalate for session invalidation.
5. If signer action occurred, escalate to legal/compliance before creating a replacement document.
6. Record corrective communications in the support case.

Open product gaps:

- Reassign recipient flow with old/new recipient evidence.
- Legal-approved correction workflow.

### Provider Delivery Compromise

Severity: high if provider account compromise is suspected; medium for isolated delivery failure.

1. Confirm the affected provider: Mailgun, Twilio, or other.
2. Preserve provider message id, delivery status, errors, and timestamps from CRM delivery rows.
3. Rotate provider credentials only through the approved secret-management process.
4. Disable affected delivery channels if compromise is credible.
5. Notify compliance and affected senders based on incident severity.

Open product gaps:

- Mailgun bounce/failure webhook ingestion into `crm_document_signing_deliveries`.
- Production provider configuration proof with credentials redacted.
- Vendor DPA/security-term evidence.

### Storage Compromise

Severity: critical.

1. Identify affected source assets, signer attachments, exports, and final artifact evidence.
2. Preserve asset ids and hashes; do not download or redistribute suspect objects unless incident handling requires it.
3. Run integrity verification for completed documents where stored hashes exist.
4. Escalate to security/compliance for object-store access review and credential rotation.
5. Assess whether legal hold must stop deletion or purge jobs.

Open product gaps:

- Malware scanning before source documents or signer attachments enter signed packets.
- Backup/restore drills that preserve hashes and audit evidence.
- Legal hold behavior.

### Audit Mismatch

Severity: high.

1. Export the document packet and run the integrity endpoint.
2. Compare stored final hash evidence with the recomputed export hash.
3. Check whether all expected audit events are present.
4. Preserve the mismatch response and do not edit audit rows.
5. Escalate to engineering and compliance.

Open product gaps:

- Hash chain or signed audit envelope.
- Append-only correction workflow.
- Monitoring/alerting for export and audit-write failures.

## Support SLAs

- Paper-copy request: acknowledge within 1 business day; fulfill or provide the sender-controlled fulfillment path within 5 business days after requester authorization is confirmed.
- Withdrawal of electronic consent: acknowledge within 1 business day; stop asking the signer to use the public signing link for the affected document; escalate to the sender and compliance for paper or alternate handling within 2 business days.
- Evidence export: acknowledge within 1 business day; provide authorized export/integrity packet within 2 business days for normal requests and same business day for active disputes or incidents.
- Signing dispute: acknowledge within 1 business day; preserve evidence immediately; complete initial audit review within 2 business days; escalate unresolved identity, decline, or wrong-recipient disputes to legal/compliance.
- Leaked signing link: acknowledge immediately during support hours; preserve evidence and escalate to engineering/security the same business day.

## Closeout Requirements Before Production Compliance Claim

- Legal/compliance approves supported jurisdiction and document-type matrix.
- Product owner approves identity policy for each template risk tier.
- Support owner approves this runbook and assigns named on-call/escalation owners.
- Security owner approves leaked-link, provider compromise, storage compromise, and audit mismatch handling.
- Runtime proof captures sender, signer, database, provider delivery, and export/integrity readback.
