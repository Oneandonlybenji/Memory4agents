# All Apps and Tools Data-Model Improvement Strategy

Date: 2026-07-17 (America/New_York)  
Status: executed and complete in the exact checkout; residual debt is ratcheted, not hidden  
Owner lanes: platform-data with app/domain owners

## Artifact chain

- Source index: [All apps and tools data-model index](../indexes/ALL_APPS_TOOLS_DATA_MODEL_INDEX_2026-07-16.md)
- Assessment report: [All apps and tools data-model improvement report](../../../reports/data-security-compliance/ALL_APPS_TOOLS_DATA_MODEL_IMPROVEMENT_REPORT_2026-07-17.md)
- Live checklist: [All apps and tools data-model improvement checklist](../../../Scrolls/checklists/all-apps-tools-data-model-improvement-checklist-2026-07-17.md)

## Objective

Build a trustworthy, enforceable data-model system in which every app and tool resolves to the correct persistence authority, contract, validation path, and lifecycle policy—without turning prototypes into production tables or treating generated mirrors as runtime authority.

## Strategic principles

1. **Authority before generation.** Repair ownership and discovery before regenerating contracts or overlays.
2. **Classify before modeling.** Persistent, native-local, hybrid, delegated, ephemeral, and prototype surfaces need different checks.
3. **One canonical write path.** Generated packs and frontend models document or consume authority; they do not become an alternate write store.
4. **Bounded domains, shared references.** Standardize identity/reference shapes without centralizing every domain aggregate.
5. **Forward-only schema evolution.** Fix deployed shapes with new migrations and explicit backfills, never historical migration edits.
6. **Proof lanes stay separate.** Source/contracts, fresh database apply, upgrade apply, runtime integration, and browser behavior are distinct evidence.
7. **Ratchet after cleanup.** Strict gates follow a reviewed baseline; they are not used to hide mapping defects.

## Execution flow

| Wave | Purpose | Depends on | Exit gate |
| --- | --- | --- | --- |
| 0 | Freeze and capture a current baseline | Source index | Exact-checkout results and unresolved classifications recorded |
| 1 | Correct ownership and persistence posture | Wave 0 | All manifest paths valid; every indexed surface included or explicitly exempted |
| 2 | Repair discovery and contract reconciliation | Wave 1 | Full contract bundle fresh; zero unexplained unresolved domains |
| 3 | Align schema packs and expand model guards | Wave 2 | Every persistent/native domain has an appropriate storage-contract check |
| 4 | Improve physical and lifecycle models | Wave 3 | Domain batches pass migration, constraint, security, and runtime proof |
| 5 | Govern tool/prototype promotion | Waves 1–3 | Catalog parity and data posture enforcement green |
| 6 | Ratchet CI and retire compatibility seams | Waves 2–5 | Per-domain budgets blocking; compatibility state has owner/date/exit condition |

## Wave 0 — Baseline without mutation

### Actions

- Run current discovery, authority, schema-contract, contract-gate, duplicate-version, RLS, append-only, and foreign-key index checks in the exact checkout.
- Store each result as a separate proof lane; do not merge source success with database/runtime success.
- Classify every contract-gate finding as in-scope domain, aggregate/package, delegated/no-storage, prototype, generated artifact, or true unresolved owner.
- Capture the current all-app generated-contract hash and checkout path.

### Exit gate

A reviewed baseline explains every warning category and identifies which outputs are stale. No generated file is accepted as current merely because regeneration completed.

## Wave 1 — Ownership and persistence posture

### Manifest model

Evolve the ownership record so it can represent these roles independently:

| Role | Meaning |
| --- | --- |
| Domain owner | Team/service responsible for business semantics |
| Executable host | Process that serves the runtime API |
| Migration/database owner | Flyway root, Drizzle journal, or SQLite schema that changes durable storage |
| Contract owner | Package and generator responsible for wire/runtime shapes |
| Mirror owner | Generator and output path for non-authoritative packs |

