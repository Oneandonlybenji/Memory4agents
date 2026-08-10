# CRM Document Signing Retention And Legal Hold Runbook - 2026-07-31

Status: Draft engineering/compliance operating policy. Legal/compliance approval and runtime enforcement proof are still required before production compliance claims.
Owner lane: CRM documents, `apps/crm-app` and `/backend/crm/documents`.
Related checklist: `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_SIGNING_COMPLIANCE_READINESS_CHECKLIST_2026-07-31.md`.

This runbook defines the required retention, legal-hold, data-subject, and backup/restore behavior for
the in-house CRM electronic-signature workflow. It is not legal advice. Legal/compliance must approve
the final schedules for the supported jurisdiction and document-type matrix.

## Evidence Stores In Scope

- `crm_documents`
- `crm_document_recipients`
- `crm_document_events`
- `crm_document_signing_sessions`
- `crm_document_signing_deliveries`
- `crm_document_signing_completions`
- CRM source-document assets in shared `asset_records`
- Signer attachment assets in shared `asset_records`
- Exported final artifacts and integrity verification outputs
- Provider delivery receipts and related support cases

## Default Retention Schedule

These defaults apply unless legal/compliance approves a stricter or shorter schedule for a specific
jurisdiction, template, customer contract, or regulatory category.

| Record class | Default retention | Disposition rule |
| --- | --- | --- |
| Drafts never sent | 90 days after last update | Delete draft metadata and unattached source assets if no legal hold exists. |
| Sent but incomplete documents | 7 years after send, expiration, decline, revoke, or void | Preserve recipient/session/delivery/audit evidence; disable active sessions when expired or revoked. |
| Completed agreements | Contract term plus 7 years, or 7 years after completion when term is unknown | Preserve final artifact, source hash, final hash, audit certificate, recipient records, completions, and delivery evidence. |
| Declined documents | 7 years after decline | Preserve decline timestamp, reason, sender notification evidence, source hash, delivery evidence, and audit trail. |
| Revoked or voided documents | 7 years after revoke/void | Preserve revoke/void event, disabled-session evidence, notifications, prior delivery evidence, and supersession link if a replacement exists. |
| Audit events | Same as the related document, minimum 7 years for sent documents | Never hard-delete while the related document is retained. Corrections must be new events. |
| Signing sessions | Same as the related document for metadata; raw tokens are never stored | Preserve token hash, status, auth method, challenge state, timestamps, and invalidation reason. |
| OTP/access-code attempts | Same as the related signing session for metadata | Preserve failed-attempt count and lockout state; never store raw OTPs or raw access codes. |
| Source documents | Same as the related document | Preserve asset id, checksum, filename, content type, size, upload timestamp, and scanner result when available. |
| Signer attachments | Same as the related completion | Preserve asset id, checksum, filename, content type, size, upload timestamp, and scanner result when available. |
| Delivery provider receipts | Same as the related document | Preserve provider, provider message id, delivery status, sent timestamp, failure reason, retry state, and webhook evidence. |
| Support evidence exports | 2 years after support case close unless legal hold or dispute requires longer | Store only redacted/minimum necessary exports in support systems. |
| Security monitoring events | 1 year hot, 7 years archived for public signing incidents | Preserve suspicious token probes, OTP lockouts, leaked-link incidents, and cross-tenant denials. |

## Legal Hold Behavior

A legal hold overrides deletion, purge, anonymization, and retention expiry for every affected record.

Required hold metadata:

- Hold id
- Hold type: litigation, regulatory, customer dispute, security incident, or internal investigation
- Organization id and workspace id
- Scope: document ids, template ids, account ids, contact ids, or incident ids
- Reason and legal/compliance owner
- Placed by and placed at
- Last review date and next review date
- Released by and released at, when applicable

Required behavior:

