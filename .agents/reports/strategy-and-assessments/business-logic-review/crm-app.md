# Business Logic Review — crm-app

Repo path: `apps/crm-app` (~590 ts/tsx files). Branch `cleanup/app-shell-structure`.

## Scope & Coverage

**What this app is.** A Next.js app-surface (subapp) hosted by the app-shell. It is **not** a thin shell: there is substantial client-side business logic (filter evaluation, smart lists, contact/company/deal view-model assembly, pipeline forecast math, custom fields). Persistence and the real CRM data live on the **backend** — the app reaches it over HTTP via `fetchBackendData`/`fetchBackendApi` to `/backend/crm/*` and `/backend/auth/*`. There are **no `route.ts` handlers and no `'use server'` actions** in this app; all writes are client fetches to backend endpoints. This respects the `apps/** must not import services/**` boundary.

**Files read in full or substantially (verified):**
- `src/features/crm-core/api.ts` — CRM data + deals/pipeline/forecast/leaderboard queries, stage-transition write.
- `src/features/crm-core/saved-views-api.ts` — smart-list (saved view) CRUD.
- `src/features/people/pages/list/smart-list-filters.ts` (full, 645 lines) — the v2 filter contract + evaluator.
- `src/features/people/pages/list/ContactsPageV2.tsx` (full) — the v2 page wiring.
- `src/features/people/pages/list/SmartListFilterBuilder.tsx` (partial) — builder UI/defaults.
- `src/features/people/models/contacts.ts` — Contact view-model + DTOs.
- `src/features/crm-core/mappers.ts` (contact assembly region ~330–430, plus scoring usages) — where Contact fields are produced.
- `src/features/crm-core/dev-auth.ts` — dev auto-login.
- `src/features/crm-core/utils/pipeline-board-utils.ts` + `pages/PipelinePage.tsx` (move handler) — deal stage transitions.
- `db/postgres-schema/3002_crm_010_crm_core.sql` — `crm_contacts` and related table DDL.

**Coverage gaps (not deeply reviewed):** the many other feature folders — `lead-magnets`, `invoicing`, `telephony`/`twilio`, `infobip`, `decks`, `research`, `sales-outreach`, `sales-records`, `legal`, `documents`, `growth`, `offers`, `calendar` — were only grep-sampled. These are largely UI-heavy listing/editor pages. Custom-fields engine (`custom-fields.ts`), `entity-writes-api.ts`, `workspace-writes-api.ts`, and `payload-normalizer.ts` were skimmed, not line-audited. Findings below are concentrated on the contacts / smart-list / pipeline core that was in scope.

## Business Logic Map

**Data flow (read).** One mega-fetch: `getCrmQueryOptions()` → `fetchCrmData()` → `fetchBackendData(crmApiPath)` returns a single `CrmDataDTO` bundle (contacts, companies, deals, offers, etc.), normalized by `normalizeCrmDataPayload` and mapped into view-models by `mappers.ts`. `crmApiPath` comes from `NEXT_PUBLIC_CRM_API_PATH` (`config.ts:45`). React-Query caches it under `crmQueryKeys.data`; pages consume slices via context hooks (`useContactsData`, `useCompaniesData`, …) in `crm-core/context.tsx`. Deals/pipeline/forecast/leaderboard have separate paginated-ish query options hitting `/backend/crm/deals|pipeline/board|forecast|sales/leaderboard` (`api.ts:186–236`).

**Contact view-model assembly** (`mappers.ts:~330–430`). From the backend contact payload the mapper **synthesizes** several fields that are not backend columns (see Findings F1):
- `engagementScore` = `clamp(leadScore || tags*12 || offers*18 || 25)` (339).
- `predictedLTV` = `leadScore*125 + offers*750 + companies*250` (343).
- `churnRisk` = from status-text/leadScore heuristic (393).
- `smsOptIn` = "has any chat link OR a phone number" (332).
- `channel`/`status` = derived from email presence / a concatenated status text blob (347, 389–392).
Only `leadScore`, `email`, `phone`, `tags`, `status`-source, `createdAt/updatedAt` trace to real backend fields.

