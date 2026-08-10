# Repository Routing Completion Strategy — 2026-07-17

Status: Approved execution design; work remains open in the live checklist

## Artifact chain

- Source index: [`ROUTE_MASTER_INDEX.md`](../indexes/ROUTE_MASTER_INDEX.md)
- Findings report: [`REPO_ROUTING_COMPLETION_REPORT_2026-07-17.md`](../../../reports/frontend-and-design/REPO_ROUTING_COMPLETION_REPORT_2026-07-17.md)
- Live checklist: [`REPO_ROUTING_COMPLETION_CHECKLIST_2026-07-17.md`](../../../Scrolls/checklists/REPO_ROUTING_COMPLETION_CHECKLIST_2026-07-17.md)

## Objective

Turn the 1,319-row generated page-route inventory into a complete routing operating system: canonical ownership is explicit, internal exceptions are scarce and intentional, user-visible discovery matches route contracts, redirects are observable and removable, built pages have no broken local assets, and readiness claims are backed by the correct source, runtime, browser, auth, backend, DNS, edge, and public-host proof.

The strategy does not require every internal development page to become a product route. It requires every route to have an intentional disposition and every readiness claim to have evidence at the layer it describes.

## Target state

| Dimension | Target |
| --- | --- |
| Inventory | All generated route families current with no unexplained drift |
| Contract ownership | Fewer than 50 implementation-only exceptions, each internal, owner-approved, review-dated, and absent from standard discovery |
| CRM | All 47 candidates promoted, redirected, retired, or explicitly retained with behavior and rollout evidence |
| Sandbox | The 344 current exceptions reduced through owned extraction/retirement batches; retained internals are access- and navigation-proven |
| Tools | One reachable catalog source with route/category/owner/visibility parity and zero stale duplicate catalog |
| Sites | Seven deployable sites build and crawl with zero unresolved local assets; starter-template policy is explicit |
| Navigation | All visible links resolve; nested matching, redirects, query preservation, and not-found behavior are tested |
| Runtime | Exact-checkout HTTP, authenticated browser, permissions, backend-submit, and failure-state proof exists for promoted surfaces |
| Public edge | Intended DNS, TLS, domain ownership, redirects, content types, and representative browser routes are current |
| Governance | Artifact tracking and backend/API index scope are explicit; index coverage is green or owner-accepted |

## Operating principles

1. **One route, one accountable owner.** Implementation location, contract owner, navigation owner, and runtime owner must reconcile; ambiguity is itself an open disposition.
2. **One canonical catalog per user-facing surface.** Generated views may differ, but authored sources must not silently diverge.
3. **Classified is not complete.** An owner/date on an exception makes it governable; promotion, access proof, redirect retirement, or verified internal status completes it.
4. **Preserve proof lanes.** Source/test, local HTTP, authenticated browser, backend-submit, DNS/edge, and public-host evidence remain separately labeled.
5. **Generate; do not curate snapshots by hand.** Route indexes and CSVs are derived artifacts refreshed after source changes.
6. **Use the owning checklist.** CRM, Sandbox, Tools, navigation, and sites work is executed in their existing detailed lanes, then summarized in the umbrella checklist.
7. **Prefer bounded batches.** Route moves should be small enough to prove ownership, redirects, telemetry, permissions, and rollback before the next batch.

## Execution sequence

### Phase 0 — Lock baseline, ownership, and scope

Use the 2026-07-17 generated route family as the starting baseline. Assign named owners and dates to App Shell, CRM, Sandbox extraction, Tools, standalone sites, runtime/browser QA, and public-edge work. Decide how the generated reports/indexes and ignored checklist lanes become durable review artifacts.

Make two explicit governance decisions before large implementation work:

- whether `_starter-template` is a deployable package subject to site build gates;
- whether backend/API routes need a separate generated companion index.

Decisions recorded on 2026-07-17:

- `_starter-template` is source-only and excluded from deployable-site build gates; copied sites install and lock their own dependencies, while the scaffold registry is covered by `bun run sites:starter:validate`.
- Backend/API routes receive a separate platform-backend companion program built from the existing Full GA API ownership, backend-controller ownership, and contract-test-matrix helpers. The page-route master remains page-scoped.
- Generated CSV/report/checklist lanes remain under their existing local ignore policy. Generator code, knowledge-base route indexes, and this Git-visible strategy are the durable handoff; final counts and proof status must be copied into this strategy before closure.

Repair or accept the three non-routing artifacts currently missing from the index-refresh coverage map. This keeps later “all indexes green” claims precise.

