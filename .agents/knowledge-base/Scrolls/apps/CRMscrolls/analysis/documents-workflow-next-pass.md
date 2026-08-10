# CRM Documents Workflow Next Pass

This document turns the initial workflow review into a concrete next-pass plan for the CRM documents feature set.

It answers four practical questions:

1. What exists today in the codebase?
2. What is only modeled or mocked versus actually operational?
3. What should be considered table stakes relative to leading document-send and e-sign tools?
4. What should WA-AAS build next, in what order?

## Scope

This review covers:

- CRM documents schema in `apps/crm-tool/db/postgres-schema/010_crm_core.sql`
- Shared backend schema in `services/chat-gateway/src/main/resources/db/migration/V33__create_crm_schema.sql`
- CRM document UI flows in `apps/crm-tool/src/app/pages/documents`
- CRM document mock data and frontend models in:
  - `apps/crm-tool/src/app/data/documents/mock-documents.ts`
  - `apps/crm-tool/src/app/data/crm/mock-templates.ts`
  - `apps/crm-tool/src/app/models/documents/documents.ts`
  - `apps/crm-tool/src/app/logic/documentEditor.ts`

## Current State

### 1. The schema direction is stronger than the implementation

The data model already assumes a fairly advanced document workflow.

Relevant schema:

- `crm_templates`
- `crm_document_folders`
- `crm_documents`
- `crm_document_team_members`
- `crm_renewals`

`crm_documents` already includes support for:

- document status
- signing order
- signer authentication
- access codes
- tags
- requested attachments
- variables
- recipients
- versions
- audit trail
- comments
- obligations
- viewer analytics
- pricing tables
- CRM deal linkage
- payment tracking

This is a strong product direction. It is not a minimal schema.

### 2. The UI is currently prototype-grade, not production-grade

The CRM document pages are implemented as frontend-only flows that import local mock state.

Key files:

- `apps/crm-tool/src/app/pages/documents/documents.tsx`
- `apps/crm-tool/src/app/pages/documents/document-editor.tsx`
- `apps/crm-tool/src/app/pages/documents/document-detail.tsx`
- `apps/crm-tool/src/app/pages/documents/sign.tsx`
- `apps/crm-tool/src/app/pages/documents/bulk-send.tsx`

All of those flows currently read from:

- `apps/crm-tool/src/app/data/documents/mock-documents.ts`

There is no active data fetch path for documents in the CRM app pages reviewed here.

### 3. The backend currently stops at schema

There is a CRM documents schema in both the app-local generated pack and Flyway migration:

- `apps/crm-tool/db/postgres-schema/010_crm_core.sql`
- `services/chat-gateway/src/main/resources/db/migration/V33__create_crm_schema.sql`

But there is no corresponding backend repository/service implementation for CRM documents in:

- `services/chat-gateway/src/main/kotlin`

Search result summary:

- no CRM document read repository
- no CRM document write repository
- no document send service
- no signer event processing
- no reminder scheduler
- no signing flow backend

So the current product has a schema and a demo UI, but not a working runtime.

## Workflow Assessment

### What the current UX already models well

The prototype already covers many important concepts:

- sequential and parallel signing
- signer, approver, and viewer roles
- template-driven creation
- upload or blank-document start paths
- merge variables
- clause library usage
- version history
- comments and internal notes
- obligations tracking
- viewer analytics
- signer auth options
- attachment requests
- payment-at-signing
- bulk send
- renewals views

This means product direction is not the main problem.

### What is missing operationally

The major gaps are execution, persistence, and controls:

- no real document CRUD API
- no persistent state machine
- no delivery pipeline
- no reminder jobs
- no recipient-level event ingestion
- no immutable audit certificate generation
- no real signer identity verification
- no real attachment upload flow
- no payment provider integration
- no true versioned document source of truth
- no real analytics event stream
- no approval workflow engine

## Competitive Baseline

As of April 15, 2026, the mainstream baseline across leading tools such as DocuSign, Dropbox Sign, Adobe Acrobat Sign, and PandaDoc includes most of the following:

- reusable templates
- bulk send / send in bulk
- reminders and resend controls
- audit trails and completion certificates
- signer authentication options
- recipient routing and ordering
- attachment requests from signers
- internal approvals
- pricing or payment collection in workflow
- recipient engagement tracking
- web forms or intake-based document generation
- shared content/clause/template libraries

