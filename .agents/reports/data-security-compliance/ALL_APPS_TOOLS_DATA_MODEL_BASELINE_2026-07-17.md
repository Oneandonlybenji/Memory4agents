# All Apps and Tools Data-Model Baseline

Checked: 2026-07-17 (America/New_York)  
Checkout: `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/15a6000949ce1ab2a2c46176783abcc633657ecbaa7b70e9816c1b143a3b0f00`  
HEAD: `3a063256ec0dfe9e9808f32201e43fd0e2a52e28`  
Branch: `security/rbac-hardening`  
Status: Phase 1 baseline accepted; ownership and reconciliation repair may start

## Artifact chain

- Source index: [All apps and tools data-model index](../../knowledge-base/Scrolls/indexes/ALL_APPS_TOOLS_DATA_MODEL_INDEX_2026-07-16.md)
- Assessment: [Data-model improvement report](./ALL_APPS_TOOLS_DATA_MODEL_IMPROVEMENT_REPORT_2026-07-17.md)
- Strategy: [Data-model improvement strategy](../../knowledge-base/Scrolls/strategies/all-apps-tools-data-model-improvement-strategy-2026-07-17.md)
- Live checklist: [Data-model improvement checklist](../../Scrolls/checklists/all-apps-tools-data-model-improvement-checklist-2026-07-17.md)

## Checkout and proof policy

The worktree already contained roughly 1,271 modified or untracked paths across many owner lanes. Those changes are treated as user-owned. This program uses scoped reads, patches, diffs, and verification and will not reset or overwrite unrelated work.

The checklist Git-lane helper proposed a separate worktree, but the user-provided checklist fixes proof to the checkout above and the checklist/report lane is local and ignored. Source and runtime evidence therefore remain in this exact checkout. No report generated from another checkout is accepted as current proof.

No contract generation, schema-pack generation, migration application, or schema implementation was run before this baseline was accepted. The two model-inventory audit commands refreshed audit reports only.

## Source and generated-artifact checks

| Check | Result | Interpretation / owner |
| --- | --- | --- |
| `audit:data-sources` | Pass: 76 resolved package entries, 165 route files, 31 data roots, 5,558 declarations, 3 warnings | Product data-root discovery and controller docs classification move to model-inventory/Phase 3 |
| `check-data-authority.mjs --json` | Fail: 15 findings | Ownership manifests and authority validator move to platform-data/Phase 2 |
| `check-schema-model-contracts.mjs --json` | Pass: 31 mappings across five domains | Existing proof is preserved; missing domain adapters move to platform-data plus domain owners/Phase 4 |
| `contract:gate` | Fail: 1 stale-contract error and 167 unresolved-domain warnings | Mapping/exclusion repair moves to model-inventory/Phase 3; do not regenerate merely to clear staleness |
| `db:migrations:check-duplicates` | Pass: zero duplicate versions across two Flyway roots | Preserve as a migration invariant |
| `security:rls` | Pass: 496 analyzed tenant tables across 262 SQL files, 33 approved exceptions | Source-policy proof only; restricted-role runtime proof remains separate |
| `audit:entities` | Pass: 12 lexical concepts, all multi-app, 477 grouped declarations, zero prioritized shared-contract candidates | No consolidation is approved from lexical overlap alone |

## Data-authority failure inventory

| Class | Count | Findings | Next owner/phase |
| --- | ---: | --- | --- |
| Removed or stale mirror paths | 6 | Chat, CRM, Creative, Finance (2), and Projects manifest paths do not exist | Domain owners + platform-data, Phase 2 |
| Unauthorized runtime DB import | 1 | Product diagnostics DB probe imports app-local Drizzle while Product is declared schema-pack-only | Product + platform-data, Phase 2 |
| Removed Sandbox root/module | 6 | App, Drizzle, config, primary SQL, pack, and module-catalog references still point to standalone `apps/sandbox` | Platform UI/data, Phase 2 |
| Existing pack missing from manifest | 2 | Finance Airtable Raw and embedded Sandbox packs exist but are undocumented | Finance/platform-data, Phase 2 |

## Contract-gate warning classification

The stale contract index contains 167 apps/packages and zero resolved domains. The warnings are classified before mapping work as follows:

