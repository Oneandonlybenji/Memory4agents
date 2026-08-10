# CRM Kotlin Generation Strategy — 2026-07-22

Operating plan for closing the CRM Kotlin generation gap found in
[`../analysis/CRM_KOTLIN_GENERATION_GAP_REPORT_2026-07-22.md`](../analysis/CRM_KOTLIN_GENERATION_GAP_REPORT_2026-07-22.md).
Execution tracking lives in
[`../checklists/CRM_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md`](../checklists/CRM_KOTLIN_GENERATION_CHECKLIST_2026-07-22.md).

## Goal

One generation path from the live `crm_*` schema (75 tables,
`libraries/artifacts/schema-packs/crm/postgres/`) to Kotlin models, replacing
frozen Airtable-era output and de-duplicating hand-written `*Models.kt` classes —
per the repo rule "prefer generated clients/contracts over hand-written duplicates".

## Principles

1. **Schema pack is the source of truth.** Airtable entity names (`Client`,
   `Inbox`, `Pipeline`, …) are legacy; new generation keys off `crm_*` table names
   via `bun run db:schema:generate` output.
2. **Repair before extend.** Both model generators have dead default input paths;
   no new generation work until a generator runs end-to-end again.
3. **Generate where drift hurts, keep hand-written where behavior lives.**
   Table-shaped record/row/DTO classes are generation candidates. Request/response
   classes with validation or business semantics stay hand-written on top of
   generated records.
4. **Never hand-edit generated trees** (`generator/generated/**`,
   `generated/jsdto/**`). Fix the generator or its inputs instead.
5. **Every lane ends by regenerating** `KOTLIN_SOURCE_INDEX.md`
   (`bun run index:kotlin-source`, needs >2 min timeout on WSL).

## Lanes

### Lane A — Repair the generator pipeline (prerequisite)

- Re-point `generateKotlinModelsFromTsInventory` defaults
  (`generator/src/main/kotlin/generator/tsinventory/cli/GenerateKotlinModelsFromTsInventory.kt:49-52`)
  from dead `tools/model-inventory/` + `services/sandbox/` paths to
  `apps/app-shell-app/model-inventory/out/model-inventory.json` and a real output root.
- Decide the fate of `generateUsedFieldModels`: restore a `_USED_FIELDS.md` input
  derived from the live schema pack, or retire the task and mark the 22 frozen
  pairs legacy. Six of the 22 model tables that no longer exist — bias to retire.
- Smoke-run each surviving Gradle task via
  `bun run --cwd services/App-Shell/model-management gradle -- <task> --dry-run`
  (beware `run-gradle.mjs` + WSL cold start ~minutes).

### Lane B — Schema-first model generation for uncovered tables

Priority order (drift risk first — hand-written duplicates exist today):

1. `crm_account_play_*` family (5 tables) ↔ `CrmAccountPlayModels.kt`
2. Invoicing/payments (`crm_payment_links` + chat-pack invoice tables) ↔ `CrmInvoiceModels.kt`
3. Workspace-write family (tags, lists, segments, suppression, custom properties,
   saved views) ↔ `CrmWorkspaceWriteModels.kt`
4. `crm_sending_domains`-adjacent + webhooks ↔ `CrmSendingDomainModels.kt`, `CrmWebhookRuntime.kt`
5. Notes/tasks (`crm_record_refs`, records) ↔ `CrmRecordModels.kt`
6. Email + telephony tables ↔ `EmailModels.kt`, `TelephonyModels.kt`

Then the no-Kotlin-at-all groups (marketing kits, enrichment, ops/runtime) —
generate only when a backend endpoint actually needs them; don't generate 30
speculative models.

### Lane C — Adopt generated models in crm-service

Per domain: swap repository row classes to generated records, keep hand-written
request/response wrappers, delete the duplicated field lists. Verify with the
chat-gateway Kotlin build + `chat.gateway.crm.**` tests (crm-service compiles
inside `services/chat/chat-gateway/build.gradle.kts:227`; cold backend build
~16 min — batch adoption PRs).

### Lane D — Index + docs hygiene

- `bun run index:kotlin-source` after each lane.
- Update `.agents/knowledge-base/Scrolls/apps/CRMscrolls/README.md` entry points.
- If generator wiring changes CI behavior, update the guardrail flags
  (`.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md`).

## Decisions (resolved 2026-07-22 during checklist execution)

1. `generateUsedFieldModels`: **RETIRED**. Its inputs were deleted from the repo,
   6 of its 22 models have no live table, and a consumer audit found zero
   importers of either output tree (`generator.generated.crm`,
   `generated.jsdto.crm`). Both trees kept as legacy-frozen reference with
   README notes.
2. Home for generated backend models: **`services/crm/crm-service/generated/models/`**
   (package `chat.gateway.crm.generated`), compiled with chat-gateway via its
   crm-service source-set include — usable by crm-service without cross-build
   imports, excluded from the Kotlin index as generated output.
3. JS DTO lane: **DROPPED** (unconsumed; model-management webApp is a static
   viewer with no kotlin-js dependency).

## Amendment 2026-07-22 — generation is schema-pack-driven, not TS-inventory-driven

The TS model inventory turned out to hold almost no table-shaped CRM
declarations (0 hits for account plays, sending domains, records, email), so
`generateKotlinModelsFromTsInventory` cannot produce Lane B's records. The
implemented path is a new schema-pack generator:

- `scripts/crm/generate-crm-kotlin-models.mjs` parses the consolidated pack
  (`libraries/artifacts/schema-packs/crm/postgres/3002_crm_999_crm-schema-pack.sql`)
  and emits one `data class <Pascal(table)>Row` per target table.
- Commands: `bun run crm:models:generate` / `bun run crm:models:check` (drift
  gate; also flags orphaned generated files).
- 17 priority tables generated first (account plays, payment links, tags/lists/
  segments/suppression/custom-properties/saved-views, record refs, settings
  webhooks). `--all` covers every `crm_*` pack table when needed.

Ownership boundary found during execution: invoices (`crm_customer_invoices`,
`crm_invoice_*`), `crm_sending_domains`, `email_*`, and `telephony_*` live in
chat-gateway **Flyway migrations** (e.g. `V158__add_crm_sending_domains.sql`,
`V159__create_email_sending_tables.sql`), not the CRM schema pack — there is no
consolidated DDL to generate from. Generating those requires first consolidating
the chat-side CRM tables into a pack (follow-up work, out of Lane B scope).

## Risks

- **Boundary rule**: `apps/**` must not import `services/**` — if frontends need
  the generated models, they must land in `libraries/` or be exported via
  contracts, not imported from model-management directly.
- **WSL build cost**: gradle tasks and the index script are slow on the bind
  mount; schedule regeneration, don't run it casually.
- **Chat-pack CRM tables** (`3001_chat_050_crm.sql`) overlap the CRM pack;
  Lane B must dedupe against chat-owned tables before generating.
