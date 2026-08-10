# CRM Document Sending — Gap Analysis to Fully Green

**Date:** 2026-06-22
**Scope:** The document-sending feature in the CRM app surface (`apps/crm-app/src/features/documents/**` + `crm-documents/api.ts`, backed by `services/chat/chat-gateway/.../documents/**`).
**Goal:** Identify every gap that must be closed to flip the **P4 · Documents And Signing** section (and the two document-specific P9 items) of the finish-out checklist from `- [ ]` to `- [x]`.

> **Resolution pass (2026-06-22):** The codeable + locally-verifiable portion of this analysis has been executed — see
> `apps/crm-app/scrolls/checklists/crm-document-sending-green-checklist-2026-06-22.md` for the live status.
> Completed: bulk-send fake-success bug fixed, file-artifact "download/export" lies made honest, local-only actions explicitly
> deferred, kill-switch mechanism confirmed + unit-tested, schema/event DB proof captured (`db:crm:smoke`), `check-types` + `test`
> green. Remaining items are **runtime-blocked** (browser-prove flows, live kill-switch exercise, live send→DB proof) — they
> require a running backend stack + browser not available in the execution environment.

---

## 1. What "green" means here

Status is tracked in:

> `apps/crm-app/scrolls/checklists/crm-app-non-workflow-builder-finish-out-checklist-2026-06-19.md`

- **P4 · Documents And Signing** — lines 126–135 (7 items, all open).
- **P9 · Operational Readiness** — lines 192–193 (2 document-specific kill-switch items, open).

These are mostly **"browser-prove…"** items, so each requires *both* the underlying implementation gap closed *and* browser/DB evidence attached. A wired-but-unproven flow is not green.

---

## 2. Feature map (where things live)

| Layer | Path |
|---|---|
| UI feature | `apps/crm-app/src/features/documents/` |
| API client (queries/mutations) | `apps/crm-app/src/features/crm-documents/api.ts` |
| Routes | `apps/crm-app/src/app/crm-route-manifest.ts:320-393` |
| Contract paths | `apps/app-shell-app/contracts/crm/src/api-contract.ts` (`buildCrmDocumentSendPath`, `buildCrmPublicSigningSessionPath`) |
| Backend controller | `services/chat/chat-gateway/src/main/kotlin/chat/gateway/documents/CrmDocumentsController.kt` |
| Backend service / repos | `CrmDocumentsService.kt`, `CrmDocumentsWriteRepository.kt`, `CrmDocumentsReadRepository.kt` |
| Signing OTP notifier | `CrmDocumentSigningVerificationNotifier.kt` (Mailgun + Twilio) |
| DB schema | `services/chat/chat-gateway/src/main/resources/db/migration/V51__add_crm_document_runtime_tables.sql` |
| Backend-parity registry | `apps/crm-app/src/app/crm-backend-parity.ts` |

Routes in scope: `documents`, `document-new` (editor), `document-bulk`, `document-templates`, `document-contacts`, `document-renewals`, `document-clause-library`, `document-obligations`, `document-compare`, `document-detail`, `sign` (public).

---

## 3. Gaps grouped by type of work

### 3.1 Real functional gaps — code is a stub; build or formally defer

| Gap | Location | State |
|---|---|---|
| **`document-bulk` send is fake** — sets local `sent=true` + `toast.success`, no API call | `documents/pages/bulk-send.tsx:36-39` | Explicitly deferred in `crm-backend-parity.ts:204-210`. Wire to `sendCrmDocument` per recipient **or** keep the deferral honest. |
| **"Send" does not deliver to recipients** — backend creates signing-session tokens but never emails the signing link; the editor copies links to the clipboard instead | `CrmDocumentsWriteRepository.sendDocument` (no mail call) + `document-editor.tsx:268-312` | **Largest substantive gap.** Only the *OTP verification* path emails (via `CrmDocumentSigningVerificationNotifier`); actual document delivery to recipients is manual clipboard share. |
| **Templates & clauses are always mock** — even in live mode they fall back to fixtures because `GET /backend/crm/documents` does not return them | `crm-documents/api.ts:735-747` (`buildDocumentWorkspace` → `fallbackClauses`, `fallbackTemplates`) | Needs a backend source or explicit "derived/mock" labeling. |

### 3.2 Toast-only actions — wire-or-defer (P4 line 130)

These fire `toast.success(...)` with no persistence. Confirmed locations:

