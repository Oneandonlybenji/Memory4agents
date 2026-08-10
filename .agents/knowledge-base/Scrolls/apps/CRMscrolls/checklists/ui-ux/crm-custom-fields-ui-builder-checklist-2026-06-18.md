# CRM Custom Fields UI Builder Checklist

Purpose: finish a CRM-native custom-field/property builder that lets operators define, govern, render, and safely edit custom fields for CRM records without losing existing `customFields` JSON data.

Review date: 2026-06-18

Status: partially implemented. `/crm/fields` is route-owned by a live custom-field builder, the frontend reads/writes custom-property definitions through `/backend/crm/custom-properties`, contact/company edit/detail surfaces consume metadata-driven definitions, and backend source now has custom-property list/create/update/soft-deprecate routes over `crm_custom_properties`. Currency is now included in the shared field-type registry, frontend DTO union, form input mapping, detail-value formatting, admin builder filters/previews, and backend data-type allow-list. Contact and company list search, column pickers, list-cell rendering, and filter controls now consume searchable/list-visible/filterable custom-field definitions. Full backend KSP-included Kotlin compile, CRM app typecheck, CRM readiness/production tests, CRM CI build, earlier backend custom-property tests, and rollback database smoke have passed; the post-currency backend focused rerun is blocked by unrelated Gradle/KSP/generated-output and customer-success test-compile failures. Final authenticated backend runtime and browser proof remain open.

Latest implementation update: 2026-06-18.

Latest proof:

- PASS: `bun test apps/crm-app/src/features/admin/pages/CustomFieldsPage.test.ts apps/crm-app/src/features/crm-core/custom-fields.test.ts apps/crm-app/src/app/route-contract.test.ts apps/crm-app/src/app/crm-route-manifest.test.ts` -> 17 pass, 0 fail, 176 assertions.
- PASS: `bun test apps/crm-app/src/features/crm-core/custom-fields.test.ts apps/crm-app/src/features/admin/pages/CustomFieldsPage.test.ts` -> 8 pass, 0 fail, 26 assertions. Added coverage for the `currency` registry entry, inferred `annualRevenue` currency fields, currency draft normalization from `$1,250.50`, currency detail formatting, and admin type filtering.
- PASS: `bun run --cwd apps/crm-app/src/app check-types` -> `tsc --noEmit` exits 0 after adding the `currency` custom-property data type.
- PASS: `bun test apps/crm-app/src/features/people/pages/list/custom-field-listing.test.ts apps/crm-app/src/features/people/pages/list/list-utils.test.ts apps/crm-app/src/features/crm-core/custom-fields.test.ts` -> 10 pass, 0 fail, 36 assertions. Added coverage for contact custom-field list column keys/defaults, searchable/list-visible currency formatting, type-aware filter options, and filter matching.
- PASS: `bun run --cwd apps/crm-app/src/app check-types` -> `tsc --noEmit` exits 0 after wiring contact custom-field search, dynamic columns, list-cell rendering, and type-aware filters.
- PASS: `bun test apps/crm-app/src/features/people/pages/list/custom-field-listing.test.ts apps/crm-app/src/features/people/pages/list/list-utils.test.ts` -> 6 pass, 0 fail, 20 assertions after reusing the list/search/filter helpers for company custom-field columns and filters.
- PASS: `bun run --cwd apps/crm-app/src/app check-types` -> `tsc --noEmit` exits 0 after wiring company custom-field search, dynamic columns, list-cell rendering, and type-aware filters.
- PASS: `./gradlew --no-daemon kspKotlin` from `services/chat/chat-gateway` -> BUILD SUCCESSFUL in 6m 22s. This proves root KSP generation no longer fails in `PostgresCrmFrontendRepository.kt`.
- PASS: `./gradlew --no-daemon compileKotlin -x kspKotlin` from `services/chat/chat-gateway` -> BUILD SUCCESSFUL in 2m 40s. This proves Kotlin source compilation with root KSP excluded.
- PASS: `./gradlew --no-daemon compileKotlin` from `services/chat/chat-gateway` -> BUILD SUCCESSFUL in 12m 10s after restoring App Shell main compile outputs with `./gradlew --no-daemon :app-shell:compileKotlin --rerun`.
- PASS: `bun run --cwd apps/crm-app/src/app check-types` -> `tsc --noEmit` exits 0 after adding missing CRM note/task/payment contract types, correcting sandbox CRM bridge imports, adding the sandbox component alias, and removing two stale test-only type errors.
- PASS: `bun run --cwd apps/crm-app/src/app test:readiness` -> 63 pass, 0 fail, 3194 assertions across 12 readiness files after adding missing launch/readiness contracts and removing remaining literal color utilities from the custom-field builder.
- PASS: `bun run --cwd apps/crm-app/src/app test:production` -> exits 0; production readiness suite reports 63 pass, 0 fail, 3194 assertions. Existing lint warnings remain warning-only in this command.
- PASS: `bun run --cwd apps/crm-app/src/app build:ci` -> Next.js production build completes successfully with existing mirrored motion import warnings.
- PASS: `./gradlew --no-daemon :test --tests 'chat.gateway.crm.writes.CrmWorkspaceCustomProperty*'` from `services/chat/chat-gateway` -> BUILD SUCCESSFUL in 10m 5s after narrowing the Gradle task to the chat-gateway root project. Added repository and source-contract coverage for custom-property SQL/settings/usage/soft-deprecate behavior plus service/controller guardrails.
- BLOCKED: post-currency backend focused rerun. `./gradlew --no-daemon test --tests 'chat.gateway.crm.writes.CrmWorkspaceCustomProperty*'` from `services/chat/chat-gateway` first failed in unrelated generated output cleanup/copy paths (`:app-shell:kspKotlin`, then `:game-service:processResources`). After removing stale generated build outputs for App Shell and game-service, the normal run still failed in `:app-shell:kspKotlin` with generated class `NoSuchFileException`; the skip-KSP retry reached test compilation but failed in unrelated `:customer-success-service:compileTestKotlin` fake repository methods. A narrower `:test` retry excluding customer-success test compilation reached root `:kspKotlin` but stayed silent for multiple minutes and was interrupted to avoid leaving a running Gradle session.
- PASS: rollback-scoped local Postgres smoke against `crm_custom_properties`/`crm_contacts` -> `created_read|contact|text|active|t`, `updated|CRM Custom Field Smoke Updated|draft|2`, `deprecated|deprecated`, `usage_count|1`, `cross_tenant_count|0`, then `ROLLBACK`.
- BLOCKED: authenticated HTTP smoke. `docker compose -f launch/compose.yaml up -d --build backend postgres hot-redis redpanda minio` was able to recreate `wa-aas-backend`, but `curl http://127.0.0.1:8080/backend/session/check` kept returning connection reset while the managed backend prepare/build remained in Gradle compile after a bounded wait; the backend container was stopped afterward.
- PASS: source scan found no `legacy-fields` app-code route and no `/crm/fields` redirect back to Entity Registry. `SANDBOX_CONTACT_FIELD_CONFIGS` remains only as fallback seed data in `contact-custom-fields.ts` plus checklist text.

## Source Evidence Reviewed

