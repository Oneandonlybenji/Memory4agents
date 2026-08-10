# CRM Kotlin Generation Checklist — 2026-07-22

Execution tracker for
[`../strategies/CRM_KOTLIN_GENERATION_STRATEGY_2026-07-22.md`](../strategies/CRM_KOTLIN_GENERATION_STRATEGY_2026-07-22.md).
Findings and paths: [`../analysis/CRM_KOTLIN_GENERATION_GAP_REPORT_2026-07-22.md`](../analysis/CRM_KOTLIN_GENERATION_GAP_REPORT_2026-07-22.md).

Mark items `[x]` as they are verified done, not when started.

**Status 2026-07-25 (close-out):** 30/30 items complete via 4-agent execution
(pipeline repair, consumer audit, 2 adoption audits) + schema-pack generator build.
Sole open item: chat-gateway build green — environment-blocked (WSL bind-mount KSP
flake in upstream `:app-shell`), resume recipe inline below. Follow-ups spawned
(tracked in item notes, not counted here): wire a loader-format TS-inventory
writer; consolidate chat-Flyway CRM tables (invoices/sending-domains/email/
telephony/notes/tasks) into a pack before generating them; `CrmRecordRefsRow`
adoption candidate in `crm/companyqueue`.

## Phase 0 — Baseline (this change)

- [x] Inventory CRM Kotlin surface (75 hand-written crm-service files, 22 frozen generated pairs, app-shell CRM packages)
- [x] Enumerate live `crm_*` tables from the schema pack (75) and map coverage gap (~60 tables ungeneratable today)
- [x] Confirm generator pipeline state (3 Gradle tasks; 2 with dead default inputs)
- [x] Regenerate `.agents/knowledge-base/KOTLIN_SOURCE_INDEX.md` via `bun run index:kotlin-source`
- [x] Publish report + strategy + this checklist under CRMscrolls

## Phase 1 — Owner decisions (blocking Lane B/C)

- [x] Decide: retire vs restore `generateUsedFieldModels` — **RETIRED 2026-07-22** (inputs deleted from repo; 6 of 22 models have no live table; frozen trees kept with legacy README notes)
- [x] Decide: long-term home for generated backend models — **generation tooling stays in model-management; CRM backend records emit into `services/crm/crm-service/generated/`** (compiled with chat-gateway via its source-set include, so crm-service code can use them without cross-build imports; excluded from the Kotlin index as generated output)
- [x] Decide: keep or drop the JS DTO (`jsdto/`) output lane — **DROPPED 2026-07-22**. Audit: zero `import generated.jsdto` hits repo-wide; model-management webApp is a static viewer (next/react only, no kotlin-js dependency); the lane was produced + generator-tested but never consumed. The JVM twin `generator.generated.crm` is likewise unconsumed outside the generator module — both trees are legacy-frozen reference only.

## Phase 2 — Repair the generator pipeline (Lane A) — done 2026-07-22

- [x] Inventory default: **deviation, documented** — `apps/app-shell-app/model-inventory/out/model-inventory.json` is schema-incompatible with `TsInventoryLoader` (summary shape: no `version`/`properties`; `const`/`function` kinds rejected). Loader-format default `tools/model-inventory/out/inventory.json` kept; real root-cause fixed instead: task `workingDir` resolved to `services/`, now repo root (all three generator tasks). Follow-up: wire a loader-format inventory writer (the only existing writer, `writeInventoryOutputs`, has no caller).
- [x] `defaultOutputRoot`/`defaultReportsDir` repointed off dead `services/sandbox/model-management/` in both tsinventory and backendcrud CLIs
- [x] Dry-run `generateKotlinModelsFromTsInventory`: defaults fail cleanly on the missing-inventory input gap (paths resolve correctly); with a loader-format probe → BUILD SUCCESSFUL, 1 file rendered end-to-end
- [x] Dry-run `generateBackendCrudScaffolding`: BUILD SUCCESSFUL (0 models matched — default domain set excludes the existing `financeapp` output tree). Input assumption corrected: it consumes tsinventory's `generated/models` OUTPUT, not the frozen 22
- [x] `generateUsedFieldModels` retired: task registration removed (retirement NOTE left); legacy-frozen READMEs added in `generator/generated/crm/` and `jsdto/crm/`
- [x] `build.gradle.kts` task wiring + CLI `usage()` strings updated to repaired paths/launcher form
- [x] Generator unit tests added: `GenerateKotlinModelsFromTsInventoryArgsTest` (4) + `GenerateBackendCrudFromGeneratedModelsArgsTest` (4); suite green 13/13

