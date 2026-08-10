# All Apps and Tools Data-Model Improvement Report

Date: 2026-07-17 (America/New_York)  
Status: implementation complete; final exact-checkout verification recorded in the checklist  
Checkout: `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/15a6000949ce1ab2a2c46176783abcc633657ecbaa7b70e9816c1b143a3b0f00`

## Artifact chain

- Source index: [All apps and tools data-model index](../../knowledge-base/Scrolls/indexes/ALL_APPS_TOOLS_DATA_MODEL_INDEX_2026-07-16.md)
- Execution strategy: [All apps and tools data-model improvement strategy](../../knowledge-base/Scrolls/strategies/all-apps-tools-data-model-improvement-strategy-2026-07-17.md)
- Live checklist: [All apps and tools data-model improvement checklist](../../Scrolls/checklists/all-apps-tools-data-model-improvement-checklist-2026-07-17.md)

## Decision

The repo now has an enforceable authority and reconciliation layer. Automated schema deletion remains intentionally forbidden from prune output, while ownership, classification, storage-contract, generated-pack, lifecycle, tool-promotion, migration, and per-domain regression gates are live.

The first improvement batch should correct ownership and discovery metadata, then regenerate and reconcile contracts. Schema changes should start only after each surface is classified as production persistent, native local, hybrid, delegated, local ephemeral, or prototype/view-only.

Overall posture: **green control plane with reviewed residual model debt**. The cross-app map is current and complete; unbacked, drifted, and unused-table counts are explicit per-domain ceilings that may move down but cannot silently increase.

## Implementation outcome

- Authority: 15 `P/N/H/D/L/V` records split domain, executable, migration, contract, and mirror ownership; all 76 discovered packages resolve to 29 domain-backed surfaces or 47 reviewed exclusions.
- Physical hardening: forward-only V259-V263 add current-table tenant RLS, all 45 P0 foreign-key indexes, and append-only protection plus delete-history safeguards for 12 registered audit/ledger tables.
- Database proof: duplicate/compatibility guards passed; disposable V1→V263 and V258→V263 Flyway applications passed; append-only runtime probe protected 12/12; P0 unindexed foreign keys fell to zero; restricted-role same-tenant access and cross-tenant denial passed.
- Lifecycle: six high-growth record families now declare retention, archive, legal-hold, source evidence, validation, review, and exit behavior. Provider payloads remain explicitly opaque and separate from owned JSON.
- Tools: one canonical 125-placement typed registry feeds both projections, all entries declare posture/promotion metadata, six missing routes are registered, and Direct Mail delegates to Creative.
- Enforcement: PR CI runs the fast five-part data-model guard; nightly/on-demand full AST generation publishes contracts, prune report, schema overlay, and declared report together, then enforces reviewed per-domain ceilings.

## Current baseline

| Area | Current evidence | Assessment |
| --- | --- | --- |
| Surface coverage | 15 unique app roots, 57 logical tool routes, and 13 cataloged repo/service tools in the source index | Broad enough to plan from |
| Persistence authority | Flyway roots, Projects Drizzle, and Desktop SQLite are distinguished from mirrors and frontend types | Strong source-of-truth rule |
| Data-source discovery | Fresh scan found 76 app/package entries, 165 route files, 31 data roots, 5,557 declarations, and 3 warnings | Useful breadth scan, but package entries are not the same as product domains |
| Authority records | `DATA_AUTHORITY_DOMAINS` declares 10 domains | Partial; persisted and non-persisted surfaces still need an explicit inclusion or exemption rule |
| Focused schema-contract guard | Chat, CRM, Finance, Creative, and Projects checks pass | Healthy but narrow |
| Generated contract reconciliation | Generated index is stale, reports zero resolved/reconciled apps, and the last recorded gate has 1 stale-contract error plus 167 unresolved-domain warnings | Red; do not use for deletion or strict enforcement |
| Shared schema packs | Shared packs exist for chat, creative, CRM, finance, platform, and projects | Coverage and purpose are inconsistent across domains |
| Migration namespace | Duplicate Flyway version check passed in the source index verification | Healthy baseline |
| Tool model posture | Most Sandbox tools are correctly classified as local or prototype view models | Classification exists in the index but is not enforced in route/catalog metadata |

## What should be preserved