- `apps/crm-app/src/features/people/models/contacts.ts`: contacts expose `customFields: Record<string, unknown>`.
- `apps/crm-app/src/features/people/models/companies.ts`: companies expose `customFields: Record<string, unknown>`.
- `apps/crm-app/db/postgres-schema/3002_crm_010_crm_core.sql`: `crm_contacts.custom_fields_json`, `crm_companies.custom_fields_json`, and `crm_custom_properties`.
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/crm/writes/CrmWorkspaceWriteController.kt`: `/backend/crm/custom-properties` list/create/update/deprecate routes.
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/crm/writes/CrmWorkspaceWriteService.kt`: custom-property validation, immutable internal keys, contact/company scope, data-type/status/source allow-lists, protected-field safeguards, select-option validation.
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/crm/writes/CrmWorkspaceWriteRepository.kt`: `crm_custom_properties` SQL, `settings_json` mapping, usage counts from contact/company JSON, and code-known dependency hints.
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/crm/writes/CrmWorkspaceWriteModels.kt`: custom-property request/response DTOs.
- `apps/crm-app/src/features/crm-core/custom-properties-api.ts` and `custom-properties-hooks.ts`: frontend query/mutation API for `/backend/crm/custom-properties`.
- `apps/crm-app/src/features/admin/pages/CustomFieldsPage.tsx`: builder UI with entity/status/type/source/search filters, usage/dependency display, clone, preview, save warnings, and deprecation confirmation.
- `apps/crm-app/src/features/people/utils/contact-custom-fields.ts`: starter contact definitions are generated from the old sandbox config as fallback metadata.
- `apps/crm-app/src/features/people/pages/detail-workspace/CrmRecordEditModals.tsx`: contact and company edit forms render metadata-driven custom fields.
- `apps/crm-app/src/features/people/pages/list/ContactsPage.tsx`: contact create/edit modal renders metadata-driven custom fields and preserves unedited JSON keys.
- `apps/crm-app/src/features/people/pages/list/ContactsPage.tsx`: contact list search, column picker, table cells, and filter controls consume searchable/list-visible/filterable contact custom-property definitions.
- `apps/crm-app/src/features/people/pages/list/CompaniesPage.tsx`: company list search, column picker, table cells, and filter controls consume searchable/list-visible/filterable company custom-property definitions.
- `apps/crm-app/src/features/people/pages/list/custom-field-listing.ts`: reusable list/search/filter helpers for custom-field columns, formatted list values, search values, and type-aware filters.
- `apps/crm-app/src/features/people/pages/ContactDetailPage.tsx` and `CompanyDetailPage.tsx`: detail views render definition-backed groups and unmapped legacy values.
- `apps/crm-app/src/app/crm-route-manifest.ts`, `crm-entity-registry.ts`, `route-contract.ts`, and `crm_components/navigation.ts`: `/crm/fields` is a live CRM route with navigation and route-contract coverage.

## External Practice Scan

- HubSpot property editor: custom properties are object-scoped fields; expose type, rules, sensitive-data/access controls, preview, usage/data-quality/data-source views, and warn on type changes that can invalidate values. Reference: https://knowledge.hubspot.com/properties/create-and-edit-properties
- Airtable field types: field systems should map stored data types to clear widgets, including text, checkbox, date/time, currency, attachment, formula, and linked-record style fields. Reference: https://support.airtable.com/docs/supported-field-types-in-airtable-overview
- Microsoft Dataverse columns: display name, immutable internal name, data type, format, required/searchable flags, descriptions/tooltips, security, auditing, local/global choices, dependency checks, and delete data-loss warnings are first-class concerns. Reference: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal
- Microsoft model-driven forms: forms should help users find or enter data efficiently and support main, quick create, quick view, and card forms. Reference: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-design-forms

## Current Findings

- [x] The CRM can store custom values today; existing values live in contact/company `custom_fields_json`.
- [x] The schema includes `crm_custom_properties`; richer builder metadata is stored in `settings_json` for this pass.
- [x] Backend source now exposes custom-property list/create/update/soft-deprecate operations through `/backend/crm/custom-properties`.
- [x] Backend source returns per-definition usage counts by checking `custom_fields_json` on contacts/companies.
- [x] Backend source returns code-known dependency hints for protected sales, identity, edit/detail, and attribution fields.
- [x] Contact create/edit, contact detail edit, company edit, and contact/company detail surfaces are metadata-driven.
- [x] `/crm/fields` no longer redirects to Entity Registry; `/crm/schema` still redirects there intentionally.
- [x] Existing workflow keys such as `salesStage`, `outreachStage`, `nextStep`, `company`, `website`, `linkedin`, and UTM/attribution fields have protected/dependency handling in frontend and backend source.
- [ ] Authenticated backend smoke has not yet proved the new custom-property routes against a running server and database.
- [ ] Browser proof has not yet covered the builder and record edit/detail integration.