If the manifest schema is not expanded, document a single strict meaning for `runtimeOwner` and add separate fields for the missing roles.

### Domain corrections

- **Legal:** point SQL authority at executable Legal migrations, represent `legal-service` and the chat-gateway host honestly, and demote app-local packs to mirrors.
- **Product:** point SQL authority at executable App Shell Product migrations, include `product-service`, and keep local Drizzle/schema packs non-authoritative.
- **Tech:** point SQL authority at executable App Shell Tech migrations, include `tech-service`, and retain the existing executable JSON Schemas.
- **Sandbox:** replace removed `apps/sandbox` paths with embedded App Shell roots; classify candidate SQL as lab-only unless a promoted backend owner exists.
- **App Shell/platform, Game, and Desktop:** add authority records or explicit typed adapters for Flyway platform data, Game production persistence, and Desktop native SQLite.
- **Public frontend/site/mobile and other delegated surfaces:** add no-local-authority declarations instead of SQL manifests.

### Exit gate

`check-data-authority` validates every in-scope record, every path exists, module aliases resolve, and every indexed surface has one posture or reviewed exemption.

## Wave 2 — Discovery and reconciliation repair

### Mapping design

Create a deterministic resolution chain:

`module-catalog ID/path` → `surface record` → `data posture` → `domain/aggregate or exclusion` → `ownership manifest` → `storage adapter`

Do not infer the final domain only from package names. Support aliases such as CRM, embedded packages under App Shell, service-hosted domain modules, and local databases.

### Exclusion registry

Expected non-domain entries should carry:

- package/surface identifier;
- classification and reason;
- owning team;
- whether SQL reconciliation is inapplicable or delegated;
- review date and promotion condition.

This turns `unresolved-domain` noise into reviewable policy.

### Generation sequence

1. Test mappings and exclusions without AST generation.
2. Run scoped generation for one representative Flyway domain, one hybrid domain, one native-local domain, and one delegated surface.
3. Review reconciliation and overlay output.
4. Run the full all-app generation.
5. Run the gate and prune report; keep prune output advisory.

### Exit gate

The full bundle is current-checkout fresh, every in-scope domain resolves, expected exclusions are explicit, and the schema overlay is known to be full rather than a scoped partial.

## Wave 3 — Schema-pack policy and guard expansion

### Pack policy

For each domain, choose exactly one pack posture:

- generated mirror of executable migrations;
- transition mirror with a named cutover;
- candidate design that is never runtime authority;
- native schema representation such as Desktop SQLite;
- intentionally no pack because the surface is delegated or non-persistent.

Only add shared packs when a named consumer needs them and a deterministic generator can keep them current.

### Guard adapters

- Extend field-to-column checks for Legal, Product, Tech, Customer Success, Game, and platform/App Shell records.
- Preserve the existing five-domain checks.
- Add a Projects adapter that understands native Drizzle plus compatibility tables.
- Add a Desktop SQLite/Drizzle adapter instead of parsing it as PostgreSQL.
- Add negative checks proving delegated/prototype surfaces do not import or initialize a local product database.

### Exit gate

Every persistent or native-local domain has a deterministic storage-contract test, and every non-persistent domain has a deterministic no-authority/delegation check.

## Wave 4 — Domain model hardening

Run this wave as small owner-reviewed domain batches. Each batch should cover only proven findings from fresh audits.

### Review order

1. tenant and identity ownership;
2. foreign keys, cardinality, and delete behavior;
3. workload-backed indexes;
4. lifecycle/status constraints;
5. idempotency and deduplication;
6. append-only/audit semantics;
7. JSON schema, version, size, retention, and backfill;
8. high-growth retention/archival and legal hold;
9. API/runtime contract and compatibility behavior.

### Cross-domain references

Use platform IDs and typed references for organization, workspace, user, asset, and external provider identities. Do not share mutable domain tables merely because names overlap. Run the cross-app entity audit first, then decide whether each overlap is a shared identity, a duplicated projection, or a genuinely separate aggregate.