- Executable migrations or an explicitly owning native database remain the highest authority.
- App-local Drizzle and schema packs remain mirrors unless a domain explicitly owns a native database.
- Projects stays hybrid until its native Drizzle core and backend compatibility tables have a proven cutover plan.
- Desktop stays a native local SQLite domain; it should not be forced into PostgreSQL reconciliation.
- Delegated, ephemeral, and prototype surfaces should receive explicit no-local-authority contracts rather than invented tables.
- Generated prune candidates remain review-only even after reconciliation is repaired.

## Findings and priorities

| ID | Priority | Finding | Consequence | Recommended correction |
| --- | --- | --- | --- | --- |
| DM-01 | P0 | Legal, Product, and Tech ownership manifests describe candidate schemas despite executable migrations; Sandbox still points at the removed standalone app | A consumer can choose a mirror or nonexistent path over runtime authority | Correct the manifests and represent domain owner, executable host, and migration owner separately where needed |
| DM-02 | P0 | Contract generation cannot resolve most discovered package/app entries to domains | The stale gate and reconciliation counts are noise; overlays and prune reports cannot be trusted | Add deterministic domain mapping and explicit exclusions before full regeneration |
| DM-03 | P0 | Focused field-to-column checks cover only five domains | Legal, Product, Tech, Customer Success, Game, platform/App Shell, and native-local models can drift without equivalent proof | Expand guards by persistence class instead of assuming one SQL-pack pattern fits every domain |
| DM-04 | P1 | Delegated, local-only, and prototype surfaces have no machine-enforced data posture | Frontend view types and seed data can be mistaken for durable domain models | Add a small posture contract to app/tool metadata and validate it against routes and ownership records |
| DM-05 | P1 | Shared schema-pack coverage is selective, while ownership manifests sometimes treat app-local packs as candidates or authority | Generators can reconcile against the wrong pack, or report false absence | Publish a domain-by-domain pack policy: generated mirror, transition mirror, candidate, native schema, or intentionally none |
| DM-06 | P1 | Rendered and expanded tool catalogs disagree, with six catalog-only implementations and a Direct Mail source conflict | Route ownership and model promotion can happen in one catalog without the other | Choose a canonical catalog or generate both from one source; require a data posture on every tool row |
| DM-07 | P1 | Internally owned JSON fields have policy text, but executable schema coverage is uneven | Shape drift, unlimited growth, and irreversible blob coupling remain possible | Require runtime schema/version, size, retention, and backfill rules for owned JSON; keep vendor payloads explicitly opaque |
| DM-08 | P1 | Repeated entity families such as users, companies, contacts, accounts, assets, workflows, and events have no index-level reference/identity policy | Domains may duplicate identity or couple aggregates through shared mutable tables | Audit overlaps, then standardize identifiers and reference contracts while preserving bounded domain ownership |
| DM-09 | P2 | Full AST generation is long and the nightly gate is advisory | Drift can accumulate between broad runs | Split fast PR guards from nightly full reconciliation and ratchet domain budgets only after the baseline is clean |

## Root causes

### 1. Ownership metadata has fewer concepts than the runtime

A single `runtimeOwner` field is being asked to describe the domain library, executable host, and migration owner. Legal, Product, and Tech show why those can differ: domain code lives in service modules, the chat gateway hosts it, and migrations may live under either Flyway root.

The manifest schema should either split those roles or document a strict interpretation. Otherwise a syntactically valid record can still direct generators to the wrong authority.

### 2. Discovery is package-shaped while persistence is domain-shaped

The breadth audit intentionally discovers embedded content, platform packages, tools, and app packages. Contract reconciliation expects a product domain with an ownership manifest and schema pack. Treating every discovered package as a domain creates unresolved warnings instead of actionable drift.

The fix is an explicit join among `module-catalog.yml`, ownership records, route/catalog entries, and package discovery—not more name heuristics.

### 3. Guard coverage follows historical schema-pack availability

`check-schema-model-contracts.mjs` proves selected records in five domains. That is valuable, but it does not represent all production persistence. New guards need adapters for Flyway-backed domains, Projects hybrid state, Desktop SQLite, and delegated/no-storage surfaces.

### 4. Tool types lack a promotion boundary

The source index correctly labels most Sandbox types as `L` or `V`, but the catalogs do not make that classification authoritative. A prototype should need a deliberate promotion record before it can gain backend tables, provider writes, or production contracts.

## Target data-model standard

Every app or tool surface should resolve to one machine-readable record with:

- surface and module-catalog IDs;
- data posture: production persistent, native local, hybrid, delegated, local ephemeral, or prototype/view-only;
- domain owner, executable host, and migration/database owner;
- canonical migration or native schema paths;
- API/wire contract and runtime validation paths;
- generated mirror paths and their non-authoritative status;
- tenant and identity keys;
- JSON ownership, version, size, retention, and backfill policy;
- compatibility/cutover state when more than one store exists;
- exact promotion and verification commands.

For persistent entity models, the minimum design review should cover:

1. stable primary and external identifiers;
2. organization/workspace ownership and foreign keys;
3. relationship cardinality and delete behavior;
4. required lookup and foreign-key indexes based on workload evidence;
5. constrained lifecycle/status values;
6. idempotency and deduplication for ingest/write commands;
7. audit or append-only semantics where history must survive;
8. retention, archive, and legal-hold behavior for high-growth data;
9. runtime validation for external and internally owned JSON payloads;
10. forward migration, backfill, compatibility, and rollback/roll-forward proof.

## Recommended program

### P0 — Make the map trustworthy

- Correct Legal, Product, Tech, and Sandbox ownership records.
- Define explicit inclusion/exemption records for platform/App Shell, Game, Desktop, public/delegated apps, and prototype tools.
- Resolve discovered packages deterministically to a domain, aggregate, or documented exclusion.
- Add tests for aliases, embedded roots, executable migration roots, and non-SQL domains.
- Regenerate all-app contracts only after the mapping tests pass.

### P1 — Expand contract and schema quality coverage

- Extend record-to-table checks beyond the existing five domains.
- Define shared schema-pack policy per domain and remove candidate/authority ambiguity.
- Add data posture to tool catalogs and reconcile route/catalog coverage.
- Audit cross-domain entity overlaps before defining shared reference contracts.
- Turn JSON policy text into executable validators and migration rules.

### P2 — Improve physical and lifecycle design by domain

- Rerun tenant-isolation, foreign-key index, append-only, and migration checks in this exact checkout.
- Batch changes by domain owner and forward migration number.
- Update runtime models and wire contracts in the same batch.
- Require fresh-apply, upgrade, query/constraint, and application integration proof before closing a batch.

### P3 — Ratchet automation

- Keep fast authority/path and focused mapping checks on pull requests.
- Run the full AST contract pipeline nightly and on demand.
- Replace unresolved-domain warnings with explicit exclusions.
- Adopt strict budgets per clean domain, then ratchet toward zero unexplained drift.

## Success measures

| Measure | Exit target |
| --- | --- |
| Ownership path validity | 100% of declared canonical and mirror paths exist |
| Surface classification | Every indexed app/tool has one posture or a reviewed exemption |
| Domain resolution | 0 unresolved in-scope domains; exclusions carry reason, owner, and review date |
| Contract freshness | Full all-app contract bundle and schema overlay are current-checkout fresh |
| Reconciliation | Every persistent domain reports an appropriate SQL/native/hybrid reconciliation result |
| Guard coverage | Every production/native domain has at least one automated model-to-storage contract check |
| Catalog parity | One canonical tool inventory or generated catalogs with zero unexplained route differences |
| JSON governance | Every internally owned durable JSON shape is versioned and runtime-validated, or has an approved exception |
| Migration safety | Duplicate versions remain zero; every schema batch passes fresh and upgrade application proof |
| Prune safety | No deletion is authorized solely by generated prune output |

## Risks and stop conditions

- Do not regenerate outputs merely to clear the stale error while domain resolution is still wrong.
- Do not create missing PostgreSQL tables for delegated, local-only, or prototype surfaces just to satisfy reconciliation.
- Do not hand-edit generated schema packs; change canonical migrations or the owning native schema, then regenerate through the owning command.
- Do not collapse Projects hybrid state or migrate Desktop SQLite without an owner-approved cutover design.
- Do not make the nightly gate strict repo-wide until expected exclusions and per-domain baselines are reviewed.
- Do not apply findings from reports produced in another checkout without rerunning the proof in this checkout.

## Evidence used

- The source data-model index and its recorded verification results.
- `apps/app-shell-app/model-inventory/README.md`, package scripts, discovery code, and nightly workflow.
- Current ownership manifests for Legal, Product, Tech, and Sandbox.
- `check-data-authority.mjs`, its shared domain registry, and `check-schema-model-contracts.mjs`.
- Shared schema-pack directory inventory and generator wiring.
- Adjacent database reports were used as planning inputs only; their runtime claims must be re-proven against this checkout before implementation.