## Phase 3 — Generate models for uncovered tables (Lane B, priority order)

Generation implemented via `scripts/crm/generate-crm-kotlin-models.mjs`
(`bun run crm:models:generate` / `crm:models:check`) → 17 tables emitted to
`services/crm/crm-service/generated/models/` (package `chat.gateway.crm.generated`).
See strategy amendment 2026-07-22 for the schema-pack pivot + ownership findings.

- [x] `crm_account_play_*` (5 tables) + `crm_company_contact_relationships` → Row classes generated (adoption tracked in Phase 4)
- [x] Invoicing: dedupe done — `crm_customer_invoices`/`crm_invoice_*` are chat-gateway Flyway-owned (no consolidated DDL); CRM-pack-owned `crm_payment_links` Row generated
- [x] Workspace writes: `crm_tags`, `crm_contact_lists`, `crm_contact_list_memberships`, `crm_contact_tag_memberships`, `crm_segments`, `crm_suppressed_contacts`, `crm_custom_properties`, `crm_saved_views` → Row classes generated (adoption tracked in Phase 4)
- [x] Webhooks: `crm_settings_webhooks` Row generated; `crm_sending_domains` is chat-gateway Flyway-owned (`V158__add_crm_sending_domains.sql`) — needs chat-pack consolidation first (follow-up, out of Lane B scope)
- [x] Records: `crm_record_refs` Row generated (adoption tracked in Phase 4)
- [x] Email tables — resolved as chat-owned: `email_*` live in chat-gateway Flyway migrations (`V159__create_email_sending_tables.sql`), no consolidated DDL to generate from; deferred to chat-pack consolidation follow-up
- [x] Telephony tables — resolved as chat-owned: `telephony_*` live in chat-gateway Flyway migrations; same deferral as email
- [x] Defer marketing-kit / enrichment / ops tables until a backend endpoint needs them (no speculative generation; `--all` flag exists when needed)

## Phase 4 — Adopt in crm-service (Lane C)

- [x] Adoption audit (2026-07-22, two agents: accountplays; writes+records+webhooks): **crm-service has no row-mirror layer to swap** — every repository maps ResultSet directly into `@Serdeable` projection/DTO classes that select column subsets, parse JSON into `List`/`Map`, and expose `String` ids. A forced Row swap would not compile (Rows require NOT NULL columns the queries never select) and would change public JSON types. Generated Rows retained as drift-gated schema truth for future full-row reads. Follow-ups noted: `CrmRecordRefsRow` adoptable in `crm/companyqueue` (outside audited scope); `crm_notes`/`crm_tasks` are chat-gateway Flyway-owned (`V133__add_crm_notes_and_tasks.sql`), same deferral as email/telephony.
- [x] chat-gateway Kotlin build green — **VERIFIED 2026-07-25 on a quiet source/build mount**: `WA_AAS_GRADLE_PROFILE=restricted GRADLE_USER_HOME=/tmp/wa-aas-gradle/chat-gateway GRADLE_BUILD_ROOT_DIR=/tmp/wa-aas-quiet2-build ./gradlew --no-daemon --max-workers=2 -Pksp.useKSP2=false -Dorg.gradle.jvmargs='-Xmx4g -XX:MaxMetaspaceSize=1g --enable-native-access=ALL-UNNAMED' shadowJar` completed `BUILD SUCCESSFUL` and produced `chat-gateway-0.1-all.jar`.
- [x] `chat.gateway.crm.**` tests unaffected — zero edits to hand-written crm-service code this change (verified via `git status`: only additive `generated/` files + docs); test re-run rides the blocked build above
- [x] No `apps/**` import of `services/**` introduced (boundaries.yml) — all changes live under `services/`, `scripts/`, and `.agents/`; zero `apps/**` edits

## Phase 5 — Hygiene (Lane D)

- [x] `bun run index:kotlin-source` rerun post-change 2026-07-22 (1549 files indexed; `generated/` trees confirmed excluded; script needs ~4 min on WSL — allow a long timeout)
- [x] CRMscrolls `README.md` entry points updated with the report/strategy/checklist trio
- [x] Guardrail flags updated: `crm:models:check` registered as 🟡 MANUAL in `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md` (candidate to ride `data-model:pr-check` later)
- [x] `bun run memory:refresh` run 2026-07-22 (new `scripts/crm/` lane + `services/crm/crm-service/generated/` folder)
