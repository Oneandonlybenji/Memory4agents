# Legal App Production Readiness

Completion checklist: [../checklists/LEGAL_APP_COMPLETION_CHECKLIST.md](../checklists/LEGAL_APP_COMPLETION_CHECKLIST.md).

## Current ownership posture

- Route owner: `legal`
- Contract backend: backend-owned reads and contract action acknowledgement through `/backend/legal`
- Session requirement: authenticated workspace users
- Shell policy: Legal owns review/compliance/IP/matter state; CRM remains the document artifact and signing execution owner
- Ownership decision date: 2026-05-25. No document execution ownership change is planned for this promotion pass.

## Route matrix

| Route | State | Auth | Data policy | Fallback | Notes |
| --- | --- | --- | --- | --- | --- |
| `/legal` | ready | session-required | backend | disabled | Legal operations dashboard reads intake, matters, deadlines, and core legal work from `/backend/legal` |
| `/legal/contracts` | ready | session-required | backend | disabled | Primary contracts surface reads from `/backend/legal` |
| `/legal/contracts/new` | ready | session-required | backend | disabled | Contract-builder actions post to `/backend/legal/contracts/actions` |
| `/legal/contracts/preview` | ready | session-required | backend | disabled | Preview and send actions post to `/backend/legal/contracts/actions` |
| `/legal/compliance` | ready | session-required | backend | disabled | Reads Legal-owned compliance records |
| `/legal/intellectual-property` | ready | session-required | backend | disabled | Reads Legal-owned IP records |
| `/legal/litigation` | ready | session-required | backend | disabled | Reads Legal-owned matter records |

## Route ownership and boundaries

- CRM-backed document signing, templates, and obligations remain delegated via compatibility redirects to CRM routes:
  - `/legal/documents/*` → `/crm/documents/*`
- Legal-owned records in `/backend/legal` may reference CRM document IDs, but Legal must not become the signing artifact source of truth without a follow-up ADR, route contract update, and runbook update.
- `/legal/*` production promotion still requires deployed staging route smoke.

## Fallback and observability

- Fallback is disabled in production unless a route-specific policy is explicitly changed.
- Route telemetry events use `legal.route.*` naming and should map to backend availability/error dashboards.
- Reliability telemetry is mapped to app-shell event candidates `legal.backend.miss`, `legal.data.stale`, and `legal.mutation.failed`, with runtime hooks in Legal read/write paths.

## Operational runbook

- Legal document/signing handoff operations: `.agents/apps/Legalscrolls/runbooks/DOCUMENT_SIGNING_RUNBOOK.md`.