### Migration batch contract

Each batch includes:

- a new forward migration or owning native migration;
- deterministic backfill and validation queries;
- updated backend model/repository and wire contract;
- regenerated mirrors only through their owner command;
- fresh-apply and upgrade-apply proof;
- same-tenant/cross-tenant and authorization proof where applicable;
- rollback or roll-forward procedure and compatibility retirement condition.

## Wave 5 — Tool and prototype promotion governance

### Canonical inventory

Choose one tool-catalog source or generate both current catalogs from a single typed registry. Every entry must declare:

- route and implementation owner;
- data posture;
- delegated domain/API when applicable;
- local storage/browser APIs when applicable;
- sample/fixture source;
- promotion status.

Resolve the six catalog-only implementations and the Direct Mail implementation conflict explicitly.

### Promotion gate

A tool may move from prototype/local to production persistent only when it has a named domain owner, canonical storage, migration/native schema, API and runtime validation contract, auth/tenant policy, retention policy, observability, and integration tests. Promotion must reuse an existing domain when its aggregate already exists.

## Wave 6 — CI ratchet and seam retirement

### Pull-request lane

Keep fast checks blocking:

- ownership/path/schema validation;
- module and surface classification;
- duplicate migration versions;
- focused model-to-storage checks for changed domains;
- generated mirror drift for touched generators.

### Nightly lane

Run full all-app generation, reconciliation, prune reporting, declared-schema reporting, and strict per-domain budgets. Publish all outputs with the input hash and checkout/commit metadata.

Begin with reviewed domain baselines, then ratchet counts downward. Never use a large global allowance that lets a clean domain regress.

### Retirement ledger

Every hybrid, transition mirror, manual contract seam, and approved exclusion needs an owner, review date, exit condition, and replacement proof. Retire it when the new authority has runtime and migration proof—not merely when code compiles.

## Ownership and review cadence

| Area | Primary owner | Required reviewers |
| --- | --- | --- |
| Ownership schema and mapping | platform-data / platform-architecture | affected domain owner |
| Domain migrations | domain service owner | platform-data, security for tenant-sensitive changes |
| Contracts and runtime validation | contract package owner | backend and consuming app owner |
| Native Projects/Desktop storage | owning app team | platform-data for cross-system contracts |
| Tool catalog and promotion | platform-ui plus tool owner | target domain owner when promoted |
| CI and generated artifacts | platform-automation | platform-data and architecture |

Review Wave 0–2 progress weekly until the reconciliation lane is green. Thereafter review domain budgets and transition seams monthly.

## Completion definition

This strategy is complete only when:

- the source index can be regenerated from machine-readable posture/ownership records without manual authority corrections;
- all in-scope domains resolve and all exclusions are explicit;
- every durable domain has storage-contract and migration proof appropriate to its database;
- tool view models cannot be mistaken for production persistence;
- full nightly reconciliation is fresh and blocking on reviewed per-domain budgets;
- open hybrid/compatibility seams remain visible with owners and exit dates.

## Execution outcome — 2026-07-17

All six waves completed. The repository now has 15 validated authority adapters, deterministic classification for all 76 discovered packages, 49 representative storage-contract checks, a reviewed lifecycle matrix, seven green generated-pack lanes, and one typed 125-placement tool catalog with complete route parity. Forward migrations V259-V263 hardened current tenant RLS, indexed all 45 P0 foreign-key paths, and protected 12 registered history/ledger tables; fresh, upgrade, append-only, foreign-key, and restricted-role tenant proofs passed on a disposable V263 database.

The full AST lane remains the only canonical publisher and emitted 74 contracts with zero unresolved surfaces. Reviewed per-domain ceilings now fail regressions while allowing counts to move downward. Existing unbacked/drifted/unused-table counts and dated transition seams are explicit residual debt, not completion blockers or deletion authority.