| Classification | Count | Intended handling | Owner/phase |
| --- | ---: | --- | --- |
| Persistent domain roots | 11 | Map App Shell, Chat, Creative, CRM, Customer Success, Finance, Game, Legal, Product, Projects, and Tech to authority adapters | Platform-data + domain owners, Phases 2–3 |
| Embedded content packages | 23 | Aggregate to a named content/domain owner or classify non-SQL/static; do not invent one DB per package | Content/platform architecture, Phase 3 |
| Platform packages | 9 | Aggregate to platform/App Shell persistence where relevant; otherwise explicit non-reconcilable classification | Platform architecture, Phase 3 |
| Contract packages | 2 | Map Game and Platform aliases to their owning domains; packages are not separate databases | Platform architecture, Phase 3 |
| Delegated mobile surface | 1 | `D`: remote App Shell authority with secure-token storage only; no SQL reconciliation | Platform UI, Phases 2–3 |
| Repo-operational tools | 5 | Exclude model inventory, server launcher entries, and local codebase assistant from product SQL reconciliation | Platform automation, Phase 3 |
| Documentation package | 1 | Explicit documentation/no-runtime-data classification | Platform UI, Phase 3 |
| Prototype, template, plugin, and community surfaces | 115 | `V` or `L`: fixtures/view/local state; exclude from durable SQL reconciliation until promoted | Owning app/tool teams, Phases 3 and 6 |
| **Total** | **167** | Every warning has a target class; Phase 3 must encode deterministic policy | — |

The implementation must add reason, owner, review date, and promotion condition to every exclusion class.

## Cross-app entity overlap classification

The entity audit is lexical. It does not prove semantic identity or authorize table consolidation.

| Concept | Declarations | Initial classification |
| --- | ---: | --- |
| User | 36 | Shared platform identity reference plus domain projections; do not duplicate authentication authority |
| Team | 29 | Shared membership/team reference where possible; domain role projections remain local |
| Project | 211 | Overloaded separate aggregates (Projects, Creative, templates); use qualified names and typed references, not one shared table |
| Account | 51 | Overloaded separate aggregates (finance, Customer Success, chat/provider); never consolidate by name alone |
| Company | 20 | CRM business-party authority with app-specific projections/references unless owner review proves otherwise |
| Contact | 15 | CRM/Chat identity projections need stable cross-reference semantics; storage remains bounded by domain |
| Invoice | 15 | Finance owns ledger/invoice semantics; other surfaces consume typed references or projections |
| Customer | 20 | Customer Success/CRM/platform projections; decide canonical party reference before sharing fields |
| Notification | 20 | Shared delivery envelope may be reusable; domain event and read-state semantics stay owned |
| Document | 11 | Shared asset/document reference is possible; Legal/CRM/Finance metadata stays domain-specific |
| Deal | 10 | CRM-owned commercial aggregate; Projects may reference or project it |
| Task | 39 | Projects/workflow/finance tasks remain separate lifecycle aggregates pending semantic review |

Decision: approve no physical consolidation from this audit. Phase 5 must review stable IDs and typed references with domain owners before moving any model.

## Live database snapshots

The local `wa-aas-postgres/wa_aas` database is at Flyway V258 with 251 successful versioned history rows. The checkout contains pending untracked V259–V263 migration sources, so these snapshots are not final source-state proof.

| Check | V258 result | Meaning |
| --- | --- | --- |
| Append-only audit | 0/12 registered tables protected; 36 findings; mutation probe not run | Re-run on a disposable exact-checkout database with `--probe` after the pending migrations apply |
| Foreign-key index audit | 727/1,373 FKs unindexed across 391 tables; P0/P1/P2 = 45/96/586; risk-decision findings = 0 | Performance/lock inventory only; re-audit after V260 and require workload evidence for P1/P2 |

## Baseline acceptance

Phase 1 is accepted with four explicit red lanes: 15 authority findings; stale contracts plus 167 unresolved mappings; a local runtime DB behind source at V258; and storage-contract proof limited to five domains.

Phase 2 may repair ownership/data posture. Contract generation and schema changes remain stopped until the Phase 2 authority exit gate passes.