**Smart-list / filter model** (`smart-list-filters.ts`). Canonical schema `SmartListFilters { match: "all"|"any", search, conditions[] }`. Field registry = `BUILTIN_FIELDS` (status, channel, source, tags, smsOptIn, churnRisk, leadScore, engagementScore, predictedLTV, createdAt, lastActivity) + active custom properties (`custom:<recordKey>`). Operators are keyed per field-kind. `evaluateSmartList()` is a **pure, client-side** evaluator run over already-loaded `Contact` objects; relative-date ops take an injectable `now`. The filter JSON is stored **verbatim and opaque** in `crm_saved_views.filters_json` — the backend does not interpret it (documented in the file header, lines 5–14).

**Saved smart lists CRUD** (`saved-views-api.ts`): GET/POST/PUT/DELETE to `buildCrmWorkspacePath("saved-views")`; `viewType` defaults to `"contact"`. Record key generated client-side (`generateSavedViewKey`, ContactsPageV2:108).

**Contacts v2 page** (`ContactsPageV2.tsx`): composes seller-queue filter + smart-list eval + free-text search + sort, paginates client-side (`usePagination`, `PAGE_SIZE`), and offers save/update/delete of smart lists with dirty-tracking via `JSON.stringify` snapshot compare (356). Per-row actions: chat/email deep-links, click-to-call via telephony mutation.

**Pipeline / deals** (`pipeline-board-utils.ts`, `PipelinePage.tsx`): stage order, probability-by-stage, weighted value, forecast category, staleness (`crmPipelineStaleAfterDays`). Stage move is **well-guarded**: `canMoveDealStage` (backend-owned deals only), `validateDealStageEntry` checks per-stage `requiredFields` exit criteria, `moveDealToStage` blocks and surfaces a `blockedMove` confirmation when issues exist (PipelinePage:826–836), then `transitionCrmDealStage` POSTs to `/backend/crm/deals/{key}/stage-transition` with optimistic update + rollback on error (651–683).

**Auth / tenancy.** No tenant-id handling in the app — tenancy is enforced server-side (DTOs carry `organization_id`/`workspace_id`; the app never sets them). `dev-auth.ts` auto-logs-in a dev admin **only** when dev runtime + `isCrmDevAutoLoginEnabled()` + hostname is localhost (26–28); cooldown on 429. Not a production bypass as written.

**Integrations.** Telephony/Twilio (click-to-call), Infobip, chat deep-links (`buildChatContactHref`), enrichment runtimes (separate SQL packs), Airtable metadata (per repo memory, the Kotlin Airtable path is dead; sync lives elsewhere).

## Findings

### F1 — HIGH — "Backed" scoring/consent filter fields are fabricated client-side, not real CRM data
`src/features/crm-core/mappers.ts:339–346, 393–398, 332` + exposed as filterable in `smart-list-filters.ts:150,156,158,163,169` (`smsOptIn`, `churnRisk`, `engagementScore`, `predictedLTV`).
`crm_contacts` (DDL `3002_crm_010_crm_core.sql:27–66`) has only `lead_score`, `status`, `lifecycle_status`, `sales_stage`, `outreach_stage`, `source_label`, `custom_fields_json`, `social_json` — **no** `engagement_score`, `predicted_ltv`, `churn_risk`, `sms_opt_in`, `channel` columns. The Contacts v2 builder lets users filter and **persist smart lists** on these as if they were data, but they are deterministic functions of `leadScore` and ref-counts.
- **Impact:** Misleading segmentation. "Predicted LTV > 1000", "Engagement > 70", and "Churn risk = high" are not independent signals — they are re-encodings of `leadScore`. Saved lists imply analytics that do not exist.
- **Worst case — `smsOptIn` (compliance):** `smsOptIn` is true whenever a contact has a phone number or any chat link (332–336), not a captured SMS consent. The "SMS opt-in is yes" filter and the page's "SMS reachable" stat (ContactsPageV2:307) therefore select everyone with a phone. A real `ContactConsentStatus.sms` type exists (`contacts.ts:72–75`) but the mapper never populates it (grep for `consentStatus`/`suppressionStatus` in mappers.ts returns nothing). Treating phone-presence as opt-in is a TCPA/consent hazard if these lists drive SMS sends.