- [ ] A document under hold cannot be purged, anonymized, or have related assets deleted.
- [ ] Related audit events, signing sessions, delivery records, completions, source assets, signer attachments, exports, integrity outputs, and support cases inherit the hold.
- [ ] Legal hold status must be visible to compliance admins when viewing the document, template, affected account/contact, and retention queues.
- [ ] Legal hold status must not be hidden from support escalation views when the support action could delete, replace, reassign, resend, revoke, or export evidence.
- [ ] Hold release must create a new audit event and cannot rewrite the original hold event.
- [ ] If a data-subject deletion request conflicts with legal hold, preserve the retained records and record the denial rationale.

Current implementation gap:

- No first-class CRM document legal-hold table, admin-visible hold UI, or purge-job integration was proven in this pass. This runbook defines the required behavior; runtime enforcement remains a release gate.

## Data-Subject Request Handling

When a requester asks to access, correct, delete, or restrict personal data related to a signed document:

1. Confirm requester identity and authority for the relevant organization/workspace.
2. Identify affected document ids, recipient ids, contact ids, signing sessions, completions, source assets, signer attachments, delivery records, audit events, support cases, and provider records.
3. Classify each record as one of:
   - Deletable: draft-only data, unattached uploads, abandoned incomplete records outside retention, or support artifacts not needed for legal evidence.
   - Retained under contract/e-sign evidence: completed agreements, source/final hashes, audit trail, consent evidence, signer auth metadata, delivery receipts, and final artifacts.
   - Retained under legal hold or dispute: any scoped record covered by active hold, incident, audit mismatch, signer identity dispute, wrong-recipient case, or litigation/regulatory request.
4. Fulfill access/export requests with minimum necessary data and redaction for unrelated recipients.
5. Fulfill correction requests through corrective events or replacement documents; never edit prior audit evidence in place.
6. Fulfill deletion requests only for deletable records. For retained records, provide the retention reason, legal basis category, and next review/expiry date when policy allows.
7. Request provider-side deletion or restriction only for provider records that are not needed for contract/e-signature evidence or legal hold.
8. Record requester, handler, scope, decision, retained/deleted records, rationale, and timestamps in the support case.

## Backup And Restore Expectations

Backup and restore proof must show more than database availability. A successful drill for CRM document signing must prove:

- Restored `crm_documents` rows retain document status, source asset id/hash, final rendered hash, consent metadata, and template/version metadata.
- Restored `crm_document_recipients` rows retain role, routing order, status, signed/declined timestamps, and decline reason.
- Restored `crm_document_events` rows retain full audit metadata and event ordering.
- Restored `crm_document_signing_sessions` rows retain token hashes, auth policy, challenge state, expiration, invalidation, and lockout metadata without raw secrets.
- Restored `crm_document_signing_deliveries` rows retain provider id/message id/status/failure/retry evidence.
- Restored `crm_document_signing_completions` rows retain field values, signature evidence, attachment ids, and completion metadata.
- Restored shared asset records can still authorize and read source documents and signer attachments.
- Restored object-store data matches stored SHA-256 checksums.
- Export readback still renders the final artifact and audit certificate.
- Integrity verification still passes for completed documents.
- Legal holds remain visible and continue to block purge/delete actions after restore.

Current proof gap:

- No document-signing-specific backup/restore drill was executed in this pass. The master checklist keeps backup/restore verification open until a restored database/object-store proof captures the bullets above.

## Evidence Retrieval Rules

- Use authenticated CRM export and integrity endpoints for completed or declined document evidence.
- Keep raw signing tokens, OTPs, access codes, and token hashes out of support notes, logs, and customer-facing exports.
- Include final artifact hash and source asset hash when present.
- Include provider delivery evidence when delivery rows exist.
- Include the legal-hold marker and retention reason when records cannot be deleted.
- Redact unrelated recipient PII from support exports unless legal/compliance approves broader disclosure.

## Production Closeout Requirements

- Legal/compliance approves the retention schedule for the supported jurisdiction and document matrix.
- Engineering implements and tests purge, retention, and legal-hold enforcement.
- Compliance admins can see active holds and retention reasons.
- Data-subject requests have documented allow/deny evidence.
- Backup/restore drill proves database rows, object assets, final exports, audit trail, hashes, and legal holds survive restore.
- Provider DPA/security-term review confirms provider-side retention/deletion behavior.
