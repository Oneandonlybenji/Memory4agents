# CRM Contacts v2 — Smart Lists + Filter Builder

Goal: a restyled **Contacts v2** page (new route `/crm/contacts/v2`) that lets sellers build
**smart lists** from a multi-condition **filter builder** over built-in + custom fields **and dates**
(relative ranges like "added in last 30d", "next step due this week", "overdue"), and **persist** them
to the existing `crm_saved_views` table via a new `/backend/crm/saved-views` API.

Decisions (from user): new page + route · restyle + full filter builder · persist to backend API.

## Shared filter contract (frontend-owned; backend stores filters_json opaquely)
- [x] `smart-list-filters.ts`: condition model (`match: all|any`, `conditions[]`), operators incl. date ops
- [x] Field registry: built-in fields + custom-property fields, each with supported operators + value input kind
- [x] Pure evaluator `evaluateSmartList(contact, filters, registry, now)` — `now` injectable for tests
- [x] Unit tests: `within_last`/`within_next` (day/week/month), `is_overdue`, `between`, empty/unparseable dates — 19 pass

## Backend — wire existing `crm_saved_views` (no migration)
- [x] `CrmSavedViewUpsertRequest` + `CrmSavedViewResponse` in CrmWorkspaceWriteModels.kt
- [x] GET/POST/PUT/DELETE `/saved-views` in CrmWorkspaceWriteController.kt
- [x] Service methods (validate viewName, default viewType=contact, not-found mirrors updateTag/updateList)
- [x] Repository SQL on crm_saved_views (list/create/update/delete), org+workspace scoped, user_id from session
- [x] `:compileKotlin` BUILD SUCCESSFUL (~7m). New repo test written but NOT compiled (offline dep resolution timed out) — qa-verifier follow-up

## Frontend client (mirror custom-properties)
- [x] `CrmSavedViewDTO` in crm-feature-dtos.ts
- [x] query-keys: savedViews keys + filters
- [x] `saved-views-api.ts` (fetch + create/update/delete) — `retry:false`
- [x] `saved-views-hooks.ts` (useCrmSavedViews + mutations)

## Page
- [x] `ContactsPageV2.tsx` — restyled layout, smart-list rail, seller queues
- [x] `SmartListFilterBuilder` component (add/remove conditions, field/operator/value, date pickers + relative inputs, match all/any, live count)
- [x] Save-as-smart-list modal + update/delete; falls back gracefully + shows "sync offline" alert if endpoint errors
- [x] Reuse CrmDataTable / badges / CrmPageKit / design tokens (no hardcoded hex — verified)

## Routing + nav
- [x] `crm-routes.ts`: add `contactsV2`
- [x] `crm-route-manifest.ts`: register `contacts/v2` BEFORE `contacts/:contactId` (matcher confirmed first-match on order)
- [x] Link from v1 Contacts → v2 ("Smart lists (v2)" header button)

## Verify
- [x] check-types (no errors in touched files; pre-existing next.config.ts + libraries/sandbox react-router-dom errors are unrelated)
- [x] biome lint clean on all new files; biome format applied
- [x] evaluator tests 19/19 pass; route-contract 7/7; custom-field-listing 3/3
- [x] updated `crm-route-manifest.test.ts` exhaustive route list to include `contacts-v2` (same position as manifest)
- [x] no raw hex in new files (token-debt substance; `quality:design-tokens` script does not exist in this repo — drift)
- [x] FOLLOW-UP (qa-verifier): component/react-importing route and registry tests pass. Evidence (2026-08-01): after restoring source-relative package resolution through the app-root `node_modules` bridge, `bun test crm-alpha-readiness.test.ts crm-route-manifest.test.ts crm-production-readiness.test.ts crm-entity-registry.test.ts crm-production-scope.test.ts ../../crm_components/navigation-coverage.test.ts` passed 38/38 with 2,718 assertions from `apps/crm-app/src/app`.
- [ ] FOLLOW-UP: visually render `/crm/contacts/v2` via `bun run dev:crm` — NOT done (no browser in this env); confirm layout + a date filter changes the count
- [ ] FOLLOW-UP (qa-verifier): compile + run new backend test `CrmWorkspaceSavedViewRepositoryTest` on warm dep cache; deploy backend so `/backend/crm/saved-views` is live
