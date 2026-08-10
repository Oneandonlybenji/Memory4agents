---
status: active
source-report: .agents/reports/app-crm/CRM_DOCUMENT_SENDING_GAP_ANALYSIS_2026-06-22.md
source-basename: CRM_DOCUMENT_SENDING_GAP_ANALYSIS_2026-06-22.md
category: app-crm
lane: CRMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/CRM_DOCUMENT_SENDING_GAP_ANALYSIS_2026_06_22_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CRM_DOCUMENT_SENDING_GAP_ANALYSIS_2026_06_22 — execution checklist

Source report: `CRM_DOCUMENT_SENDING_GAP_ANALYSIS_2026-06-22.md` (`.agents/reports/app-crm/CRM_DOCUMENT_SENDING_GAP_ANALYSIS_2026-06-22.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM Document Sending — Gap Analysis to Fully Green — sections: 1. What "green" means here; 2. Feature map (where things live); 3. Gaps grouped by type of work; 4. P4 checklist item → gap mapping; 5. Recommended path to green; 6. Current status snapshot.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DOCUMENT_DELIVERY_FINISH_CHECKLIST.md` — 25/27 done (93%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_DS_GAP_CLOSURE_2026-07-11.md` — 0/7 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-crm/CRM_DOCUMENT_SENDING_GAP_ANALYSIS_2026-06-22.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1. What "green" means here

- [ ] Assess & close: **P4 · Documents And Signing** — lines 126–135 (7 items, all open).
- [ ] Assess & close: **P9 · Operational Readiness** — lines 192–193 (2 document-specific kill-switch items, open).

### Phase 3 — 3. Gaps grouped by type of work

- [ ] Assess & close: **document-detail.tsx**: PDF download (`:163`), audit download (`:307`), add comment (`:441`), share signing link (`:812`), duplicate (`:813`), send reminder (`:814`)
- [ ] Assess & close: **documents.tsx** (list): delete / bulk-delete (`:259`/`:264`), rename (`:271`), export CSV (`:353`/`:560`), bulk send / duplicate / archive (`:643`/`:646`/`:649`), folder create (`:668`), row duplicate / reminder / export (`:1095`/`:1098`/`:1113`), move-to-folder (`:1341`/`:1357`), tag toggle (`:1396`)
- [ ] Assess & close: **renewals.tsx** (`:111`/`:114`), **obligations.tsx** (`:92`), **contacts.tsx** (`:71`/`:112`) — reminder / renew / complete / add / delete all local
- [ ] Assess & close: Document editor draft-save + send → `POST /backend/crm/documents`, `POST …/{id}/send` ✅ wired (`document-editor.tsx` `handleSave`/`handleSend`)
- [ ] Assess & close: Public signing page → session load, OTP challenge/verify, field completion, submit ✅ wired (`sign.tsx`)
- [ ] Assess & close: Document detail + list reads → live `GET /backend/crm/documents` with offline fallback ✅ wired
- [ ] Assess & close: Exercise `NEXT_PUBLIC_CRM_DISABLE_PUBLIC_SIGNING=true` and confirm the unavailable-route UI appears.
- [ ] Assess & close: Exercise `NEXT_PUBLIC_CRM_DISABLE_DOCUMENT_CREATION=true`.

### Phase 4 — 5. Recommended path to green

- [ ] Assess & close: **Decide the two product questions first** — they unblock 3 of 7 P4 items:
- [ ] Assess & close: (a) Does "send" actually email recipients, or is clipboard-share the intended product?
- [ ] Assess & close: (b) Is `document-bulk` real, or permanently deferred?
- [ ] Assess & close: **Triage the toast-only list (§3.2)** — for each action: wire a mutation, or hide/defer it.
- [ ] Assess & close: **Browser-prove** the already-wired editor + signing flows and capture DB readback (§3.3, §3.5).
- [ ] Assess & close: **Exercise the three kill switches** (§3.4).
- [ ] Assess & close: **Flip the P4 + two P9 boxes** once each has implementation + evidence.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-crm/CRM_DOCUMENT_SENDING_GAP_ANALYSIS_2026-06-22.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