Official references used for the initial market check:

- DocuSign:
  - `https://www.docusign.com/products/electronic-signature`
  - `https://www.docusign.com/products/identify/idv`
  - `https://www.docusign.com/products/payments`
- Dropbox Sign:
  - `https://help.dropbox.com/share/how-to-send-signature-requests-in-bulk`
  - `https://help.dropbox.com/create-upload/how-to-create-a-dropbox-sign-template`
  - `https://help.dropbox.com/share/how-to-send-a-reminder-for-a-signature-request`
  - `https://help.dropbox.com/share/requesting-attachments-from-signers`
  - `https://help.dropbox.com/security/dropbox-sign-audit-trail-overview`
- Adobe Acrobat Sign:
  - `https://helpx.adobe.com/ph_fil/acrobat/web/e-sign-documents/request-e-signatures/send-in-bulk.html`
  - `https://helpx.adobe.com/sign/using/signer-identity-authentication-methods.html`
  - `https://helpx.adobe.com/sign/config/send-settings/recipient-groups.html`
- PandaDoc:
  - `https://support.pandadoc.com/en/articles/9714799-approval-workflow`
  - `https://support.pandadoc.com/pl/articles/9714822-przegladanie-analizy-dokumentu`
  - `https://support.pandadoc.com/en/articles/9714599-variables`
  - `https://support.pandadoc.com/en/articles/9714823-document-details`

The implication is simple:

- WA-AAS is already modeling many table-stakes features
- WA-AAS is not yet executing them as a live system

## Main Product Risks

### 1. Capability signaling exceeds actual runtime capability

The UI exposes advanced concepts like:

- OTP auth
- requested attachments
- payment collection
- analytics
- bulk send
- approvals

But the current flow is local-state simulation.

Risk:

- users and internal teams overestimate readiness
- implementation debt accumulates around a demo-only contract

### 2. The current schema is too denormalized for event-heavy workflow

`crm_documents` currently stores many workflow-heavy structures as JSON blobs:

- `recipients_json`
- `versions_json`
- `audit_trail_json`
- `comments_json`
- `obligations_json`
- `viewer_analytics_json`

This is acceptable for a prototype or snapshot model.

It becomes weaker once the system needs:

- recipient-level queries
- resend/reminder scheduling
- analytics aggregation
- signer event audits
- per-event retention/compliance logic
- high-volume bulk send operations

### 3. There is no durable state machine

The current statuses are useful:

- `draft`
- `sent`
- `viewed`
- `signed`
- `completed`
- `expired`
- `declined`
- `partially_signed`

But there is no evidence of enforced transition logic.

Risk:

- invalid transitions
- race conditions in sequential signing
- broken analytics
- inconsistent CRM reporting

### 4. Analytics are modeled as summaries, not events

The UI shows page-level dwell and recipient engagement, but there is no event collection pipeline yet.

Risk:

- analytics cannot be trusted
- automation based on engagement cannot be built cleanly later

## Recommended Build Order

The next pass should not start by adding more surface features.

It should start by making the existing workflow real.

### Phase 1. Make the document domain operational

Goal:

- replace mock-driven pages with real backend-backed document state

Build:

- CRM document read/write endpoints
- template read/write endpoints
- folder read/write endpoints
- document send action endpoint
- document detail endpoint
- recipient status endpoint

Minimum data changes:

- keep `crm_documents` for now
- add a backend service layer before doing large schema redesign

Exit criteria:

- `documents.tsx`, `document-detail.tsx`, `document-editor.tsx`, `bulk-send.tsx`, and `sign.tsx` no longer depend on `mock-documents.ts`

### Phase 2. Add a real document lifecycle engine

Goal:

- make status and routing reliable

Build:

- server-side state transition rules
- recipient-level progression rules for sequential signing
- send, resend, cancel, expire, decline, complete actions
- generated signer sessions/links with expiration

Recommended additions:

- `crm_document_recipients`
- `crm_document_events`
- `crm_document_signing_sessions`

Reason:

- recipients and events are first-class workflow entities
- they should not remain buried in JSON if this becomes a real product

### Phase 3. Add delivery, reminders, and audit artifacts

Goal:

- make sending operational and traceable

Build:

- email delivery integration for signature requests
- reminder job scheduling
- webhook/event ingestion from email/payment/storage providers where needed
- immutable completion certificate generation
- downloadable audit package

Recommended additions:

- `crm_document_deliveries`
- `crm_document_reminders`
- `crm_document_artifacts`

### Phase 4. Make signing and collection real

Goal:

- replace simulated sign flow with a real one

Build:

- actual signer identity verification policy execution
- actual file upload pipeline for requested attachments
- actual payment collection at signing
- final signed artifact generation

Recommended integrations:

- storage provider for uploaded artifacts
- payment provider
- email/SMS provider for auth and reminders

### Phase 5. Add internal approvals and negotiation controls

Goal:

- support higher-value contract workflows without process drift

Build:

- internal approval routing before send
- conditional approvals by template, amount, or risk flags
- redline / compare workflow linked to version history
- commenter permissions for internal versus external notes

Recommended additions:

- `crm_document_approvals`
- `crm_document_version_artifacts`

### Phase 6. Add trustworthy analytics and automation

Goal:

- make engagement and automation credible

Build:

- document open events
- page view / dwell events where applicable
- signer funnel analytics
- no-open and low-engagement automations
- renewal and obligation task creation from executed documents

Recommended additions:

- `crm_document_view_events`
- `crm_document_obligations`

## Recommended Data Shape Changes

Do not rewrite everything immediately.

Use a staged approach:

### Keep in `crm_documents` for now

- title
- high-level status
- template reference
- folder reference
- signing order
- language
- signer auth policy
- access code hash or reference
- CRM deal linkage
- summary counters
- current document artifact references

### Move out of JSON as the workflow becomes real

- recipients
- audit events
- comments
- versions
- obligations
- viewer analytics

These are better modeled as tables once the system becomes event-driven.

## Feature Recommendations By Priority

### Highest priority

- real backend document CRUD
- real send action
- real recipient persistence
- real document event log
- reminder scheduling
- completion certificate

### Medium priority

- approval routing
- attachment uploads
- payment collection
- renewal automation
- CRM autofill and variable validation

### Lower priority

- advanced analytics scoring
- in-person signing mode
- richer localization
- delegated signing
- recipient groups and fallback routing

## UX Recommendations

### Document editor

Improve reliability before adding more options:

- validate missing recipients and duplicate emails
- validate required merge fields before send
- preview per-recipient signing order before submission
- show explicit send warnings for auth, attachments, and payment requirements

### Bulk send

Upgrade from a demo page to a job-based flow:

- CSV upload
- import preview
- per-row validation
- duplicate detection
- per-recipient merge mapping
- send job progress and failures

### Sign flow

Make the runtime clearer and stricter:

- separate review, auth, attachments, payment, and completion as server-driven states
- persist partial progress
- make decline reasons structured and visible to sender workflow

### Document detail

Promote it from read-only summary to operational console:

- resend
- replace recipient
- void/cancel
- send reminder
- download certificate
- export audit trail
- mark obligation as task

## Suggested Implementation Sequence For This Repo

1. Add backend CRM document models, repositories, and service endpoints in `services/chat-gateway`.
2. Replace `mock-documents.ts` usage with API-backed hooks in `apps/crm-tool`.
3. Introduce normalized recipient and event tables before implementing reminders.
4. Add delivery and signer session handling.
5. Add completion artifacts, attachments, and payments.
6. Add approvals, analytics events, and automation.

## Recommended Definition Of Done For The Next Pass

The next pass should be considered successful if it delivers all of the following:

- at least one document can be created, sent, viewed, signed, and completed using persistent backend state
- recipient status is stored outside frontend-only mock data
- audit trail is generated from real backend events
- reminders and resend actions work against persisted documents
- the documents library and detail pages are API-backed

That would move this feature from polished prototype to the beginning of a real product surface.

## Bottom Line

The current documents workflow is not weak because it lacks ideas.

It is weak because the product is signaling a mature agreement workflow while the runtime is still mock-based.

The right next pass is not a design refresh and not a feature expansion sprint.

It is an operationalization sprint:

- make the workflow real
- normalize the event-heavy parts
- add the send/reminder/audit pipeline
- then layer approvals, analytics, and payments on top