- **document-detail.tsx**: PDF download (`:163`), audit download (`:307`), add comment (`:441`), share signing link (`:812`), duplicate (`:813`), send reminder (`:814`)
- **documents.tsx** (list): delete / bulk-delete (`:259`/`:264`), rename (`:271`), export CSV (`:353`/`:560`), bulk send / duplicate / archive (`:643`/`:646`/`:649`), folder create (`:668`), row duplicate / reminder / export (`:1095`/`:1098`/`:1113`), move-to-folder (`:1341`/`:1357`), tag toggle (`:1396`)
- **renewals.tsx** (`:111`/`:114`), **obligations.tsx** (`:92`), **contacts.tsx** (`:71`/`:112`) — reminder / renew / complete / add / delete all local

Each must either persist through a backend mutation or be explicitly deferred (and ideally hidden — see P8 line 186: "exported/download actions either produce real artifacts or are hidden/deferred").

### 3.3 Wired but unproven — need evidence, not code (P4 lines 128, 129, 132)

These call real backends and just lack the required browser + DB proof:

- Document editor draft-save + send → `POST /backend/crm/documents`, `POST …/{id}/send` ✅ wired (`document-editor.tsx` `handleSave`/`handleSend`)
- Public signing page → session load, OTP challenge/verify, field completion, submit ✅ wired (`sign.tsx`)
- Document detail + list reads → live `GET /backend/crm/documents` with offline fallback ✅ wired

### 3.4 Kill-switch / operational gaps (P4 line 133, P9 lines 191–193)

- Exercise `NEXT_PUBLIC_CRM_DISABLE_PUBLIC_SIGNING=true` and confirm the unavailable-route UI appears.
- Exercise `NEXT_PUBLIC_CRM_DISABLE_DOCUMENT_CREATION=true`.
- Emit/alert `crm.operational.alert` on document/signing failure (P9 line 191).

### 3.5 Evidence to attach (P4 line 134)

Direct DB/event proof for: document draft, send, signing session, signature, and interaction events — across `crm_documents`, `crm_document_recipients`, `crm_document_events`, `crm_document_signing_sessions`.

---

## 4. P4 checklist item → gap mapping

| Checklist item (line) | Blocking gaps | Type |
|---|---|---|
| Browser-prove list/filters/detail/templates/contacts/renewals/obligations/clause-library/compare (128) | §3.3 (reads wired) + §3.1 templates/clauses mock | Evidence + small fix |
| Browser-prove draft create/save/send (129) | §3.3 (wired) | Evidence |
| Replace/defer toast-only actions (130) | §3.2 (full list) | Build-or-defer |
| Finish/defer `document-bulk` (131) | §3.1 bulk send | Build-or-defer |
| Browser-prove public signing flow (132) | §3.3 (wired) | Evidence |
| Exercise document/signing kill switches (133) | §3.4 | Operational |
| Attach DB/event proof (134) | §3.5 | Evidence |
| P9: `DISABLE_PUBLIC_SIGNING` (192) | §3.4 | Operational |
| P9: `DISABLE_DOCUMENT_CREATION` (193) | §3.4 | Operational |

---

## 5. Recommended path to green

1. **Decide the two product questions first** — they unblock 3 of 7 P4 items:
   - (a) Does "send" actually email recipients, or is clipboard-share the intended product?
   - (b) Is `document-bulk` real, or permanently deferred?
2. **Triage the toast-only list (§3.2)** — for each action: wire a mutation, or hide/defer it.
3. **Browser-prove** the already-wired editor + signing flows and capture DB readback (§3.3, §3.5).
4. **Exercise the three kill switches** (§3.4).
5. **Flip the P4 + two P9 boxes** once each has implementation + evidence.

**Effort shape:** The evidence items (128/129/132/133/134 + P9) are a focused browser+DB proof session — short, no code. The functional gaps (recipient email delivery, bulk send, templates source, toast-only triage) are the real engineering work and the bulk of the budget. Confirm the send-delivery product decision first; it is the largest unknown.

---

## 6. Current status snapshot

| Area | Status |
|---|---|
| Document editor (create draft + send) | Backend-wired; not browser-proven |
| Bulk send page | Stub (local toast only); deferred in parity registry |
| Public signing (`sign.tsx`) | Backend-wired; not browser-proven |
| Document detail read | Backend-wired; not browser-proven |
| PDF download / audit export | Toast-only stubs |
| Comments add | Mock data; no backend write |
| Duplicate / reminder / archive / tag / folder | Toast-only stubs |
| Clause library / templates | Mock data even in live mode |
| Signing OTP delivery (email + SMS) | Wired via Mailgun / Twilio |
| Signing-link delivery to recipients | Not emailed automatically; caller copies from clipboard |
| DB schema | Exists and smoke-tested |