## Completion Definition

- [x] A user with the right permission can open a CRM custom-field builder from `/crm/fields`, with Ops navigation.
- [x] The builder is wired to focused backend custom-property endpoints.
- [x] Definitions cover contact and company fields first; unsupported entity types are rejected by backend validation.
- [x] Record create/edit/detail surfaces render fields from definitions instead of only the hard-coded sandbox list.
- [x] Existing `custom_fields_json` values remain readable and are preserved across definition edits by draft-value merge helpers.
- [ ] Destructive changes are fully guarded. Implemented: immutable keys, protected deprecation/type-change blocking, select-option requirement, save warnings for type/option/required changes, usage/dependency display, and soft deprecation. Still open: migration plans for type changes, option removal replacement/backfill, and required-on-existing-null.
- [x] Field definitions include visibility, validation, defaults, grouping, help text, source/status, protected flag, dependency keys, and lifecycle metadata through DTO/settings.
- [ ] Tests and runtime proof cover metadata CRUD, record field editing, validation errors, legacy-key preservation, and mobile/desktop builder usability end to end.

## Phase 0: Product And Scope Decisions

- [x] Decide the canonical route. Decision: revive `/crm/fields`.
- [x] Decide the initial entity scope. Decision: contacts and companies first.
- [x] Decide whether `crm_custom_properties` is canonical. Decision: use `crm_custom_properties` plus `settings_json`.
- [x] Define permission boundaries. Implementation: builder reads use CRM read access; definition writes/deprecation use CRM write access; record values follow existing contact/company write access.
- [x] Define ownership categories. Implementation: `source`, `status`, `protected`, and dependency hints.
- [x] Define protected system keys.
- [x] Decide workspace scope. Implementation: backend reads use current organization plus workspace/org fallback; writes use current session scope.
- [x] Decide publish model. Implementation: immediate save with `active`, `draft`, `deprecated`, and `archived` statuses.

## Phase 1: Data Model And Migration

- [x] Inventory live custom-field keys from `crm_contacts.custom_fields_json` and `crm_companies.custom_fields_json`.
  - **Closed 2026-08-03 (swarm wave 5) — independently verifier-CONFIRMED before flipping.**
    Implementer evidence: PROOF LANE: local Postgres readback (docker exec wa-aas-postgres psql -U postgres -d wa_aas). Full inventory written to apps/crm-app/db/postgres-schema/crm-custom-property-inventory.md sections 1-3 (new file, 563 lines). Denominators reconciled via jsonb_typeof so nothing is silently dropped: crm_contacts 7391 rows, ALL jsonb_typeof='object', 3638 are empty {}, 3753 hold >=1 key, 45 distinct keys. crm_companies 33943
    Verifier: Row is scoped exactly to keys in the two JSONB columns, and I reproduced every number independently against the same DB-readback lane (docker exec wa-aas-postgres psql -U postgres -d wa_aas), not by trusting the doc. Volume query: crm_contacts 7391 total / 3638 empty {} / 3753 non-empty / 7391 jsonb_typeof='object' / 0 NULL; crm_companies 33943 / 17508 / 16435 / 33943 / 0. Distinct-key counts: contacts 45, companies 72, crm_custom_properties 6 — all match. I re-ran their jsonb_object_keys aggregation and diffed key-by-key against the doc's Section 2 table: all 45 contact keys present with identical counts ('created .' 3638, 'Last Modified' 3638, 'Contact ID' 3206, Companies 2932, 'Main Phone
