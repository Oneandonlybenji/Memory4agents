# Finance Kotlin Generation Strategy — 2026-07-22

Operating plan to take finance from **0 generated Kotlin files** to a generated-contract lane matching the CRM precedent, and to retire the hand-written DTO duplicates in App-Shell. Evidence base: [report](../reports/FINANCE_KOTLIN_GENERATION_REPORT_2026-07-22.md). Execution record: [checklist](../checklists/finance-kotlin-generation-checklist-2026-07-22.md).

## Goal state

- Priority finance entities defined as **AST-extractable TS models** in `libraries/contracts/finance/src/` and re-exported (not merely barrel-forwarded) where the ts-morph extractor sees them, reconciling `backed` against `libraries/artifacts/schema-packs/finance/postgres/`.
- `generateKotlinModelsFromTsInventory` emits `jsdto/finance/*.kt` alongside the existing `jsdto/crm/` set in `services/App-Shell/model-management/shared/src/jsMain/kotlin/generated/`.
- App-Shell `chat.gateway.finance` consumes generated contracts for new work; the ~196 hand-written declarations in `FinanceModels.kt` / `FinancePlanningModels.kt` / `FinanceInvoicingModels.kt` shrink release-over-release without breaking `/backend/finance/*`.

## Phases

### Phase 1 — Unblock the input (TS models)

The pipeline is input-starved, not generator-broken. Fix order:

1. Pick the priority table groups (recommended first wave, 30 tables): `010_finance_core` (16), `050_finance_accounting_core` (3), `060_finance_close_core` (5), `100_finance_financial_statements` (3), `110_finance_budget_versions` (3) — these back the live accounting/close/planning endpoints.
2. Author field-level TS interfaces for those tables in `libraries/contracts/finance/src/data-models.ts` (or sibling files), following the existing `TenantScopedRecord` pattern.
3. Make them visible to the extractor: the finance-app `models/` barrel (`apps/finance-app/src/app/models/persisted.ts`) currently yields **0 AST entities** because the extractor does not follow re-exports.
   **DECIDED 2026-07-22: author interfaces directly in `apps/finance-app/src/app/models/` (CRM pattern), one file per schema group (`finance-core.ts`, `finance-accounting-close.ts`, `finance-statements-budgets.ts`), with all fields declared inline (no cross-package `extends`).** Extending the extractor to resolve re-exports was rejected: it changes shared tooling in `apps/app-shell-app/model-inventory/src/contract-generator/` and would silently reshape every other app's contract + reconciliation output.
4. Verify: `bun run --cwd apps/app-shell-app/model-inventory contract:generate -- --app finance-app` → `out/contracts/finance-app.json` shows `astEntities > 0` and reconciliation `backed` for the first-wave tables (today: 49 regex / 0 AST / 0 reconcilable).

### Phase 2 — Generate the Kotlin

1. Run `bun run --cwd services/App-Shell/model-management gradle generateKotlinModelsFromTsInventory` pointed at the refreshed inventory; confirm output lands in `generated/jsdto/finance/` (CRM precedent: 22 files). Note the CLI's compiled-in default paths reference `tools/model-inventory/...` and `services/sandbox/...` — pass explicit `--inventory`/`--output` args rather than trusting defaults.
2. Run `generateUsedFieldModels` and, where a CRUD surface is wanted, `generateBackendCrudFromGeneratedModels`; review scaffolding before adoption.
3. Commit generated sources per the repo's generated-file conventions (CRM generated jsdto files are tracked).

### Phase 3 — Adopt in App-Shell, retire duplicates

**Architecture reality (verified 2026-07-22):** model-management and app-shell are two separate Gradle builds with no `includeBuild` edge (app-shell is a subproject of the chat-gateway build, `services/chat/chat-gateway/settings.gradle.kts`). The `jsdto/*` models are Kotlin/JS `@JsExport` interfaces in `jsMain` (built for the model-management webApp's TypeScript defs; `shared` has no `commonMain`/`jvmMain` sources) — **a JVM Micronaut service cannot consume them, and no config-only change fixes that.** The CRM precedent is commit-in-tree generated artifacts, not module linkage.

Adoption mechanism, in feasibility order:

1. **Copy-in JVM generation into app-shell's own source tree** via `generateBackendCrudFromGeneratedModels` with explicit `--chat-gateway-root=services/App-Shell/app-shell` (emits Micronaut `@Controller`/repository/model sources under `chat.gateway.generated.<domain>`; defaults are stale — `services/sandbox/...` model root does not exist, and `chat.gateway.generated.*` is not in either build's KSP annotation list, so wiring must be reviewed before adoption). Flyway SQL is preview-only unless `--migration-version` is passed — never pass it against live finance tables.
2. Generated JVM used-field data classes (`generator/generated/finance/`, `@Serdeable` + `@JsonProperty`) as reviewed copy-in material for DTO replacement inside `chat.gateway.finance`.
3. Migrate existing response models group-by-group (accounting → close → planning → invoicing), keeping JSON wire shapes identical; the ~49 `/backend/finance/*` endpoints and `X-Finance-Ingest-Token` ingestion routes are live. Cover each migrated group with the existing App-Shell finance tests (30 test files) before deleting hand-written declarations.
4. Stop growing `FinanceModels.kt` — new DTO work starts from generated material (repo rule: prefer generated clients/contracts over hand-written duplicates).

### Phase 4 — Keep it honest

1. `bun run index:kotlin-source` after each wave (index excludes `generated/`; hand-written shrinkage is what it will show).
2. `contract:check` staleness gate stays green in CI.
3. Update this strategy + checklist and the Financescrolls README when a phase closes; refresh `.agents/MEMORY.md` via `bun run memory:refresh` if module layout changes.

## Constraints and risks

- **Boundaries**: `apps/**` must not import `services/**`; generated Kotlin lives in model-management/App-Shell, TS contracts in `libraries/contracts` — do not shortcut across `launch/boundaries.yml`.
- **Wire compatibility**: `FinanceModels.kt` declarations encode the live API contract; generation must match field names/nullability exactly (use the generator's name-map/warnings reports).
- **Airtable/personal lanes are out of scope** for wave 1: `airtable-raw` packs (15 tables) and `services/finance/db/personal-db` (Node ingestion) have no Kotlin consumers today.
- **`services/finance` stays Kotlin-free** — it is a Node utility collection by design; do not spawn a Micronaut service there as a side effect of this work.