### F2 — HIGH (design) — Smart lists are evaluated only client-side over the in-memory page; backend never applies the saved filter
`smart-list-filters.ts:589` (`evaluateSmartList`), consumed at `ContactsPageV2.tsx:237`; filter JSON stored opaquely (`saved-views-api.ts` / header comment lines 5–14). The whole CRM contact set is loaded via a single `crmApiPath` fetch (`api.ts:92`) with no server-side pagination of contacts.
- **Impact:** (a) Smart lists only filter what is already loaded in the browser — if the backend ever paginates or caps the contact payload, saved lists silently return partial/incorrect results with no error. (b) Because the persisted `filters_json` is never server-evaluated, any backend consumer (bulk email/SMS to "everyone in this smart list", exports) would need to re-implement the evaluator; today there is no server evaluator, so such a flow is either missing or would diverge from the documented client semantics. (c) Scale: loading all contacts into memory to filter is fine for hundreds, not for large workspaces.

### F3 — MEDIUM — Deleting/deactivating a custom field silently changes saved smart-list results
`smart-list-filters.ts:595` — `evaluateSmartList` filters `conditions` to those whose field still resolves in the registry; unknown fields are dropped. `parseSmartListFilters` (`ContactsPageV2.tsx:122–141`) only validates that `field`/`operator` are strings, not that the field still exists or that the operator is valid for the field kind.
- **Impact:** A saved list built on `custom:foo` silently loosens (condition disappears) if `foo` is later set inactive/deleted, with no UI warning. Results change without the user editing the list. Same applies if a persisted operator no longer matches the field kind — it falls through to `false`/default with no validation feedback.

### F4 — MEDIUM — Contact `status` derived by substring-matching a concatenated text blob
`mappers.ts:347` builds `statusText = "${status} ${lifecycleStatus} ${outreachStage}".toLowerCase()`, then `391–392` sets `status` to `bounced`/`unsubscribed`/`subscribed` by `.includes("bounce")` / `.includes("unsub")`, and `churnRisk` (393) by `.includes("lost")|.includes("stale")`.
- **Impact:** Fragile. Any backend value containing those substrings in an unrelated field flips the contact's derived status/churn (e.g., a `lifecycle_status` like "re-subscribed" contains "subscribed" but also a source/stage containing "unsubscribed" would win). Status is a filter field (`smart-list-filters.ts:135`), so segmentation inherits this fragility.

### F5 — LOW/MEDIUM — Inconsistent empty-value semantics in the evaluator
`smart-list-filters.ts`: text/select with empty `expected` → `return op === "neq" || op === "not_contains"` (567) i.e. an incomplete `eq`/`contains` condition excludes **all** contacts (under `match:"all"`). multiSelect with empty `expected` → `return true` (548) i.e. matches everyone. number/date with missing value → `false`.
- **Impact:** A half-built condition behaves differently per field kind — silently empties the list for text/select but is a no-op for multiselect. `SmartListFilterBuilder` defaults select to `options[0]` which mitigates the select case, but a cleared text value blanks the list with no hint. Confusing and inconsistent; not data-corrupting.

### F6 — LOW — Synthetic/hardcoded dates feed date filters
`mappers.ts:399` `createdAt = toIsoDate(payload.createdAt ?? null, "2026-03-24")` (hardcoded fallback), `400` `lastActivity` synthesized from synthetic activity when `updatedAt` missing; `activity` itself is `syntheticActivityFor(payload)` (388).
- **Impact:** "Date added in the last 30 days" / "Last activity overdue" filters operate on a fabricated `2026-03-24` (or synthetic) timestamp when the backend omits the real date, producing plausible-but-wrong cohorts. Low because it only affects records with missing source dates.

