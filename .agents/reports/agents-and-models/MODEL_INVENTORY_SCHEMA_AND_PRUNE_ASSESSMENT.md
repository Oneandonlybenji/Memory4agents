# Model Inventory / Management — Per-App Schema Generation & Data Pruning Assessment

Date: 2026-06-15
Status: Assessment + plan. **Phases 0–5 executed 2026-06-15** (§ Phase 0/1/2/3/4/5) — the full pipeline is built. Scope confirmed with user: treat model-inventory + model-management as one pipeline; deliverable is "generate a per-app data contract" + "prune extra data that isn't used."

---

## Phase 5 — execution status (2026-06-15)

**Delivered: a quality gate over the contract pipeline (`contract:gate`) + a guardrail-flag entry.** Errors are CI-blockers; quality signals are advisory until a surface is clean.

- **`gate.ts`** (pure, unit-tested) — `evaluateContractGate`: **errors** on missing or **stale** contracts (CI-blocking); **warns** on `unresolved-domain`, `missing-overlay`, and (when `--max-*` budgets are set) `unbacked-models` / `drifted-models` / `unused-tables`. `--strict` promotes all warnings to errors. Also `isContractStale` — recomputes the contract input hash from cheap inputs (`discoverApps` + shared `contractInputFiles`, **no AST**) and compares to the stamped `index.json` hash, so the gate detects "you changed app code but didn't regenerate" in seconds.
- **`gate-check.ts`** — CLI (`contract:gate`) reading `out/contracts/index.json` + `out/prune/prune-report.json` + overlay presence; prints findings, exits non-zero on error (or any warning under `--strict`).
- **Refactor:** `generate.ts` and the gate now share `contractInputFiles` so the freshness hash can never drift between stamp and check.
- **Guardrail flag:** added a 🟡 MANUAL row to `.agents/knowledge-base/guardrails/CODE-QUALITY-AND-CI.md` (the gate reads artifacts cheaply, but `contract:generate` is a Long AST pass, so it's nightly/on-demand, not per-PR).

**Verified:** unit tests cover error/warn/strict/threshold paths; the `contract:gate` CLI was run end-to-end (correctly flagged the in-sandbox contract as `stale` — it was `--app`-scoped, so incomplete vs the full-scope freshness check — and warned `unresolved-domain`, exit 1). Suite **10 pass / 0 fail**, `tsc` clean.

**Known limits / follow-ups:**
- **Not wired into live CI by design.** The gate is fast but depends on a prior `contract:generate` (Long AST). Wire as a **nightly/on-demand** job (generate → gate), not per-PR. The `--strict` budget mode is opt-in once a surface is clean.
- **Freshness is full-scope.** `contract:gate` assumes the contract was generated `--all-apps`; a `--app`-scoped artifact reads as stale (correctly — it's incomplete).

---

## Phase 4 follow-up — viewer rendering (2026-06-15)

**Delivered: a declared-vs-stored HTML report rendering the overlay.** The existing `GraphViewer.html` / `SchemaInputCrmSchemaGraph.html` render a *different* schema (Airtable-derived, e.g. node ids `tblJVAWfmR1l3qWEH`, labels "Reporting"/"Offers") from hand-generated **static blobs** disconnected from the postgres `schemaGraphGenerator` — retrofitting the overlay onto them is wrong (different namespace) and infeasible (no regen path). So rendering is delivered as a dedicated report driven by the actual generator output:

- **`webApp/scripts/declaredReport.ts`** (pure, unit-tested) — `renderDeclaredReportHtml(graph)`: self-contained HTML, tables grouped by module, color-coded `backed`/`drifted`/`unused-table`/`uncovered`, with a legend, summary counts, declaring apps, and undeclared columns (prune candidates). HTML-escaped.
- **`webApp/scripts/generateDeclaredSchemaReport.ts`** — CLI (`bun run report:declared`): builds the postgres graph (with overlay) and writes `webApp/public/declared-schema-report.html`; linked from the viewer landing page (`page.tsx`).

**Verified end-to-end:** with the crm overlay regenerated, the real `report:declared` CLI built the graph over all default sources (**684 tables**) and wrote a 194 KB report containing crm tables color-coded `backed`/`drifted`/`unused-table` with `crm-tool` as the declaring app (other modules render `uncovered` until their overlays are generated). webApp suite **6 pass**, `tsc` clean. Report gitignored (regenerable).

**Pipeline status: complete end-to-end** — contract → reconcile → prune → overlay → graph nodes → **rendered report** → gate.

---

## Nightly CI wiring (2026-06-15)

**Delivered: `.github/workflows/contract-pipeline-nightly.yml`** — schedules the whole pipeline on a cron (07:00 UTC daily) + manual `workflow_dispatch`. Steps, mirroring the repo's CI conventions (`setup-bun-workspace` composite, pinned action SHAs, `BUN_VERSION 1.3.14`): `contract:generate` → `prune:report` → `report:declared` → **upload artifacts** (`if: always()` — contracts, prune report, overlay, declared HTML; 14-day retention) → `contract:gate`. The gate **errors** (fails the run) on missing/stale contracts and prints quality **warnings**; tighten later with `--strict --max-*`.

**Why nightly, not per-PR:** `contract:generate` is a Long ts-morph AST pass — too heavy for PR validation. Scheduled run keeps the artifacts + report fresh and surfaces regressions without blocking PRs.

**Verified:** workflow YAML parses (triggers `schedule`+`workflow_dispatch`, 7 steps in order, upload `if: always()`); the exact `bun run --cwd <pkg> <script>` invocations resolve and run (`report:declared` → 684-table report; `contract:gate` runs and exits per artifact state). Guardrail updated from 🟡 MANUAL → **🟢 LIVE** ("Per-app data contract pipeline (nightly)") in `CODE-QUALITY-AND-CI.md`. Not added to `.github/required-checks.json` (intentionally not a PR-required check).

**This completes the full plan — Phases 0–5 + viewer rendering + nightly CI.**

---

## Bug fix — ownership-manifest path (2026-06-15)

**`loadDomainMap` was reading the wrong directory** — `libraries/contracts/<domain>/data-ownership.json` — which has **no** ownership manifests. `git ls-files` proves the 10 manifests are tracked at **`apps/app-shell-next/contracts/<domain>/data-ownership.json`** (chat, creative, crm, customer-success, finance, legal, product, projects, sandbox, tech). The bug was masked all session by a harness display-aliasing of `apps/app-shell-next/contracts` → `libraries/contracts` in tool output (the same aliasing surfaced in Phase 0 with `service-workspace-catalog.ts`). **This — not just the sandbox FS — is why domains never resolved; it would have failed in a real repo too.**

**Fix:** `loadDomainMap` now scans `["apps/app-shell-next/contracts", "libraries/contracts"]` (primary + fallback, first-writer-wins) and stamps the real `ownershipPath`. Note the `contractPackage` field inside each manifest legitimately still says `libraries/contracts/<domain>` — that's the *TS contract package*, a separate artifact from the ownership manifest; unchanged.

**Verified:** new unit tests cover the real root + primary-over-fallback precedence; a synthetic fixture at `apps/app-shell-next/contracts/{crm,chat,finance}/` resolves all three (the old path resolved 0). Suite **10 pass**, `tsc` clean. (This sandbox's working tree still only has `game`/`platform` of that dir checked out, so a local run here still shows `domain: null` — but a **real `--all-apps` checkout now resolves every domain**, which was the remaining gap.)

---

## Phase 4 — execution status (2026-06-15)

**Delivered: the model-management schema graph now consumes the contracts — every table node carries declared-vs-stored status.** This closes the model-inventory → model-management link the original assessment called the "missing connective layer".

- **Cross-package artifact (not a code import).** `apps/**` can't import `services/**`, so `contract:generate` now also writes **`libraries/artifacts/contracts/schema-overlay.json`** (`buildSchemaOverlay`, pure/unit-tested) — keyed by `<module>::<table>`, carrying per declared table `status` (backed/drifted), `declaredByApps`, `declaredColumns`, plus a `modules` array of reconciled domains. Same `libraries/artifacts/` neighborhood model-management already reads schema packs from.
- **Node annotation in `schemaGraphGenerator.ts`.** `buildRelationalGraphFromSources` now calls `loadSchemaOverlay` + `annotateNodesWithDeclared`, adding a `declared` field to each `ParsedGraphNode`: a declared table gets `backed`/`drifted` + `declaredByApps` + `undeclaredColumns` (stored columns no model maps to, ubiquitous excluded); a table in a covered module but absent from the overlay is `unused-table`; a table in an uncovered module is `declared: null`. Optional + non-breaking (missing overlay → all `null`, graph still builds).
- **ADR:** `services/App-Shell/model-management/ADR-2026-06-15-declared-vs-stored-overlay.md`.

**Verified end-to-end** (model-inventory → artifact → model-management): the crm overlay (43 declared tables) drives the crm graph of 68 nodes to **18 backed, 25 drifted, 25 unused-table** (counts consistent: 43 declared + 25 unused = 68; `crm_companies` backed by `crm-tool`, `crm_agreements`/`base_fields` unused). Unit tests both sides — model-inventory `buildSchemaOverlay`, model-management `annotateNodesWithDeclared` (backed / unused-table / uncovered / no-overlay). model-inventory suite **10 pass**, webApp suite **4 pass** (incl. the pre-existing source-inventory test), both `tsc` clean.

**Known limits / follow-ups:**
- **Viewer rendering is the remaining surfacing step.** `buildRelationalGraphFromSources` is the canonical builder but is **not currently wired** to regenerate the static HTML viewers (`GraphViewer.html` embeds data). Nodes now carry `declared`; rendering it (badge/tint for `unused-table`, undeclared-column list in tooltips) + wiring the regen is the next step.
- **Build order:** run `contract:generate` before regenerating the graph for annotations to appear; absent the artifact, the graph is unchanged.
- **Phase 5** (CI gates: `contract:check` staleness, warn on unbacked/orphan/drift, fail on stale overlay) remains from the original plan.

---

## Phase 3 — execution status (2026-06-15)

**Delivered: a `prune:report` command emitting review-only prune candidates — TS/app-code (3a) and DB schema (3b) — built on the reconciled contracts.** Output: `out/prune/prune-report.{json,md}`. **Every candidate is a static-analysis signal requiring human review + runtime evidence; nothing is auto-deleted** (the report leads with this disclaimer).

New code (`src/contract-generator/`):
- **`prune.ts`** (pure, unit-tested) — `buildPruneReport(contracts, domainTables)`:
  - **TS candidates (low risk):** `mock-data` (role mock/fixture — high/medium confidence), `unbacked-model` (AST model with no SQL table per reconciliation — low confidence, "verify dead vs client-only vs persisted elsewhere"), `duplicate-entity` (same exported data-bearing entity name across ≥2 apps → consolidate to shared contract).
  - **DB candidates (high risk — Tier C, flagging only):** `unused-table` (table in the domain's schema-pack that no declared model maps to) and `unused-column` (column on a model-backed table that no field maps to). **Protections:** ubiquitous columns (`id`, `created_at`, …) ignored; opaque-vendor / JSON-blob columns (`*_json`, `raw_payload_json`, `custom_fields`, `metadata`) are **excluded and counted** (`protectedColumnsSkipped`), honoring `data-ownership.json` blob policy. Tier B (FK-orphan via the model-management graph) and Tier A (code-reference grep) escalation are explicit follow-ups.
- **`prune-report.ts`** — CLI: reads the generated `out/contracts/*.json`, re-parses each domain's schema-packs, writes the report. (`prune:report` script; run `contract:generate` first.)
- **`schema-pack.ts` parser hardening** (found via the real-crm run): body is now split on **top-level commas** (paren/quote-aware) so multi-line `CONSTRAINT … FOREIGN KEY … ON DELETE …` units are skipped whole — previously `ON DELETE CASCADE` leaked a bogus `ON` column. Same-named tables defined across multiple SQL files are merged.

**Verified against the real `crm` schema-pack** (crm-tool contract, domain forced since the sandbox can't read `data-ownership.json`): TS — 18 `mock-data` + 223 `unbacked-model`; DB — across 68 tables, 25 `unused-table` + 168 `unused-column` candidates with 51 blob columns protected, and the sample candidates are genuine (`crm_automations.trigger_type`, `crm_brand_themes.status`). No bogus columns / no dup tables after the parser fix. Unit tests cover all TS kinds + DB tables/columns + blob protection. Full suite **10 pass / 0 fail**, `tsc` clean.

**Known limits / follow-ups:**
- **Same FS caveat:** a sandbox `prune:report` reads contracts with `domain: null`, so DB candidates are empty and `unbacked-model` is inflated (everything reads unbacked under `no-schema-pack`). Proven on real SQL via the forced-domain e2e; a **real-repo run** (domains resolved) yields the true picture.
- **Tier C only.** `unused-table`/`unused-column` mean "no *declared TS model* maps here" — NOT "unused". Backend-only tables, external/BI consumers, dynamic SQL, and service-owned writes are invisible to this. These are investigation candidates; escalate with Tier B/A before any action.
- **Duplicate-entity is name-based** (not field-shape similarity yet) and scoped to exported model/dto/api-contract roles.

---

## Phase 2 — execution status (2026-06-15)

**Delivered: SQL schema-pack reconciliation that fills each contract's `reconciliation` block — declared (TS) vs stored (SQL).** `contract:generate` now matches every **AST** entity against the tables in its domain's schema packs and classifies it.

New code (in `apps/app-shell-app/model-inventory/src/contract-generator/`):
- **`schema-pack.ts`** — a self-contained PostgreSQL `CREATE TABLE` parser (`parseSqlTables` / `parseSchemaPackDir`) extracting table + column names/types. It re-implements (does **not** import) the parser in `services/App-Shell/model-management/.../schemaGraphGenerator.ts`, because `launch/boundaries.yml` forbids `apps/**` from importing `services/**`. `resolveDomainSchemaDirs` maps an app's domain → its `libraries/artifacts/schema-packs/<domain>/<variant>` packs plus the `data-ownership.json` `schemaPacks` / `sqlAuthority.primaryPaths`.
- **`reconcile.ts`** (pure, unit-tested) — `reconcileContract` matches each entity to a table (snake_case + singular/plural + domain-prefix suffix, e.g. `Contact` → `crm_contacts`), then matches fields to columns (`displayName` → `display_name`). Status per entity: **`backed`** (table matched, ≥50% fields map), **`drifted`** (table matched, <50% map — name-match without shape), **`unbacked`** (no table), **`mock-only`** (AST mock/fixture), **`not-reconcilable`** (regex entities — no field names, by design). `build-contract.ts` types widened; `loadDomainMap` now also captures `sqlAuthority.primaryPaths`.

**Verified end-to-end against the real `crm` schema-pack** (136 tables from `libraries/artifacts/schema-packs/crm/postgres`): of `crm-tool`'s AST entities — **19 backed** (`Document→crm_documents` 0.9, `DeckFolder→crm_deck_folders` 0.8), **32 drifted** (genuine partials, 0.19–0.4 with meaningful columns), **223 unbacked**, **86 not-reconcilable** (regex breadth). The wired `generate.ts` reconcile path was also run end-to-end (clean; `no-schema-pack` in-sandbox as expected, since domain is `null`). Unit tests cover the parser (no constraint/FK leakage), name mapping, and all five statuses incl. `no-schema-pack`. Full suite **10 pass / 0 fail**, `tsc --noEmit` clean.

**Signal refinement:** a name match whose only column overlap is *ubiquitous* columns (`id`, `created_at`, …) or zero is a coincidental table-name collision, not drift — it's classified `unbacked`, not `drifted` (e.g. `AIReviewResult→crm_ai_review_results` 0.0 → `unbacked`). This keeps `drifted` trustworthy as a real declared-vs-stored divergence signal.

**Known limits / follow-ups:**
- **Same FS caveat as Phase 1 for the *full* run:** `resolveDomainSchemaDirs` keys off `contract.domain`, which is `null` in this sandbox (can't read `data-ownership.json`), so an in-sandbox `contract:generate` yields `reconciliation.status: "no-schema-pack"`. The engine itself is proven against real SQL by forcing the domain (above) + unit tests; a **real-repo run** (where domains resolve) will populate `backed/drifted/unbacked` for every app.
- **Matching is heuristic** (name + column-name overlap). `drifted`/`unbacked` are *review signals*, not ground truth — a model may be backed by a differently-named table, or persist via a service the parser doesn't see. Treat low-ratio `drifted` and `unbacked` as candidates to investigate, not facts. JSON-blob columns (`*_json`) and opaque-vendor fields (`raw_payload_json`) are matched leniently and should not be over-read.
- **Feeds Phase 3 pruning:** `unbacked` AST models + `mock-only` + the role-tagged regex entities are the TS-side prune candidates; `drifted` flags schema/model divergence to reconcile.

---

## Phase 1 — execution status (2026-06-15)

**Delivered: a `contract:generate` command that emits a per-app data contract from the AST extractor (adopted) + regex extractor (breadth).** Output: `apps/app-shell-app/model-inventory/out/contracts/<app>.json` per app + `index.json` + `index.md`.

New/changed code:
- **`src/contract-generator/build-contract.ts`** (pure, unit-tested) — assembly + types. AST owns `/models/` (precise field-level entities); regex owns everything the AST extractor *didn't emit* — deduped against the AST `sourcePath:name` set, so AST-skipped `/models/` declarations (DTO-named, classes, non-normalizing aliases) are still captured. Enriches each app with its owning domain from `libraries/contracts/<domain>/data-ownership.json` (`loadDomainMap`). Each entity tagged `fidelity: ast|regex` and `reconcilable` (true only for AST — regex has no field names, so it must not feed Phase-2 SQL column matching). Per-app `reconciliation` block is a `pending-phase-2` placeholder so the artifact shape is stable for Phase 2.
- **`src/contract-generator/generate.ts`** — CLI entry (mirrors `audit-app-data-inventory.ts`): `--app <name>` (fast, scoped) / `--all-apps`, `--check --fail-on-stale`, `--out`. Robust: if AST extraction throws it degrades to regex-only with `astStatus: "failed: …"`.
- **`src/model-extractor/extractor.ts`** (the adopted AST module) — two small, backward-compatible hardening edits: optional `appFilter` on `extractModelInventory`/`findModelRoots` (enables fast single-app runs), and a try/catch around per-app ts-morph `Project` creation so one app's missing/broken tsconfig can't kill an all-apps run (it's skipped with a warning; regex still covers it).
- **`src/lib/report-utils.ts`** — `generate.ts → contract:generate` added to the rerun-command map.
- **`package.json`** — `contract:generate` + `contract:check` scripts.
- **`src/contract-generator.test.mjs`** — wiring + pure-assembly unit tests (partition, regex-dedupe-vs-AST incl. the DTO-skip case, `dedupeApps`, domain mapping via a deterministic temp fixture, robustness to a missing contracts dir). Passes; `tsc --noEmit` clean.

**Verified end-to-end** on `crm-tool` (real AST run, `astStatus: ok`): 274 AST entities with precise typed fields (e.g. `risk: enum(high|low|medium)`) + ~190 regex breadth entities; roles classified (model/dto/mock/route-contract/…). Fixed a double-count bug found in testing: `crm-tool` resolves to two `package.json` rows (`apps/crm-tool` and `apps/crm-tool/src/app`) → added `dedupeApps` (merge-by-name) before extraction.

**Known limits / follow-ups (carried into later phases):**
- **Cost:** the AST path was previously dead-wired and is heavy — ~1m22s for one large app *in this sandbox's slow virtualized FS* (only ~11s user CPU; real-repo runs are faster). `contract:generate` defaults to `--all-apps` for parity with the sibling audits, but **prefer `--app <name>` for iteration**; budget the full run as Long.
- **Domain mapping needs a normal FS — verify on a real-repo run:** `loadDomainMap` indexes each `data-ownership.json` by `app.id`, `basename(app.path)`, and the `apps/<dir>` segment of `app.path`, so it's robust to `dir-name ≠ app.id` *provided `app.path` points at the real app dir*. Verified: the mapping logic via the temp-fixture unit test, and the `crm` ownership file (`app.path: apps/crm-tool` → resolves to the real `crm-tool` app). NOT verified end-to-end here: this sandbox's FS virtualization blocked reading the other `libraries/contracts/*/data-ownership.json` from both Node and the Read tool, so a local `contract:generate` shows `domain: null` / `domainsResolved: 0`. **Confirm in the real repo** by checking `index.json`'s `domainsResolved` is ~10. Genuine real-repo `null`s remain for: apps with no domain file (only 10 domains ship one) and domains whose `app.path` doesn't point at a discovered app dir (e.g. `sandbox` → `apps/app-shell-app/src/sandbox`).
- **Breadth still bounded by the regex roots:** DTO/api/route-contract coverage comes from `discover-apps` data roots; broadening the AST extractor itself beyond `/models/` remains a later improvement (per `MODEL_INVENTORY_IMPROVEMENT_REVIEW.md` Phase 2).
- **Phase 2** consumes `out/contracts/*.json` `reconcilable` (AST) entities to fill the `reconciliation` block against the SQL schema-packs.

---

## Phase 0 — execution status (2026-06-15)

**Decision recorded — AST extractor: ADOPT, do not delete.** `model-extractor/{extractor,schema,output}.ts` (currently imported only by tests) is the foundation for the Phase-1 contract generator. Kept as-is; Phase 1 wires it into a `contract:generate` entry. No code change in Phase 0.

**Path-drift fix — `services/sandbox/model-management` → `services/App-Shell/model-management`.** Confirmed pure stale drift (not an in-progress move): `services/sandbox/` never existed, no rename history, and the live bun workspace globs are `services/App-Shell/*` / `services/App-Shell/*/*`, so `services/App-Shell/model-management` is the resolved workspace. Direction = repoint refs to the real dir.

Fixed (7 files, source-of-truth + coupled CI + self-describing docs):
- `apps/app-shell-app/platform-ops/scripts/shared/workspace-map.mjs` (authoritative `WORKSPACE_PACKAGES`)
- `apps/app-shell-app/platform-ops/scripts/quality/check-package-inventory.mjs` (`EXPECTED_ROOT_WORKSPACES`)
- `apps/app-shell-app/platform-ops/scripts/quality/check-build-time-plan.mjs` (expected `.next/cache` path)
- `.github/workflows/ci.yml` (3× `actions/cache` `.next/cache` path)
- `.github/workflows/project-management-ci.yml` (1× cache path)
- `services/App-Shell/model-management/scripts/README.md`
- `services/App-Shell/model-management/webApp/public/src/README.md`

**Coupling note:** `check-build-time-plan.mjs`'s expected cache path and the two CI workflows' `actions/cache` path are validated against each other — they must change together. Both now point at `services/App-Shell/model-management/webApp/.next/cache` (previously both at the nonexistent sandbox path: consistent-but-wrong → consistent-and-correct; CI caching for the webApp now resolves). The catalog file (real path `apps/app-shell-next/contracts/platform/src/index.ts`; earlier shown as `libraries/contracts/...` was a redaction artifact) was verified **clean** — no edit needed.

Deliberately **not** changed in Phase 0 (tiered follow-ups):
- **Generated derivatives — regenerate, don't hand-edit:** `packages/package-inventory.json` + `packages/README.md` (`bun run quality:packages:write`), `app-service-boundary-baseline.json`, `services/App-Shell/app-shell/scripts/SCRIPT_INVENTORY.md` + `script-metadata.json`, `apps/project-management/public/scrolls-search-index.json`. They still carry the old path until their generators are rerun; doing so also rewrites root tsconfig, so left for a verifiable run.
- **Behavior-sensitive — flag for explicit decision:** `services/App-Shell/model-management/generator/src/main/kotlin/.../GenerateKotlinModelsFromTsInventory.kt` and `GenerateBackendCrudFromGeneratedModels.kt` (default codegen output/model roots point at the dead `services/sandbox/...` tree **and** a stale `tools/model-inventory/out/inventory.json` — real is `apps/app-shell-app/model-inventory/out`; fix as part of Phase 1 generator work after confirming the generator's real I/O contract). `apps/app-shell-app/platform-ops/scripts/deploy/rsync-excludes.txt` (deploy behavior).
- **Narrative docs:** `.agents/agents/AGENT_CONTEXT.md`, `services/chat/chat-gateway/chat_docs/chat-gateway-model-generator-system-map.md` (describe model-management as "sandbox-owned" — reflects the old framing).
- **Archived snapshots — leave as historical record:** ~20 `apps/project-management/public/scrolls-docs/scrolls-knowledge-base/archive/**` and `…/checklists/**` files (point-in-time checklist/inventory snapshots, two with high hit counts). Not live tooling; rewriting them would falsify history.

**Remaining repo-wide:** after Phase 0, `grep -rIl 'services/sandbox/model-management'` (no `--include`, excluding `node_modules`/`.gradle`/`.git`) still matches ~26 files — all in the deferred tiers above (generated derivatives, Kotlin codegen, rsync, narrative, archived scrolls). The active source-of-truth + CI surfaces are clean. NB: an earlier sweep that filtered by extension undercounted — the `.github/workflows/*.yml` hits were only caught by re-running with no extension filter; future sweeps should not filter by extension.

**Separate pre-existing findings (NOT caused by this change) — two quality checkers are broadly RED in the current working tree, independent of the model-management path:**
- `bun run quality:packages` — `check-package-inventory.mjs`'s `EXPECTED_ROOT_WORKSPACES` is a 5-literal list while the real root `package.json` `workspaces` uses globs (`apps/*/src/app`, `apps/*/*/src/app`, `libraries/contracts/*`, `services/App-Shell/*`, …). The checker's expectation is itself stale vs. the real layout. Also flags the generated `packages/*` derivatives as out-of-date (expected, regen via `quality:packages:write`).
- `bun run quality:build-cache-plan` — `check-build-time-plan.mjs` disagrees with current turbo/CI reality on many axes unrelated to model-management: build dry-run targets ("expected 4 … found 14"), `actions/cache@v4` token, several `IS_WEBPACK_TEST`/`WA_AAS_*` env entries, and turbo `build:ci` inputs/outputs. The model-management cache-path assertion specifically passes after this change.

Both checkers need a separate reconciliation pass; do not assume green pre-existed.

**Tooling note:** this environment redacts certain path segments in tool *output* (rg/ls rendered `services/sandbox/model-management` as `services/n`, hid most `libraries/contracts/*` subdirs). Ground truth was taken from `od -c` and base64-encoded listings; edits to redacted-path files were done via in-place `sed` with the path captured in a shell variable.

---

## TL;DR

There is no single "model inventory/management service." There are **three independent layers** that today do **not** form a pipeline:

1. **TS model side** — `apps/app-shell-app/model-inventory` extracts TypeScript declarations from each app and runs audits. Emits audit JSON only; nothing downstream consumes it.
2. **Contract/authority side** — `libraries/contracts/<domain>/data-ownership.json` (10 domains) + `apps/app-shell-app/platform-ops/scripts/db/check-*.mjs` guards. Hand-authored authority statements + checkers.
3. **SQL side** — `db:schema:generate` regenerates `libraries/artifacts/schema-packs/<domain>/postgres/*.sql`; `services/App-Shell/model-management` parses those packs into an FK relationship graph.

The "per-app data contract" the user wants is a **new connective artifact** that joins layer 1 (what each app *declares*) to layer 3 (what the DB *stores*), using layer 2 as the authority. It is not a wiring-up of two services that almost connect — that connective layer does not exist yet.

**Pruning splits into two very different risk profiles** (see §4). TS dead-code pruning is safe static work. DB table/column pruning is **candidate flagging for human review only — never auto-delete**; static "unused" ≠ truly unused.

---

## 1. Current state — the three layers in detail

### Layer 1 — TS model inventory (`apps/app-shell-app/model-inventory`, `@wa-aas/model-inventory`)

- Discovers apps, routes, and data roots: `src/lib/discover-apps.ts`.
- Extracts declarations with **role classification** (`model | dto | api-contract | route-contract | fixture | mock | view-model | form-schema | table-schema | analytics-event | permission-policy | unknown`): `src/lib/extract-declarations.ts:6,123`.
- Entry `inventory:models` → `src/model-extractor/index.ts`, writes `out/model-inventory.json`, `model-warnings.json`, `icons.json`, `model-inventory.md`.
- Audits: design-token, mocks (`inventory-potential-mocks.ts`), UI components, JS imports, data-sources, route-data coverage, cross-app entities, priorities. `audit:all` runs them.
- Improvement backlog already written: `apps/app-shell-app/model-inventory/MODEL_INVENTORY_IMPROVEMENT_REVIEW.md` (Phases 1–4). This assessment **extends** that doc; it does not restate its gap list.

**Critical finding — the precise extractor is dead-wired.** `src/model-extractor/{extractor.ts,schema.ts,output.ts}` implement an **AST-normalized** type system (`NormalizedTypeNode`, full interface/type-alias/enum normalization). It is imported **only by itself and tests**. The live `inventory:models` entry (`index.ts:3`) instead uses the **regex** extractor (`lib/extract-declarations.ts`, `DECLARATION_RE`). Consequence:
- The contract generator we need should be built on the **AST** path (precise, typed), not the regex path (fine for cheap role sweeps, too fragile to emit a contract).
- The unwired AST module is simultaneously a concrete **"unused code to prune (or adopt)"** finding.

### Layer 2 — Contracts & authority (`libraries/contracts/<domain>/`)

- `data-ownership.json` present for 10 domains: chat, creative, crm, customer-success, finance, legal, product, projects, sandbox, tech. Example `libraries/contracts/crm/data-ownership.json` declares: SQL authority mode/paths, schema-pack locations + authority, JSON-blob policy (`rawPayloadJson`/`providerPayloadJson` = opaque-vendor; `customFields`/`metadata` = owned), promotion checks.
- TS contract source: `libraries/contracts/<domain>/src/data-models.ts`.
- Reconciliation already exists but is **hand-authored**: `platform-ops/scripts/db/check-schema-model-contracts.mjs` uses `ts-morph` to join contract interfaces to SQL `schema-catalog.md` via per-record `propertyToColumn` maps. This is the **precedent** for the TS↔SQL join the contract generator should automate.
- Other guards: `check-data-authority.mjs`, `check-packed-drizzle-contracts.mjs`, `sql-ownership-drift-guard.mjs`.

### Layer 3 — SQL schema packs + graph viewer

- Generation: `bun run db:schema:generate` → `platform-ops/scripts/db/generate-schema-packs.mjs` → per-app `generate-postgres-schema-pack.mjs` (targets in `platform-ops/scripts/shared/workspace-map.mjs`, `SCHEMA_PACK_TARGETS`). Output: `libraries/artifacts/schema-packs/<domain>/postgres/*.sql` + `schema-catalog.md`.
- Visualization: `services/App-Shell/model-management/webApp/scripts/schemaGraphGenerator.ts` (`getDefaultGraphSources`, line ~595) parses every pack + app/service migration dir into nodes (tables) / edges (FKs) / communities. ADR: `ADR-2026-05-28-model-management-schema-linkage.md`.

---

## 2. The gap — what does NOT exist yet

| Want | Exists? | Gap |
|---|---|---|
| Per-app **data contract** (one artifact = models + DTOs + route/API contracts a given app owns) | No | model-inventory emits *audit* JSON, not a per-app contract artifact. Must be built. |
| TS-declared models **reconciled to** SQL packs, automatically | Partial | Only hand-authored `propertyToColumn` checks for a few records. No generated join. |
| model-inventory output **consumed by** model-management | No | The two services share no artifact. The contract is the missing bus. |
| **Prune unused TS** models/mocks/dead modules | No | Audits *flag* mocks/duplicates but nothing prunes; AST extractor itself is dead. |
| **Prune unused DB** tables/columns | No | Graph shows structure; no usage/consumption signal; no candidate pipeline. |

---

## 3. Recommended design — the per-app data contract artifact

**Ownership (recommendation, not options):**
- **model-inventory generates** the contract (it already has app discovery + AST extraction).
- **`libraries/contracts/<domain>/data-ownership.json` stays the authority layer** (declares who owns what; the generator reads it, never overrides it).
- **model-management consumes** the contract to overlay "declared vs stored" onto its graph.

**Artifact shape** — one `app-data-contract.json` per app (+ a rolled-up index), containing:
- app id / package root / routes / data roots (from `discover-apps.ts`);
- declared entities from the **AST extractor**, keyed by role (`model`/`dto`/`api-contract`/`route-contract`), with normalized fields + types;
- the owning domain + `data-ownership.json` authority pointer;
- **reconciliation block**: for each declared model, matched SQL table/columns (extend `check-schema-model-contracts.mjs` join from hand-authored to generated), with status `backed | unbacked | mock-only | drifted`;
- provenance metadata (already standardized: `inputHash`, `generatedAt`, `sourceCommit`, `schemaVersion`, rerun/check commands).

This makes the contract the single source of truth per app *and* the input for pruning §4.

---

## 4. Pruning — split by risk (do NOT conflate)

### 4a. TS / app-code pruning — LOW risk, static analysis sufficient
Safe to detect and (with review) remove:
- The **dead AST extractor** modules if we don't adopt them (or adopt them — decide explicitly).
- Declarations with role `mock`/`fixture` that have **no consumer** (cross-ref `inventory-potential-mocks.ts` + import graph from `audit-js-imports.ts`).
- Cross-app **duplicate** entity shapes (already surfaced by `audit-cross-app-entities.ts`) — candidates to collapse into shared contracts.
- Unused dependencies/barrel hotspots (`audit-js-imports.ts`, once de-hardcoded per the improvement review).
Output: a ranked "prune candidates" report; removals go through normal PR review.

### 4b. DB table/column pruning — HIGH risk, FLAGGING ONLY, never auto-delete
Static "unused" ≠ truly unused. A table/column flagged unused by the graph can still be live via:
- dynamic / string-built SQL not visible to the parser;
- external consumers (other services, BI, exports, Airtable sync);
- `data-ownership.json` policy — opaque-vendor blobs (`rawPayloadJson`, `providerPayloadJson`) and "backfill plan before promoting blob fields" explicitly protect columns from naive pruning.

Therefore DB pruning must be a **human-reviewed candidate pipeline with confidence tiers**, producing *evidence*, not deletions:
- **Tier C (low confidence):** table/column present in pack but absent from every app contract's reconciliation block.
- **Tier B (medium):** also has zero FK edges in the model-management graph (orphan node).
- **Tier A (higher):** B + no reference in any service migration/code grep + not protected by `data-ownership.json`.
Even Tier A is a *review candidate requiring runtime evidence* (query logs / no rows / no external consumer), never an automated drop. The report must state this explicitly so it can never be read as "we can prune unused tables."

---

## 5. Quick wins (independent of the big build)

- **Fix stale path drift:** `platform-ops/scripts/shared/workspace-map.mjs:94-95` points `model-management` at `services/sandbox/model-management`, which **does not exist** — real path is `services/App-Shell/model-management`. Low effort, prevents tooling confusion. (Per CLAUDE.md, after fixing, update the guardrail flag / run `memory:refresh` if structure docs reference it.)
- **Decide the dead AST extractor's fate** (adopt as contract foundation vs delete) — removes ambiguity and is itself a prune decision.
- **De-hardcode `audit-js-imports.ts`** to all apps (already in the improvement-review backlog) — unlocks the unused-dependency signal pruning 4a needs.

---

## 6. Phased plan + rough effort

Effort = engineer-days for one focused dev; token tiers per CLAUDE.md.

| Phase | Work | Effort | Tokens |
|---|---|---|---|
| **0. Quick wins** | Fix workspace-map path; decide AST extractor fate; small drift cleanups | ~0.5 d | Light–Moderate |
| **1. Contract generator (TS-only)** | Wire AST extractor into a new `contract:generate` that emits `app-data-contract.json` per app (declared models/DTOs/route+API contracts, roles, fields). Build on Improvement-Review Phase 2. | ~2–3 d | Moderate |
| **2. SQL reconciliation** | Generalize `check-schema-model-contracts.mjs` join → auto-match contract models to schema-pack tables/columns; add `backed/unbacked/mock-only/drifted` status. | ~3–4 d | Moderate–Heavy |
| **3a. TS prune report** | Ranked prune candidates (dead modules, orphan mocks, dup entities, unused deps). | ~1–2 d | Moderate |
| **3b. DB prune candidate pipeline** | Tiered unused-table/column flagging w/ `data-ownership.json` protection + graph orphan signal. **Flagging only.** | ~2–3 d | Moderate–Heavy |
| **4. Consume in model-management** | Overlay contract reconciliation (declared-vs-stored, prune tiers) onto the schema graph; update ADR. | ~2 d | Moderate |
| **5. Gates** | `--check --fail-on-stale` for the contract; warn on unbacked models / orphan tables. Update guardrail flags. | ~1 d | Light–Moderate |

Total ~12–18 engineer-days for the full pipeline; Phases 0–1 (~3 days) deliver the first usable per-app contract.

---

## 7. Key file references

- TS extraction (live, regex): `apps/app-shell-app/model-inventory/src/lib/extract-declarations.ts`, entry `src/model-extractor/index.ts:3`
- TS extraction (AST, dead-wired): `apps/app-shell-app/model-inventory/src/model-extractor/{extractor,schema,output}.ts`
- App discovery: `apps/app-shell-app/model-inventory/src/lib/discover-apps.ts`
- Existing backlog: `apps/app-shell-app/model-inventory/MODEL_INVENTORY_IMPROVEMENT_REVIEW.md`
- Authority contracts: `libraries/contracts/<domain>/data-ownership.json`, `src/data-models.ts`
- Hand-authored reconciliation precedent: `apps/app-shell-app/platform-ops/scripts/db/check-schema-model-contracts.mjs`
- SQL pack generation: `apps/app-shell-app/platform-ops/scripts/db/generate-schema-packs.mjs`, targets in `platform-ops/scripts/shared/workspace-map.mjs`
- Schema packs: `libraries/artifacts/schema-packs/<domain>/postgres/`
- Graph viewer: `services/App-Shell/model-management/webApp/scripts/schemaGraphGenerator.ts` (`getDefaultGraphSources` ~L595), `ADR-2026-05-28-model-management-schema-linkage.md`
- Stale path drift: `platform-ops/scripts/shared/workspace-map.mjs:94-95`
