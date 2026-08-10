# Finance Kotlin Generation Checklist — 2026-07-22

Execution record for the [Finance Kotlin Generation Strategy](../strategies/FINANCE_KOTLIN_GENERATION_STRATEGY_2026-07-22.md). Evidence: [report](../reports/FINANCE_KOTLIN_GENERATION_REPORT_2026-07-22.md). Mark items `[x]` the moment they are verified, not in a batch.

## Phase 0 — Baseline (done 2026-07-22)

- [x] Confirm `services/finance` has zero `.kt` files (Node/CLI utilities only).
- [x] Locate finance Kotlin: `services/App-Shell/app-shell/src/{main,test}/kotlin/chat/gateway/finance/` — 52 main + 30 test files; hand-written DTOs ≈196 declarations across `FinanceModels.kt` / `FinancePlanningModels.kt` / `FinanceInvoicingModels.kt`.
- [x] Confirm generator precedent: `jsdto/crm` (22 generated files) via `generateKotlinModelsFromTsInventory`; finance generated output = 0.
- [x] Confirm input gap: `out/contracts/finance-app.json` = 49 regex / 0 AST / 0 reconcilable; `libraries/contracts/finance/src/data-models.ts` = 6 interfaces vs 76 schema-pack tables.
- [x] Regenerate `.agents/knowledge-base/KOTLIN_SOURCE_INDEX.md` (`bun run index:kotlin-source` — 1463 files / 12 modules).

## Phase 1 — TS model inputs

- [x] Decide extractor approach: mirror interfaces into an extractor-visible `models/` dir (CRM pattern) OR extend `apps/app-shell-app/model-inventory/src/contract-generator/` to resolve re-exports; record the decision in the strategy doc. *(Decided 2026-07-22: author directly in `apps/finance-app/src/app/models/`, CRM pattern, fields inline; recorded in strategy Phase 1.)*
- [x] Author field-level TS interfaces for `010_finance_core` (16 tables) — `apps/finance-app/src/app/models/finance-core.ts`, 16 interfaces / 164 fields, tsc clean (no new errors; app has pre-existing unrelated module-resolution errors).
- [x] Author interfaces for `050_finance_accounting_core` (3) + `060_finance_close_core` (5) — `finance-accounting-close.ts`, 8 interfaces / 131 fields, tsc clean.
- [x] Author interfaces for `100_finance_financial_statements` (3) + `110_finance_budget_versions` (3) — `finance-statements-budgets.ts`, 6 interfaces / 91 fields, tsc clean.
- [x] Rerun `bun run --cwd apps/app-shell-app/model-inventory contract:generate -- --app finance-app`; verify `astEntities ≥ 30` and first-wave entities reconcile `backed`. *(2026-07-22: astEntities=30, reconcilable=30, recon status `backed` 30/30 — zero drifted/unbacked.)*
- [ ] `contract:check` passes (full `--all-apps` regen + staleness check). *(2026-07-22: full regen green — 75 app contracts, AST ok. The check itself kept failing/racing under concurrent fleet activity: first run hit a mid-run input-drift race with a parallel agent editing the package; final rerun still executing at close-out. Rerun `bun run --cwd apps/app-shell-app/model-inventory contract:check` in a quiet window to flip this.)*
- [ ] Follow-up flagged by authoring agents: `FinanceReportingSnapshotRecord` now exists in both `libraries/contracts/finance/src/data-models.ts` and `finance-core.ts` (different modules; compiles fine) — dedup or alias when the contracts library is next touched; `bigint` money columns mapped to `number`, revisit if values can exceed JS safe range.

## Phase 2 — Kotlin generation

*(Re-scoped 2026-07-22 after pipeline recon: `generateKotlinModelsFromTsInventory` expects a normalized AST inventory JSON — `version`/`rootPath`/`modelRoots`/`sourceFiles`/`declarations[].properties[].type` nodes — which NO current model-inventory output matches; the `jsdto/*` lane belongs to `generateUsedFieldModels` (used-fields-markdown-driven, Kotlin/JS webApp DTOs) and is not this path. Args pass via `-PappArgs="…"`, not `--args`.)*