- [ ] Compare inventory against `SANDBOX_CONTACT_FIELD_CONFIGS`, `normalizeCustomFields`, sales workflow required fields, and company niche defaults.
- [ ] Backfill starter `crm_custom_properties` rows for existing contact and company keys without changing stored record values.
- [x] Store stable metadata (`label`, `description`, group/order, validation, options, defaults, source/status, visibility) in `settings_json` without a new migration.
- [x] Keep `record_key` as an immutable internal name after creation.
- [ ] Add unique constraints that prevent duplicate active field keys per organization/workspace/entity type. Existing schema only has organization/record-key uniqueness.
- [ ] Add indexes needed for definition lookup by org/workspace/entity type/status.
- [x] Add migration notes for legacy JSON-only values and undefined definitions.
  - **Closed 2026-08-03 (swarm wave 5) — independently verifier-CONFIRMED before flipping.**
    Implementer evidence: PROOF LANE: documentation + DB readback. Both halves of the row are covered. LEGACY JSON-ONLY VALUES -> section 6; UNDEFINED DEFINITIONS -> section 7 (cross-referenced from 6). NO DDL AND NO DATA MIGRATION WAS RUN - this Postgres is shared with concurrent sessions; these are notes only, and the doc says so. 6.1 Ordering hazard, verified from source: mergeContactCustomFields() (contact-custom-fields.ts:222) DELETES ev
    Verifier: Both named halves are delivered as substantive, DB-grounded notes, and the load-bearing claims survive independent checking. LEGACY JSON-ONLY VALUES = Section 6. I verified 6.1's ordering hazard directly rather than taking it on trust: contact-custom-fields.ts:107 builds SANDBOX_CONTACT_FIELD_KEYS from all 90 configs, and mergeContactCustomFields() runs `for (const sandboxFieldKey of new Set([...SANDBOX_CONTACT_FIELD_KEYS, ...Object.keys(sandboxFields ?? {})])) { delete fields[sandboxFieldKey]; }` before re-applying form values — the delete is exactly as broad as documented, so the 'define -> backfill definitions -> fix write path -> only then rename stored keys' sequencing note is built on 
- [x] Add a deprecation model instead of hard-delete.
- [ ] Verify RLS/tenant scope covers definition reads and writes at runtime. Migration policies exist; runtime proof is not complete.

## Phase 2: Backend API And Contracts

- [x] Add backend read endpoint for field definitions by entity type/status.
- [x] Add backend create/update/deprecate endpoints for custom-property definitions.
- [x] Validate field keys server-side with a stable internal-name rule and reserved-key protection.
- [x] Validate basic field type/settings combinations server-side: supported entity, data type, status/source, and required select options.
- [ ] Reject all unsafe edits unless a migration plan is supplied. Protected type/deprecate changes are blocked; full migration-plan enforcement remains open.
- [x] Return field usage counts per definition from `custom_fields_json`.
- [x] Return dependency hints for code-known workflow, identity, attribution, record-detail, and record-edit usages.
- [x] Expose focused query keys and DTOs for the builder and record editor.
- [x] Add backend tests for repository/service/controller behavior.
- [ ] Record lifecycle/audit events for definition create/update/deprecate actions.

## Phase 3: Builder Information Architecture

- [x] Add the builder route to `crmRoutes`, `crm-route-manifest.ts`, and `crm-entity-registry.ts`.
- [x] Ensure `/crm/fields` no longer redirects away.
- [x] Add navigation from Ops without making the builder generic profile settings.
- [x] Build a definition list with entity, search, type, status, owner/source, usage count, and dependency visibility.
- [ ] Add editor tabs for details, type, options, validation, visibility/access, preview, and publish. Current editor is a single side panel.
- [x] Show a preview of how the field appears on record forms before publishing.
- [x] Show usage/dependency warnings before save and deprecation.
- [x] Support cloning an existing definition as the safe path for similar fields.
- [x] Keep field groups/order editable with stable layout controls.
- [ ] Provide complete empty, loading, error, read-only, permission-denied, and stale-data states. Empty/loading exist; the rest remain open.

