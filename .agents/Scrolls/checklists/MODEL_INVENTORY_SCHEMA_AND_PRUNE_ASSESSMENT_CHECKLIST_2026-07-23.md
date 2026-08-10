---
status: active
source-report: .agents/reports/agents-and-models/MODEL_INVENTORY_SCHEMA_AND_PRUNE_ASSESSMENT.md
source-basename: MODEL_INVENTORY_SCHEMA_AND_PRUNE_ASSESSMENT.md
category: agents-and-models
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15
queued-from: .agents/Scrolls/checklists-queue/MODEL_INVENTORY_SCHEMA_AND_PRUNE_ASSESSMENT_QUEUE_CHECKLIST.md
burn-phase: 5
burn-phase-label: Tail — triage to retire
burn-phase-set: 2026-07-23
---


# MODEL_INVENTORY_SCHEMA_AND_PRUNE_ASSESSMENT — execution checklist

Source report: `MODEL_INVENTORY_SCHEMA_AND_PRUNE_ASSESSMENT.md` (`.agents/reports/agents-and-models/MODEL_INVENTORY_SCHEMA_AND_PRUNE_ASSESSMENT.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Model Inventory / Management — Per-App Schema Generation & Data Pruning Assessment — sections: Phase 5 — execution status (2026-06-15); Phase 4 follow-up — viewer rendering (2026-06-15); Nightly CI wiring (2026-06-15); Bug fix — ownership-manifest path (2026-06-15); Phase 4 — execution status (2026-06-15); Phase 3 — execution status (2026-06-15); Phase 2 — execution status (2026-06-15); Phase 1 — execution status (2026-06-15).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/agents-and-models/MODEL_INVENTORY_SCHEMA_AND_PRUNE_ASSESSMENT.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Phase 5 — execution status (2026-06-15)

- [ ] Assess & close: **`gate.ts`** (pure, unit-tested) — `evaluateContractGate`: **errors** on missing or **stale** contracts (CI-blocking); **warns** on `unresolved-domain`, `missing-overlay`, and (when `--max-*` budgets are set) `unbacked-models` / `drifted-models` / `unused-tables`. `--strict` promotes all warnings to errors. Also `isContractStale` — recomputes the contract input hash from cheap inputs (`discoverApps` + shared `contractInputFiles`, **no AST**) and compares to the stamped `index.json` hash, so the gate detects "you changed app code but didn't regenerate" in seconds.
- [ ] Assess & close: **`gate-check.ts`** — CLI (`contract:gate`) reading `out/contracts/index.json` + `out/prune/prune-report.json` + overlay presence; prints findings, exits non-zero on error (or any warning under `--strict`).
- [ ] Assess & close: **Refactor:** `generate.ts` and the gate now share `contractInputFiles` so the freshness hash can never drift between stamp and check.
- [ ] Assess & close: **Guardrail flag:** added a 🟡 MANUAL row to `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md` (the gate reads artifacts cheaply, but `contract:generate` is a Long AST pass, so it's nightly/on-demand, not per-PR).
- [ ] Assess & close: **Not wired into live CI by design.** The gate is fast but depends on a prior `contract:generate` (Long AST). Wire as a **nightly/on-demand** job (generate → gate), not per-PR. The `--strict` budget mode is opt-in once a surface is clean.
- [ ] Assess & close: **Freshness is full-scope.** `contract:gate` assumes the contract was generated `--all-apps`; a `--app`-scoped artifact reads as stale (correctly — it's incomplete).

### Phase 3 — Phase 4 follow-up — viewer rendering (2026-06-15)

- [ ] Assess & close: **`webApp/scripts/declaredReport.ts`** (pure, unit-tested) — `renderDeclaredReportHtml(graph)`: self-contained HTML, tables grouped by module, color-coded `backed`/`drifted`/`unused-table`/`uncovered`, with a legend, summary counts, declaring apps, and undeclared columns (prune candidates). HTML-escaped.
- [ ] Assess & close: **`webApp/scripts/generateDeclaredSchemaReport.ts`** — CLI (`bun run report:declared`): builds the postgres graph (with overlay) and writes `webApp/public/declared-schema-report.html`; linked from the viewer landing page (`page.tsx`).

### Phase 4 — Phase 4 — execution status (2026-06-15)

- [ ] Assess & close: **Cross-package artifact (not a code import).** `apps/**` can't import `services/**`, so `contract:generate` now also writes **`libraries/artifacts/contracts/schema-overlay.json`** (`buildSchemaOverlay`, pure/unit-tested) — keyed by `<module>::<table>`, carrying per declared table `status` (backed/drifted), `declaredByApps`, `declaredColumns`, plus a `modules` array of reconciled domains. Same `libraries/artifacts/` neighborhood model-management already reads schema packs from.
- [ ] Assess & close: **Node annotation in `schemaGraphGenerator.ts`.** `buildRelationalGraphFromSources` now calls `loadSchemaOverlay` + `annotateNodesWithDeclared`, adding a `declared` field to each `ParsedGraphNode`: a declared table gets `backed`/`drifted` + `declaredByApps` + `undeclaredColumns` (stored columns no model maps to, ubiquitous excluded); a table in a covered module but absent from the overlay is `unused-table`; a table in an uncovered module is `declared: null`. Optional + non-breaking (missing overlay → all `null`, graph still builds).
- [ ] Assess & close: **ADR:** `services/App-Shell/model-management/ADR-2026-06-15-declared-vs-stored-overlay.md`.
- [ ] Assess & close: **Viewer rendering is the remaining surfacing step.** `buildRelationalGraphFromSources` is the canonical builder but is **not currently wired** to regenerate the static HTML viewers (`GraphViewer.html` embeds data). Nodes now carry `declared`; rendering it (badge/tint for `unused-table`, undeclared-column list in tooltips) + wiring the regen is the next step.
- [ ] Assess & close: **Build order:** run `contract:generate` before regenerating the graph for annotations to appear; absent the artifact, the graph is unchanged.
- [ ] Assess & close: **Phase 5** (CI gates: `contract:check` staleness, warn on unbacked/orphan/drift, fail on stale overlay) remains from the original plan.

### Phase 5 — Phase 3 — execution status (2026-06-15)

- [ ] Assess & close: **`prune.ts`** (pure, unit-tested) — `buildPruneReport(contracts, domainTables)`:
- [ ] Assess & close: **TS candidates (low risk):** `mock-data` (role mock/fixture — high/medium confidence), `unbacked-model` (AST model with no SQL table per reconciliation — low confidence, "verify dead vs client-only vs persisted elsewhere"), `duplicate-entity` (same exported data-bearing entity name across ≥2 apps → consolidate to shared contract).
- [ ] Assess & close: **DB candidates (high risk — Tier C, flagging only):** `unused-table` (table in the domain's schema-pack that no declared model maps to) and `unused-column` (column on a model-backed table that no field maps to). **Protections:** ubiquitous columns (`id`, `created_at`, …) ignored; opaque-vendor / JSON-blob columns (`*_json`, `raw_payload_json`, `custom_fields`, `metadata`) are **excluded and counted** (`protectedColumnsSkipped`), honoring `data-ownership.json` blob policy. Tier B (FK-orphan via the model-management graph) and Tier A (code-reference grep) escalation are explicit follow-ups.
- [ ] Assess & close: **`prune-report.ts`** — CLI: reads the generated `out/contracts/*.json`, re-parses each domain's schema-packs, writes the report. (`prune:report` script; run `contract:generate` first.)
- [ ] Assess & close: **`schema-pack.ts` parser hardening** (found via the real-crm run): body is now split on **top-level commas** (paren/quote-aware) so multi-line `CONSTRAINT … FOREIGN KEY … ON DELETE …` units are skipped whole — previously `ON DELETE CASCADE` leaked a bogus `ON` column. Same-named tables defined across multiple SQL files are merged.
- [ ] Assess & close: **Same FS caveat:** a sandbox `prune:report` reads contracts with `domain: null`, so DB candidates are empty and `unbacked-model` is inflated (everything reads unbacked under `no-schema-pack`). Proven on real SQL via the forced-domain e2e; a **real-repo run** (domains resolved) yields the true picture.
- [ ] Assess & close: **Tier C only.** `unused-table`/`unused-column` mean "no *declared TS model* maps here" — NOT "unused". Backend-only tables, external/BI consumers, dynamic SQL, and service-owned writes are invisible to this. These are investigation candidates; escalate with Tier B/A before any action.
- [ ] Assess & close: **Duplicate-entity is name-based** (not field-shape similarity yet) and scoped to exported model/dto/api-contract roles.

### Phase 6 — Phase 2 — execution status (2026-06-15)

- [ ] Assess & close: **`schema-pack.ts`** — a self-contained PostgreSQL `CREATE TABLE` parser (`parseSqlTables` / `parseSchemaPackDir`) extracting table + column names/types. It re-implements (does **not** import) the parser in `services/App-Shell/model-management/.../schemaGraphGenerator.ts`, because `launch/boundaries.yml` forbids `apps/**` from importing `services/**`. `resolveDomainSchemaDirs` maps an app's domain → its `libraries/artifacts/schema-packs/<domain>/<variant>` packs plus the `data-ownership.json` `schemaPacks` / `sqlAuthority.primaryPaths`.
- [ ] Assess & close: **`reconcile.ts`** (pure, unit-tested) — `reconcileContract` matches each entity to a table (snake_case + singular/plural + domain-prefix suffix, e.g. `Contact` → `crm_contacts`), then matches fields to columns (`displayName` → `display_name`). Status per entity: **`backed`** (table matched, ≥50% fields map), **`drifted`** (table matched, <50% map — name-match without shape), **`unbacked`** (no table), **`mock-only`** (AST mock/fixture), **`not-reconcilable`** (regex entities — no field names, by design). `build-contract.ts` types widened; `loadDomainMap` now also captures `sqlAuthority.primaryPaths`.
- [ ] Assess & close: **Same FS caveat as Phase 1 for the *full* run:** `resolveDomainSchemaDirs` keys off `contract.domain`, which is `null` in this sandbox (can't read `data-ownership.json`), so an in-sandbox `contract:generate` yields `reconciliation.status: "no-schema-pack"`. The engine itself is proven against real SQL by forcing the domain (above) + unit tests; a **real-repo run** (where domains resolve) will populate `backed/drifted/unbacked` for every app.
- [ ] Assess & close: **Matching is heuristic** (name + column-name overlap). `drifted`/`unbacked` are *review signals*, not ground truth — a model may be backed by a differently-named table, or persist via a service the parser doesn't see. Treat low-ratio `drifted` and `unbacked` as candidates to investigate, not facts. JSON-blob columns (`*_json`) and opaque-vendor fields (`raw_payload_json`) are matched leniently and should not be over-read.
- [ ] Assess & close: **Feeds Phase 3 pruning:** `unbacked` AST models + `mock-only` + the role-tagged regex entities are the TS-side prune candidates; `drifted` flags schema/model divergence to reconcile.

### Phase 7 — Phase 1 — execution status (2026-06-15)

- [ ] Assess & close: **`src/contract-generator/build-contract.ts`** (pure, unit-tested) — assembly + types. AST owns `/models/` (precise field-level entities); regex owns everything the AST extractor *didn't emit* — deduped against the AST `sourcePath:name` set, so AST-skipped `/models/` declarations (DTO-named, classes, non-normalizing aliases) are still captured. Enriches each app with its owning domain from `libraries/contracts/<domain>/data-ownership.json` (`loadDomainMap`). Each entity tagged `fidelity: ast|regex` and `reconcilable` (true only for AST — regex has no field names, so it must not feed Phase-2 SQL column matching). Per-app `reconciliation` block is a `pending-phase-2` placeholder so the artifact shape is stable for Phase 2.
- [ ] Assess & close: **`src/contract-generator/generate.ts`** — CLI entry (mirrors `audit-app-data-inventory.ts`): `--app <name>` (fast, scoped) / `--all-apps`, `--check --fail-on-stale`, `--out`. Robust: if AST extraction throws it degrades to regex-only with `astStatus: "failed: …"`.
- [ ] Assess & close: **`src/model-extractor/extractor.ts`** (the adopted AST module) — two small, backward-compatible hardening edits: optional `appFilter` on `extractModelInventory`/`findModelRoots` (enables fast single-app runs), and a try/catch around per-app ts-morph `Project` creation so one app's missing/broken tsconfig can't kill an all-apps run (it's skipped with a warning; regex still covers it).
- [ ] Assess & close: **`src/lib/report-utils.ts`** — `generate.ts → contract:generate` added to the rerun-command map.
- [ ] Assess & close: **`package.json`** — `contract:generate` + `contract:check` scripts.
- [ ] Assess & close: **`src/contract-generator.test.mjs`** — wiring + pure-assembly unit tests (partition, regex-dedupe-vs-AST incl. the DTO-skip case, `dedupeApps`, domain mapping via a deterministic temp fixture, robustness to a missing contracts dir). Passes; `tsc --noEmit` clean.
- [ ] Assess & close: **Cost:** the AST path was previously dead-wired and is heavy — ~1m22s for one large app *in this sandbox's slow virtualized FS* (only ~11s user CPU; real-repo runs are faster). `contract:generate` defaults to `--all-apps` for parity with the sibling audits, but **prefer `--app <name>` for iteration**; budget the full run as Long.
- [ ] Assess & close: **Domain mapping needs a normal FS — verify on a real-repo run:** `loadDomainMap` indexes each `data-ownership.json` by `app.id`, `basename(app.path)`, and the `apps/<dir>` segment of `app.path`, so it's robust to `dir-name ≠ app.id` *provided `app.path` points at the real app dir*. Verified: the mapping logic via the temp-fixture unit test, and the `crm` ownership file (`app.path: apps/crm-tool` → resolves to the real `crm-tool` app). NOT verified end-to-end here: this sandbox's FS virtualization blocked reading the other `libraries/contracts/*/data-ownership.json` from both Node and the Read tool, so a local `contract:generate` shows `domain: null` / `domainsResolved: 0`. **Confirm in the real repo** by checking `index.json`'s `domainsResolved` is ~10. Genuine real-repo `null`s remain for: apps with no domain file (only 10 domains ship one) and domains whose `app.path` doesn't point at a discovered app dir (e.g. `sandbox` → `apps/app-shell-app/src/sandbox`).

### Phase 8 — Phase 0 — execution status (2026-06-15)

- [ ] Assess & close: `apps/app-shell-app/platform-ops/scripts/shared/workspace-map.mjs` (authoritative `WORKSPACE_PACKAGES`)
- [ ] Assess & close: `apps/app-shell-app/platform-ops/scripts/quality/check-package-inventory.mjs` (`EXPECTED_ROOT_WORKSPACES`)
- [ ] Assess & close: `apps/app-shell-app/platform-ops/scripts/quality/check-build-time-plan.mjs` (expected `.next/cache` path)
- [ ] Assess & close: `.github/workflows/ci.yml` (3× `actions/cache` `.next/cache` path)
- [ ] Assess & close: `.github/workflows/project-management-ci.yml` (1× cache path)
- [ ] Assess & close: `services/App-Shell/model-management/scripts/README.md`
- [ ] Assess & close: `services/App-Shell/model-management/webApp/public/src/README.md`
- [ ] Assess & close: **Generated derivatives — regenerate, don't hand-edit:** `packages/package-inventory.json` + `packages/README.md` (`bun run quality:packages:write`), `app-service-boundary-baseline.json`, `services/App-Shell/app-shell/scripts/SCRIPT_INVENTORY.md` + `script-metadata.json`, `apps/project-management/public/scrolls-search-index.json`. They still carry the old path until their generators are rerun; doing so also rewrites root tsconfig, so left for a verifiable run.

### Phase 9 — TL;DR

- [ ] Assess & close: **TS model side** — `apps/app-shell-app/model-inventory` extracts TypeScript declarations from each app and runs audits. Emits audit JSON only; nothing downstream consumes it.
- [ ] Assess & close: **Contract/authority side** — `libraries/contracts/<domain>/data-ownership.json` (10 domains) + `apps/app-shell-app/platform-ops/scripts/db/check-*.mjs` guards. Hand-authored authority statements + checkers.
- [ ] Assess & close: **SQL side** — `db:schema:generate` regenerates `libraries/artifacts/schema-packs/<domain>/postgres/*.sql`; `services/App-Shell/model-management` parses those packs into an FK relationship graph.

### Phase 10 — 1. Current state — the three layers in detail

- [ ] Assess & close: Discovers apps, routes, and data roots: `src/lib/discover-apps.ts`.
- [ ] Assess & close: Extracts declarations with **role classification** (`model | dto | api-contract | route-contract | fixture | mock | view-model | form-schema | table-schema | analytics-event | permission-policy | unknown`): `src/lib/extract-declarations.ts:6,123`.
- [ ] Assess & close: Entry `inventory:models` → `src/model-extractor/index.ts`, writes `out/model-inventory.json`, `model-warnings.json`, `icons.json`, `model-inventory.md`.
- [ ] Assess & close: Audits: design-token, mocks (`inventory-potential-mocks.ts`), UI components, JS imports, data-sources, route-data coverage, cross-app entities, priorities. `audit:all` runs them.
- [ ] Assess & close: Improvement backlog already written: `apps/app-shell-app/model-inventory/MODEL_INVENTORY_IMPROVEMENT_REVIEW.md` (Phases 1–4). This assessment **extends** that doc; it does not restate its gap list.
- [ ] Assess & close: The contract generator we need should be built on the **AST** path (precise, typed), not the regex path (fine for cheap role sweeps, too fragile to emit a contract).
- [ ] Assess & close: The unwired AST module is simultaneously a concrete **"unused code to prune (or adopt)"** finding.
- [ ] Assess & close: `data-ownership.json` present for 10 domains: chat, creative, crm, customer-success, finance, legal, product, projects, sandbox, tech. Example `libraries/contracts/crm/data-ownership.json` declares: SQL authority mode/paths, schema-pack locations + authority, JSON-blob policy (`rawPayloadJson`/`providerPayloadJson` = opaque-vendor; `customFields`/`metadata` = owned), promotion checks.

### Phase 11 — 3. Recommended design — the per-app data contract artifact

- [ ] Assess & close: **model-inventory generates** the contract (it already has app discovery + AST extraction).
- [ ] Assess & close: **`libraries/contracts/<domain>/data-ownership.json` stays the authority layer** (declares who owns what; the generator reads it, never overrides it).
- [ ] Assess & close: **model-management consumes** the contract to overlay "declared vs stored" onto its graph.
- [ ] Assess & close: app id / package root / routes / data roots (from `discover-apps.ts`);
- [ ] Assess & close: declared entities from the **AST extractor**, keyed by role (`model`/`dto`/`api-contract`/`route-contract`), with normalized fields + types;
- [ ] Assess & close: the owning domain + `data-ownership.json` authority pointer;
- [ ] Assess & close: **reconciliation block**: for each declared model, matched SQL table/columns (extend `check-schema-model-contracts.mjs` join from hand-authored to generated), with status `backed | unbacked | mock-only | drifted`;
- [ ] Assess & close: provenance metadata (already standardized: `inputHash`, `generatedAt`, `sourceCommit`, `schemaVersion`, rerun/check commands).

### Phase 12 — 4. Pruning — split by risk (do NOT conflate)

- [ ] Assess & close: The **dead AST extractor** modules if we don't adopt them (or adopt them — decide explicitly).
- [ ] Assess & close: Declarations with role `mock`/`fixture` that have **no consumer** (cross-ref `inventory-potential-mocks.ts` + import graph from `audit-js-imports.ts`).
- [ ] Assess & close: Cross-app **duplicate** entity shapes (already surfaced by `audit-cross-app-entities.ts`) — candidates to collapse into shared contracts.
- [ ] Assess & close: Unused dependencies/barrel hotspots (`audit-js-imports.ts`, once de-hardcoded per the improvement review).
- [ ] Assess & close: dynamic / string-built SQL not visible to the parser;
- [ ] Assess & close: external consumers (other services, BI, exports, Airtable sync);
- [ ] Assess & close: `data-ownership.json` policy — opaque-vendor blobs (`rawPayloadJson`, `providerPayloadJson`) and "backfill plan before promoting blob fields" explicitly protect columns from naive pruning.
- [ ] Assess & close: **Tier C (low confidence):** table/column present in pack but absent from every app contract's reconciliation block.

### Phase 13 — 5. Quick wins (independent of the big build)

- [ ] Assess & close: **Fix stale path drift:** `platform-ops/scripts/shared/workspace-map.mjs:94-95` points `model-management` at `services/sandbox/model-management`, which **does not exist** — real path is `services/App-Shell/model-management`. Low effort, prevents tooling confusion. (Per CLAUDE.md, after fixing, update the guardrail flag / run `memory:refresh` if structure docs reference it.)
- [ ] Assess & close: **Decide the dead AST extractor's fate** (adopt as contract foundation vs delete) — removes ambiguity and is itself a prune decision.
- [ ] Assess & close: **De-hardcode `audit-js-imports.ts`** to all apps (already in the improvement-review backlog) — unlocks the unused-dependency signal pruning 4a needs.

### Phase 14 — 7. Key file references

- [ ] Assess & close: TS extraction (live, regex): `apps/app-shell-app/model-inventory/src/lib/extract-declarations.ts`, entry `src/model-extractor/index.ts:3`
- [ ] Assess & close: TS extraction (AST, dead-wired): `apps/app-shell-app/model-inventory/src/model-extractor/{extractor,schema,output}.ts`
- [ ] Assess & close: App discovery: `apps/app-shell-app/model-inventory/src/lib/discover-apps.ts`
- [ ] Assess & close: Existing backlog: `apps/app-shell-app/model-inventory/MODEL_INVENTORY_IMPROVEMENT_REVIEW.md`
- [ ] Assess & close: Authority contracts: `libraries/contracts/<domain>/data-ownership.json`, `src/data-models.ts`
- [ ] Assess & close: Hand-authored reconciliation precedent: `apps/app-shell-app/platform-ops/scripts/db/check-schema-model-contracts.mjs`
- [ ] Assess & close: SQL pack generation: `apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs`, targets in `platform-ops/scripts/shared/workspace-map.mjs`
- [ ] Assess & close: Schema packs: `libraries/artifacts/schema-packs/<domain>/postgres/`

### Phase 15 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/agents-and-models/MODEL_INVENTORY_SCHEMA_AND_PRUNE_ASSESSMENT.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
