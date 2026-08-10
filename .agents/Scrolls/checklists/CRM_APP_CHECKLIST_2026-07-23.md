---
status: active
source-report: .agents/reports/strategy-and-assessments/business-logic-review/crm-app.md
source-basename: crm-app.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/CRM_APP_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CRM_APP — execution checklist

Source report: `crm-app.md` (`.agents/reports/strategy-and-assessments/business-logic-review/crm-app.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Business Logic Review — crm-app — sections: Scope & Coverage; Business Logic Map; Findings; Gaps & Risks; Summary.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/strategy-and-assessments/business-logic-review/crm-app.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Scope & Coverage

- [ ] Assess & close: `src/features/crm-core/api.ts` — CRM data + deals/pipeline/forecast/leaderboard queries, stage-transition write.
- [ ] Assess & close: `src/features/crm-core/saved-views-api.ts` — smart-list (saved view) CRUD.
- [ ] Assess & close: `src/features/people/pages/list/smart-list-filters.ts` (full, 645 lines) — the v2 filter contract + evaluator.
- [ ] Assess & close: `src/features/people/pages/list/ContactsPageV2.tsx` (full) — the v2 page wiring.
- [ ] Assess & close: `src/features/people/pages/list/SmartListFilterBuilder.tsx` (partial) — builder UI/defaults.
- [ ] Assess & close: `src/features/people/models/contacts.ts` — Contact view-model + DTOs.
- [ ] Assess & close: `src/features/crm-core/mappers.ts` (contact assembly region ~330–430, plus scoring usages) — where Contact fields are produced.
- [ ] Assess & close: `src/features/crm-core/dev-auth.ts` — dev auto-login.

### Phase 3 — Business Logic Map

- [ ] Assess & close: `engagementScore` = `clamp(leadScore || tags*12 || offers*18 || 25)` (339).
- [ ] Assess & close: `predictedLTV` = `leadScore*125 + offers*750 + companies*250` (343).
- [ ] Assess & close: `churnRisk` = from status-text/leadScore heuristic (393).
- [ ] Assess & close: `smsOptIn` = "has any chat link OR a phone number" (332).
- [ ] Assess & close: `channel`/`status` = derived from email presence / a concatenated status text blob (347, 389–392).

### Phase 4 — Findings

- [ ] Assess & close: **Impact:** Misleading segmentation. "Predicted LTV > 1000", "Engagement > 70", and "Churn risk = high" are not independent signals — they are re-encodings of `leadScore`. Saved lists imply analytics that do not exist.
- [ ] Assess & close: **Worst case — `smsOptIn` (compliance):** `smsOptIn` is true whenever a contact has a phone number or any chat link (332–336), not a captured SMS consent. The "SMS opt-in is yes" filter and the page's "SMS reachable" stat (ContactsPageV2:307) therefore select everyone with a phone. A real `ContactConsentStatus.sms` type exists (`contacts.ts:72–75`) but the mapper never populates it (grep for `consentStatus`/`suppressionStatus` in mappers.ts returns nothing). Treating phone-presence as opt-in is a TCPA/consent hazard if these lists drive SMS sends.
- [ ] Assess & close: **Impact:** (a) Smart lists only filter what is already loaded in the browser — if the backend ever paginates or caps the contact payload, saved lists silently return partial/incorrect results with no error. (b) Because the persisted `filters_json` is never server-evaluated, any backend consumer (bulk email/SMS to "everyone in this smart list", exports) would need to re-implement the evaluator; today there is no server evaluator, so such a flow is either missing or would diverge from the documented client semantics. (c) Scale: loading all contacts into memory to filter is fine for hundreds, not for large workspaces.
- [ ] Assess & close: **Impact:** A saved list built on `custom:foo` silently loosens (condition disappears) if `foo` is later set inactive/deleted, with no UI warning. Results change without the user editing the list. Same applies if a persisted operator no longer matches the field kind — it falls through to `false`/default with no validation feedback.
- [ ] Assess & close: **Impact:** Fragile. Any backend value containing those substrings in an unrelated field flips the contact's derived status/churn (e.g., a `lifecycle_status` like "re-subscribed" contains "subscribed" but also a source/stage containing "unsubscribed" would win). Status is a filter field (`smart-list-filters.ts:135`), so segmentation inherits this fragility.
- [ ] Assess & close: **Impact:** A half-built condition behaves differently per field kind — silently empties the list for text/select but is a no-op for multiselect. `SmartListFilterBuilder` defaults select to `options[0]` which mitigates the select case, but a cleared text value blanks the list with no hint. Confusing and inconsistent; not data-corrupting.
- [ ] Assess & close: **Impact:** "Date added in the last 30 days" / "Last activity overdue" filters operate on a fabricated `2026-03-24` (or synthetic) timestamp when the backend omits the real date, producing plausible-but-wrong cohorts. Low because it only affects records with missing source dates.

### Phase 5 — Gaps & Risks

- [ ] Assess & close: **UI/backend field drift (the flagged risk) is real and concentrated in F1**: the v2 builder advertises scoring/consent dimensions that have no backing column; they are computed in `mappers.ts`. The V232-vs-V33 schema-pack pin from the task context is consistent with this — the UI types ran ahead of backed columns. The fix is either to back these columns server-side (and stop synthesizing) or to clearly label them as derived and remove `smsOptIn` as a consent proxy.
- [ ] Assess & close: **Smart-list semantics are client-only (F2)** — acceptable for a dashboard filter, dangerous if these saved lists ever drive outbound sends/exports, because no server-side evaluator exists and consent (`smsOptIn`) is fabricated.
- [ ] Assess & close: **No app-level tenancy handling** — correct by design (server-enforced), but means every finding above assumes the backend scopes by org/workspace; not verifiable from this app.
- [ ] Assess & close: **Coverage**: lead-magnets/invoicing/telephony/twilio/research/decks/sales-* were not line-audited; further review recommended if those own writes (e.g., invoicing money math, telephony cost) carry business risk.

### Phase 6 — Summary

- [ ] Assess & close: **F1 (HIGH)** — `mappers.ts:339–346,393,332`: engagement/predictedLTV/churnRisk/smsOptIn are fabricated client-side, exposed as persisted smart-list filters; `smsOptIn`=has-phone is a TCPA/consent risk.
- [ ] Assess & close: **F2 (HIGH, design)** — `smart-list-filters.ts:589` + `api.ts:92`: smart lists evaluate only client-side over the fully-loaded contact set; backend stores `filters_json` opaquely and never applies it — won't scale and can't safely drive server-side actions.
- [ ] Assess & close: **F3 (MEDIUM)** — `smart-list-filters.ts:595` / `ContactsPageV2.tsx:122`: saved lists silently drop conditions when a referenced custom field is removed and never validate operator/field-kind on load, so results change without user edits.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/business-logic-review/crm-app.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