## Phase 4: Field Type And Widget Support

- [x] Implement a field-type registry/helper layer with render, edit, validate, format, and search metadata.
- [x] Support P0 field types: text, long text, number, currency, date, datetime, boolean, URL, email, phone, single select, multi-select. Currency is now implemented through DTO/type registry, admin filters/previews, form input mapping, draft normalization, detail formatting, and backend allow-list.
- [x] Define deferred handling for file, formula, lookup/reference, user/team, computed, JSON/object, and integration-owned fields.
  - **Closed 2026-08-03 (swarm wave 5) — independently verifier-CONFIRMED before flipping.**
    Implementer evidence: Added an exported DEFERRED_CUSTOM_FIELD_TYPES registry to custom-fields.ts with one entry per deferred type named in the row — file, formula, lookup, user, computed, json, integration (7/7). Each entry carries the documented fallback the row asks for: storage:"json-passthrough", render:"read-only", offeredInBuilder:false, editable:false, plus a specific `reason` explaining what is missing (upload service, server-eval
    Verifier: The row's verb is 'Define', not 'implement', and 'deferred' is precisely what unenforced means, so I am confirming on the plain reading. All 7 named types are present with a documented decision each (file, formula, lookup/reference, user/team, computed, JSON/object, integration-owned = 7/7), and the 'never offered in the builder' guarantee is real: the builder select renders from CRM_CUSTOM_FIELD_TYPES and the deferred values are a separate literal union outside CrmCustomPropertyDataType, with disjointness pinned by an executed test. Included in the 74 pass / 0 fail / 283 expect() run I reproduced, check-types EXIT=0. The registry is also already consumed by a concurrent lane (custom-propert
- [x] Map each implemented field type to an accessible input with inline helper support.
- [x] Store typed values consistently in JSON and preserve existing values that are not yet castable.
- [x] Normalize date/datetime behavior explicitly, including timezone handling and date-only fields.
  - **Closed 2026-08-03 (swarm wave 5) — independently verifier-CONFIRMED before flipping.**
    Implementer evidence: REAL DEFECT, FIXED. Three distinct bugs, each reproduced against the pre-fix code path before fixing. (1) DATE-ONLY OFF-BY-ONE-DAY. normalizeDateOnlyDraftValue fell back to `new Date(value).toISOString().slice(0,10)`. Non-ISO input is parsed by ECMAScript as LOCAL wall time, so re-projecting through UTC shifts the day for POSITIVE offsets. Repro of old code: `TZ=Asia/Tokyo bun -e 'new Date("June 18, 2026").toISOStrin
    Verifier: Attacked and survived. I re-ran their commands: check-types EXIT=0 and TZ=Asia/Tokyo bun test -> 74 pass / 0 fail / 283 expect() calls, exit 0, matching their report verbatim. I verified the fix reaches the real surfaces rather than sitting in an unused helper: normalizeCustomPropertyDraftValue/formatCustomPropertyDraftValue/formatCustomPropertyDefinitionValue are the single funnel used by CustomFieldsFormSection.tsx:132,166 (form draft + save), custom-field-form-validation.ts:333, and custom-field-listing.ts:70,78 (list/detail render). I confirmed the three defect claims by reading the pre-edit code in git diff: the date-only path really did use new Date(value).toISOString().slice(0,10) (lo
- [x] Support local option sets.
- [ ] Prevent option deletion when existing records still hold that value unless a replacement/backfill is selected.
- [ ] Add value renderers for list cells, cards, drawer panels, and chat CRM panels. Detail sections plus contact/company list cells now render from definitions; cards, drawer panels, and chat panels remain open.

## Phase 5: Record Surface Integration

- [x] Replace the hard-coded `SANDBOX_CONTACT_FIELD_CONFIGS` edit section with metadata-driven fields while preserving existing protected keys.
- [x] Add metadata-driven custom fields to company edit forms.
- [x] Decide property/offer/account support. Decision: hidden/rejected until a later model.
- [x] Render fields on contact and company detail pages by group/order, then show undefined legacy values in unmapped sections.
- [x] Keep grouped sales/attribution sections working for protected fields.
- [x] Add list/table column selection for fields marked list-visible or searchable. Contact and company list column pickers now include searchable/list-visible definitions and auto-show list-visible fields.
- [x] Add filters for fields marked filterable, with type-appropriate operators. Contact and company lists now render type-aware filters for filterable definitions: select/multi-select choices, boolean yes/no, and has/no-value operators for other field types.
- [x] Make record save payloads preserve unmodified JSON keys.
- [ ] Add conflict handling if a definition changes while a record edit form is open.
- [ ] Add value-level validation errors next to the exact field.

## Phase 6: Safety, Governance, And Auditing

- [x] Add a reserved-key registry for fields read by workflow, outreach, mappers, imports, and detail pages.
- [x] Add usage/dependency analysis source: database value counts plus code-known dependency hints.
- [ ] Add permission checks for sensitive fields and field-definition editing beyond route-level CRM read/write access.
- [ ] Make field-level sensitivity flags affect exports, detail rendering, and builder previews.
- [ ] Add audit events for definition create/update/deprecate and record custom-field value changes.
- [ ] Add full change summaries in the UI before publishing definition changes.
- [ ] Add rollback or restore guidance for accidental deprecation/type changes.
- [ ] Ensure default values are applied only to new records unless explicit backfill is requested.
- [ ] Ensure required-field rules do not block existing records without a migration plan.

## Phase 7: Import, Sync, And Automation Integration

- [ ] Map Airtable/schema metadata fields into candidate definitions without automatically publishing every imported field.
- [ ] Add import-review states for external fields: accept, map to existing, ignore, deprecated, or integration-owned.
- [ ] Ensure `CrmSegmentAudienceEvaluator` and frontend segment/list builders can reference active custom-field definitions.
- [ ] Ensure sales workflow required fields remain valid after definitions are moved out of code.
- [ ] Add field-definition awareness to saved views, list filters, and campaign/audience criteria.
- [ ] Add API/export naming rules so labels can change without breaking internal keys or integrations.
- [ ] Add documented behavior for imported values whose definition is missing or deprecated.

## Phase 8: UX Quality Bar

- [x] Use the CRM `CrmPageKit` shell and existing `@wa-aas/ui-kit` controls.
- [x] Keep the builder dense and operator-focused: compact header, searchable table, side panel editor, preview, and impact callouts.
- [ ] Use tabs for editor sections, segmented controls for entity/status, toggles for booleans, selects/menus for option sets, and icon buttons with accessible labels. Toggles/selects/icon buttons exist; tabs/segmented controls remain open.
- [x] Keep field rows stable in height when labels, option counts, or validation badges change.
- [x] Ensure long labels, internal keys, and option values wrap/truncate without overlapping actions.
- [ ] Verify keyboard-only creation, editing, option management, deprecation, and cancel flows.
- [ ] Verify mobile builder behavior at 320px, 375px, 430px, and a short landscape viewport.
- [ ] Verify desktop behavior at 1280px and 1440px with no table/action overlap.
- [x] Keep destructive actions behind confirmation with exact field name, entity type, usage count, and data-loss/deprecation impact.

## Verification Gates

- [x] Source scan proves the builder is route-owned and no longer only a redirect:

```bash
rg -n "legacy-fields|/crm/fields.*admin/entity-registry|SANDBOX_CONTACT_FIELD_CONFIGS|custom-properties|CrmCustomProperty|usageCount|dependencyKeys" apps/crm-app/src apps/crm-app/crm_components services/chat/chat-gateway/src/main/kotlin .agents/apps/CRMscrolls/checklists/ui-ux/crm-custom-fields-ui-builder-checklist-2026-06-18.md
```

- [x] App typecheck passes:

```bash
bun run --cwd apps/crm-app/src/app check-types
```

- [x] Focused app custom-field/route tests pass:

```bash
bun test apps/crm-app/src/features/admin/pages/CustomFieldsPage.test.ts
bun test apps/crm-app/src/features/crm-core/custom-fields.test.ts apps/crm-app/src/features/people/utils/contact-custom-fields.test.ts apps/crm-app/src/app/route-contract.test.ts apps/crm-app/src/app/crm-route-manifest.test.ts
bun test apps/crm-app/src/features/people/pages/list/custom-field-listing.test.ts apps/crm-app/src/features/people/pages/list/list-utils.test.ts apps/crm-app/src/features/crm-core/custom-fields.test.ts
```

- [x] Full app readiness tests pass:

```bash
bun run --cwd apps/crm-app/src/app test:readiness
```

- [x] Production app gate passes:

```bash
bun run --cwd apps/crm-app/src/app test:production
```

- [x] Build gate passes:

```bash
bun run --cwd apps/crm-app/src/app build:ci
```

- [x] Backend root KSP generation passes:

```bash
./gradlew --no-daemon kspKotlin
```

- [x] Backend Kotlin source compile passes with root KSP excluded:

```bash
./gradlew --no-daemon compileKotlin -x kspKotlin
```

- [x] Backend full KSP-included compile passes:

```bash
./gradlew --no-daemon compileKotlin
```

- [x] Backend tests cover custom-property definition repository/service/controller behavior. Note: the focused backend suite passed before the currency update; the post-currency rerun is blocked by unrelated Gradle/KSP/generated-output and customer-success test-compile failures described above.
- [x] Database migration smoke proves `crm_custom_properties` can be created, read by org/workspace/entity type, updated, deprecated, counted, and protected from cross-tenant access.
- [ ] Authenticated backend smoke proves a definition can be created, used to edit a contact/company field value, read back through `/backend/crm`, then deprecated or cleaned up.
- [ ] Browser proof covers desktop and mobile: open builder, create text/select fields, edit options, preview record form, save a record value, see value on detail page, deprecate with usage warning.
- [ ] Regression proof confirms existing sales/outreach fields still work: `nextStep`, `salesStage`, `outreachStage`, `company`, `website`, social links, and UTM fields.
- [x] This checklist has current command output summaries and open blockers.

## Known Non-Completion States

- [x] Resolved: a builder-looking UI exists but saves definitions only to local/mock state. Builder mutations now call `/backend/crm/custom-properties`.
- [x] Resolved: custom field values are editable but definitions are still hard-coded in `SANDBOX_CONTACT_FIELD_CONFIGS`. Starter contact definitions remain only as fallback seed data.
- [x] Resolved: definitions can be hard-deleted while existing record values still use them. The implemented delete path soft-deprecates definitions.
- [ ] Open: type changes can still require a migration/backfill plan. Protected type changes are blocked; full migration enforcement remains open.
- [x] Resolved: `/crm/fields` redirects to Entity Registry without a discoverable builder.
- [x] Resolved: company fields remain read-only/pass-through while contact fields are builder-driven.
- [ ] Open: backend source exists, full KSP-included compile previously passed, earlier backend custom-property tests passed, and rollback database smoke passed. After adding the currency backend allow-list entry, the focused backend rerun is blocked by unrelated Gradle/KSP/generated-output and customer-success test-compile failures, and authenticated runtime proof has not yet exercised `/backend/crm/custom-properties` over HTTP because the local backend did not bind `8080` during the bounded Docker attempt.
- [ ] Open: tests pass, but no browser proof covers builder and record detail/edit integration.