- [x] Author a loader-shaped inventory emitter — `apps/app-shell-app/model-inventory/src/generator-inventory/emit.ts` + `emit.test.ts` (5/5 pass) + `generator-inventory:emit` script; emitted `out/generator-inventory/finance-inventory.json` (30 declarations, loader-exact shape). README section added.
- [x] Dry-run `:generator:generateKotlinModelsFromTsInventory -PappArgs="…--dry-run"` — renders 30 files. *(Two WSL bind-mount flakes en route — stale `build/classes` + Kotlin incremental cache — cleared with `rm -rf generator/build/{classes,kotlin}`, per build-env gotchas.)*
- [x] Real run: 30 finance `.kt` data classes emitted under `generator/src/main/kotlin/generated/models/financeapp/` (2026-07-22, BUILD SUCCESSFUL).
- [x] Review warnings + name-map reports — `warnings.json` empty; `name-map.json` 30 declarations, `renamed: false` throughout. *(Cosmetic: generated file headers cite the generator's hardcoded default inventory path `tools/model-inventory/out/inventory.json`, not the real input — generator hardcode, noted for a future fix.)*
- [x] Generated sources compile: `:generator:compileKotlin` BUILD SUCCESSFUL (2026-07-22).

## Phase 3 — Adoption in App-Shell

*(Re-scoped 2026-07-22: model-management and app-shell are separate Gradle builds with no link, and `jsdto/*` is Kotlin/JS-only — adoption = generated JVM sources committed into app-shell's own tree (CRM copy-in precedent). Generated records are table-shaped; the ~196 hand-written declarations are API-shaped response DTOs, so generated records replace repository row types, not wire formats.)*

- [x] Decide + document the copy-in target package: `chat.gateway.finance.generated` (documented in `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance/generated/README.md`); wire-format response DTOs stay hand-written.
- [x] Copy in generated entity records for the 30 first-wave tables — 30 `.kt` + README landed 2026-07-22, class bodies byte-identical to generator output, provenance headers corrected, imports = kotlin stdlib only. Standalone kotlinc compile: 0 errors, 30/30 classes.
- [ ] Module compile gate: `:app-shell:compileKotlin` (from `services/chat/chat-gateway`, suggest `--no-watch-fs`) in a quiet window — 4 attempts on 2026-07-22 all died on EXTERNAL bind-mount races from concurrent sibling chat-gateway builds sharing `app-shell/build` (never an error in `finance/generated`; KSP never flagged the package). Low risk (annotation-free data classes) but the in-module KSP pass is the one unverified gate.
- [x] Adopt generated records as repository row types where 1:1 — **assessed 2026-07-22: zero safe candidates; adopted none (correct outcome, not a skip).** Every hand-written row is a query projection, not a table mirror: renamed columns (`period`→`periodKey`, `dueDate`→`dueOn`, `currency`→`currencyCode`), omitted columns, `UUID`/`Long`-cents/`Int` vs the records' `String`/`Double`, nested `.lines` lists, or reads of non-first-wave tables (`finance_customer_invoices`, `finance_vendor_bills`, forecast/variance tables). Core-group tables have no dedicated row class at all (folded into the HTTP-exposed snapshot aggregate). Future adoption requires generated-record-aware typing (Long cents / UUID) in the generator, or new repositories built record-first.
- [x] Policy: `finance/generated/README.md` states the regenerate-don't-hand-roll rule + the full regeneration chain (emit inventory → gradle task → copy-in).
- [x] Baselines tracked (no reductions yet — blocked by the shape mismatch above): `FinanceModels.kt` 177, `FinancePlanningModels.kt` 10, `FinanceInvoicingModels.kt` 9.

## Phase 4 — Docs & index hygiene

- [x] `bun run index:kotlin-source` — run at Phase 0 baseline; post-wave rerun launched at close-out. No index delta is possible from this work: every new `.kt` (generator output AND app-shell copy-ins) lives under a `generated/` directory, which the index excludes by design.
- [x] Financescrolls README links current; strategy updated at each phase close (extractor decision, Phase 2 pipeline reality, Phase 3 adoption architecture).
- [x] `bun run memory:refresh` — not required: no module-catalog/layout change (all files land inside existing modules).

## Close-out status (2026-07-22)

Phases 0–3 executed by a 7-agent run (3 model authors, 2 recon, 1 emitter, 1 backend copy-in/adoption). **Done:** 30 TS entity models (30/30 reconcile `backed`), inventory emitter + tests, 30 generated Kotlin data classes (0 warnings, generator-side compile green), 30-record copy-in to `chat.gateway.finance.generated` + policy README, adoption assessment (zero safe 1:1 candidates — evidence above). **Two environment-gated verifications remain** (both blocked by concurrent fleet builds on this host, not by the work itself):
1. `:app-shell:compileKotlin` in a quiet window (Phase 3 item above).
2. `bun run --cwd apps/app-shell-app/model-inventory contract:check` in a quiet window (Phase 1 item above).