**Exit gate:** owners, due dates, artifact policy, starter policy, API scope, and coverage-map dispositions are recorded in the live checklist.

### Phase 1 — Remove high-confidence source defects

Run two independent workstreams first because they have concrete acceptance tests and do not depend on the large route-disposition program.

#### Site asset batch

Completed 2026-07-17: the five nested Book With Benji asset paths and all Your HVAC Info stylesheet targets were repaired, `_starter-template` was classified and validated as source-only, and the coordinator rebuilt all seven deployable sites. The regenerated site index reports 224 route rows, 185 built routes, zero unresolved local targets, zero broken sites, and zero drift. Public-host behavior remains a separate later proof lane.

#### Tools catalog batch

Completed 2026-07-17: `components/tools/tool-catalog.ts` now drives the reachable App Shell `/tools` page and the secondary workbench projection. The redundant 102-placement catalog source was removed after focused source and generated ownership parity tests proved the shared 125-placement, 13-category, 28 workspace / 97 experimental model.

The dated Tools inventory now labels its historical 102/125 and 72/54 snapshot as superseded. The refreshed current facts are 125/125 projections, zero projection drift, 84 raw / 57 logical routes, 250 ownership CSV rows, zero operational-index drift, and zero generated route-index drift.

**Exit gate:** zero broken local site targets and one reachable Tools catalog with no generated parity drift.

### Phase 2 — Converge route ownership

Process route debt by owner, not as one 392-row bulk refactor.

#### CRM

Use the existing CRM disposition checklist as the authoritative row-level program. For each candidate, select promote, redirect/compatibility, retain-internal, or retire. Promotion requires real data or mutation behavior, permission/failure/empty states, desktop/mobile browser proof, telemetry, rollout ownership, and rollback. Redirects require query preservation, observation thresholds, and a removal date.

#### Sandbox

Partition the 344 exceptions into batches no larger than 25 related routes. Assign native-app ownership before moving code. Each batch should:

1. record the source and target route contracts;
2. preserve cross-app boundaries and shared-kit rules;
3. add or update navigation, permission, and redirect behavior;
4. run focused source tests;
5. prove runtime/browser behavior appropriate to the surface;
6. refresh the generated indexes;
7. remove retired implementations only after replacement/redirect evidence is green.

Kept-internal routes must be absent from standard navigation and must behave as designed under direct access. “Prototype” alone is not a permanent exception class.

#### App Shell compatibility

Review the remaining compatibility path against usage evidence and its 2026-10-01 date. Retain it only with an owner, observable removal threshold, and next review date.

**Exit gate:** fewer than 50 intentional implementation-only rows remain, or architecture owners have recorded a revised threshold and rationale; zero rows are unclassified or past review.

### Phase 3 — Reconcile navigation and redirects

After ownership stabilizes, verify discovery rather than only route registration. Generate or test the mapping among route contract, manifest, menu/sidebar/search/launchpad entries, and rendered links. Check exact nested-route matching so sibling entries do not activate incorrectly.

Every compatibility redirect must define parameter/query/fragment/return-url behavior and an observability/removal policy. Unknown paths must reach the correct not-found behavior rather than being captured by a broad prefix or fallback redirect.

**Exit gate:** all user-visible links resolve to an intended canonical route or redirect; internal-only routes do not leak; focused contract/navigation tests are green.

### Phase 4 — Prove exact runtime behavior

Anchor proof to the exact checkout, host, port, wrapper, revision, auth state, and container bind mount. Complete the dedicated 365-route Sandbox runtime sweep. For other apps, use a risk-based matrix covering each app root and representative canonical, redirect, denied, not-found, loading, empty, failure, and ready states.

For every promoted subapp, capture at least one authenticated desktop and mobile journey. Exercise both allowed and denied identities. Where a route reads or mutates durable data, pair the browser journey with backend evidence and label it separately.

**Exit gate:** required HTTP, authenticated browser, permissions, and backend-submit lanes are green on the exact target surface; blockers remain explicit rather than being waived by source tests.

### Phase 5 — Reconcile public domains and edge behavior

Re-run the dated public checks only after the relevant source/deployment changes are present. Confirm WA-AAS versus Lead Caravan ownership, Your HVAC Info DNS, Keystroke Lock deployment ownership, Book With Benji and One and Only Benji asset content types, and representative Lead Caravan/Your Solar Info routes.

Record DNS, TLS, edge mapping, HTTP redirect/content-type, and browser rendering separately. A DNS success does not prove the intended application, and an unauthenticated redirect can prove liveness without proving authenticated readiness.