### F7 — INFO / positive — Pipeline stage transitions are correctly guarded
`pipeline-board-utils.ts:153–197` + `PipelinePage.tsx:826–836,651–683`. `canMoveDealStage` restricts moves to `recordSource === "backend_owned"`; `validateDealStageEntry` enforces per-stage required-field exit criteria; the UI blocks and confirms (`blockedMove`) before writing; the write is optimistic with rollback on error and broad query invalidation. No transition bug found. (One product question, not a bug: whether the `blockedMove` dialog allows a force-override — worth confirming it cannot bypass required fields server-side too.)

### F8 — INFO — Dead/legacy logic
`contacts.ts:103–107` `ContactSavedView` interface uses an **old** filter shape (`{search,status,tags,source,scoreRange}`) unrelated to the v2 `SmartListFilters`; appears unused by v2. The classic `ContactsPage.tsx` coexists with `ContactsPageV2.tsx`. Worth confirming the legacy type/page are intentionally retained vs. cleanup candidates.

## Gaps & Risks

- **UI/backend field drift (the flagged risk) is real and concentrated in F1**: the v2 builder advertises scoring/consent dimensions that have no backing column; they are computed in `mappers.ts`. The V232-vs-V33 schema-pack pin from the task context is consistent with this — the UI types ran ahead of backed columns. The fix is either to back these columns server-side (and stop synthesizing) or to clearly label them as derived and remove `smsOptIn` as a consent proxy.
- **Smart-list semantics are client-only (F2)** — acceptable for a dashboard filter, dangerous if these saved lists ever drive outbound sends/exports, because no server-side evaluator exists and consent (`smsOptIn`) is fabricated.
- **No app-level tenancy handling** — correct by design (server-enforced), but means every finding above assumes the backend scopes by org/workspace; not verifiable from this app.
- **Coverage**: lead-magnets/invoicing/telephony/twilio/research/decks/sales-* were not line-audited; further review recommended if those own writes (e.g., invoicing money math, telephony cost) carry business risk.

## Summary

The crm-app is a substantial client-side CRM surface (not a thin shell) that fetches one large CRM bundle from `/backend/crm/*`, assembles view-models in `mappers.ts`, and runs a well-structured pure smart-list evaluator and pipeline-forecast engine entirely in the browser. The pipeline stage-transition logic is the strongest part — correctly guarded and validated. The weakest area is the contacts/smart-list data model: several "filterable" contact dimensions (engagement, predicted LTV, churn risk, **SMS opt-in**) are synthesized from `leadScore`/ref-counts in `mappers.ts` and have no backing column in `crm_contacts`, so saved smart lists segment on fabricated signal — and `smsOptIn` (true whenever a phone exists) is a consent-compliance hazard if it ever drives sends. Smart-list evaluation is also client-only over the in-memory set, so the persisted `filters_json` is never enforced server-side.

**Top 3 findings:**
1. **F1 (HIGH)** — `mappers.ts:339–346,393,332`: engagement/predictedLTV/churnRisk/smsOptIn are fabricated client-side, exposed as persisted smart-list filters; `smsOptIn`=has-phone is a TCPA/consent risk.
2. **F2 (HIGH, design)** — `smart-list-filters.ts:589` + `api.ts:92`: smart lists evaluate only client-side over the fully-loaded contact set; backend stores `filters_json` opaquely and never applies it — won't scale and can't safely drive server-side actions.
3. **F3 (MEDIUM)** — `smart-list-filters.ts:595` / `ContactsPageV2.tsx:122`: saved lists silently drop conditions when a referenced custom field is removed and never validate operator/field-kind on load, so results change without user edits.