**Exit gate:** each deployable site's intended public owner and representative routes have current dated evidence, or a named external blocker and owner remain open.

### Phase 6 — Regenerate and close

Refresh all route families after the final source change, run the index and route gates, execute changed-surface builds and focused tests, and update the report with final counts. Close specialized checklists first, then their umbrella rows.

Do not mark the program complete while any required proof lane is open, any local site asset target is unresolved, catalog drift remains, or exceptions exceed the accepted target.

## Ownership model

| Workstream | Accountable role | Durable lane | Required handoff |
| --- | --- | --- | --- |
| App Shell contract/navigation | App Shell/platform UI owner | App Shell navigation and umbrella checklists | Contract, menu, redirect, route-test evidence |
| CRM candidates | CRM product/runtime owner | CRM deferred-disposition checklist | Behavior, permissions, browser, telemetry, rollout/removal evidence |
| Sandbox extraction | Sandbox program owner plus receiving app owner | Sandbox runtime and umbrella checklists | Source/target ownership, boundary proof, runtime result |
| Tools discovery | App Shell Tools owner | Tools ownership and launchpad checklists | Canonical catalog, visibility, route, parity evidence |
| Standalone sites | Site owner plus platform operations | Standalone-site routing lane | Build/crawl and DNS/edge/public evidence |
| Runtime/browser | QA/runtime owner | Per-surface proof artifact linked from checklist | Exact checkout/host/auth/browser matrix |
| Index governance | Platform operations/docs owner | Route master and coverage checks | Generator drift, link, coverage, tracking policy |

Named people and due dates belong in the live checklist or project tracker; role labels alone do not satisfy Phase 0.

## Verification ladder

Run the narrowest relevant check after each batch, then the full gates at phase boundaries.

| Layer | Minimum evidence |
| --- | --- |
| Generated route family | `bun run route:index:refresh` followed by `bun run route:index:check` for affected paths |
| Full route family | `bun run route:index:refresh:all`; then `bun run route:index:check:all -- --skip-site-builds` after builds are already proven |
| Index graph | `bun run index:check` |
| Coverage map | `bun run index:refresh:coverage:check` |
| Shell boundaries/contracts | `bun run quality:shell` plus the affected app's focused route tests |
| Site source/build | Each deployable site build plus regenerated asset crawl with zero broken targets |
| Runtime HTTP | Exact host/route/status/redirect/auth response tied to revision and mounted checkout |
| Browser | Desktop/mobile rendered state and interaction evidence with identity/entitlement recorded |
| Backend-submit | Durable read/write or mutation result captured separately from UI rendering |
| Public edge | Current DNS/TLS/edge/HTTP/content-type/browser proof on the intended domain |

The exact focused test command should be chosen from the affected package and recorded in the checklist; a broad green command must not conceal an unexercised changed surface.

## Stop and rollback conditions

- Stop a route-move batch if generated counts change outside its declared surface, an import crosses an app boundary, or navigation exposes a route before its permissions are ready.
- Stop runtime claims if the mounted checkout or revision cannot be proven.
- Stop public-readiness claims if DNS/edge ownership points to a different deployment than the source under review.
- Keep redirects when telemetry shows active use; revert the navigation/promotion while preserving the old path if failure or permission states are not ready.
- Do not delete the old Tools catalog or route implementation until parity and rollback are demonstrated.
- Do not close a blocked external/public row; record the owner, exact blocker, last evidence date, and next retry condition.

## Completion decision

### Execution handoff — 2026-07-17

The active goal closed as a partial execution handoff, not as full production acceptance. Deterministic source work is complete: artifact coverage is green; all seven deployable sites build and crawl with zero broken local targets; the starter policy is explicit; Tools has one 125-entry source with 125/125 projection parity and zero drift; and Sandbox contract/inventory tests pass after repairing its App Shell test launcher and package-local module resolution.

The remaining program is owner- and environment-gated: 392 implementation-only rows still exceed the target; CRM promotion/retirement requires live tenant data, authenticated browsers, and 30-day/two-release telemetry; Sandbox still needs exception burn-down and a clean exhaustive post-fix browser run; runtime/auth/backend/DNS/public-host proof is incomplete; and accountable owners have not accepted a revised exception target or external dispositions. The live checklist contains the exact handoff counts and evidence boundaries.

The accountable owners may close the routing program only when the target-state table is satisfied and the live checklist contains current evidence for every required lane. Any accepted exception to the numeric or proof targets must be a durable, dated architecture or operations decision—not an unchecked assumption in this strategy.
